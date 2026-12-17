// Copyright (c) 2026, Sudipto Chandra
// All rights reserved. Check LICENSE file for details.

// cipherlib: ML-KEM (FIPS 203), post-quantum key agreement.
//
// A key encapsulation mechanism lets two parties agree on a secret over an
// open channel:
//
// 1. Alice makes a key pair and publishes the encapsulation key. The key
//    pair comes from a 64-byte seed (d and z of FIPS 203), the compact way
//    to store it.
// 2. Bob runs `encaps` on it: he gets a 32-byte shared secret and a
//    ciphertext, which he sends to Alice.
// 3. Alice runs `decaps` with her decapsulation key on the ciphertext and
//    gets the same secret.
//
// The secret then keys an AEAD, such as XChaCha20-Poly1305. A ciphertext
// that was changed on the way never throws: decapsulation returns an
// unrelated secret instead (implicit rejection), so the AEAD that uses it
// fails. ML-KEM rests on lattice problems that quantum computers are not
// known to solve, unlike RSA and elliptic-curve Diffie-Hellman.

import 'dart:typed_data';

import 'package:cipherlib/cipherlib.dart';
import 'package:convertlib/convertlib.dart';
import 'package:hashlib/random.dart';

import '../args.dart';
import '../formats.dart';
import '../snippet.dart';

/// The ML-KEM parameter sets: level -> (encapsulation key, decapsulation
/// key, ciphertext) sizes in bytes, FIPS 203 table 3.
const mlkemSizes = {
  512: (ek: 800, dk: 1632, ct: 768),
  768: (ek: 1184, dk: 2400, ct: 1088),
  1024: (ek: 1568, dk: 3168, ct: 1568),
};

/// The ways to run `mlkem`.
const mlkemModes = ['exchange', 'keygen', 'encaps', 'decaps'];

const _seedSize = 64;

MLKEM _kem(int level) => switch (level) {
      512 => MLKEM.kem512(),
      768 => MLKEM.kem768(),
      _ => MLKEM.kem1024(),
    };

/// `mlkem`: one full exchange step by step (`exchange`, the default), or
/// one step on its own: `keygen`, `encaps` or `decaps`.
Map<String, Object?> mlkem(Args a) {
  final mode = a.choice('mode', 'exchange');
  final out = a.format('outputFormat', 'hex');
  switch (mode) {
    case 'exchange':
      return _exchange(a, out);
    case 'keygen':
      return _keygen(a, out);
    case 'encaps':
      return _encaps(a, out);
    case 'decaps':
      return _decaps(a, out);
  }
  throw ToolError('Unknown mode "$mode". Choose one of: '
      '${mlkemModes.join(', ')}.');
}

int _level(Args a) {
  final level = a.integer('level', 768, min: 512, max: 1024);
  if (!mlkemSizes.containsKey(level)) {
    throw const ToolError('Pick ML-KEM-512, ML-KEM-768 or ML-KEM-1024.');
  }
  return level;
}

/// The seed at `seed`, checked, or null when none is given.
Uint8List? _seed(Args a) {
  if (!a.has('seed')) return null;
  final seed = a.bytes('seed', 'seedFormat', fallback: 'hex');
  if (seed.length != _seedSize) {
    throw ToolError('The seed must be 64 bytes (128 hex digits): d and z of '
        'FIPS 203. This one is ${seed.length} bytes.');
  }
  return seed;
}

/// Bytes at [key], whose length names the parameter set: returns them with
/// the level they fit.
(Uint8List, int) _sized(Args a, String key, String what,
    int Function(({int ek, int dk, int ct}) s) size) {
  if (!a.has(key)) throw ToolError('Enter the $what.');
  final bytes = a.bytes(key, '${key}Format', fallback: 'hex');
  for (final e in mlkemSizes.entries) {
    if (size(e.value) == bytes.length) return (bytes, e.key);
  }
  final sizes = [
    for (final e in mlkemSizes.entries) '${size(e.value)} (ML-KEM-${e.key})'
  ];
  final last = sizes.removeLast();
  throw ToolError('The $what is ${bytes.length} bytes. It must be '
      '${sizes.join(', ')} or $last.');
}

/// Dart for the bytes the user gave at [key]: written out when short, read
/// from [file] (hex text) when it would drown the program.
String _bytesExpr(Snippet s, Args a, String key, String file) {
  final text = a.str(key);
  final format = a.format('${key}Format', 'hex');
  if (text.length <= longData) return bytesExpr(s, text, format);
  s.use('dart:io');
  final read = "File('$file').readAsStringSync().trim()";
  return format == 'hex' || format == 'hexUpper'
      ? 'fromHex($read)'
      : 'Codecs.$format.decode($read)';
}

Map<String, Object?> _sizes(int level) {
  final z = mlkemSizes[level]!;
  return {
    'seed': _seedSize,
    'encapsulationKey': z.ek,
    'decapsulationKey': z.dk,
    'ciphertext': z.ct,
    'sharedSecret': 32,
  };
}

/// `keygen`: a key pair from a seed, random when none is given.
Map<String, Object?> _keygen(Args a, String out) {
  final level = _level(a);
  final given = _seed(a);
  final seed = given ?? randomBytes(_seedSize);
  final keys = _kem(level).keygen(seed: seed);
  final s = Snippet()..use('cipherlib');
  s.add('final kem = MLKEM.kem$level();');
  _seedLines(s, given);
  s.add('final keys = kem.keygen(seed: seed);');
  s.add('print(${formatExpr('keys.encapsulationKey', out)}); // share this');
  s.add('print(${formatExpr('keys.decapsulationKey', out)}); // keep this');
  return {
    'name': 'ML-KEM-$level',
    'level': level,
    'seed': encodeFormat(seed, out),
    'encapsulationKey': encodeFormat(keys.encapsulationKey, out),
    'decapsulationKey': encodeFormat(keys.decapsulationKey, out),
    'sizes': _sizes(level),
    'dart': '$s',
  };
}

void _seedLines(Snippet s, Uint8List? given) {
  if (given == null) {
    s.use('cipherlib/random');
    s.note('d and z of FIPS 203: store these 64 bytes, not the key pair');
    s.add('final seed = randomBytes(64);');
  } else {
    s.add('final seed = fromHex(${lit(toHex(given))});');
  }
}

/// `encaps`: Bob's step, from Alice's encapsulation key.
Map<String, Object?> _encaps(Args a, String out) {
  final (ek, level) =
      _sized(a, 'encapsulationKey', 'encapsulation key', (z) => z.ek);
  final bob = _kem(level).encaps(ek);
  final s = Snippet()..use('cipherlib');
  s.add('final kem = MLKEM.kem$level();');
  s.add('final ek = ${_bytesExpr(s, a, 'encapsulationKey', 'ek.hex')};');
  s.add('final bob = kem.encaps(ek);');
  s.add('print(${formatExpr('bob.cipherText', out)}); // send to Alice');
  s.add('print(${digestExpr('bob.sharedSecret', out)}); // the secret');
  return {
    'name': 'ML-KEM-$level',
    'level': level,
    'ciphertext': encodeFormat(bob.cipherText, out),
    'sharedSecret': encodeFormat(bob.sharedSecret.bytes, out),
    'sizes': _sizes(level),
    'dart': '$s',
  };
}

/// `decaps`: Alice's step, from her decapsulation key (or the seed it
/// comes from) and Bob's ciphertext.
Map<String, Object?> _decaps(Args a, String out) {
  final (ct, level) = _sized(a, 'ciphertext', 'ciphertext', (z) => z.ct);
  final kem = _kem(level);
  final seed = _seed(a);
  final s = Snippet()..use('cipherlib');
  s.add('final kem = MLKEM.kem$level();');
  final Uint8List dk;
  if (seed != null) {
    dk = kem.keygen(seed: seed).decapsulationKey;
    s.add('final dk = kem.keygen(seed: fromHex(${lit(toHex(seed))}))'
        '.decapsulationKey;');
  } else {
    final (key, keyLevel) =
        _sized(a, 'decapsulationKey', 'decapsulation key', (z) => z.dk);
    if (keyLevel != level) {
      throw ToolError('The decapsulation key is for ML-KEM-$keyLevel, but '
          'the ciphertext is for ML-KEM-$level.');
    }
    dk = key;
    s.add('final dk = ${_bytesExpr(s, a, 'decapsulationKey', 'dk.hex')};');
  }
  final secret = kem.decaps(dk, ct);
  s.add('final ct = ${_bytesExpr(s, a, 'ciphertext', 'ct.hex')};');
  s.note('A ciphertext for another key gives an unrelated secret, '
      'never an error');
  s.add('final secret = kem.decaps(dk, ct);');
  s.add('print(${digestExpr('secret', out)});');
  return {
    'name': 'ML-KEM-$level',
    'level': level,
    'sharedSecret': encodeFormat(secret.bytes, out),
    'sizes': _sizes(level),
    'dart': '$s',
  };
}

/// `exchange`: the three steps, then the secret at work. With `message`,
/// Bob seals it under the secret with XChaCha20-Poly1305 and Alice opens
/// it. With `tamper`, one bit of the ciphertext flips on the way, and
/// Alice gets an unrelated secret.
Map<String, Object?> _exchange(Args a, String out) {
  final level = _level(a);
  final kem = _kem(level);
  final given = _seed(a);
  final seed = given ?? randomBytes(_seedSize);
  final tamper = a.flag('tamper');
  final message = a.opt('message');

  final alice = kem.keygen(seed: seed);
  final bob = kem.encaps(alice.encapsulationKey);
  final received = Uint8List.fromList(bob.cipherText);
  if (tamper) received[0] ^= 1;
  final shared = kem.decaps(alice.decapsulationKey, received);
  final match = shared.isEqual(bob.sharedSecret);

  final s = Snippet()..use('cipherlib');
  s.add('final kem = MLKEM.kem$level();');
  s.gap();
  s.note('1. Alice makes a key pair and sends the encapsulation key');
  _seedLines(s, given);
  s.add('final alice = kem.keygen(seed: seed);');
  s.gap();
  s.note('2. Bob encapsulates: a shared secret, and a ciphertext for Alice');
  s.add('final bob = kem.encaps(alice.encapsulationKey);');
  s.add('final ct = bob.cipherText;');
  if (tamper) s.add('ct[0] ^= 1; // one bit changes on the way');
  s.gap();
  s.note('3. Alice decapsulates the ciphertext: the same secret');
  s.add('final secret = kem.decaps(alice.decapsulationKey, ct);');
  s.add('print(secret.isEqual(bob.sharedSecret)); '
      '// ${match ? 'true' : 'false'}, compared in constant time');

  Map<String, Object?>? sealed;
  if (message != null && message.isNotEmpty) {
    final box = XChaCha20Poly1305(bob.sharedSecret.bytes);
    final bytes = box.seal(toUtf8(message));
    box.dispose();
    final open = XChaCha20Poly1305(shared.bytes);
    String? opened;
    try {
      opened = fromUtf8(open.open(bytes));
    } on AuthenticationException {
      opened = null;
    } finally {
      open.dispose();
    }
    sealed = {
      'algorithm': 'XChaCha20-Poly1305',
      'sealed': toBase64(bytes),
      'opened': opened,
    };
    s.gap();
    s.note('4. The secret keys an AEAD: Bob seals, Alice opens');
    s.add('final sealed = XChaCha20Poly1305(bob.sharedSecret.bytes)'
        '.seal(toUtf8(${lit(message)}));');
    if (tamper) {
      s.add('try {');
      s.add('  print(fromUtf8(XChaCha20Poly1305(secret.bytes).open(sealed)));');
      s.add('} on AuthenticationException {');
      s.add("  print('refused: the secrets differ');");
      s.add('}');
    } else {
      s.add('print(fromUtf8(XChaCha20Poly1305(secret.bytes).open(sealed)));');
    }
  }

  return {
    'name': 'ML-KEM-$level',
    'level': level,
    'seed': encodeFormat(seed, out),
    'encapsulationKey': encodeFormat(alice.encapsulationKey, out),
    'decapsulationKey': encodeFormat(alice.decapsulationKey, out),
    'ciphertext': encodeFormat(received, out),
    'bobSecret': encodeFormat(bob.sharedSecret.bytes, out),
    'aliceSecret': encodeFormat(shared.bytes, out),
    'match': match,
    if (tamper) 'tampered': true,
    if (sealed != null) 'message': sealed,
    'sizes': _sizes(level),
    // 0.1 fields, kept for scripts.
    'encapsulationKeySize': alice.encapsulationKey.length,
    'decapsulationKeySize': alice.decapsulationKey.length,
    'ciphertextSize': received.length,
    'dart': '$s',
  };
}

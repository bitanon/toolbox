// Copyright (c) 2026, Sudipto Chandra
// All rights reserved. Check LICENSE file for details.

// cipherlib: ML-KEM (FIPS 203), post-quantum key agreement, its hybrids
// with an elliptic curve, and FrodoKEM.
//
// A key encapsulation mechanism lets two parties agree on a secret over an
// open channel:
//
// 1. Alice makes a key pair and publishes the encapsulation key. The key
//    pair comes from a seed, the compact way to store it: 64 bytes (d and z
//    of FIPS 203), or 32 for a hybrid.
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
//
// A hybrid runs ML-KEM and a curve side by side and mixes both secrets, so
// it stays safe while either holds: X-Wing is ML-KEM-768 with X25519, and
// MLKEM1024-P384 is ML-KEM-1024 with ECDH on P-384.
//
// FrodoKEM (ISO/IEC 18033-2) is the cautious choice among lattices: its
// problem has no ring structure that an attack could use, at the price of
// keys and ciphertexts of 10 to 22 kilobytes. Its secret is 16, 24 or 32
// bytes, so HKDF makes the key of the AEAD from a shorter one.

import 'dart:typed_data';

import 'package:cipherlib/cipherlib.dart';
import 'package:convertlib/convertlib.dart';
import 'package:hashlib/hashlib.dart';

import '../args.dart';
import '../formats.dart';
import '../snippet.dart';
import 'keys.dart';

/// One KEM the Toolbox offers. `level` is the number of an ML-KEM
/// parameter set, null for the others; `family` groups the KEMs in a menu,
/// and `dart` declares it in a program.
typedef KemScheme = ({KEMBase kem, String family, int? level, String dart});

/// Every KEM, by id. Order is display order.
final Map<String, KemScheme> kemSchemes = {
  for (final (level, kem) in [
    (512, MLKEM.kem512()),
    (768, MLKEM.kem768()),
    (1024, MLKEM.kem1024()),
  ])
    'ml-kem-$level': (
      kem: kem,
      family: 'ML-KEM',
      level: level,
      dart: 'final kem = MLKEM.kem$level()'
    ),
  'x-wing': (
    kem: const XWing(),
    family: 'Hybrid',
    level: null,
    dart: 'const kem = XWing()'
  ),
  'mlkem1024-p384': (
    kem: const MLKEM1024P384(),
    family: 'Hybrid',
    level: null,
    dart: 'const kem = MLKEM1024P384()'
  ),
  for (final (set, kem) in [
    ('aes640', FrodoKEM.aes640()),
    ('shake640', FrodoKEM.shake640()),
    ('aes976', FrodoKEM.aes976()),
    ('shake976', FrodoKEM.shake976()),
    ('aes1344', FrodoKEM.aes1344()),
    ('shake1344', FrodoKEM.shake1344()),
  ])
    kem.name.toLowerCase(): (
      kem: kem,
      family: 'FrodoKEM',
      level: null,
      dart: 'final kem = FrodoKEM.$set()'
    ),
};

/// The ways to run `mlkem`.
const mlkemModes = ['exchange', 'keygen', 'encaps', 'decaps'];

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

/// The KEM named at `algorithm`, or by `level`, the number of an ML-KEM
/// parameter set.
KemScheme _scheme(Args a) {
  if (a.has('algorithm')) {
    final id = a.choice('algorithm', '');
    return kemSchemes[id] ??
        (throw ToolError('Unknown algorithm "$id". Choose one of: '
            '${kemSchemes.keys.join(', ')}.'));
  }
  final level = a.integer('level', 768, min: 512, max: 1024);
  return kemSchemes['ml-kem-$level'] ??
      (throw const ToolError('Pick ML-KEM-512, ML-KEM-768 or ML-KEM-1024.'));
}

/// Bytes at [key], whose length names the KEM: returns them with the one
/// they fit. The AES and SHAKE sets of FrodoKEM have the same sizes, and
/// `algorithm` tells those apart.
(Uint8List, KemScheme) _sized(
    Args a, String key, String what, int Function(KEMBase kem) size) {
  if (!a.has(key)) throw ToolError('Enter the $what.');
  final bytes = a.bytes(key, '${key}Format', fallback: 'hex');
  final fits = {
    for (final MapEntry(key: id, value: s) in kemSchemes.entries)
      if (size(s.kem) == bytes.length) id: s
  };
  if (fits.isEmpty) {
    final names = <int, List<String>>{};
    for (final s in kemSchemes.values) {
      (names[size(s.kem)] ??= []).add(s.kem.name);
    }
    throw ToolError('The $what is ${bytes.length} bytes. It must be '
        '${orList([
          for (final e in names.entries) '${e.key} (${e.value.join(', ')})'
        ])}.');
  }
  if (fits.values.first.family != 'FrodoKEM') return (bytes, fits.values.first);
  final named = fits[a.choice('algorithm', '')] ??
      (throw ToolError('A $what of ${bytes.length} bytes fits two KEMs. Set '
          'the algorithm to ${orList([...fits.keys])}.'));
  return (bytes, named);
}

/// What every answer says about the KEM: its name, the ML-KEM level when it
/// has one, and the sizes.
Map<String, Object?> _about(KemScheme s) => {
      'name': s.kem.name,
      if (s.level != null) 'level': s.level,
      'sizes': {
        'seed': s.kem.seedSize,
        'encapsulationKey': s.kem.encapsulationKeySize,
        'decapsulationKey': s.kem.decapsulationKeySize,
        'ciphertext': s.kem.cipherTextSize,
        'sharedSecret': s.kem.sharedSecretSize,
      },
    };

/// `keygen`: a key pair from a seed, random when none is given.
Map<String, Object?> _keygen(Args a, String out) {
  final scheme = _scheme(a);
  final kem = scheme.kem;
  final given = seedBytes(a, kem.name, kem.seedSize);
  final seed = seedOrRandom(given, kem.seedSize);
  final keys = kem.keygen(seed: seed);
  final s = Snippet()..use('cipherlib');
  s.add('${scheme.dart};');
  seedLine(s, given, kem.seedSize);
  s.add('final keys = kem.keygen(seed: seed);');
  s.add('print(${formatExpr('keys.encapsulationKey', out)}); // share this');
  s.add('print(${formatExpr('keys.decapsulationKey', out)}); // keep this');
  return {
    ..._about(scheme),
    'seed': encodeFormat(seed, out),
    'encapsulationKey': encodeFormat(keys.encapsulationKey, out),
    'decapsulationKey': encodeFormat(keys.decapsulationKey, out),
    'dart': '$s',
  };
}

/// `encaps`: Bob's step, from Alice's encapsulation key.
Map<String, Object?> _encaps(Args a, String out) {
  final (ek, scheme) = _sized(a, 'encapsulationKey', 'encapsulation key',
      (k) => k.encapsulationKeySize);
  final bob = scheme.kem.encaps(ek);
  final s = Snippet()..use('cipherlib');
  s.add('${scheme.dart};');
  s.add('final ek = ${keyExpr(s, a, 'encapsulationKey', 'ek.hex')};');
  s.add('final bob = kem.encaps(ek);');
  s.add('print(${formatExpr('bob.cipherText', out)}); // send to Alice');
  s.add('print(${digestExpr('bob.sharedSecret', out)}); // the secret');
  return {
    ..._about(scheme),
    'ciphertext': encodeFormat(bob.cipherText, out),
    'sharedSecret': encodeFormat(bob.sharedSecret.bytes, out),
    'dart': '$s',
  };
}

/// `decaps`: Alice's step, from her decapsulation key (or the seed it
/// comes from) and Bob's ciphertext.
Map<String, Object?> _decaps(Args a, String out) {
  final (ct, scheme) =
      _sized(a, 'ciphertext', 'ciphertext', (k) => k.cipherTextSize);
  final kem = scheme.kem;
  final seed = seedBytes(a, kem.name, kem.seedSize);
  final s = Snippet()..use('cipherlib');
  s.add('${scheme.dart};');
  final Uint8List dk;
  if (seed != null) {
    dk = kem.keygen(seed: seed).decapsulationKey;
    s.add('final dk = kem.keygen(seed: fromHex(${lit(toHex(seed))}))'
        '.decapsulationKey;');
  } else {
    final (key, owner) = _sized(a, 'decapsulationKey', 'decapsulation key',
        (k) => k.decapsulationKeySize);
    // The two hybrids have keys of one size: their ciphertexts tell them
    // apart.
    if (key.length != kem.decapsulationKeySize) {
      throw ToolError('The decapsulation key is for ${owner.kem.name}, but '
          'the ciphertext is for ${kem.name}.');
    }
    dk = key;
    s.add('final dk = ${keyExpr(s, a, 'decapsulationKey', 'dk.hex')};');
  }
  final secret = kem.decaps(dk, ct);
  s.add('final ct = ${keyExpr(s, a, 'ciphertext', 'ct.hex')};');
  s.note('A ciphertext for another key gives an unrelated secret, '
      'never an error');
  s.add('final secret = kem.decaps(dk, ct);');
  s.add('print(${digestExpr('secret', out)});');
  return {
    ..._about(scheme),
    'sharedSecret': encodeFormat(secret.bytes, out),
    'dart': '$s',
  };
}

/// The key of an AEAD from a shared [secret]: the secret itself when it is 32
/// bytes, or what HKDF makes of a shorter one.
Uint8List _aeadKey(HashDigest secret) =>
    secret.length == 32 ? secret.bytes : hkdf(secret.bytes).bytes;

/// `exchange`: the three steps, then the secret at work. With `message`,
/// Bob seals it under the secret with XChaCha20-Poly1305 and Alice opens
/// it. With `tamper`, one bit of the ciphertext flips on the way, and
/// Alice gets an unrelated secret.
Map<String, Object?> _exchange(Args a, String out) {
  final scheme = _scheme(a);
  final kem = scheme.kem;
  final given = seedBytes(a, kem.name, kem.seedSize);
  final seed = seedOrRandom(given, kem.seedSize);
  final tamper = a.flag('tamper');
  final message = a.opt('message');

  final alice = kem.keygen(seed: seed);
  final bob = kem.encaps(alice.encapsulationKey);
  final received = Uint8List.fromList(bob.cipherText);
  if (tamper) received[0] ^= 1;
  final shared = kem.decaps(alice.decapsulationKey, received);
  final match = shared.isEqual(bob.sharedSecret);

  final s = Snippet()..use('cipherlib');
  s.add('${scheme.dart};');
  s.gap();
  s.note('1. Alice makes a key pair and sends the encapsulation key');
  seedLine(s, given, kem.seedSize);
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
    sealed = sealWith(_aeadKey(bob.sharedSecret), _aeadKey(shared), message);
    s.gap();
    var bobKey = 'bob.sharedSecret.bytes', aliceKey = 'secret.bytes';
    if (kem.sharedSecretSize == 32) {
      s.note('4. The secret keys an AEAD: Bob seals, Alice opens');
    } else {
      s.use('hashlib');
      s.note('4. HKDF makes a 32-byte key for an AEAD: Bob seals, Alice opens');
      s.add('final bobKey = hkdf($bobKey).bytes;');
      s.add('final aliceKey = hkdf($aliceKey).bytes;');
      (bobKey, aliceKey) = ('bobKey', 'aliceKey');
    }
    s.add('final sealed = XChaCha20Poly1305($bobKey)'
        '.seal(toUtf8(${lit(message)}));');
    if (tamper) {
      s.add('try {');
      s.add('  print(fromUtf8(XChaCha20Poly1305($aliceKey).open(sealed)));');
      s.add('} on AuthenticationException {');
      s.add("  print('refused: the secrets differ');");
      s.add('}');
    } else {
      s.add('print(fromUtf8(XChaCha20Poly1305($aliceKey).open(sealed)));');
    }
  }

  return {
    ..._about(scheme),
    'seed': encodeFormat(seed, out),
    'encapsulationKey': encodeFormat(alice.encapsulationKey, out),
    'decapsulationKey': encodeFormat(alice.decapsulationKey, out),
    'ciphertext': encodeFormat(received, out),
    'bobSecret': encodeFormat(bob.sharedSecret.bytes, out),
    'aliceSecret': encodeFormat(shared.bytes, out),
    'match': match,
    if (tamper) 'tampered': true,
    if (sealed != null) 'message': sealed,
    // 0.1 fields, kept for scripts.
    'encapsulationKeySize': alice.encapsulationKey.length,
    'decapsulationKeySize': alice.decapsulationKey.length,
    'ciphertextSize': received.length,
    'dart': '$s',
  };
}

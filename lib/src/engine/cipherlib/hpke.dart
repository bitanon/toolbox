// Copyright (c) 2026, Sudipto Chandra
// All rights reserved. Check LICENSE file for details.

// cipherlib: HPKE (RFC 9180), encryption to a public key.
//
// Anyone who has Bob's public key can seal a message that only Bob opens.
// Hybrid means two steps in one: a Diffie-Hellman exchange with a key pair
// made for this message gives a secret, and an AEAD under a key derived
// from it encrypts the data, of any length. What travels is `enc`, the
// public key of that pair, and the ciphertext.
//
// A suite names the three parts, and both sides use the same one. `info`
// ties a message to its use, and a wrong one opens nothing. HPKE does not
// say who sent a message; with a pre-shared key (`psk` and its `pskId`), it
// shows that the sender holds that key. TLS Encrypted Client Hello and MLS
// are built on it.

import 'dart:typed_data';

import 'package:cipherlib/cipherlib.dart';
import 'package:convertlib/convertlib.dart';

import '../args.dart';
import '../formats.dart';
import '../snippet.dart';
import 'keys.dart';

/// The KEMs of a suite, by id, with their names.
const hpkeKems = {
  'x25519': (HPKEKEM.x25519, 'X25519'),
  'p256': (HPKEKEM.p256, 'P-256'),
  'p384': (HPKEKEM.p384, 'P-384'),
  'p521': (HPKEKEM.p521, 'P-521'),
};

/// The KDFs of a suite, by id, with their names.
const hpkeKdfs = {
  'sha256': (HPKEKDF.sha256, 'HKDF-SHA-256'),
  'sha384': (HPKEKDF.sha384, 'HKDF-SHA-384'),
  'sha512': (HPKEKDF.sha512, 'HKDF-SHA-512'),
};

/// The AEADs of a suite, by id, with their names.
const hpkeAeads = {
  'chacha20-poly1305': (HPKEAEAD.chacha20poly1305, 'ChaCha20-Poly1305'),
  'aes-128-gcm': (HPKEAEAD.aes128gcm, 'AES-128-GCM'),
  'aes-256-gcm': (HPKEAEAD.aes256gcm, 'AES-256-GCM'),
};

/// The ways to run `hpke`.
const hpkeModes = ['exchange', 'keygen', 'seal', 'open'];

/// `hpke`: Bob's key pair, a message sealed to it and opened again
/// (`exchange`, the default), or one step on its own: `keygen`, `seal` or
/// `open`.
Map<String, Object?> hpkeOp(Args a) {
  final mode = a.choice('mode', 'exchange');
  final suite = _suite(a);
  final out = a.format('outputFormat', 'hex');
  final s = Snippet()..use('cipherlib');
  s.add('const hpke = HPKE(');
  s.add('  kem: ${suite.kem},');
  s.add('  kdf: ${suite.kdf},');
  s.add('  aead: ${suite.aead},');
  s.add(');');
  return switch (mode) {
    'exchange' => _exchange(a, suite, out, s),
    'keygen' => _keygen(a, suite, out, s),
    'seal' => _seal(a, suite, out, s),
    'open' => _open(a, suite, s),
    _ => throw ToolError('Unknown mode "$mode". Choose one of: '
        '${hpkeModes.join(', ')}.'),
  };
}

HPKE _suite(Args a) {
  T pick<T>(String key, String fallback, Map<String, (T, String)> from) {
    final id = a.choice(key, fallback);
    return (from[id] ??
            (throw ToolError('Unknown $key "$id". Choose one of: '
                '${from.keys.join(', ')}.')))
        .$1;
  }

  return HPKE(
    kem: pick('kem', 'x25519', hpkeKems),
    kdf: pick('kdf', 'sha256', hpkeKdfs),
    aead: pick('aead', 'chacha20-poly1305', hpkeAeads),
  );
}

/// What both sides know besides the keys, and the arguments that pass it.
typedef _Shared = ({
  Uint8List? info,
  Uint8List? aad,
  Uint8List? psk,
  Uint8List? pskId,
  String dart,
});

_Shared _shared(Args a, Snippet s) {
  final args = StringBuffer();
  Uint8List? read(String key, String fallback) {
    if ((a.opt(key) ?? '').isEmpty) return null;
    final format = a.format('${key}Format', fallback);
    final bytes = a.bytes(key, '${key}Format', fallback: fallback);
    s.add('final $key = ${bytesExpr(s, a.str(key), format)};');
    args.write(', $key: $key');
    return bytes;
  }

  final info = read('info', 'text');
  final aad = read('aad', 'text');
  final psk = read('psk', 'hex');
  final pskId = read('pskId', 'text');
  if ((psk == null) != (pskId == null)) {
    throw const ToolError('A pre-shared key goes with its id: enter both, or '
        'neither.');
  }
  if (psk != null && psk.length < 32) {
    throw ToolError('The pre-shared key must be at least 32 random bytes. '
        'This one is ${psk.length} bytes.');
  }
  return (info: info, aad: aad, psk: psk, pskId: pskId, dart: '$args');
}

/// The seed at `seed`, of any length from that of a private key.
Uint8List? _seed(Args a, HPKE suite) {
  if (!a.has('seed')) return null;
  final seed = a.bytes('seed', 'seedFormat', fallback: 'hex');
  if (seed.length < suite.privateKeySize) {
    throw ToolError('The seed must be at least ${suite.privateKeySize} '
        'bytes. This one is ${seed.length} bytes.');
  }
  return seed;
}

/// `keygen`: Bob's key pair, from a seed, random when none is given.
Map<String, Object?> _keygen(Args a, HPKE suite, String out, Snippet s) {
  final given = _seed(a, suite);
  final seed = seedOrRandom(given, suite.privateKeySize);
  final keys = suite.keygen(seed: seed);
  seedLine(s, given, suite.privateKeySize);
  s.add('final keys = hpke.keygen(seed: seed);');
  s.add('print(${formatExpr('keys.publicKey', out)}); // publish this');
  s.add('print(${formatExpr('keys.privateKey', out)}); // keep this');
  return {
    'name': suite.name,
    'seed': encodeFormat(seed, out),
    'privateKey': encodeFormat(keys.privateKey, out),
    'publicKey': encodeFormat(keys.publicKey, out),
    'dart': '$s',
  };
}

HPKESealed _sealTo(
    HPKE suite, List<int> publicKey, List<int> message, _Shared shared) {
  try {
    return suite.seal(publicKey, message,
        info: shared.info,
        aad: shared.aad,
        psk: shared.psk,
        pskId: shared.pskId);
  } on ArgumentError catch (e) {
    throw ToolError('The public key is not valid: ${e.message}.');
  }
}

/// `seal`: Alice's step, from Bob's public key.
Map<String, Object?> _seal(Args a, HPKE suite, String out, Snippet s) {
  final publicKey =
      keyBytes(a, 'publicKey', 'public key', [suite.publicKeySize]);
  s.add('final publicKey = ${keyExpr(s, a, 'publicKey', 'pk.hex')};');
  final format = a.format('messageFormat', 'text');
  final message = a.bytes('message', 'messageFormat');
  s.add('final message = ${bytesExpr(s, a.str('message'), format)};');
  final shared = _shared(a, s);
  final sealed = _sealTo(suite, publicKey, message, shared);
  s.add('final sealed = hpke.seal(publicKey, message${shared.dart});');
  s.note('Send both. They are new each time');
  s.add('print(${formatExpr('sealed.enc', out)});');
  s.add('print(${formatExpr('sealed.cipherText', out)});');
  return {
    'name': suite.name,
    'enc': encodeFormat(sealed.enc, out),
    'ciphertext': encodeFormat(sealed.cipherText, out),
    'dart': '$s',
  };
}

/// `open`: Bob's step, from his private key and what Alice sent.
Map<String, Object?> _open(Args a, HPKE suite, Snippet s) {
  final privateKey =
      keyBytes(a, 'privateKey', 'private key', [suite.privateKeySize]);
  final enc = keyBytes(a, 'enc', 'encapsulated key', [suite.encSize]);
  if (!a.has('ciphertext')) throw const ToolError('Enter the ciphertext.');
  final cipher = a.bytes('ciphertext', 'ciphertextFormat', fallback: 'hex');
  s.add('final privateKey = ${keyExpr(s, a, 'privateKey', 'sk.hex')};');
  s.add('final enc = ${keyExpr(s, a, 'enc', 'enc.hex')};');
  s.add('final sealed = ${keyExpr(s, a, 'ciphertext', 'ct.hex')};');
  final shared = _shared(a, s);
  final Uint8List plain;
  try {
    plain = suite.open(enc, privateKey, cipher,
        info: shared.info,
        aad: shared.aad,
        psk: shared.psk,
        pskId: shared.pskId);
  } on AuthenticationException {
    throw const ToolError('Nothing was opened. The message was changed, or '
        'it was sealed to another key, or with another suite, info, '
        'associated data or pre-shared key.');
  } on ArgumentError catch (e) {
    throw ToolError('A key is not valid: ${e.message}.');
  }
  final text = utf8OrNull(plain);
  s.add('final message = hpke.open(enc, privateKey, sealed${shared.dart});');
  s.add('print(${formatExpr('message', text == null ? 'hex' : 'text')});');
  return {'name': suite.name, 'text': text, 'hex': toHex(plain), 'dart': '$s'};
}

/// `exchange`: Bob makes a key pair, Alice seals a message to it, and Bob
/// opens the message.
Map<String, Object?> _exchange(Args a, HPKE suite, String out, Snippet s) {
  final given = _seed(a, suite);
  final format = a.format('messageFormat', 'text');
  final text = a.str('message').isEmpty ? 'hello Bob' : a.str('message');
  final message = decodeFormat(text, format);
  s.gap();
  s.note('1. Bob makes a key pair and publishes the public key');
  if (given != null) seedLine(s, given, given.length);
  s.add('final bob = hpke.keygen(${given == null ? '' : 'seed: seed'});');
  s.gap();
  s.note('2. Alice seals a message to it, and sends enc and the ciphertext');
  s.add('final message = ${bytesExpr(s, text, format)};');
  final shared = _shared(a, s);
  final bob = suite.keygen(seed: given);
  final sealed = _sealTo(suite, bob.publicKey, message, shared);
  final opened = suite.open(sealed.enc, bob.privateKey, sealed.cipherText,
      info: shared.info, aad: shared.aad, psk: shared.psk, pskId: shared.pskId);
  s.add('final sealed = hpke.seal(bob.publicKey, message${shared.dart});');
  s.gap();
  s.note('3. Bob opens it with his private key');
  s.add('final opened = hpke.open(');
  s.add('  sealed.enc,');
  s.add('  bob.privateKey,');
  s.add('  sealed.cipherText,');
  for (final arg in shared.dart.split(', ').skip(1)) {
    s.add('  $arg,');
  }
  s.add(');');
  s.add('print(${formatExpr('opened', format)});');
  return {
    'name': suite.name,
    'privateKey': encodeFormat(bob.privateKey, out),
    'publicKey': encodeFormat(bob.publicKey, out),
    'enc': encodeFormat(sealed.enc, out),
    'ciphertext': encodeFormat(sealed.cipherText, out),
    'opened': encodeFormat(opened, format),
    'dart': '$s',
  };
}

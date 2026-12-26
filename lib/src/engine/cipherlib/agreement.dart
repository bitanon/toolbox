// Copyright (c) 2026, Sudipto Chandra
// All rights reserved. Check LICENSE file for details.

// cipherlib: Diffie-Hellman key agreement, on elliptic curves and in the
// numbers modulo a prime.
//
// Alice and Bob each make a key pair and send each other the public key.
// Each combines their own private key with the other's public key, and both
// get the same secret, which nobody who saw the public keys can compute:
//
// - X25519 (RFC 7748): 32-byte keys. TLS 1.3, SSH, Signal and WireGuard
//   use it.
// - ECDH (NIST SP 800-56A) on P-256, P-384 and P-521, for protocols that
//   ask for a NIST curve, and on secp256k1 and the Brainpool curves.
// - DH in the groups that TLS (RFC 7919, ffdhe) and SSH and IKE (RFC 3526,
//   modp) name: the original of 1976. Its public keys are as long as the
//   prime, 256 to 1024 bytes.
//
// The secret is a point or a number, not an even string of bits, so it goes
// through a KDF before it keys a cipher: HKDF here, over both public keys.
// Neither side learns who the other is: that takes a signature, or a public
// key known in advance. And a quantum computer could break all of them, so
// a secret that must last is better agreed with ML-KEM or a hybrid.

import 'dart:typed_data';

import 'package:cipherlib/cipherlib.dart';
import 'package:hashlib/hashlib.dart';

import '../args.dart';
import '../formats.dart';
import '../snippet.dart';
import 'keys.dart';

/// One key agreement the Toolbox offers. `privateKeys` and `publicKeys` are
/// the sizes a key may have, the one `keygen` makes first, and `family`
/// groups the agreements in a menu.
typedef AgreementScheme = ({
  String name,
  String family,
  List<int> privateKeys,
  List<int> publicKeys,
  int secret,
  int seed,
  KeyPair Function({List<int>? seed}) keygen,
  HashDigest Function(List<int> privateKey, List<int> publicKey) sharedSecret,
  String dart,
});

const _x25519 = X25519();

AgreementScheme _ecdh(String curve, ECDH ecdh, String dart) => (
      name: 'ECDH $curve',
      family: 'ECDH',
      privateKeys: [ecdh.privateKeySize],
      // A compressed point is taken too.
      publicKeys: [ecdh.publicKeySize, 1 + ecdh.privateKeySize],
      secret: ecdh.sharedSecretSize,
      seed: ecdh.seedSize,
      keygen: ecdh.keygen,
      sharedSecret: ecdh.sharedSecret,
      dart: 'ECDH.$dart()',
    );

AgreementScheme _dh(DH dh, String dart) => (
      name: 'DH $dart',
      family: 'DH',
      // A private key as long as the prime is taken too.
      privateKeys: [dh.privateKeySize, dh.publicKeySize],
      publicKeys: [dh.publicKeySize],
      secret: dh.sharedSecretSize,
      seed: dh.seedSize,
      keygen: dh.keygen,
      sharedSecret: dh.sharedSecret,
      dart: 'DH.$dart()',
    );

/// Every key agreement, by id. Order is display order.
final Map<String, AgreementScheme> agreementSchemes = {
  'x25519': (
    name: 'X25519',
    family: 'X25519',
    privateKeys: [_x25519.privateKeySize],
    publicKeys: [_x25519.publicKeySize],
    secret: _x25519.sharedSecretSize,
    seed: _x25519.privateKeySize,
    keygen: _x25519.keygen,
    sharedSecret: _x25519.sharedSecret,
    dart: 'X25519()',
  ),
  'ecdh-p256': _ecdh('P-256', const ECDH.p256(), 'p256'),
  'ecdh-p384': _ecdh('P-384', const ECDH.p384(), 'p384'),
  'ecdh-p521': _ecdh('P-521', const ECDH.p521(), 'p521'),
  'ecdh-secp256k1': _ecdh('secp256k1', const ECDH.secp256k1(), 'secp256k1'),
  'ecdh-brainpool-p256r1':
      _ecdh('brainpoolP256r1', const ECDH.brainpoolP256r1(), 'brainpoolP256r1'),
  'ecdh-brainpool-p384r1':
      _ecdh('brainpoolP384r1', const ECDH.brainpoolP384r1(), 'brainpoolP384r1'),
  'ecdh-brainpool-p512r1':
      _ecdh('brainpoolP512r1', const ECDH.brainpoolP512r1(), 'brainpoolP512r1'),
  'dh-ffdhe2048': _dh(const DH.ffdhe2048(), 'ffdhe2048'),
  'dh-ffdhe3072': _dh(const DH.ffdhe3072(), 'ffdhe3072'),
  'dh-ffdhe4096': _dh(const DH.ffdhe4096(), 'ffdhe4096'),
  'dh-ffdhe6144': _dh(const DH.ffdhe6144(), 'ffdhe6144'),
  'dh-ffdhe8192': _dh(const DH.ffdhe8192(), 'ffdhe8192'),
  'dh-modp2048': _dh(const DH.modp2048(), 'modp2048'),
  'dh-modp3072': _dh(const DH.modp3072(), 'modp3072'),
  'dh-modp4096': _dh(const DH.modp4096(), 'modp4096'),
  'dh-modp6144': _dh(const DH.modp6144(), 'modp6144'),
  'dh-modp8192': _dh(const DH.modp8192(), 'modp8192'),
};

extension on AgreementScheme {
  /// What the Dart programs call it.
  String get variable => family == 'DH' ? 'group' : 'curve';
}

/// The ways to run `keyAgreement`.
const agreementModes = ['exchange', 'keygen', 'shared'];

/// `keyAgreement`: one full exchange step by step (`exchange`, the
/// default), or one step on its own: `keygen` or `shared`.
Map<String, Object?> keyAgreement(Args a) {
  final id = a.choice('algorithm', 'x25519');
  final alg = agreementSchemes[id] ??
      (throw ToolError('Unknown algorithm "$id". Choose one of: '
          '${agreementSchemes.keys.join(', ')}.'));
  final mode = a.choice('mode', 'exchange');
  final out = a.format('outputFormat', 'hex');
  return switch (mode) {
    'exchange' => _exchange(a, alg, out),
    'keygen' => _keygen(a, alg, out),
    'shared' => _shared(a, alg, out),
    _ => throw ToolError('Unknown mode "$mode". Choose one of: '
        '${agreementModes.join(', ')}.'),
  };
}

/// `keygen`: a key pair from a seed, random when none is given.
Map<String, Object?> _keygen(Args a, AgreementScheme alg, String out) {
  final given = seedBytes(a, alg.name, alg.seed);
  final seed = seedOrRandom(given, alg.seed);
  final keys = alg.keygen(seed: seed);
  final s = Snippet()..use('cipherlib');
  s.add('const ${alg.variable} = ${alg.dart};');
  seedLine(s, given, alg.seed);
  s.add('final keys = ${alg.variable}.keygen(seed: seed);');
  s.add('print(${formatExpr('keys.publicKey', out)}); // share this');
  s.add('print(${formatExpr('keys.privateKey', out)}); // keep this');
  return {
    'name': alg.name,
    'seed': encodeFormat(seed, out),
    'privateKey': encodeFormat(keys.privateKey, out),
    'publicKey': encodeFormat(keys.publicKey, out),
    'dart': '$s',
  };
}

/// `shared`: one side's step, from its private key and the other side's
/// public key.
Map<String, Object?> _shared(Args a, AgreementScheme alg, String out) {
  final privateKey =
      keyBytes(a, 'privateKey', '${alg.name} private key', alg.privateKeys);
  final publicKey =
      keyBytes(a, 'publicKey', '${alg.name} public key', alg.publicKeys);
  final HashDigest secret;
  try {
    secret = alg.sharedSecret(privateKey, publicKey);
  } on ArgumentError catch (e) {
    final which = e.name == 'privateKey' ? 'private' : 'public';
    throw ToolError('The $which key is not valid: ${e.message}.');
  }
  final s = Snippet()
    ..use('cipherlib')
    ..use('hashlib');
  s.add('const ${alg.variable} = ${alg.dart};');
  s.add('final mine = ${keyExpr(s, a, 'privateKey', 'sk.hex')};');
  s.add('final theirs = ${keyExpr(s, a, 'publicKey', 'pk.hex')};');
  s.add('final secret = ${alg.variable}.sharedSecret(mine, theirs);');
  s.add('print(${digestExpr('secret', out)});');
  s.gap();
  s.note('Never use it as a key directly: derive one');
  s.add("final key = hkdf(secret.bytes, info: toUtf8('my app v1'));");
  s.add('print(key.bytes.length); // 32');
  return {
    'name': alg.name,
    'sharedSecret': encodeFormat(secret.bytes, out),
    'note': 'Derive a key from the secret with HKDF before you use it.',
    'dart': '$s',
  };
}

/// `exchange`: both key pairs, both secrets, the key HKDF derives from
/// them, and with `message` that key at work: Alice seals it with
/// XChaCha20-Poly1305 and Bob opens it.
Map<String, Object?> _exchange(Args a, AgreementScheme alg, String out) {
  final message = a.opt('message');
  final alice = alg.keygen();
  final bob = alg.keygen();
  final atAlice = alg.sharedSecret(alice.privateKey, bob.publicKey);
  final atBob = alg.sharedSecret(bob.privateKey, alice.publicKey);
  final info = Uint8List.fromList([...alice.publicKey, ...bob.publicKey]);
  final aliceKey = hkdf(atAlice.bytes, info: info);
  final bobKey = hkdf(atBob.bytes, info: info);
  final match = aliceKey.isEqual(bobKey);

  final s = Snippet()
    ..use('cipherlib')
    ..use('hashlib');
  s.add('const ${alg.variable} = ${alg.dart};');
  s.gap();
  s.note('1. Each side makes a key pair and sends the public key');
  s.add('final alice = ${alg.variable}.keygen();');
  s.add('final bob = ${alg.variable}.keygen();');
  s.gap();
  s.note('2. Each combines their private key with the other public key');
  s.add(
      'final atAlice = ${alg.variable}.sharedSecret(alice.privateKey, bob.publicKey);');
  s.add(
      'final atBob = ${alg.variable}.sharedSecret(bob.privateKey, alice.publicKey);');
  s.gap();
  s.note('3. HKDF turns the secret into a key, over both public keys');
  s.add('final info = [...alice.publicKey, ...bob.publicKey];');
  s.add('final aliceKey = hkdf(atAlice.bytes, info: info);');
  s.add('final bobKey = hkdf(atBob.bytes, info: info);');
  s.add('print(aliceKey.isEqual(bobKey)); // true');

  Map<String, Object?>? sealed;
  if (message != null && message.isNotEmpty) {
    sealed = sealWith(aliceKey.bytes, bobKey.bytes, message);
    s.gap();
    s.note('4. The key works in an AEAD: Alice seals, Bob opens');
    s.add('final sealed = XChaCha20Poly1305(aliceKey.bytes)'
        '.seal(toUtf8(${lit(message)}));');
    s.add('print(fromUtf8(XChaCha20Poly1305(bobKey.bytes).open(sealed)));');
  }
  return {
    'name': alg.name,
    'alicePrivateKey': encodeFormat(alice.privateKey, out),
    'alicePublicKey': encodeFormat(alice.publicKey, out),
    'bobPrivateKey': encodeFormat(bob.privateKey, out),
    'bobPublicKey': encodeFormat(bob.publicKey, out),
    'aliceSecret': encodeFormat(atAlice.bytes, out),
    'bobSecret': encodeFormat(atBob.bytes, out),
    'key': encodeFormat(aliceKey.bytes, out),
    'match': match,
    if (sealed != null) 'message': sealed,
    'dart': '$s',
  };
}

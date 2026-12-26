// Copyright (c) 2026, Sudipto Chandra
// All rights reserved. Check LICENSE file for details.

// cipherlib: digital signatures.
//
// A signature shows that a message comes from the holder of a private key
// and has not changed since. Anyone with the public key can check it, and
// only the private key can make it, which is what a MAC cannot give: there,
// whoever can check a tag can also make one.
//
// - Ed25519 (RFC 8032): 32-byte keys, 64-byte signatures, and the same
//   signature each time. The one to start with.
// - ECDSA (FIPS 186-5): what certificates and tokens use. P-256, P-384 and
//   P-521 are the curves of `ES256`, `ES384` and `ES512`, secp256k1 is that
//   of Bitcoin and Ethereum, and the Brainpool curves (RFC 5639) are common
//   in European ID cards.
// - Schnorr (BIP 340): the signature of Bitcoin's Taproot.
// - ML-DSA (FIPS 204): the post-quantum signature, once called Dilithium.
//   Its keys and signatures are kilobytes, not bytes.
// - SLH-DSA (FIPS 205): post-quantum too, once called SPHINCS+. It rests on
//   a hash function alone, with tiny keys and large signatures. An `s` set
//   has the smaller ones, and an `f` set signs ten to twenty times faster.
//
// LMS, HSS, XMSS and XMSS^MT, the signatures of firmware updates, are here
// to verify only. Their private key is a state that must never sign twice,
// so signing belongs in hardware that keeps count.
//
// A context binds a signature to one use: it verifies only with the context
// it was made with, so a signature for a payment is not one for a login.

import 'dart:typed_data';

import 'package:cipherlib/cipherlib.dart';

import '../args.dart';
import '../formats.dart';
import '../snippet.dart';
import 'keys.dart';

/// One signature scheme the Toolbox offers.
///
/// `random` is the scheme as its standard signs; `repeatable` the one that
/// gives the same signature each time, or null when `random` does already.
/// `family` groups the schemes in a menu, and `dart` is the call that makes
/// it, up to its closing bracket.
typedef SignatureScheme = ({
  String name,
  String family,
  SignatureBase scheme,
  SignatureBase? repeatable,
  bool context,
  bool postQuantum,
  String dart,
});

/// Every signature scheme, by id. Order is display order.
const Map<String, SignatureScheme> signatureSchemes = {
  'ed25519': (
    name: 'Ed25519',
    family: 'Ed25519',
    scheme: Ed25519(),
    repeatable: null,
    context: true,
    postQuantum: false,
    dart: 'Ed25519('
  ),
  'ed25519ph': (
    name: 'Ed25519ph',
    family: 'Ed25519',
    scheme: Ed25519ph(),
    repeatable: null,
    context: true,
    postQuantum: false,
    dart: 'Ed25519ph('
  ),
  'ecdsa-p256': (
    name: 'ECDSA P-256',
    family: 'ECDSA',
    scheme: ECDSA.p256(),
    repeatable: ECDSA.p256(deterministic: true),
    context: false,
    postQuantum: false,
    dart: 'ECDSA.p256('
  ),
  'ecdsa-p256-der': (
    name: 'ECDSA P-256 (DER)',
    family: 'ECDSA',
    scheme: ECDSA.p256(der: true),
    repeatable: ECDSA.p256(der: true, deterministic: true),
    context: false,
    postQuantum: false,
    dart: 'ECDSA.p256(der: true'
  ),
  'ecdsa-p384': (
    name: 'ECDSA P-384',
    family: 'ECDSA',
    scheme: ECDSA.p384(),
    repeatable: ECDSA.p384(deterministic: true),
    context: false,
    postQuantum: false,
    dart: 'ECDSA.p384('
  ),
  'ecdsa-p384-der': (
    name: 'ECDSA P-384 (DER)',
    family: 'ECDSA',
    scheme: ECDSA.p384(der: true),
    repeatable: ECDSA.p384(der: true, deterministic: true),
    context: false,
    postQuantum: false,
    dart: 'ECDSA.p384(der: true'
  ),
  'ecdsa-p521': (
    name: 'ECDSA P-521',
    family: 'ECDSA',
    scheme: ECDSA.p521(),
    repeatable: ECDSA.p521(deterministic: true),
    context: false,
    postQuantum: false,
    dart: 'ECDSA.p521('
  ),
  'ecdsa-p521-der': (
    name: 'ECDSA P-521 (DER)',
    family: 'ECDSA',
    scheme: ECDSA.p521(der: true),
    repeatable: ECDSA.p521(der: true, deterministic: true),
    context: false,
    postQuantum: false,
    dart: 'ECDSA.p521(der: true'
  ),
  'ecdsa-secp256k1': (
    name: 'ECDSA secp256k1',
    family: 'ECDSA',
    scheme: ECDSA.secp256k1(),
    repeatable: ECDSA.secp256k1(deterministic: true),
    context: false,
    postQuantum: false,
    dart: 'ECDSA.secp256k1('
  ),
  'ecdsa-secp256k1-der': (
    name: 'ECDSA secp256k1 (DER)',
    family: 'ECDSA',
    scheme: ECDSA.secp256k1(der: true),
    repeatable: ECDSA.secp256k1(der: true, deterministic: true),
    context: false,
    postQuantum: false,
    dart: 'ECDSA.secp256k1(der: true'
  ),
  'ecdsa-brainpool-p256r1': (
    name: 'ECDSA brainpoolP256r1',
    family: 'ECDSA',
    scheme: ECDSA.brainpoolP256r1(),
    repeatable: ECDSA.brainpoolP256r1(deterministic: true),
    context: false,
    postQuantum: false,
    dart: 'ECDSA.brainpoolP256r1('
  ),
  'ecdsa-brainpool-p256r1-der': (
    name: 'ECDSA brainpoolP256r1 (DER)',
    family: 'ECDSA',
    scheme: ECDSA.brainpoolP256r1(der: true),
    repeatable: ECDSA.brainpoolP256r1(der: true, deterministic: true),
    context: false,
    postQuantum: false,
    dart: 'ECDSA.brainpoolP256r1(der: true'
  ),
  'ecdsa-brainpool-p384r1': (
    name: 'ECDSA brainpoolP384r1',
    family: 'ECDSA',
    scheme: ECDSA.brainpoolP384r1(),
    repeatable: ECDSA.brainpoolP384r1(deterministic: true),
    context: false,
    postQuantum: false,
    dart: 'ECDSA.brainpoolP384r1('
  ),
  'ecdsa-brainpool-p384r1-der': (
    name: 'ECDSA brainpoolP384r1 (DER)',
    family: 'ECDSA',
    scheme: ECDSA.brainpoolP384r1(der: true),
    repeatable: ECDSA.brainpoolP384r1(der: true, deterministic: true),
    context: false,
    postQuantum: false,
    dart: 'ECDSA.brainpoolP384r1(der: true'
  ),
  'ecdsa-brainpool-p512r1': (
    name: 'ECDSA brainpoolP512r1',
    family: 'ECDSA',
    scheme: ECDSA.brainpoolP512r1(),
    repeatable: ECDSA.brainpoolP512r1(deterministic: true),
    context: false,
    postQuantum: false,
    dart: 'ECDSA.brainpoolP512r1('
  ),
  'ecdsa-brainpool-p512r1-der': (
    name: 'ECDSA brainpoolP512r1 (DER)',
    family: 'ECDSA',
    scheme: ECDSA.brainpoolP512r1(der: true),
    repeatable: ECDSA.brainpoolP512r1(der: true, deterministic: true),
    context: false,
    postQuantum: false,
    dart: 'ECDSA.brainpoolP512r1(der: true'
  ),
  'schnorr': (
    name: 'Schnorr (BIP 340)',
    family: 'Schnorr',
    scheme: Schnorr(),
    repeatable: Schnorr(deterministic: true),
    context: false,
    postQuantum: false,
    dart: 'Schnorr('
  ),
  'ml-dsa-44': (
    name: 'ML-DSA-44',
    family: 'ML-DSA',
    scheme: MLDSA.dsa44(),
    repeatable: MLDSA.dsa44(deterministic: true),
    context: true,
    postQuantum: true,
    dart: 'MLDSA.dsa44('
  ),
  'ml-dsa-65': (
    name: 'ML-DSA-65',
    family: 'ML-DSA',
    scheme: MLDSA.dsa65(),
    repeatable: MLDSA.dsa65(deterministic: true),
    context: true,
    postQuantum: true,
    dart: 'MLDSA.dsa65('
  ),
  'ml-dsa-87': (
    name: 'ML-DSA-87',
    family: 'ML-DSA',
    scheme: MLDSA.dsa87(),
    repeatable: MLDSA.dsa87(deterministic: true),
    context: true,
    postQuantum: true,
    dart: 'MLDSA.dsa87('
  ),
  'slh-dsa-sha2-128s': (
    name: 'SLH-DSA-SHA2-128s',
    family: 'SLH-DSA',
    scheme: SLHDSA.sha2_128s(),
    repeatable: SLHDSA.sha2_128s(deterministic: true),
    context: true,
    postQuantum: true,
    dart: 'SLHDSA.sha2_128s('
  ),
  'slh-dsa-sha2-128f': (
    name: 'SLH-DSA-SHA2-128f',
    family: 'SLH-DSA',
    scheme: SLHDSA.sha2_128f(),
    repeatable: SLHDSA.sha2_128f(deterministic: true),
    context: true,
    postQuantum: true,
    dart: 'SLHDSA.sha2_128f('
  ),
  'slh-dsa-sha2-192s': (
    name: 'SLH-DSA-SHA2-192s',
    family: 'SLH-DSA',
    scheme: SLHDSA.sha2_192s(),
    repeatable: SLHDSA.sha2_192s(deterministic: true),
    context: true,
    postQuantum: true,
    dart: 'SLHDSA.sha2_192s('
  ),
  'slh-dsa-sha2-192f': (
    name: 'SLH-DSA-SHA2-192f',
    family: 'SLH-DSA',
    scheme: SLHDSA.sha2_192f(),
    repeatable: SLHDSA.sha2_192f(deterministic: true),
    context: true,
    postQuantum: true,
    dart: 'SLHDSA.sha2_192f('
  ),
  'slh-dsa-sha2-256s': (
    name: 'SLH-DSA-SHA2-256s',
    family: 'SLH-DSA',
    scheme: SLHDSA.sha2_256s(),
    repeatable: SLHDSA.sha2_256s(deterministic: true),
    context: true,
    postQuantum: true,
    dart: 'SLHDSA.sha2_256s('
  ),
  'slh-dsa-sha2-256f': (
    name: 'SLH-DSA-SHA2-256f',
    family: 'SLH-DSA',
    scheme: SLHDSA.sha2_256f(),
    repeatable: SLHDSA.sha2_256f(deterministic: true),
    context: true,
    postQuantum: true,
    dart: 'SLHDSA.sha2_256f('
  ),
  'slh-dsa-shake-128s': (
    name: 'SLH-DSA-SHAKE-128s',
    family: 'SLH-DSA',
    scheme: SLHDSA.shake_128s(),
    repeatable: SLHDSA.shake_128s(deterministic: true),
    context: true,
    postQuantum: true,
    dart: 'SLHDSA.shake_128s('
  ),
  'slh-dsa-shake-128f': (
    name: 'SLH-DSA-SHAKE-128f',
    family: 'SLH-DSA',
    scheme: SLHDSA.shake_128f(),
    repeatable: SLHDSA.shake_128f(deterministic: true),
    context: true,
    postQuantum: true,
    dart: 'SLHDSA.shake_128f('
  ),
  'slh-dsa-shake-192s': (
    name: 'SLH-DSA-SHAKE-192s',
    family: 'SLH-DSA',
    scheme: SLHDSA.shake_192s(),
    repeatable: SLHDSA.shake_192s(deterministic: true),
    context: true,
    postQuantum: true,
    dart: 'SLHDSA.shake_192s('
  ),
  'slh-dsa-shake-192f': (
    name: 'SLH-DSA-SHAKE-192f',
    family: 'SLH-DSA',
    scheme: SLHDSA.shake_192f(),
    repeatable: SLHDSA.shake_192f(deterministic: true),
    context: true,
    postQuantum: true,
    dart: 'SLHDSA.shake_192f('
  ),
  'slh-dsa-shake-256s': (
    name: 'SLH-DSA-SHAKE-256s',
    family: 'SLH-DSA',
    scheme: SLHDSA.shake_256s(),
    repeatable: SLHDSA.shake_256s(deterministic: true),
    context: true,
    postQuantum: true,
    dart: 'SLHDSA.shake_256s('
  ),
  'slh-dsa-shake-256f': (
    name: 'SLH-DSA-SHAKE-256f',
    family: 'SLH-DSA',
    scheme: SLHDSA.shake_256f(),
    repeatable: SLHDSA.shake_256f(deterministic: true),
    context: true,
    postQuantum: true,
    dart: 'SLHDSA.shake_256f('
  ),
};

/// A scheme that `verify` checks and nothing here signs with.
typedef VerifyOnlyScheme = ({
  String name,
  bool Function(
      List<int> publicKey, List<int> message, List<int> signature) verify,
  String dart,
});

/// The stateful hash-based signatures, by id. The public key names its own
/// parameter set.
final Map<String, VerifyOnlyScheme> verifyOnlySchemes = {
  'lms': (name: 'LMS', verify: const LMS().verify, dart: 'LMS()'),
  'hss': (name: 'HSS', verify: const HSS().verify, dart: 'HSS()'),
  'xmss': (name: 'XMSS', verify: const XMSS().verify, dart: 'XMSS()'),
  'xmssmt': (name: 'XMSS^MT', verify: const XMSSMT().verify, dart: 'XMSSMT()'),
};

SignatureScheme _scheme(Args a) {
  final id = a.choice('algorithm', 'ed25519');
  if (verifyOnlySchemes[id] case final only?) {
    throw ToolError('${only.name} only verifies here: its private key is a '
        'state that must never sign twice, which takes hardware to keep.');
  }
  final scheme = signatureSchemes[id] ??
      (throw ToolError('Unknown algorithm "$id". Choose one of: '
          '${signatureSchemes.keys.join(', ')}.'));
  return scheme;
}

/// The context, or null when none is given.
Uint8List? _context(Args a, SignatureScheme scheme) {
  if ((a.opt('context') ?? '').isEmpty) return null;
  if (!scheme.context) {
    throw ToolError('${scheme.name} takes no context.');
  }
  final context = a.bytes('context', 'contextFormat');
  if (context.length > 255) {
    throw ToolError('The context must be at most 255 bytes. '
        'This one is ${context.length} bytes.');
  }
  return context;
}

Map<String, Object?> _sizes(SignatureBase s) => {
      'seed': s.seedSize,
      'privateKey': s.privateKeySize,
      'publicKey': s.publicKeySize,
      'signature': s.signatureSize,
    };

/// `signKeygen`: a key pair from a seed, random when none is given.
Map<String, Object?> signKeygen(Args a) {
  final alg = _scheme(a);
  final scheme = alg.scheme;
  final out = a.format('outputFormat', 'hex');
  final given = seedBytes(a, alg.name, scheme.seedSize);
  final seed = seedOrRandom(given, scheme.seedSize);
  final keys = scheme.keygen(seed: seed);
  final s = Snippet()..use('cipherlib');
  s.add('const scheme = ${alg.dart});');
  seedLine(s, given, scheme.seedSize);
  s.add('final keys = scheme.keygen(seed: seed);');
  s.add('print(${formatExpr('keys.publicKey', out)}); // publish this');
  s.add('print(${formatExpr('keys.privateKey', out)}); // keep this');
  return {
    'name': alg.name,
    'seed': encodeFormat(seed, out),
    'privateKey': encodeFormat(keys.privateKey, out),
    'publicKey': encodeFormat(keys.publicKey, out),
    'sizes': _sizes(scheme),
    'dart': '$s',
  };
}

/// `sign`: signs a message with a private key, or with the seed it comes
/// from.
Map<String, Object?> signMessage(Args a) {
  final alg = _scheme(a);
  final name = alg.name;
  final out = a.format('outputFormat', 'hex');
  final repeat = a.flag('deterministic') && alg.repeatable != null;
  final scheme = repeat ? alg.repeatable! : alg.scheme;
  final context = _context(a, alg);
  final s = Snippet()..use('cipherlib');
  final option = alg.dart.endsWith('(') ? '' : ', ';
  s.add('const scheme = ${alg.dart}'
      '${repeat ? '${option}deterministic: true' : ''});');

  final Uint8List key;
  final seed = seedBytes(a, name, scheme.seedSize);
  if (seed != null) {
    key = scheme.keygen(seed: seed).privateKey;
    seedLine(s, seed, scheme.seedSize);
    s.add('final key = scheme.keygen(seed: seed).privateKey;');
  } else {
    if (!a.has('privateKey')) {
      throw const ToolError('Enter the private key, or the seed it comes '
          'from.');
    }
    // Ed25519 also takes the 64-byte key of libsodium, Go and OpenSSH.
    key = keyBytes(a, 'privateKey', '$name private key', [
      scheme.privateKeySize,
      if (scheme is Ed25519) 64,
    ]);
    s.add('final key = ${keyExpr(s, a, 'privateKey', 'sk.hex')};');
  }
  final format = a.format('messageFormat', 'text');
  final message = a.bytes('message', 'messageFormat');
  s.add('final message = ${bytesExpr(s, a.str('message'), format)};');
  final arg = _contextLine(s, a, context);

  final Uint8List signature, publicKey;
  try {
    publicKey = scheme.publicKey(key);
    signature = switch (scheme) {
      Ed25519() => scheme.sign(key, message, context: context ?? const []),
      MLDSA() => scheme.sign(key, message, context: context ?? const []),
      SLHDSA() => scheme.sign(key, message, context: context ?? const []),
      _ => scheme.sign(key, message),
    };
  } on ArgumentError catch (e) {
    throw ToolError('The private key is not valid: ${e.message}.');
  }
  s.add('final signature = scheme.sign(key, message$arg);');
  s.add('print(${formatExpr('signature', out)});');
  s.gap();
  s.note('Anyone with the public key can check it');
  s.add('final publicKey = scheme.publicKey(key);');
  s.add('print(scheme.verify(publicKey, message, signature$arg));');
  return {
    'name': name,
    'signature': encodeFormat(signature, out),
    'publicKey': encodeFormat(publicKey, out),
    'bytes': signature.length,
    'dart': '$s',
  };
}

/// `verify`: whether a signature of a message verifies under a public key.
Map<String, Object?> verifySignature(Args a) {
  if (verifyOnlySchemes[a.choice('algorithm', '')] case final only?) {
    return _verifyOnly(a, only);
  }
  final alg = _scheme(a);
  final name = alg.name;
  final scheme = alg.scheme;
  final context = _context(a, alg);
  final publicKey = keyBytes(a, 'publicKey', '$name public key', [
    // A point on a curve may be compressed.
    if (scheme is ECDSA) 1 + scheme.privateKeySize,
    scheme.publicKeySize,
  ]);
  if (!a.has('signature')) throw const ToolError('Enter the signature.');
  final signature = a.bytes('signature', 'signatureFormat', fallback: 'hex');
  final format = a.format('messageFormat', 'text');
  final message = a.bytes('message', 'messageFormat');

  final bool match;
  try {
    match = switch (scheme) {
      Ed25519() => scheme.verify(publicKey, message, signature,
          context: context ?? const []),
      MLDSA() => scheme.verify(publicKey, message, signature,
          context: context ?? const []),
      SLHDSA() => scheme.verify(publicKey, message, signature,
          context: context ?? const []),
      _ => scheme.verify(publicKey, message, signature),
    };
  } on ArgumentError catch (e) {
    throw ToolError('The public key is not valid: ${e.message}.');
  }

  final s = Snippet()..use('cipherlib');
  s.add('const scheme = ${alg.dart});');
  s.add('final publicKey = ${keyExpr(s, a, 'publicKey', 'pk.hex')};');
  s.add('final signature = ${keyExpr(s, a, 'signature', 'sig.hex')};');
  s.add('final message = ${bytesExpr(s, a.str('message'), format)};');
  final arg = _contextLine(s, a, context);
  s.add('print(scheme.verify(publicKey, message, signature$arg)); // $match');

  // A DER signature has no fixed length, only a longest one.
  final fixed = !alg.dart.contains('der: true');
  final size = scheme.signatureSize;
  return {
    'name': name,
    'match': match,
    if (fixed && signature.length != size)
      'note': '${name.startsWith('Sch') ? 'A' : 'An'} $name signature is '
          '$size bytes. This one is ${signature.length} bytes.',
    'dart': '$s',
  };
}

/// `verify` with a scheme that nothing here signs with.
Map<String, Object?> _verifyOnly(Args a, VerifyOnlyScheme alg) {
  if ((a.opt('context') ?? '').isNotEmpty) {
    throw ToolError('${alg.name} takes no context.');
  }
  for (final (key, what) in [
    ('publicKey', '${alg.name} public key'),
    ('signature', 'signature')
  ]) {
    if (!a.has(key)) throw ToolError('Enter the $what.');
  }
  final publicKey = a.bytes('publicKey', 'publicKeyFormat', fallback: 'hex');
  final signature = a.bytes('signature', 'signatureFormat', fallback: 'hex');
  final format = a.format('messageFormat', 'text');
  final message = a.bytes('message', 'messageFormat');
  final bool match;
  try {
    match = alg.verify(publicKey, message, signature);
  } on ArgumentError catch (e) {
    throw ToolError('The public key is not valid: ${e.message}.');
  }
  final s = Snippet()..use('cipherlib');
  s.add('const scheme = ${alg.dart};');
  s.add('final publicKey = ${keyExpr(s, a, 'publicKey', 'pk.hex')};');
  s.add('final signature = ${keyExpr(s, a, 'signature', 'sig.hex')};');
  s.add('final message = ${bytesExpr(s, a.str('message'), format)};');
  s.add('print(scheme.verify(publicKey, message, signature)); // $match');
  return {'name': alg.name, 'match': match, 'dart': '$s'};
}

/// Adds the line that makes `context`, if there is one, and returns the
/// argument that passes it.
String _contextLine(Snippet s, Args a, Uint8List? context) {
  if (context == null) return '';
  final format = a.format('contextFormat', 'text');
  s.add('final context = ${bytesExpr(s, a.str('context'), format)};');
  return ', context: context';
}

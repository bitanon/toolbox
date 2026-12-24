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
// - ECDSA on P-384 (FIPS 186-5): what certificates and `ES384` tokens use.
// - ML-DSA (FIPS 204): the post-quantum signature, once called Dilithium.
//   Its keys and signatures are kilobytes, not bytes.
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
/// `dart` is the call that makes it, up to its closing bracket.
typedef SignatureScheme = ({
  SignatureBase scheme,
  SignatureBase? repeatable,
  bool context,
  bool postQuantum,
  String dart,
});

/// Every signature scheme, by id. Order is display order.
const Map<String, SignatureScheme> signatureSchemes = {
  'ed25519': (
    scheme: Ed25519(),
    repeatable: null,
    context: true,
    postQuantum: false,
    dart: 'Ed25519('
  ),
  'ed25519ph': (
    scheme: Ed25519ph(),
    repeatable: null,
    context: true,
    postQuantum: false,
    dart: 'Ed25519ph('
  ),
  'ecdsa-p384': (
    scheme: ECDSA.p384(),
    repeatable: ECDSA.p384(deterministic: true),
    context: false,
    postQuantum: false,
    dart: 'ECDSA.p384('
  ),
  'ecdsa-p384-der': (
    scheme: ECDSA.p384(der: true),
    repeatable: ECDSA.p384(der: true, deterministic: true),
    context: false,
    postQuantum: false,
    dart: 'ECDSA.p384(der: true'
  ),
  'ml-dsa-44': (
    scheme: MLDSA.dsa44(),
    repeatable: MLDSA.dsa44(deterministic: true),
    context: true,
    postQuantum: true,
    dart: 'MLDSA.dsa44('
  ),
  'ml-dsa-65': (
    scheme: MLDSA.dsa65(),
    repeatable: MLDSA.dsa65(deterministic: true),
    context: true,
    postQuantum: true,
    dart: 'MLDSA.dsa65('
  ),
  'ml-dsa-87': (
    scheme: MLDSA.dsa87(),
    repeatable: MLDSA.dsa87(deterministic: true),
    context: true,
    postQuantum: true,
    dart: 'MLDSA.dsa87('
  ),
};

/// What a person sees for the scheme called [id].
String signatureName(String id) => switch (id) {
      'ecdsa-p384' => 'ECDSA P-384',
      'ecdsa-p384-der' => 'ECDSA P-384 (DER)',
      _ => signatureSchemes[id]!.scheme.name,
    };

(String, SignatureScheme) _scheme(Args a) {
  final id = a.choice('algorithm', 'ed25519');
  final scheme = signatureSchemes[id] ??
      (throw ToolError('Unknown algorithm "$id". Choose one of: '
          '${signatureSchemes.keys.join(', ')}.'));
  return (id, scheme);
}

/// The context, or null when none is given.
Uint8List? _context(Args a, String id, SignatureScheme scheme) {
  if ((a.opt('context') ?? '').isEmpty) return null;
  if (!scheme.context) {
    throw ToolError('${signatureName(id)} takes no context.');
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
  final (id, alg) = _scheme(a);
  final scheme = alg.scheme;
  final out = a.format('outputFormat', 'hex');
  final given = seedBytes(a, signatureName(id), scheme.seedSize);
  final seed = seedOrRandom(given, scheme.seedSize);
  final keys = scheme.keygen(seed: seed);
  final s = Snippet()..use('cipherlib');
  s.add('const scheme = ${alg.dart});');
  seedLine(s, given, scheme.seedSize);
  s.add('final keys = scheme.keygen(seed: seed);');
  s.add('print(${formatExpr('keys.publicKey', out)}); // publish this');
  s.add('print(${formatExpr('keys.privateKey', out)}); // keep this');
  return {
    'name': signatureName(id),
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
  final (id, alg) = _scheme(a);
  final name = signatureName(id);
  final out = a.format('outputFormat', 'hex');
  final repeat = a.flag('deterministic') && alg.repeatable != null;
  final scheme = repeat ? alg.repeatable! : alg.scheme;
  final context = _context(a, id, alg);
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
  final (id, alg) = _scheme(a);
  final name = signatureName(id);
  final scheme = alg.scheme;
  final context = _context(a, id, alg);
  final publicKey = keyBytes(a, 'publicKey', '$name public key', [
    // A point on P-384 may be compressed.
    if (scheme is ECDSA) 49,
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
  final fixed = id != 'ecdsa-p384-der';
  final size = scheme.signatureSize;
  return {
    'name': name,
    'match': match,
    if (fixed && signature.length != size)
      'note': 'An $name signature is '
          '$size bytes. This one is ${signature.length} bytes.',
    'dart': '$s',
  };
}

/// Adds the line that makes `context`, if there is one, and returns the
/// argument that passes it.
String _contextLine(Snippet s, Args a, Uint8List? context) {
  if (context == null) return '';
  final format = a.format('contextFormat', 'text');
  s.add('final context = ${bytesExpr(s, a.str('context'), format)};');
  return ', context: context';
}

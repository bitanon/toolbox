// Copyright (c) 2026, Sudipto Chandra
// All rights reserved. Check LICENSE file for details.

// cipherlib: RSA (RFC 8017), the public-key system of 1977.
//
// A key pair is built from two secret primes, and its size is that of their
// product: 2048 bits at least, 3072 for anything new. Keys travel as PEM,
// the text form that OpenSSL and every other tool reads.
//
// - RSASSA-PSS signs, with a new random salt each time: `PS256` in tokens.
//   RSASSA-PKCS1-v1_5 is the older signature that most certificates and
//   `RS256` tokens use.
// - RSAES-OAEP encrypts a short message, such as the key of an AEAD, to a
//   public key. For data of any length, HPKE does both steps.
//
// A quantum computer could break RSA at any size. For a new design, take
// Ed25519 or ML-DSA to sign, and ML-KEM or a hybrid to share a key.

import 'dart:typed_data';

import 'package:cipherlib/cipherlib.dart';
import 'package:convertlib/convertlib.dart';
import 'package:hashlib/hashlib.dart';

import '../args.dart';
import '../formats.dart';
import '../snippet.dart';
import 'keys.dart';

/// The sizes `rsaKeygen` makes, in bits.
const rsaKeySizes = [2048, 3072, 4096];

/// The RSA signature schemes, by id, with their names.
const rsaSignatures = {
  'pss': 'RSASSA-PSS',
  'pkcs1': 'RSASSA-PKCS1-v1_5',
};

/// The hashes RSA goes with, by id: the hash, its name in Dart and its
/// digest size. SHA-1 is for old signatures and for the `RSA-OAEP` of JWE.
const rsaHashes = {
  'sha256': (sha256, 'sha256', 32),
  'sha384': (sha384, 'sha384', 48),
  'sha512': (sha512, 'sha512', 64),
  'sha1': (sha1, 'sha1', 20),
};

(BlockHashBase, String, int) _hash(Args a, String key, String fallback) {
  final id = a.choice(key, fallback);
  return rsaHashes[id] ??
      (throw ToolError('Unknown hash "$id". Choose one of: '
          '${rsaHashes.keys.join(', ')}.'));
}

RSAPublicKey _publicKey(Args a, Snippet s) {
  if (!a.has('publicKey')) throw const ToolError('Enter the public key.');
  final pem = pemBlock(a.str('publicKey'), 'PUBLIC KEY');
  final RSAPublicKey key;
  try {
    key = RSAPublicKey.fromPem(pem);
  } on ArgumentError catch (e) {
    throw ToolError('The public key is not valid: ${e.message}.');
  } on FormatException {
    throw const ToolError('The public key must be PEM: it starts with '
        '-----BEGIN PUBLIC KEY-----.');
  }
  s.add(
      'final publicKey = RSAPublicKey.fromPem(${pemExpr(s, pem, 'pk.pem')});');
  return key;
}

RSAPrivateKey _privateKey(Args a, Snippet s) {
  if (!a.has('privateKey')) throw const ToolError('Enter the private key.');
  final pem = pemBlock(a.str('privateKey'), 'PRIVATE KEY');
  final RSAPrivateKey key;
  try {
    key = RSAPrivateKey.fromPem(pem);
  } on ArgumentError catch (e) {
    throw ToolError('The private key is not valid: ${e.message}.');
  } on FormatException {
    throw const ToolError('The private key must be PEM: it starts with '
        '-----BEGIN PRIVATE KEY-----.');
  }
  s.add('final privateKey = '
      'RSAPrivateKey.fromPem(${pemExpr(s, pem, 'sk.pem')});');
  return key;
}

/// `rsaKeygen`: a new key pair, as PEM.
Map<String, Object?> rsaKeygen(Args a) {
  final bits = a.integer('bits', 3072, min: 2048, max: 4096);
  if (!rsaKeySizes.contains(bits)) {
    throw ToolError('An RSA key has ${orList(rsaKeySizes)} bits.');
  }
  final keys = RSA.keygen(bits: bits);
  try {
    final s = Snippet()..use('cipherlib');
    s.add('final keys = RSA.keygen(bits: $bits);');
    s.add('print(keys.publicKey.toPem()); // publish this');
    s.add('print(keys.privateKey.toPem()); // keep this');
    s.add('keys.privateKey.dispose(); // zeroes the key');
    return {
      'name': 'RSA-$bits',
      'bits': bits,
      'privateKey': keys.privateKey.toPem(),
      'publicKey': keys.publicKey.toPem(),
      'dart': '$s',
    };
  } finally {
    keys.privateKey.dispose();
  }
}

typedef _Scheme = ({
  String name,
  Uint8List Function(RSAPrivateKey key, List<int> message) sign,
  bool Function(
      RSAPublicKey key, List<int> message, List<int> signature) verify,
  String dart,
});

/// The scheme at `scheme`, with the hash and the salt length asked for.
_Scheme _signature(Args a) {
  final id = a.choice('scheme', 'pss');
  final (hash, hashName, size) = _hash(a, 'hash', 'sha256');
  switch (id) {
    case 'pss':
      final salt = a.integer('saltLength', size, min: 0, max: size);
      final pss = RSAPSS(hash, saltLength: salt);
      return (
        name: pss.name,
        sign: pss.sign,
        verify: pss.verify,
        dart: 'RSAPSS($hashName${salt == size ? '' : ', saltLength: $salt'})',
      );
    case 'pkcs1':
      final pkcs1 = RSAPKCS1(hash);
      return (
        name: pkcs1.name,
        sign: pkcs1.sign,
        verify: pkcs1.verify,
        dart: 'RSAPKCS1($hashName)',
      );
  }
  throw ToolError('Unknown scheme "$id". Choose one of: '
      '${rsaSignatures.keys.join(', ')}.');
}

/// `rsaSign`: signs a message with a private key.
Map<String, Object?> rsaSign(Args a) {
  final alg = _signature(a);
  if (a.choice('hash', 'sha256') == 'sha1') {
    throw const ToolError('SHA-1 only verifies old signatures. Sign with '
        'SHA-256, SHA-384 or SHA-512.');
  }
  final out = a.format('outputFormat', 'hex');
  final s = Snippet()
    ..use('cipherlib')
    ..use('hashlib');
  s.add('const scheme = ${alg.dart};');
  final key = _privateKey(a, s);
  try {
    final format = a.format('messageFormat', 'text');
    final message = a.bytes('message', 'messageFormat');
    s.add('final message = ${bytesExpr(s, a.str('message'), format)};');
    final signature = alg.sign(key, message);
    s.add('final signature = scheme.sign(privateKey, message);');
    s.add('print(${formatExpr('signature', out)});');
    s.gap();
    s.note('Anyone with the public key can check it');
    s.add('final publicKey = privateKey.publicKey;');
    s.add('print(scheme.verify(publicKey, message, signature));');
    return {
      'name': alg.name,
      'signature': encodeFormat(signature, out),
      'publicKey': key.publicKey.toPem(),
      'bytes': signature.length,
      'dart': '$s',
    };
  } finally {
    key.dispose();
  }
}

/// `rsaVerify`: whether a signature of a message verifies under a public
/// key.
Map<String, Object?> rsaVerify(Args a) {
  final alg = _signature(a);
  final s = Snippet()
    ..use('cipherlib')
    ..use('hashlib');
  s.add('const scheme = ${alg.dart};');
  final key = _publicKey(a, s);
  if (!a.has('signature')) throw const ToolError('Enter the signature.');
  final signature = a.bytes('signature', 'signatureFormat', fallback: 'hex');
  final format = a.format('messageFormat', 'text');
  final message = a.bytes('message', 'messageFormat');
  final match = alg.verify(key, message, signature);
  s.add('final signature = ${keyExpr(s, a, 'signature', 'sig.hex')};');
  s.add('final message = ${bytesExpr(s, a.str('message'), format)};');
  s.add('print(scheme.verify(publicKey, message, signature)); // $match');
  return {
    'name': alg.name,
    'match': match,
    if (signature.length != key.size)
      'note': 'A signature by this key is ${key.size} bytes. This one is '
          '${signature.length} bytes.',
    'dart': '$s',
  };
}

(RSAOAEP, String) _oaep(Args a) {
  final (hash, hashName, _) = _hash(a, 'hash', 'sha256');
  final (mgf, mgfName, _) = _hash(a, 'mgf1Hash', a.choice('hash', 'sha256'));
  return (
    RSAOAEP(hash, mgf1Hash: mgf),
    'RSAOAEP($hashName${mgfName == hashName ? '' : ', mgf1Hash: $mgfName'})'
  );
}

/// The label, or null when none is given, and the argument that passes it.
(Uint8List?, String) _label(Args a, Snippet s) {
  if ((a.opt('label') ?? '').isEmpty) return (null, '');
  final format = a.format('labelFormat', 'text');
  s.add('final label = ${bytesExpr(s, a.str('label'), format)};');
  return (a.bytes('label', 'labelFormat'), ', label: label');
}

/// `rsaEncrypt`: encrypts a short message to a public key with RSAES-OAEP.
Map<String, Object?> rsaEncrypt(Args a) {
  final (oaep, dart) = _oaep(a);
  final out = a.format('outputFormat', 'hex');
  final s = Snippet()
    ..use('cipherlib')
    ..use('hashlib');
  s.add('const oaep = $dart;');
  final key = _publicKey(a, s);
  final format = a.format('plaintextFormat', 'text');
  final plain = a.bytes('plaintext', 'plaintextFormat');
  final int max;
  try {
    max = oaep.maxMessageSize(key);
  } on ArgumentError {
    throw ToolError('A key of ${key.bits} bits is too short for ${oaep.name}.');
  }
  if (plain.length > max) {
    throw ToolError('${oaep.name} with this key takes at most $max bytes. '
        'This is ${plain.length}. Encrypt long data with an AEAD, and its '
        'key with RSA, or use HPKE.');
  }
  s.add('final message = ${bytesExpr(s, a.str('plaintext'), format)};');
  final (label, arg) = _label(a, s);
  final cipher = oaep.encrypt(key, plain, label: label);
  s.add('final sealed = oaep.encrypt(publicKey, message$arg);');
  s.add('print(${formatExpr('sealed', out)}); // new each time');
  return {
    'name': oaep.name,
    'ciphertext': encodeFormat(cipher, out),
    'bytes': cipher.length,
    'maxBytes': max,
    'dart': '$s',
  };
}

/// `rsaDecrypt`: opens an RSAES-OAEP ciphertext with the private key.
Map<String, Object?> rsaDecrypt(Args a) {
  final (oaep, dart) = _oaep(a);
  final s = Snippet()
    ..use('cipherlib')
    ..use('hashlib');
  s.add('const oaep = $dart;');
  final key = _privateKey(a, s);
  try {
    if (!a.has('ciphertext')) throw const ToolError('Enter the ciphertext.');
    final cipher = a.bytes('ciphertext', 'ciphertextFormat', fallback: 'hex');
    s.add('final sealed = ${keyExpr(s, a, 'ciphertext', 'ct.hex')};');
    final (label, arg) = _label(a, s);
    final Uint8List plain;
    try {
      plain = oaep.decrypt(key, cipher, label: label);
    } on AuthenticationException {
      throw const ToolError('Nothing was decrypted. The ciphertext was '
          'changed, or it was made for another key, hash or label.');
    } on ArgumentError {
      throw ToolError(
          'A key of ${key.bits} bits is too short for ${oaep.name}.');
    }
    final text = utf8OrNull(plain);
    s.add('final message = oaep.decrypt(privateKey, sealed$arg);');
    s.add('print(${formatExpr('message', text == null ? 'hex' : 'text')});');
    return {
      'name': oaep.name,
      'text': text,
      'hex': toHex(plain),
      'dart': '$s',
    };
  } finally {
    key.dispose();
  }
}

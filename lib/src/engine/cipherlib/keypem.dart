// Copyright (c) 2026, Sudipto Chandra
// All rights reserved. Check LICENSE file for details.

// cipherlib: key files of elliptic curves, in PEM.
//
// The tools here take a key as its raw bytes: a number, or a point. OpenSSL,
// SSH tools and certificates keep the same bytes in a file that also says
// which algorithm they are for:
//
// - a public key is a SubjectPublicKeyInfo, `BEGIN PUBLIC KEY`,
// - a private key is PKCS #8, `BEGIN PRIVATE KEY`, or for the NIST curves
//   and their kin the older `BEGIN EC PRIVATE KEY` of SEC 1.
//
// A key is checked as it is read: a point off the curve, or a private key
// next to another key's public key, is refused.

import 'dart:typed_data';

import 'package:cipherlib/cipherlib.dart';

import '../args.dart';
import '../formats.dart';
import '../snippet.dart';
import 'keys.dart';

typedef _KeyFile = ({
  String name,
  int privateKey,
  List<int> publicKeys,
  Uint8List Function(List<int> privateKey) publicKey,
  Uint8List Function(String pem) publicFromPem,
  Uint8List Function(String pem) privateFromPem,
  String Function(List<int> key) publicToPem,
  String Function(List<int> key, bool sec1) privateToPem,
  bool sec1,
  String dart,
});

_KeyFile _ec(String name, ECDSA c, String dart) => (
      name: name,
      privateKey: c.privateKeySize,
      publicKeys: [c.publicKeySize, 1 + c.privateKeySize],
      publicKey: c.publicKey,
      publicFromPem: c.publicKeyFromPem,
      privateFromPem: c.privateKeyFromPem,
      publicToPem: c.publicKeyToPem,
      privateToPem: (key, sec1) => c.privateKeyToPem(key, sec1: sec1),
      sec1: true,
      dart: 'ECDSA.$dart()',
    );

const _ed25519 = Ed25519();
const _x25519 = X25519();

/// Every kind of key, by id. Order is display order. ECDSA and ECDH keep
/// their keys in the same form, so a curve is listed once.
final Map<String, _KeyFile> _keyFiles = {
  'ed25519': (
    name: 'Ed25519',
    privateKey: 32,
    publicKeys: [32],
    publicKey: _ed25519.publicKey,
    publicFromPem: _ed25519.publicKeyFromPem,
    privateFromPem: _ed25519.privateKeyFromPem,
    publicToPem: _ed25519.publicKeyToPem,
    privateToPem: (key, _) => _ed25519.privateKeyToPem(key),
    sec1: false,
    dart: 'Ed25519()',
  ),
  'x25519': (
    name: 'X25519',
    privateKey: 32,
    publicKeys: [32],
    publicKey: _x25519.publicKey,
    publicFromPem: _x25519.publicKeyFromPem,
    privateFromPem: _x25519.privateKeyFromPem,
    publicToPem: _x25519.publicKeyToPem,
    privateToPem: (key, _) => _x25519.privateKeyToPem(key),
    sec1: false,
    dart: 'X25519()',
  ),
  'p256': _ec('P-256', const ECDSA.p256(), 'p256'),
  'p384': _ec('P-384', const ECDSA.p384(), 'p384'),
  'p521': _ec('P-521', const ECDSA.p521(), 'p521'),
  'secp256k1': _ec('secp256k1', const ECDSA.secp256k1(), 'secp256k1'),
  'brainpool-p256r1':
      _ec('brainpoolP256r1', const ECDSA.brainpoolP256r1(), 'brainpoolP256r1'),
  'brainpool-p384r1':
      _ec('brainpoolP384r1', const ECDSA.brainpoolP384r1(), 'brainpoolP384r1'),
  'brainpool-p512r1':
      _ec('brainpoolP512r1', const ECDSA.brainpoolP512r1(), 'brainpoolP512r1'),
};

/// The kinds of key `keyPem` reads and writes, by id, with their names.
final Map<String, String> keyFileNames = {
  for (final e in _keyFiles.entries) e.key: e.value.name
};

/// `keyPem`: a PEM key read to its raw bytes (`decode`, the default), or raw
/// key bytes written as PEM.
Map<String, Object?> keyPem(Args a) {
  final id = a.choice('algorithm', '');
  if (id.isNotEmpty && !_keyFiles.containsKey(id)) {
    throw ToolError('Unknown algorithm "$id". Choose one of: '
        '${_keyFiles.keys.join(', ')}.');
  }
  if (a.choice('direction', 'decode') != 'encode') return _decode(a, id);
  if (id.isEmpty) {
    throw const ToolError('Set the algorithm of the key: its bytes alone do '
        'not name it.');
  }
  return _encode(a, _keyFiles[id]!);
}

Map<String, Object?> _encode(Args a, _KeyFile k) {
  // Private and public keys can have one size, so nobody guesses here: a
  // private key written as a public one would be published.
  final kind = a.choice('kind', '');
  if (kind != 'private' && kind != 'public') {
    throw const ToolError('Say which key this is: set the kind to private or '
        'public.');
  }
  final private = kind == 'private';
  final sec1 = a.flag('sec1');
  if (sec1 && !(private && k.sec1)) {
    throw const ToolError('SEC 1 is a form of private keys on P-256 and the '
        'curves like it.');
  }
  final key = keyBytes(a, 'input', '${k.name} $kind key',
      private ? [k.privateKey] : k.publicKeys);
  final String pem;
  try {
    pem = private ? k.privateToPem(key, sec1) : k.publicToPem(key);
  } on ArgumentError catch (e) {
    throw ToolError('The $kind key is not valid: ${e.message}.');
  }
  final s = Snippet()..use('cipherlib');
  s.add('const keys = ${k.dart};');
  s.add('final key = ${keyExpr(s, a, 'input', 'key.hex')};');
  s.add('print(keys.${kind}KeyToPem(key${sec1 ? ', sec1: true' : ''}));');
  return {'name': k.name, 'kind': kind, 'value': pem, 'dart': '$s'};
}

Map<String, Object?> _decode(Args a, String id) {
  // `openssl ecparam` puts the curve in a block before the key.
  var pem = pemBlock(a.str('input'), 'PRIVATE KEY');
  if (!pem.contains('PRIVATE KEY-----')) pem = pemBlock(pem, 'PUBLIC KEY');
  if (pem.isEmpty) throw const ToolError('Enter the PEM text of a key.');
  final out = a.format('outputFormat', 'hex');
  if (pem.contains('BEGIN RSA ')) {
    throw const ToolError('This is an RSA key. The RSA tools take it as it '
        'is.');
  }
  if (pem.contains('BEGIN ENCRYPTED ')) {
    throw const ToolError('This key is encrypted with a password. Decrypt it '
        'first, for example with openssl pkey.');
  }
  final private = pem.contains('PRIVATE KEY-----');
  // The file names its algorithm, and each reader takes only its own.
  for (final k in id.isEmpty ? _keyFiles.values : [_keyFiles[id]!]) {
    final Uint8List key;
    try {
      key = private ? k.privateFromPem(pem) : k.publicFromPem(pem);
    } on ArgumentError catch (e) {
      if (id.isEmpty) continue;
      throw ToolError('The key is not valid: ${e.message}.');
    }
    final what = private ? 'private' : 'public';
    final s = Snippet()..use('cipherlib');
    s.add('const keys = ${k.dart};');
    s.add('final key = keys.${what}KeyFromPem(${pemExpr(s, pem, 'key.pem')});');
    s.add('print(${formatExpr('key', out)});');
    if (private) {
      s.add('print(${formatExpr('keys.publicKey(key)', out)});');
    }
    return {
      'name': k.name,
      'kind': what,
      if (private) 'privateKey': encodeFormat(key, out),
      'publicKey': encodeFormat(private ? k.publicKey(key) : key, out),
      'dart': '$s',
    };
  }
  throw const ToolError('This is not a valid key of any curve here. An RSA '
      'key goes to the RSA tools, and the pem tool reads any other block.');
}

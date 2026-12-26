// Copyright (c) 2026, Sudipto Chandra
// All rights reserved. Check LICENSE file for details.

// cipherlib: ECVRF (RFC 9381), a verifiable random function.
//
// A hash that only the holder of a private key can compute, and that anyone
// can check with the public key. Alice proves the output for an input: the
// output looks random to everybody else until she shows the proof, and there
// is only one for each input, so she cannot try again for a better one. A
// lottery draw or the choice of a leader works this way.
//
// The four suites are two curves, and two ways to turn the input into a
// point. ELL2 and SSWU take the same steps for every input, so the input
// may be a secret; TAI (try and increment) is for a public one.

import 'dart:typed_data';

import 'package:cipherlib/cipherlib.dart';

import '../args.dart';
import '../formats.dart';
import '../snippet.dart';
import 'keys.dart';

/// Every suite, by id, with the call that makes it.
const Map<String, (ECVRF, String)> vrfSuites = {
  'edwards25519-ell2': (
    ECVRF.edwards25519Ell2(),
    'ECVRF.edwards25519Ell2()',
  ),
  'edwards25519-tai': (ECVRF.edwards25519Tai(), 'ECVRF.edwards25519Tai()'),
  'p256-sswu': (ECVRF.p256Sswu(), 'ECVRF.p256Sswu()'),
  'p256-tai': (ECVRF.p256Tai(), 'ECVRF.p256Tai()'),
};

/// The ways to run `vrf`.
const vrfModes = ['prove', 'verify', 'keygen'];

/// `vrf`: the output and proof of an input (`prove`, the default), whether
/// a proof holds (`verify`), or a key pair (`keygen`).
Map<String, Object?> vrf(Args a) {
  final id = a.choice('algorithm', 'edwards25519-ell2');
  final (suite, dart) = vrfSuites[id] ??
      (throw ToolError('Unknown algorithm "$id". Choose one of: '
          '${vrfSuites.keys.join(', ')}.'));
  final mode = a.choice('mode', 'prove');
  final out = a.format('outputFormat', 'hex');
  final s = Snippet()..use('cipherlib');
  s.add('const vrf = $dart;');
  return switch (mode) {
    'prove' => _prove(a, suite, out, s),
    'verify' => _verify(a, suite, out, s),
    'keygen' => _keygen(a, suite, out, s),
    _ => throw ToolError('Unknown mode "$mode". Choose one of: '
        '${vrfModes.join(', ')}.'),
  };
}

Map<String, Object?> _keygen(Args a, ECVRF suite, String out, Snippet s) {
  final given = seedBytes(a, suite.name, suite.seedSize);
  final seed = seedOrRandom(given, suite.seedSize);
  final keys = suite.keygen(seed: seed);
  seedLine(s, given, suite.seedSize);
  s.add('final keys = vrf.keygen(seed: seed);');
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

Map<String, Object?> _prove(Args a, ECVRF suite, String out, Snippet s) {
  final key = keyBytes(
      a, 'privateKey', '${suite.name} private key', [suite.privateKeySize]);
  final format = a.format('inputFormat', 'text');
  final input = a.bytes('input', 'inputFormat');
  final Uint8List proof, publicKey;
  try {
    publicKey = suite.publicKey(key);
    proof = suite.prove(key, input);
  } on ArgumentError catch (e) {
    throw ToolError('The private key is not valid: ${e.message}.');
  }
  s.add('final key = ${keyExpr(s, a, 'privateKey', 'sk.hex')};');
  s.add('final input = ${bytesExpr(s, a.str('input'), format)};');
  s.add('final proof = vrf.prove(key, input);');
  s.add('print(${formatExpr('proof', out)});');
  s.add('print(${formatExpr('vrf.proofToHash(proof)', out)}); // the output');
  s.gap();
  s.note('Anyone with the public key gets the output from the proof');
  s.add('final publicKey = vrf.publicKey(key);');
  s.add('print(vrf.verify(publicKey, input, proof) != null); // true');
  return {
    'name': suite.name,
    'output': encodeFormat(suite.proofToHash(proof), out),
    'proof': encodeFormat(proof, out),
    'publicKey': encodeFormat(publicKey, out),
    'dart': '$s',
  };
}

Map<String, Object?> _verify(Args a, ECVRF suite, String out, Snippet s) {
  final publicKey = keyBytes(a, 'publicKey', '${suite.name} public key', [
    suite.publicKeySize,
    // A point on P-256 may be compressed.
    if (suite.publicKeySize == 65) 33,
  ]);
  if (!a.has('proof')) throw const ToolError('Enter the proof.');
  final proof = a.bytes('proof', 'proofFormat', fallback: 'hex');
  final format = a.format('inputFormat', 'text');
  final input = a.bytes('input', 'inputFormat');
  final Uint8List? output;
  try {
    output = suite.verify(publicKey, input, proof);
  } on ArgumentError catch (e) {
    throw ToolError('The public key is not valid: ${e.message}.');
  }
  s.add('final publicKey = ${keyExpr(s, a, 'publicKey', 'pk.hex')};');
  s.add('final proof = ${keyExpr(s, a, 'proof', 'proof.hex')};');
  s.add('final input = ${bytesExpr(s, a.str('input'), format)};');
  s.add('final output = vrf.verify(publicKey, input, proof);');
  s.add('print(output == null');
  s.add("    ? 'not valid'");
  s.add('    : ${formatExpr('output', out)});');
  return {
    'name': suite.name,
    'match': output != null,
    if (output != null) 'output': encodeFormat(output, out),
    'dart': '$s',
  };
}

// Copyright (c) 2026, Sudipto Chandra
// All rights reserved. Check LICENSE file for details.

// cipherlib: ML-KEM (FIPS 203), post-quantum key agreement.
//
// A key encapsulation mechanism lets two parties agree on a secret over an
// open channel:
//
// 1. Alice makes a key pair and publishes the encapsulation key.
// 2. Bob runs `encaps` on it: he gets a 32-byte shared secret and a
//    ciphertext, which he sends to Alice.
// 3. Alice runs `decaps` with her decapsulation key on the ciphertext and
//    gets the same secret.
//
// The secret then keys an AEAD. ML-KEM rests on lattice problems that
// quantum computers are not known to solve, unlike RSA and elliptic-curve
// Diffie-Hellman.

import 'package:cipherlib/cipherlib.dart';
import 'package:convertlib/convertlib.dart';

import '../args.dart';
import '../snippet.dart';

/// `mlkem`: one full exchange, step by step.
Map<String, Object?> mlkem(Args a) {
  final level = a.integer('level', 768, min: 512, max: 1024);
  final kem = switch (level) {
    512 => MLKEM.kem512(),
    768 => MLKEM.kem768(),
    1024 => MLKEM.kem1024(),
    _ => throw const ToolError('Pick ML-KEM-512, ML-KEM-768 or ML-KEM-1024.'),
  };
  final seeded = a.has('seed');
  final seed = seeded ? a.bytes('seed', 'seedFormat', fallback: 'hex') : null;
  if (seed != null && seed.length != 64) {
    throw ToolError('The seed must be 64 bytes (128 hex digits): d and z of '
        'FIPS 203. This one is ${seed.length} bytes.');
  }
  final alice = kem.keygen(seed: seed);
  final bob = kem.encaps(alice.encapsulationKey);
  final shared = kem.decaps(alice.decapsulationKey, bob.cipherText);
  final s = Snippet()..use('cipherlib');
  s.add('final kem = MLKEM.kem$level();');
  s.gap();
  s.note('1. Alice makes a key pair and sends the encapsulation key');
  s.add(seeded
      ? 'final alice = kem.keygen(seed: fromHex(${lit(toHex(seed!))}));'
      : 'final alice = kem.keygen();');
  s.gap();
  s.note('2. Bob encapsulates: a shared secret, and a ciphertext for Alice');
  s.add('final bob = kem.encaps(alice.encapsulationKey);');
  s.gap();
  s.note('3. Alice decapsulates the ciphertext: the same secret');
  s.add('final secret = kem.decaps(alice.decapsulationKey, bob.cipherText);');
  s.add('print(secret.isEqual(bob.sharedSecret)); // true, in constant time');
  return {
    'name': 'ML-KEM-$level',
    'encapsulationKey': toHex(alice.encapsulationKey),
    'encapsulationKeySize': alice.encapsulationKey.length,
    'decapsulationKeySize': alice.decapsulationKey.length,
    'ciphertext': toHex(bob.cipherText),
    'ciphertextSize': bob.cipherText.length,
    'bobSecret': bob.sharedSecret.hex(),
    'aliceSecret': shared.hex(),
    'match': shared.isEqual(bob.sharedSecret),
    'dart': '$s',
  };
}

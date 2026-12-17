// Copyright (c) 2026, Sudipto Chandra
// All rights reserved. Check LICENSE file for details.

// `options`: every choice the operations take, with the names a person
// sees. Front ends build their menus from it, so a hash, mode or format
// added here shows up on bitanon.dev and in the command's help without
// being listed twice.

import 'package:hashlib/random.dart' show RNG;

import 'args.dart';
import 'cipherlib/aead.dart';
import 'cipherlib/block.dart';
import 'cipherlib/mlkem.dart';
import 'cipherlib/stream.dart';
import 'convertlib/codecs.dart';
import 'formats.dart';
import 'hashlib/hashes.dart';
import 'hashlib/passwords.dart';

/// The UUID versions `uuid` makes, in display order.
const uuidVersions = [4, 7, 1, 6, 5, 3, 8];

/// `options`: the choices of every operation.
Map<String, Object?> options(Args a) => {
      'formats': [for (final f in byteFormats) f.toJson()],
      'hashes': [
        for (final e in hashAlgorithms.entries)
          {
            'id': e.key,
            'name': e.value.name,
            'kind': e.value.kind,
            'hmac': macHashIds.contains(e.key),
          }
      ],
      'hashKinds': hashKinds,
      'macs': [
        {'id': 'blake3', 'name': 'BLAKE3', 'keySize': 32},
        {'id': 'blake2b', 'name': 'BLAKE2b', 'maxBits': 512},
        {'id': 'blake2s', 'name': 'BLAKE2s', 'maxBits': 256},
        {'id': 'poly1305', 'name': 'Poly1305', 'keySize': 32},
      ],
      'aeads': [
        for (final e in aeadAlgorithms.entries)
          {
            'id': e.key,
            'name': e.value.name,
            'keySizes': e.value.keySizes,
            'aad': e.value.aad,
          }
      ],
      'blockCiphers': [
        for (final e in blockCiphers.entries)
          {
            'id': e.key,
            'name': e.value.$1,
            'blockSize': e.value.$2,
            'modes': [
              for (final m in blockModes[e.key]!)
                {'id': m, 'name': blockModeNames[m] ?? m}
            ],
          }
      ],
      'paddings': [
        for (final p in paddingNames) {'id': p, 'name': paddingLabels[p] ?? p}
      ],
      'streamCiphers': [
        for (final e in streamCiphers.entries)
          {'id': e.key, 'name': e.value.$1, 'nonceSize': e.value.$3}
      ],
      'transcoders': transcoderNames,
      'argon2Presets': [
        for (final e in argon2Presets.entries)
          {
            'id': e.key,
            'memory': e.value.m,
            'iterations': e.value.t,
            'parallelism': e.value.p,
          }
      ],
      'generators': [for (final r in RNG.values) r.name],
      'uuidVersions': uuidVersions,
      'mlkem': [
        for (final e in mlkemSizes.entries)
          {
            'level': e.key,
            'encapsulationKey': e.value.ek,
            'decapsulationKey': e.value.dk,
            'ciphertext': e.value.ct,
          }
      ],
    };

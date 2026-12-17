// Copyright (c) 2026, Sudipto Chandra
// All rights reserved. Check LICENSE file for details.

// Writes the `dart` program of every operation, over a spread of options,
// into a folder, so they can be analyzed and run against the published
// libraries. Each result teaches with that program, so it must compile.
//
//   dart run tool/check_snippets.dart <dir>/bin
//   cd <dir> && dart pub get && dart analyze bin
//   for f in bin/*.dart; do dart run $f || echo "$f"; done
//
// <dir>/pubspec.yaml depends on cipherlib, hashlib and convertlib.

import 'dart:convert';
import 'dart:io';
import 'package:bitanon_toolbox/engine.dart';

void main(List<String> a) {
  final k32 = '00' * 32;
  final cases = <String, Map<String, Object?>>{
    'convert': {'input': 'hi', 'to': 'base58'},
    'convert_cs': {'input': 'hi', 'from': 'utf16le', 'to': 'z85'},
    'formats': {},
    'transcode': {'input': 'münchen', 'codec': 'punycode'},
    'transcode_d': {
      'input': '&U,BTFw-',
      'codec': 'imapUtf7',
      'direction': 'decode'
    },
    'punycode': {'input': 'bücher.de', 'domain': true},
    'unicode': {'input': 'é😀'},
    'bech32': {'input': k32, 'hrp': 'npub'},
    'bech32_d': {
      'direction': 'decode',
      'input': 'npub10elfcs4fr0l0r8af98jlmgdh9c8tcxjvz9qkw038js35mp4dma8qzvjptg'
    },
    'segwit': {'input': 'bc1qw508d6qejxtdg4y5r3zarvary0c5xw7kv8f3t4'},
    'segwit_e': {
      'direction': 'encode',
      'input': '751e76e8199196d454941c45d1b3a323f1433bd6'
    },
    'multibase': {'input': 'hi'},
    'multibase_1': {'input': 'hi', 'base': 'base58Btc'},
    'multibase_d': {'direction': 'decode', 'input': 'z7paNL19xttacUY'},
    'bigint': {'input': '03f1'},
    'bigint_b': {
      'direction': 'toBytes',
      'input': '1009',
      'byteOrder': 'little'
    },
    'crypt': {
      'input': r'$argon2id$v=19$m=65536,t=3,p=4$c2FsdHNhbHQ$AAECAwQFBgc'
    },
    'crypt_bcrypt': {
      'input': r'$2a$05$CCCCCCCCCCCCCCCCCCCCC.E5YPO9kmyuRGyh0XouQYb4YMJKvyOeW'
    },
    'hash': {'input': 'abc'},
    'hash_file': {'input': 'ab' * 4096, 'inputFormat': 'hex'},
    'hash_all': {'input': 'abc', 'algorithms': hashAlgorithms.keys.toList()},
    'hash_x': {
      'input': 'abc',
      'algorithms': ['blake3', 'shake256'],
      'outputBits': 512
    },
    'hmac': {'key': 'k', 'message': 'm'},
    'mac_b2b': {'algorithm': 'blake2b', 'key': 'k', 'message': 'm'},
    'mac_b2s': {'algorithm': 'blake2s', 'key': 'k', 'message': 'm'},
    'mac_b3': {
      'algorithm': 'blake3',
      'key': k32,
      'keyFormat': 'hex',
      'message': 'm'
    },
    'mac_p': {
      'algorithm': 'poly1305',
      'key': k32,
      'keyFormat': 'hex',
      'message': 'm'
    },
    'argon2Hash': {'password': 'pw', 'preset': 'test'},
    'argon2Hash_s': {'password': 'pw', 'salt': 'saltsalt', 'preset': 'test'},
    'argon2Verify': {
      'password': 'pw',
      'encoded':
          r'$argon2id$v=19$m=32,t=3,p=4$c2FsdHNhbHQ$AAECAwQFBgcICQoLDA0ODw'
    },
    'bcryptHash': {'password': 'pw', 'cost': 4},
    'bcryptVerify': {
      'password': 'U*U',
      'encoded': r'$2a$05$CCCCCCCCCCCCCCCCCCCCC.E5YPO9kmyuRGyh0XouQYb4YMJKvyOeW'
    },
    'scrypt': {'password': 'pw', 'salt': 's', 'n': 16},
    'pbkdf2': {'password': 'pw', 'salt': 's', 'iterations': 1},
    'hkdf': {'ikm': '0b0b', 'salt': '00', 'info': 'x'},
    'hkdf_0': {'ikm': '0b0b'},
    'totp': {'secret': 'JBSWY3DPEHPK3PXP', 'label': 'a@b', 'issuer': 'X'},
    'totp_t': {'secret': 'JBSWY3DPEHPK3PXP', 'time': 59, 'algorithm': 'sha256'},
    'hotp': {'secret': 'JBSWY3DPEHPK3PXP', 'counter': 3, 'count': 2},
    'random': {'length': 16},
    'random_s': {
      'generator': 'xxh64',
      'seed': 7,
      'length': 16,
      'format': 'base64'
    },
    'uuid4': {'version': 4},
    'uuid5': {'version': 5, 'namespace': 'dns', 'name': 'x'},
    'uuid7': {'version': 7, 'count': 2},
    'uuid8': {'version': 8},
    'mlkem': {'level': 512},
    'mlkem_s': {'level': 1024, 'seed': '42' * 64},
    for (final al in aeadAlgorithms.keys) ...{
      'enc_$al': {
        'algorithm': al,
        'key': k32,
        'plaintext': 'hi',
        if (al != 'xsalsa20-poly1305') 'aad': 'a'
      },
      'encn_$al': {
        'algorithm': al,
        'key': k32,
        'plaintext': 'hi',
        'nonce': '00' * 12 + (al.startsWith('x') ? '00' * 12 : '')
      },
    },
    for (final c in ['aes', 'blowfish', 'twofish'])
      for (final m in (blockModes[c] ?? const <String>[])) ...{
        'blk_${c}_$m': {
          'cipher': c,
          'mode': m,
          'key': (m == 'xts' ? '00' * 16 + '11' * 16 : '00' * 16),
          'input': 'x' * 20
        },
        'blkd_${c}_$m': {
          'cipher': c,
          'mode': m,
          'direction': 'decrypt',
          'key': (m == 'xts' ? '00' * 16 + '11' * 16 : '00' * 16),
          'iv': '00' *
              (m == 'ige' ? 32 : (c == 'aes' || c == 'twofish' ? 16 : 8)),
          'input': '00' * 32,
          'inputFormat': 'hex',
          'padding': 'none'
        },
      },
    for (final c in streamCiphers.keys)
      'str_$c': {'cipher': c, 'key': k32, 'input': 'hi'},
  };
  final out = Directory(a[0]);
  var bad = 0;
  cases.forEach((name, args) {
    final op = name.split('_').first == 'enc' || name.startsWith('encn')
        ? 'aeadEncrypt'
        : name.startsWith('blk')
            ? 'blockCipher'
            : name.startsWith('str_')
                ? 'streamCipher'
                : name.startsWith('uuid')
                    ? 'uuid'
                    : name.split('_').first;
    final r = jsonDecode(runJson(op, jsonEncode(args))) as Map;
    if (r['error'] != null) {
      stderr.writeln('$name ERROR ${r['error']}');
      bad++;
      return;
    }
    final d = r['dart'];
    if (d is! String) {
      if (op != 'formats') {
        stderr.writeln('$name: no dart');
        bad++;
      }
      return;
    }
    File('${out.path}/${name.replaceAll('-', '_')}.dart')
        .writeAsStringSync('$d\n');
  });
  stderr.writeln('${cases.length} cases, $bad bad');
  if (bad > 0) exitCode = 1;
}

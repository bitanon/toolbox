// Copyright (c) 2026, Sudipto Chandra
// All rights reserved. Check LICENSE file for details.

// Checks the `dart` program of every operation, over a spread of options:
// each one must compile against the published libraries, run, and print
// the engine's answer. Every result teaches with its program, so a program
// that does something else is a bug.
//
//   dart run tool/check_snippets.dart [dir]     (default: build/snippets)
//
// It writes a package to <dir> (bin/<case>.dart, pubspec.yaml on the same
// libraries as this one), analyzes it, runs each program, and compares its
// output with the values the engine gave. Values that change from run to
// run (random keys, nonces, salts, UUIDs) are left out of the comparison.

import 'dart:convert';
import 'dart:io';

import 'package:bitanon_toolbox/engine.dart';

/// Programs whose output is checked by hand: what they print, or null to
/// only run them.
const _prints = {
  'argon2Verify': 'false', // the case's hash is made up
  'bcryptVerify': 'true',
  'mlkem': 'true',
  'mlkem_s': 'true',
  'mlkem_m': 'refused',
  'unicode': null,
  'formats': null,
};

/// Files the programs read long inputs from, and the argument they hold.
const _files = {
  'ek.hex': 'encapsulationKey',
  'dk.hex': 'decapsulationKey',
  'ct.hex': 'ciphertext',
};

/// Fields that describe a result rather than hold it.
const _described = {
  'dart', 'about', 'name', 'note', 'warning', 'label', 'kind', 'id', //
  'spec', 'algorithm', 'mode', 'part', 'type', 'network', 'encoding',
  'base', 'sizes', 'bits', 'bytes', 'level', 'version', 'memory',
};

/// An ML-KEM-512 encapsulation key and a ciphertext to it, from the seed
/// `42` * 64, made with the engine itself.
final mlkemKey = (jsonDecode(runJson(
    'mlkem',
    jsonEncode({
      'mode': 'keygen',
      'level': 512,
      'seed': '42' * 64,
    }))) as Map)['encapsulationKey'] as String;

final mlkemCiphertext = (jsonDecode(runJson(
    'mlkem',
    jsonEncode({
      'mode': 'encaps',
      'encapsulationKey': mlkemKey,
    }))) as Map)['ciphertext'] as String;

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
    'mlkem_m': {'level': 768, 'message': 'hi', 'tamper': true},
    'mlkem_k': {'mode': 'keygen', 'level': 512, 'seed': '42' * 64},
    'mlkem_e': {'mode': 'encaps', 'encapsulationKey': mlkemKey},
    'mlkem_d': {
      'mode': 'decaps',
      'seed': '42' * 64,
      'ciphertext': mlkemCiphertext
    },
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
  final dir = Directory(a.isEmpty ? 'build/snippets' : a[0]);
  final bin = Directory('${dir.path}/bin')..createSync(recursive: true);
  for (final f in bin.listSync()) {
    f.deleteSync();
  }
  final expected = <String, List<String>>{};
  var bad = 0;
  cases.forEach((name, args) {
    final op = _op(name);
    final r = jsonDecode(runJson(op, jsonEncode(args))) as Map;
    if (r['error'] != null) {
      stderr.writeln('$name: ERROR ${r['error']}');
      bad++;
      return;
    }
    final d = r['dart'];
    if (d is! String) {
      if (op != 'formats' && op != 'options') {
        stderr.writeln('$name: no dart');
        bad++;
      }
      return;
    }
    final file = name.replaceAll('-', '_');
    // Long keys are read from files, as a person would save them.
    for (final f in _files.entries) {
      if (d.contains("File('${f.key}')")) {
        File('${dir.path}/${f.key}').writeAsStringSync('${args[f.value]}');
      }
    }
    File('${bin.path}/$file.dart').writeAsStringSync('$d\n');
    if (_prints.containsKey(name)) {
      final p = _prints[name];
      expected[file] = p == null ? const [] : [p];
    } else {
      // Run again: what stays the same is the answer.
      final again = jsonDecode(runJson(op, jsonEncode(args))) as Map;
      final one = _leaves(r), two = _leaves(again).toSet();
      expected[file] = [
        for (final v in one)
          if (two.contains(v)) v
      ];
    }
  });
  // hash_file reads its input from a file, as a person would.
  File('${dir.path}/input.bin').writeAsBytesSync(List.filled(4096, 0xab));
  final deps =
      RegExp(r'^  (cipherlib|convertlib|hashlib): .*$', multiLine: true)
          .allMatches(File('pubspec.yaml').readAsStringSync())
          .map((m) => m[0])
          .join('\n');
  File('${dir.path}/pubspec.yaml').writeAsStringSync(
      'name: snippets\npublish_to: none\nenvironment:\n  sdk: ^3.6.0\n'
      'dependencies:\n$deps\n');

  _sh(dir, ['pub', 'get']);
  final analyze = _sh(dir, ['analyze', '--fatal-warnings', 'bin']);
  if (analyze.exitCode != 0) {
    stderr.writeln(analyze.stdout);
    bad++;
  }
  for (final e in expected.entries) {
    final run = _sh(dir, ['run', 'bin/${e.key}.dart'], quiet: true);
    final out = '${run.stdout}';
    if (run.exitCode != 0) {
      stderr.writeln('${e.key}: exit ${run.exitCode}\n${run.stderr}');
      bad++;
      continue;
    }
    if (e.value.isNotEmpty && !e.value.any(out.contains)) {
      stderr.writeln('${e.key}: printed none of the engine values\n'
          '  printed: ${out.trim().split('\n').take(3).join(' | ')}\n'
          '  engine:  ${e.value.take(3).join(' | ')}');
      bad++;
    }
  }
  stderr.writeln('${cases.length} cases, ${expected.length} programs, '
      '$bad failed');
  if (bad > 0) exitCode = 1;
}

String _op(String name) {
  if (name.startsWith('enc_') || name.startsWith('encn_')) return 'aeadEncrypt';
  if (name.startsWith('blk')) return 'blockCipher';
  if (name.startsWith('str_')) return 'streamCipher';
  if (name.startsWith('uuid')) return 'uuid';
  return name.split('_').first;
}

/// The result values of [r] worth finding in a program's output.
List<String> _leaves(Object? r, [String key = '']) {
  if (_described.contains(key)) return const [];
  return switch (r) {
    Map() => [
        for (final e in r.entries) ..._leaves(e.value, '${e.key}'),
      ],
    List() => [for (final x in r) ..._leaves(x, key)],
    String() when r.length >= 2 => [r],
    int() when '$r'.length >= 2 => ['$r'],
    _ => const [],
  };
}

ProcessResult _sh(Directory dir, List<String> args, {bool quiet = false}) {
  final r = Process.runSync(Platform.resolvedExecutable, args,
      workingDirectory: dir.path);
  if (!quiet && r.exitCode != 0) {
    stderr.writeln('dart ${args.join(' ')}: ${r.stderr}');
  }
  return r;
}

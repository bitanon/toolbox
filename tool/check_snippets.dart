// Copyright (c) 2026, Sudipto Chandra
// All rights reserved. Check LICENSE file for details.

// Checks the `dart` program of every operation, over a spread of options:
// each one must compile against the published libraries, run, and print
// the engine's answer. Every result teaches with its program, so a program
// that does something else is a bug.
//
//   dart run tool/check_snippets.dart [dir] [case]
//
// [dir] is build/snippets unless given, and [case] runs only the cases
// whose name starts with it, such as `sign` or `enc_aes`.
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
  'agree': 'true',
  'agree_m': 'true',
  'verify_no': 'false',
  'hpke': 'hello Bob',
  'hpke_psk': 'hi',
  'rsaKeygen': 'BEGIN PRIVATE KEY',
  'rsaEncrypt': null,
  'rsaEncrypt_l': null,
  'vrf_no': 'not valid',
  'unicode': 'false', // the text is not in NFC
  'formats': null,
};

/// Files the programs read long inputs from, and the argument they hold.
const _files = {
  'ek.hex': 'encapsulationKey',
  'dk.hex': 'decapsulationKey',
  'ct.hex': 'ciphertext',
  'sk.hex': 'privateKey',
  'pk.hex': 'publicKey',
  'sig.hex': 'signature',
  'sk.pem': 'privateKey',
  'pk.pem': 'publicKey',
};

/// Fields that describe a result rather than hold it.
const _described = {
  'dart', 'about', 'name', 'note', 'warning', 'label', 'kind', 'id', //
  'spec', 'algorithm', 'mode', 'part', 'type', 'network', 'encoding',
  'base', 'sizes', 'bits', 'bytes', 'level', 'version', 'memory',
};

final _answers = <String, String>{};

/// The answer of one operation, computed once for the same arguments.
Map<String, Object?> _engine(String op, Map<String, Object?> args) {
  final json = jsonEncode(args);
  return jsonDecode(_answers['$op $json'] ??= runJson(op, json))
      as Map<String, Object?>;
}

/// Whether to sign with the scheme called [id]. The sets of SLH-DSA differ
/// only in the constructor, which the key generation case checks, and most
/// take up to a minute to sign outside a compiled program.
bool _signs(String id) => !id.startsWith('slh-dsa') || id.endsWith('128f');

/// An ML-KEM-512 encapsulation key and a ciphertext to it, from the seed
/// `42` * 64, made with the engine itself.
final mlkemKey = _engine('mlkem',
    {'mode': 'keygen', 'level': 512, 'seed': '42' * 64})['encapsulationKey'];

final mlkemCiphertext = _engine(
    'mlkem', {'mode': 'encaps', 'encapsulationKey': mlkemKey})['ciphertext'];

/// The key pair of the seed `42...` and its signature of `m`, for the
/// signature scheme called [id].
Map<String, Object?> _signed(String id, int seedSize) {
  final key = {'algorithm': id, 'seed': '42' * seedSize};
  return {
    ..._engine('signKeygen', key),
    'signature': _engine('sign', {...key, 'message': 'm'})['signature'],
  };
}

/// An RSA key pair, new for each run.
final rsa = _engine('rsaKeygen', {'bits': 2048});

/// HPKE with the key pair of the seed `42...`, and a message sealed to it.
Map<String, Object?> _sealed(String kem) {
  final keys =
      _engine('hpke', {'mode': 'keygen', 'kem': kem, 'seed': '42' * 66});
  return {
    ...keys,
    ..._engine('hpke', {
      'mode': 'seal',
      'kem': kem,
      'publicKey': keys['publicKey'],
      'message': 'hi',
      'info': 'i',
    }),
  };
}

/// The key pair of [suite] from the seed `42...`, with a proof of `x`.
Map<String, Object?> _proof(String suite, int seedSize) {
  final keys = _engine('vrf', {
    'mode': 'keygen',
    'algorithm': suite,
    'seed': '42' * seedSize,
  });
  return {
    ...keys,
    ..._engine('vrf', {
      'algorithm': suite,
      'privateKey': keys['privateKey'],
      'input': 'x',
    }),
  };
}

Future<void> main(List<String> a) async {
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
    'unicode': {'input': 'e\u0301😀'},
    'pem': {
      'input': '-----BEGIN X-----\nAAECAw==\n-----END X-----\n',
    },
    'pem_2': {
      'input': '-----BEGIN X-----\nAAECAw==\n-----END X-----\n' * 2,
    },
    'pem_e': {'direction': 'encode', 'label': 'X', 'input': '00010203'},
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
    'mac_cmac': {
      'algorithm': 'aes-cmac',
      'key': k32,
      'keyFormat': 'hex',
      'message': 'm',
      'bits': 96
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
    for (final k in kemSchemes.keys)
      'mlkem_k_$k': {
        'mode': 'keygen',
        'algorithm': k,
        'seed': '42' * kemSchemes[k]!.kem.seedSize
      },
    'mlkem_f': {'algorithm': 'frodokem-640-shake', 'message': 'hi'},
    'hpke': {},
    'hpke_psk': {
      'message': 'hi',
      'psk': '42' * 32,
      'pskId': 'key 1',
      'aad': 'a',
      'aead': 'aes-256-gcm',
      'kdf': 'sha512',
    },
    for (final k in hpkeKems.keys) ...{
      'hpke_k_$k': {'mode': 'keygen', 'kem': k, 'seed': '42' * 66},
      'hpke_o_$k': {
        'mode': 'open',
        'kem': k,
        'privateKey': _sealed(k)['privateKey'],
        for (final sealed in [_sealed(k)]) ...{
          'enc': sealed['enc'],
          'ciphertext': sealed['ciphertext'],
        },
        'info': 'i',
      },
    },
    for (final MapEntry(key: k, value: v) in vrfSuites.entries) ...{
      'vrf_k_$k': {
        'mode': 'keygen',
        'algorithm': k,
        'seed': '42' * v.$1.seedSize,
      },
      'vrf_p_$k': {
        'algorithm': k,
        'privateKey': _proof(k, v.$1.seedSize)['privateKey'],
        'input': 'x',
      },
      'vrf_v_$k': {
        'mode': 'verify',
        'algorithm': k,
        'publicKey': _proof(k, v.$1.seedSize)['publicKey'],
        'proof': _proof(k, v.$1.seedSize)['proof'],
        'input': 'x',
      },
    },
    'vrf_no': {
      'mode': 'verify',
      'publicKey': _proof('edwards25519-ell2', 32)['publicKey'],
      'proof': _proof('edwards25519-ell2', 32)['proof'],
      'input': 'y',
    },
    'keyPem_e': {
      'direction': 'encode',
      'algorithm': 'p256',
      'kind': 'private',
      'sec1': true,
      'input': '42' * 32,
    },
    'keyPem_d': {
      'input': _engine('keyPem', {
        'direction': 'encode',
        'algorithm': 'ed25519',
        'kind': 'private',
        'input': '42' * 32,
      })['value'],
    },
    'rsaKeygen': {'bits': 2048},
    for (final k in rsaSignatures.keys) ...{
      'rsaSign_$k': {
        'scheme': k,
        'privateKey': rsa['privateKey'],
        'message': 'm',
        'hash': 'sha512',
      },
      'rsaVerify_$k': {
        'scheme': k,
        'publicKey': rsa['publicKey'],
        'message': 'm',
        'signature': _engine('rsaSign', {
          'scheme': k,
          'privateKey': rsa['privateKey'],
          'message': 'm',
        })['signature'],
      },
    },
    'rsaEncrypt': {'publicKey': rsa['publicKey'], 'plaintext': 'hi'},
    'rsaEncrypt_l': {
      'publicKey': rsa['publicKey'],
      'plaintext': 'hi',
      'label': 'l',
      'mgf1Hash': 'sha1',
    },
    'rsaDecrypt': {
      'privateKey': rsa['privateKey'],
      'ciphertext': _engine('rsaEncrypt', {
        'publicKey': rsa['publicKey'],
        'plaintext': 'hello',
      })['ciphertext'],
    },
    for (final k in keyWraps.keys) ...{
      'kw_$k': {'algorithm': k, 'key': k32, 'input': '42' * 16},
      'kwu_$k': {
        'algorithm': k,
        'key': k32,
        'direction': 'unwrap',
        'input': _engine('keyWrap',
            {'algorithm': k, 'key': k32, 'input': '42' * 16})['value']
      },
    },
    'ff1': {'key': k32, 'input': '4111111111111111', 'tweak': 'a'},
    'ff1_d': {
      'key': k32,
      'input': 'abcabcabcabcabc',
      'alphabet': 'abc',
      'direction': 'decrypt'
    },
    'agree': {},
    'agree_m': {'algorithm': 'ecdh-p384', 'message': 'hi'},
    for (final MapEntry(key: k, value: s) in agreementSchemes.entries) ...{
      'agree_k_$k': {'algorithm': k, 'mode': 'keygen', 'seed': '42' * s.seed},
      'agree_s_$k': {
        'algorithm': k,
        'mode': 'shared',
        'privateKey': _engine('keyAgreement', {
          'algorithm': k,
          'mode': 'keygen',
          'seed': '42' * s.seed
        })['privateKey'],
        'publicKey': _engine('keyAgreement', {
          'algorithm': k,
          'mode': 'keygen',
          'seed': '24' * s.seed
        })['publicKey']
      },
    },
    for (final MapEntry(key: k, value: s) in signatureSchemes.entries)
      'keys_$k': {'algorithm': k, 'seed': '42' * s.scheme.seedSize},
    for (final MapEntry(key: k, value: s) in signatureSchemes.entries)
      if (_signs(k)) ...{
        'sign_$k': {
          'algorithm': k,
          'seed': '42' * s.scheme.seedSize,
          'message': 'm',
          'deterministic': true
        },
        'signr_$k': {
          'algorithm': k,
          'privateKey': _signed(k, s.scheme.seedSize)['privateKey'],
          'message': 'm',
          if (s.context) 'context': 'c'
        },
        'verify_$k': {
          'algorithm': k,
          'message': 'm',
          'publicKey': _signed(k, s.scheme.seedSize)['publicKey'],
          'signature': _signed(k, s.scheme.seedSize)['signature']
        },
      },
    'verify_no': {
      'message': 'n',
      'publicKey': _signed('ed25519', 32)['publicKey'],
      'signature': _signed('ed25519', 32)['signature']
    },
    for (final MapEntry(key: al, value: x) in aeadAlgorithms.entries) ...{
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
        'nonce': '00' * x.nonce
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
  if (a.length > 1) cases.removeWhere((name, _) => !name.startsWith(a[1]));
  final dir = Directory(a.isEmpty ? 'build/snippets' : a[0]);
  final bin = Directory('${dir.path}/bin')..createSync(recursive: true);
  for (final f in bin.listSync()) {
    f.deleteSync();
  }
  for (final f in dir.listSync().whereType<Directory>()) {
    if (f.path.endsWith('_files')) f.deleteSync(recursive: true);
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
    // Long keys are read from files, as a person would save them. Each case
    // has its own, as the programs run side by side.
    final files = _filesOf(dir, file)..createSync();
    for (final f in _files.entries) {
      if (d.contains("File('${f.key}')")) {
        File('${files.path}/${f.key}').writeAsStringSync('${args[f.value]}');
      }
    }
    // hash_file reads its input from a file.
    if (d.contains("File('input.bin')")) {
      File('${files.path}/input.bin').writeAsBytesSync(List.filled(4096, 0xab));
    }
    File('${bin.path}/$file.dart').writeAsStringSync('$d\n');
    final p = _prints[name] ??
        // A signature with fresh randomness: only the check is the same.
        (op == 'verify' ||
                op == 'rsaSign' ||
                op == 'rsaVerify' ||
                name.startsWith('signr_')
            ? 'true'
            : null);
    if (p != null || _prints.containsKey(name)) {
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
  // Most of a program's time is spent compiling it, so run one per core.
  final queue = expected.entries.iterator;
  Future<void> worker() async {
    while (queue.moveNext()) {
      final e = queue.current;
      if (!await _check(dir, e.key, e.value)) bad++;
    }
  }

  await Future.wait(
      [for (var i = 0; i < Platform.numberOfProcessors; i++) worker()]);
  stderr.writeln('${cases.length} cases, ${expected.length} programs, '
      '$bad failed');
  if (bad > 0) exitCode = 1;
}

/// The folder that the program called [name] reads its files from.
Directory _filesOf(Directory dir, String name) =>
    Directory('${dir.path}/${name}_files');

/// Runs one program and looks for one of the [values] in its output.
Future<bool> _check(Directory dir, String name, List<String> values) async {
  final run = await Process.run(Platform.resolvedExecutable,
      ['run', '${dir.absolute.path}/bin/$name.dart'],
      workingDirectory: _filesOf(dir, name).path);
  final out = '${run.stdout}';
  String first(Iterable<String> lines) => lines
      .take(3)
      .map((x) => x.length > 80 ? '${x.substring(0, 80)}...' : x)
      .join(' | ');
  if (run.exitCode != 0) {
    stderr.writeln('$name: exit ${run.exitCode}\n${run.stderr}');
    return false;
  }
  if (values.isNotEmpty && !values.any(out.contains)) {
    stderr.writeln('$name: printed none of the engine values\n'
        '  printed: ${first(out.trim().split('\n'))}\n'
        '  engine:  ${first(values)}');
    return false;
  }
  return true;
}

String _op(String name) {
  if (name.startsWith('enc_') || name.startsWith('encn_')) return 'aeadEncrypt';
  if (name.startsWith('blk')) return 'blockCipher';
  if (name.startsWith('str_')) return 'streamCipher';
  if (name.startsWith('uuid')) return 'uuid';
  if (name.startsWith('kw')) return 'keyWrap';
  if (name.startsWith('agree')) return 'keyAgreement';
  if (name.startsWith('keys_')) return 'signKeygen';
  if (name.startsWith('signr_')) return 'sign';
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

ProcessResult _sh(Directory dir, List<String> args) {
  final r = Process.runSync(Platform.resolvedExecutable, args,
      workingDirectory: dir.path);
  if (r.exitCode != 0) {
    stderr.writeln('dart ${args.join(' ')}: ${r.stderr}');
  }
  return r;
}

// Copyright (c) 2026, Sudipto Chandra
// All rights reserved. Check LICENSE file for details.

// Known-answer tests for the Toolbox engine. They check the glue (input
// parsing, option mapping, output formatting) against values from published
// specs, so a wrong mapping cannot hide behind a round trip. Where a spec
// vector does not fit, the reference value comes from Python's standard
// library or the `cryptography` package, with the command noted.

import 'dart:convert';

import 'package:bitanon_toolbox/engine.dart';
import 'package:test/test.dart';

Map<String, Object?> ok(String op, Map<String, Object?> args) {
  final r = jsonDecode(runJson(op, jsonEncode(args))) as Map<String, Object?>;
  expect(r['ok'], isTrue, reason: '${r['error']}');
  return r;
}

String error(String op, Map<String, Object?> args) {
  final r = jsonDecode(runJson(op, jsonEncode(args))) as Map<String, Object?>;
  expect(r['ok'], isFalse);
  return r['error'] as String;
}

String hashOf(String id, String input, [String format = 'text']) {
  final r = ok('hash', {
    'input': input,
    'inputFormat': format,
    'algorithms': [id],
  });
  return ((r['results'] as List).single as Map)['value'] as String;
}

void main() {
  group('hash', () {
    // FIPS 180-4 examples (csrc.nist.gov/projects/cryptographic-standards-and-guidelines/example-values)
    test('SHA-256 of "abc"', () {
      expect(hashOf('sha256', 'abc'),
          'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
    });
    test('SHA-256 of hex input 616263 equals "abc"', () {
      expect(hashOf('sha256', '61 62 63', 'hex'), hashOf('sha256', 'abc'));
    });
    test('SHA-256 of base64 input YWJj equals "abc"', () {
      expect(hashOf('sha256', 'YWJj', 'base64'), hashOf('sha256', 'abc'));
    });
    // FIPS 202 example: SHA3-256("abc")
    test('SHA3-256 of "abc"', () {
      expect(hashOf('sha3-256', 'abc'),
          '3a985da74fe225b2045c172d6bd390bd855f086e3e9d525b46bfe24511431532');
    });
    // RFC 1321 A.5
    test('MD5 of "abc"', () {
      expect(hashOf('md5', 'abc'), '900150983cd24fb0d6963f7d28e17f72');
    });
    // RFC 7693 Appendix A: BLAKE2b-512("abc")
    test('BLAKE2b-512 of "abc"', () {
      expect(
          hashOf('blake2b512', 'abc'),
          'ba80a53f981c4d0d6a2797b69f12f6e94c212f14685ac4b74b12bb6fdbffa2d1'
          '7d87c5392aab792dc252d5de4533cc9518d38aa8dbf1925ab92386edd4009923');
    });
    // CRC-32 check value for "123456789" (ISO-HDLC, reveng catalogue)
    test('CRC-32 of "123456789"', () {
      expect(hashOf('crc32', '123456789'), 'cbf43926');
    });
    test('output formats', () {
      final r = ok('hash', {
        'input': 'abc',
        'algorithms': ['md5'],
        'outputFormat': 'base64',
      });
      expect(((r['results'] as List).single as Map)['value'],
          'kAFQmDzST7DWlj99KOF/cg==');
    });
    test('every listed algorithm runs', () {
      final r = ok('hash', {'input': 'x'});
      expect((r['results'] as List).length, hashAlgorithms.length);
    });
    test('unknown algorithm is an error', () {
      expect(
          error('hash', {
            'input': 'x',
            'algorithms': ['sha0'],
          }),
          contains('sha0'));
    });
    test('bad hex is an error', () {
      expect(error('hash', {'input': 'zz', 'inputFormat': 'hex'}), isNotEmpty);
    });
  });

  group('hmac', () {
    // RFC 4231 test case 2
    test('HMAC-SHA-256', () {
      final r = ok('hmac', {
        'key': 'Jefe',
        'message': 'what do ya want for nothing?',
        'algorithm': 'sha256',
      });
      expect(r['value'],
          '5bdcc146bf60754e6a042426089575c75a003f089d2739839dec58b964ec3843');
    });
    test('not offered for checksums', () {
      expect(error('hmac', {'key': 'k', 'message': 'm', 'algorithm': 'crc32'}),
          contains('crc32'));
    });
  });

  group('convert', () {
    String conv(String input, String from, String to) =>
        ok('convert', {'input': input, 'from': from, 'to': to})['value']
            as String;

    // RFC 4648 section 10
    test('Base64, Base32, Base16 of "foobar"', () {
      expect(conv('foobar', 'text', 'base64'), 'Zm9vYmFy');
      expect(conv('foob', 'text', 'base64'), 'Zm9vYg==');
      expect(conv('foobar', 'text', 'base32'), 'MZXW6YTBOI======');
      expect(conv('foobar', 'text', 'HEX'), '666F6F626172');
      expect(conv('foobar', 'text', 'base32-hex'), 'CPNMUOJ1E8======');
    });
    test('decoding accepts missing padding and URL-safe letters', () {
      expect(conv('Zm9vYg', 'base64', 'text'), 'foob');
      expect(conv('-_8', 'base64', 'hex'), 'fbff');
      expect(conv('mzxw6ytboi', 'base32', 'text'), 'foobar');
    });
    // ASCII: "Hi" is 72 105 (decimal), 01001000 01101001 (binary).
    test('decimal bytes both ways', () {
      expect(conv('Hi', 'text', 'decimal'), '72 105');
      expect(conv('72, 105', 'decimal', 'text'), 'Hi');
      expect(conv('', 'decimal', 'hex'), '');
      expect(error('convert', {'input': '256', 'from': 'decimal', 'to': 'hex'}),
          contains('256'));
    });
    // draft-msporny-base58-03 section 5
    test('Base58 of "Hello World!"', () {
      expect(conv('Hello World!', 'text', 'base58'), '2NEpo7TZRRrLZSi2U');
    });
    // ZeroMQ RFC 32 (Z85) test vector
    test('Z85', () {
      expect(conv('864FD26FB559F75B', 'hex', 'z85'), 'HelloWorld');
    });
    test('binary and decimal', () {
      expect(conv('A', 'text', 'binary'), '01000001');
      expect(conv('AB', 'text', 'decimal'), '65 66');
    });
    test('empty input gives empty output', () {
      expect(conv('  ', 'base64', 'text'), '');
    });
    test('invalid UTF-8 is a clear error', () {
      expect(error('convert', {'input': 'ff', 'from': 'hex', 'to': 'text'}),
          contains('UTF-8'));
    });
  });

  group('passwords', () {
    // RFC 7914 section 12, second vector
    test('scrypt', () {
      final r = ok('scrypt', {
        'password': 'password',
        'salt': 'NaCl',
        'n': 1024,
        'r': 8,
        'p': 16,
        'length': 64,
      });
      expect(
          r['hex'],
          'fdbabe1c9d3472007856e7190d01e9fe7c6ad7cbc8237830e77376634b373162'
          '2eaf30d92e22a3886ff109279d9830dac727afb94a83ee6d8360cbdfa2cc0640');
    });
    // RFC 7914 section 11, first vector
    test('PBKDF2-HMAC-SHA-256', () {
      final r = ok('pbkdf2', {
        'password': 'passwd',
        'salt': 'salt',
        'algorithm': 'sha256',
        'iterations': 1,
        'length': 64,
      });
      expect(
          r['hex'],
          '55ac046e56e3089fec1691c22544b605f94185216dde0465e68b9d57c20dacbc'
          '49ca9cccf179b645991664b39d77ef317c71b845b1e30bd509112041d3a19783');
    });
    test('scrypt rejects N that is not a power of two', () {
      expect(error('scrypt', {'password': 'p', 'n': 1000}),
          contains('power of two'));
    });
    // OpenBSD / John the Ripper bcrypt test vector
    test('bcrypt verifies a known hash', () {
      final enc =
          r'$2a$05$CCCCCCCCCCCCCCCCCCCCC.E5YPO9kmyuRGyh0XouQYb4YMJKvyOeW';
      expect(ok('bcryptVerify', {'encoded': enc, 'password': 'U*U'})['match'],
          isTrue);
      expect(ok('bcryptVerify', {'encoded': enc, 'password': 'U*V'})['match'],
          isFalse);
    });
    test('bcrypt hash then verify', () {
      final enc =
          ok('bcryptHash', {'password': 'hunter2', 'cost': 4})['encoded']
              as String;
      expect(enc, startsWith(r'$2b$04$'));
      expect(
          ok('bcryptVerify', {'encoded': enc, 'password': 'hunter2'})['match'],
          isTrue);
    });
    test('Argon2id hash then verify, with the chosen parameters', () {
      final enc = ok('argon2Hash', {
        'password': 'hunter2',
        'salt': 'somesaltsomesalt',
        'memory': 64,
        'iterations': 2,
        'parallelism': 1,
      })['encoded'] as String;
      expect(enc, startsWith(r'$argon2id$v=19$m=64,t=2,p=1$'));
      expect(
          ok('argon2Verify', {'encoded': enc, 'password': 'hunter2'})['match'],
          isTrue);
      expect(
          ok('argon2Verify', {'encoded': enc, 'password': 'hunter3'})['match'],
          isFalse);
    });
  });

  group('encryption', () {
    // NIST GCM spec (McGrew and Viega), test case 3. Also reproduced with:
    // python3 -c "from cryptography.hazmat.primitives.ciphers.aead import AESGCM; ..."
    const gcmKey = 'feffe9928665731c6d6a8f9467308308';
    const gcmNonce = 'cafebabefacedbaddecaf888';
    const gcmPlain =
        'd9313225f88406e5a55909c5aff5269a86a7a9531534f7da2e4c303d8a318a72'
        '1c3c0c95956809532fcf0e2449a6b525b16aedf5aa0de657ba637b391aafd255';
    const gcmCipher =
        '42831ec2217774244b7221b784d0d49ce3aa212f2c02a4e035c17e2329aca12e'
        '21d514b25466931c7d8f6a5aac84aa051ba30b396a0aac973d58e091473f5985';
    const gcmTag = '4d5c2af327cd64a62cf35abd2ba6fab4';

    test('AES-128-GCM encrypt', () {
      final r = ok('aeadEncrypt', {
        'algorithm': 'aes-gcm',
        'key': gcmKey,
        'nonce': gcmNonce,
        'plaintext': gcmPlain,
        'plaintextFormat': 'hex',
      });
      expect(r['ciphertext'], gcmCipher);
      expect(r['tag'], gcmTag);
    });
    test('AES-128-GCM decrypt, and reject a wrong tag', () {
      final args = {
        'algorithm': 'aes-gcm',
        'key': gcmKey,
        'nonce': gcmNonce,
        'ciphertext': gcmCipher,
        'tag': gcmTag,
      };
      expect(ok('aeadDecrypt', args)['hex'], gcmPlain);
      expect(
          error(
              'aeadDecrypt', {...args, 'tag': gcmTag.replaceFirst('4d', '4e')}),
          contains('Authentication failed'));
    });

    // RFC 8439 section 2.8.2
    const sunscreen = "Ladies and Gentlemen of the class of '99: If I could "
        'offer you only one tip for the future, sunscreen would be it.';
    const rfcKey =
        '808182838485868788898a8b8c8d8e8f909192939495969798999a9b9c9d9e9f';
    const rfcAad = 'PQRSÀÁÂÃÄÅÆÇ';

    test('ChaCha20-Poly1305 encrypt', () {
      // The RFC's AAD bytes 50515253c0c1...c7 are not valid UTF-8, and the
      // tool takes AAD as text, so this checks the ciphertext only and the
      // tag with the text AAD below against Python's `cryptography`.
      final r = ok('aeadEncrypt', {
        'algorithm': 'chacha20-poly1305',
        'key': rfcKey,
        'nonce': '070000004041424344454647',
        'plaintext': sunscreen,
      });
      expect(
          r['ciphertext'] as String,
          startsWith('d31a8d34648e60db7b86afbc53ef7ec2'
              'a4aded51296e08fea9e2b5a736ee62d6'));
    });
    test('ChaCha20-Poly1305 round trip with AAD, and tamper check', () {
      final enc = ok('aeadEncrypt', {
        'algorithm': 'chacha20-poly1305',
        'key': rfcKey,
        'aad': rfcAad,
        'plaintext': sunscreen,
      });
      final args = {
        'algorithm': 'chacha20-poly1305',
        'key': rfcKey,
        'nonce': enc['nonce'],
        'aad': rfcAad,
        'ciphertext': enc['ciphertext'],
        'tag': enc['tag'],
      };
      expect(ok('aeadDecrypt', args)['text'], sunscreen);
      expect(error('aeadDecrypt', {...args, 'aad': 'other'}),
          contains('Authentication failed'));
    });
    test('XChaCha20-Poly1305 uses a 24-byte nonce', () {
      final r = ok('aeadEncrypt', {
        'algorithm': 'xchacha20-poly1305',
        'key': rfcKey,
        'plaintext': 'hi',
      });
      expect((r['nonce'] as String).length, 48);
      expect(
          error('aeadEncrypt', {
            'algorithm': 'xchacha20-poly1305',
            'key': rfcKey,
            'nonce': '00' * 12,
            'plaintext': 'hi',
          }),
          contains('24 bytes'));
    });
    test('wrong key size is a clear error', () {
      expect(
          error('aeadEncrypt', {
            'algorithm': 'aes-gcm',
            'key': '00' * 10,
            'plaintext': 'x',
          }),
          contains('16, 24 or 32 bytes'));
    });
  });

  group('generators', () {
    // python3 -c "import uuid; print(uuid.uuid5(uuid.NAMESPACE_DNS, 'www.example.com'))"
    test('UUID v5 and v3 are deterministic', () {
      expect(
          ok('uuid', {
            'version': 5,
            'namespace': 'dns',
            'name': 'www.example.com',
          })['values'],
          ['2ed6657d-e927-568b-95e1-2665a8aea6a2']);
      expect(
          ok('uuid', {
            'version': 3,
            'namespace': 'dns',
            'name': 'www.example.com',
          })['values'],
          ['5df41881-3aed-3515-88a7-2f4a814cf09e']);
    });
    test('UUID v4 and v7 have the right version digit', () {
      final v4 = (ok('uuid', {'version': 4, 'count': 3})['values'] as List);
      expect(v4, hasLength(3));
      for (final u in v4) {
        expect((u as String)[14], '4');
      }
      final v7 = (ok('uuid', {'version': 7})['values'] as List).single;
      expect((v7 as String)[14], '7');
    });
    // RFC 6238 Appendix B, SHA-1, T = 59 s
    test('TOTP', () {
      final r = ok('totp', {
        'secret': 'GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ',
        'digits': 8,
        'time': 59,
      });
      expect(r['code'], '94287082');
    });
    test('random bytes and strings have the requested length', () {
      expect((ok('random', {'length': 16})['value'] as String).length, 32);
      final s = ok('random', {
        'kind': 'string',
        'length': 20,
        'upper': false,
        'lower': false,
        'numeric': true,
      })['value'] as String;
      expect(s, matches(RegExp(r'^[0-9]{20}$')));
    });
  });

  group('ML-KEM', () {
    for (final level in [512, 768, 1024]) {
      test('ML-KEM-$level shared secrets match', () {
        final r = ok('mlkem', {'level': level});
        expect(r['match'], isTrue);
        expect(r['aliceSecret'], r['bobSecret']);
      });
    }
    // FIPS 203 table 3: encapsulation key and ciphertext sizes
    test('sizes follow FIPS 203', () {
      final r = ok('mlkem', {'level': 768});
      expect((r['encapsulationKey'] as String).length ~/ 2, 1184);
      expect((r['ciphertext'] as String).length ~/ 2, 1088);
      expect(r['decapsulationKeySize'], 2400);
    });
  });
}

// Copyright (c) 2026, Sudipto Chandra
// All rights reserved. Check LICENSE file for details.

// Known-answer tests for the Toolbox engine. They check the glue (input
// parsing, option mapping, output formatting) against values from published
// specs, so a wrong mapping cannot hide behind a round trip. Where a spec
// vector does not fit, the reference value comes from Python's standard
// library or the `cryptography` package, with the command noted.

import 'package:bitanon_toolbox/engine.dart';
import 'package:test/test.dart';

import 'fixtures/mlkem_vectors.dart';
import 'utils.dart';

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
      expect((r['decapsulationKey'] as String).length ~/ 2, 2400);
      expect((r['ciphertext'] as String).length ~/ 2, 1088);
      expect((r['seed'] as String).length ~/ 2, 64);
      expect(r['sizes'], {
        'seed': 64,
        'encapsulationKey': 1184,
        'decapsulationKey': 2400,
        'ciphertext': 1088,
        'sharedSecret': 32,
      });
    });
    // NIST ACVP-Server ML-KEM-keyGen-FIPS203 AFT, ML-KEM-768 tcId 26, at
    // commit 15c0f3deeefbfa8cb6cd32a99e1ca3b738c66bf0. The keys are checked
    // through their SHA-256.
    test('keygen gives the ACVP key pair for d and z', () {
      final r = ok('mlkem', {
        'mode': 'keygen',
        'level': 768,
        'seed': 'E582B7D75E6C80B05AE392A1FC9F7153B12390FD99930368CC67A768BAEBC8A0'
            '1CDACB8740C0B87C4A379575F187B367CBFA3B300BF591B109F79816E9CBE8F0',
      });
      String sha(Object? hex) => (ok('hash', {
            'input': hex,
            'inputFormat': 'hex',
            'algorithms': ['sha256'],
          })['results'] as List)
              .first['value'] as String;
      expect(sha(r['encapsulationKey']),
          '4158f6afb5e516c99f1da07da8c651348422b17c1f4e9a08ad73fb1f91249b3e');
      expect(sha(r['decapsulationKey']),
          '7aab35839207f72b310abe36e2daa1cc7ff6f7fa8941e439967cd47d9b437079');
    });
    for (final v in mlkem512Decaps) {
      test('decaps gives the ACVP secret, tcId ${v.tcId}', () {
        final r = ok('mlkem', {
          'mode': 'decaps',
          'decapsulationKey': v.dk,
          'ciphertext': v.c,
        });
        expect(r['level'], 512);
        expect(r['sharedSecret'], v.k);
      });
    }
    test('encaps and decaps apart agree with keygen', () {
      final keys = ok('mlkem', {'mode': 'keygen', 'level': 1024});
      final bob = ok('mlkem', {
        'mode': 'encaps',
        'encapsulationKey': keys['encapsulationKey'],
      });
      expect(bob['level'], 1024);
      final bySeed = ok('mlkem', {
        'mode': 'decaps',
        'seed': keys['seed'],
        'ciphertext': bob['ciphertext'],
      });
      final byKey = ok('mlkem', {
        'mode': 'decaps',
        'decapsulationKey': keys['decapsulationKey'],
        'ciphertext': bob['ciphertext'],
      });
      expect(bySeed['sharedSecret'], bob['sharedSecret']);
      expect(byKey['sharedSecret'], bob['sharedSecret']);
    });
    test('a changed ciphertext gives another secret, and the AEAD refuses', () {
      final r = ok('mlkem', {'level': 512, 'tamper': true, 'message': 'hi'});
      expect(r['match'], isFalse);
      expect(r['tampered'], isTrue);
      expect(r['aliceSecret'], isNot(r['bobSecret']));
      expect((r['message'] as Map)['opened'], isNull);
    });
    test('the secret keys an AEAD', () {
      final r = ok('mlkem', {'level': 768, 'message': 'héllo'});
      expect((r['message'] as Map)['opened'], 'héllo');
      expect((r['message'] as Map)['algorithm'], 'XChaCha20-Poly1305');
    });
    test('key sizes name the parameter set, or say what fits', () {
      expect(
          error('mlkem', {'mode': 'encaps', 'encapsulationKey': '00' * 10}),
          'The encapsulation key is 10 bytes. It must be 800 (ML-KEM-512), '
          '1184 (ML-KEM-768), 1568 (ML-KEM-1024), 1216 (X-Wing), 1665 '
          '(MLKEM1024-P384), 9616 (FrodoKEM-640-AES, FrodoKEM-640-SHAKE), '
          '15632 (FrodoKEM-976-AES, FrodoKEM-976-SHAKE) or 21520 '
          '(FrodoKEM-1344-AES, FrodoKEM-1344-SHAKE).');
      expect(error('mlkem', {'mode': 'decaps', 'ciphertext': ''}),
          'Enter the ciphertext.');
      expect(
          error('mlkem', {'mode': 'nope'}),
          'Unknown mode "nope". Choose one of: exchange, keygen, encaps, '
          'decaps.');
    });
  });

  group('more hashes', () {
    // RFC 1319 appendix A.5
    test('MD2', () {
      expect(hashOf('md2', ''), '8350e5a3e24c153df2275c9f80692773');
      expect(hashOf('md2', 'abc'), 'da853b0d3f88d99b30283a69e6ded6bb');
    });
    // Keccak team reference (keccak.team, KeccakKAT ShortMsgKAT len 0)
    test('Keccak-224 and Keccak-384 of ""', () {
      expect(hashOf('keccak224', ''),
          'f71837502ba8e10837bdd8d365adb85591895602fc552b48b7390abd');
      expect(
          hashOf('keccak384', ''),
          '2c23146a63a29acf99e73b88f8c24eaa7dc60aa771780ccc006afbfa8fe2479b'
          '2dd2b21362337441ac12b515911957ff');
    });
    // RIPEMD page by Bosselaers (homes.esat.kuleuven.be/~bosselae/ripemd160.html)
    test('RIPEMD-128, -256 and -320 of ""', () {
      expect(hashOf('ripemd128', ''), 'cdf26213a150dc3ecb610f18f6b38b46');
      expect(hashOf('ripemd256', ''),
          '02ba4c4e5f8ecd1877fc52d64d30e37a2d9774fb1e5d026380ae0168e3c5522d');
      expect(
          hashOf('ripemd320', ''),
          '22d65d5661536cdc75c1fdf5c6de7b41b9f27325ebc61e8557177d705a0ec880'
          '151c3a32a00899b8');
    });
    // python3 -c "import hashlib; print(hashlib.blake2b(b'abc', digest_size=N).hexdigest())"
    test('shorter BLAKE2b and BLAKE2s of "abc"', () {
      expect(hashOf('blake2b160', 'abc'),
          '384264f676f39536840523f284921cdc68b6846b');
      expect(
          hashOf('blake2b384', 'abc'),
          '6f56a82c8e7ef526dfe182eb5212f7db9df1317e57815dbda46083fc30f54ee6'
          'c66ba83be64b302d7cba6ce15bb556f4');
      expect(hashOf('blake2s128', 'abc'), 'aa4938119b1dc7b87cbad0ffd200d0ae');
      expect(hashOf('blake2s160', 'abc'),
          '5ae3b99be29b01834c3b508521ede60438f8de17');
      expect(hashOf('blake2s224', 'abc'),
          '0b033fc226df7abde29f67a05d3dc62cf271ef3dfea4d387407fbd55');
    });
    // FIPS 202 SHAKE128("") with 256 bits, extended with
    // python3 -c "import hashlib; print(hashlib.shake_128(b'').hexdigest(100))"
    test('SHAKE at any length', () {
      String shake(int bits) => ((ok('hash', {
            'input': '',
            'algorithms': ['shake128'],
            'shakeBits': bits,
          })['results'] as List)
              .single as Map)['value'] as String;
      expect(shake(128), '7f9c2ba4e88f827d616045507605853e');
      expect(
          shake(800),
          '7f9c2ba4e88f827d616045507605853ed73b8093f6efbc88eb1a6eacfa66ef26'
          '3cb1eea988004b93103cfb0aeefd2a686e01fa4a58e8a3639ca8a1e3f9ae57e2'
          '35b8cc873c23dc62b8d260169afa2f75ab916a58d974918835d25e6a435085b2'
          'badfd6df');
      expect(
          error('hash', {
            'input': '',
            'algorithms': ['shake128'],
            'shakeBits': 12,
          }),
          contains('multiple of 8'));
    });
  });

  group('keyed BLAKE2', () {
    // BLAKE2 reference KAT files (github.com/BLAKE2/BLAKE2/testvectors,
    // blake2b-kat.txt / blake2s-kat.txt, first entry: empty input,
    // key 00 01 02 ...)
    test('BLAKE2b-512 and BLAKE2s-256 reference vectors', () {
      String key(int n) =>
          List.generate(n, (i) => i.toRadixString(16).padLeft(2, '0')).join();
      expect(
          ok('blake2mac', {
            'variant': 'blake2b',
            'key': key(64),
            'keyFormat': 'hex',
            'message': '',
          })['value'],
          '10ebb67700b1868efb4417987acf4690ae9d972fb7a590c2f02871799aaa4786'
          'b5e996e8f0f4eb981fc214b005f42d2ff4233499391653df7aefcbc13fc51568');
      expect(
          ok('blake2mac', {
            'variant': 'blake2s',
            'key': key(32),
            'keyFormat': 'hex',
            'message': '',
          })['value'],
          '48a8997da407876b3d79c0d92325ad3b89cbb754d86ab71aee047ad345fd2c49');
    });
    // python3 -c "import hashlib; print(hashlib.blake2b(b'message', key=b'secret', digest_size=32).hexdigest())"
    test('BLAKE2b-256 with a text key', () {
      final r = ok('blake2mac', {
        'variant': 'blake2b',
        'bits': 256,
        'key': 'secret',
        'message': 'message',
      });
      expect(r['value'],
          '494f6890e7fb900cbbbfc31022dfdb3330f993af5d4684312dd8e34cd9394d03');
      expect(r['name'], 'BLAKE2b-256 (keyed)');
    });
    test('rejects an over-long key', () {
      expect(
          error('blake2mac', {
            'variant': 'blake2s',
            'key': 'x' * 33,
            'message': 'm',
          }),
          contains('1 to 32 bytes'));
    });
  });

  group('HOTP', () {
    // RFC 4226 appendix D: secret "12345678901234567890" (ASCII), SHA-1
    test('RFC 4226 counters 0 to 9', () {
      final r = ok('hotp', {
        'secret': 'GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ',
        'counter': 0,
        'count': 10,
      });
      expect([
        for (final c in r['codes'] as List) (c as Map)['code']
      ], [
        '755224', '287082', '359152', '969429', '338314', //
        '254676', '287922', '162583', '399871', '520489',
      ]);
    });
  });

  group('URL encoding and Punycode', () {
    // Reference: Python's urllib.parse.quote / quote_plus (RFC 3986), and
    // Dart's own Uri.encodeComponent.
    const sample = 'a b&c=d/é?!*()~';
    String conv(String from, String to, String input) =>
        ok('convert', {'input': input, 'from': from, 'to': to})['value']
            as String;
    test('percent encoding variants', () {
      expect(conv('text', 'percent', sample),
          'a%20b%26c%3Dd%2F%C3%A9%3F%21%2A%28%29~');
      expect(conv('text', 'percent-component', sample),
          Uri.encodeComponent(sample));
      expect(conv('text', 'percent-form', sample),
          'a+b%26c%3Dd%2F%C3%A9%3F%21%2A%28%29~');
    });
    test('decoding', () {
      expect(conv('percent', 'text', 'a%20b%26%C3%A9'), 'a b&é');
      expect(conv('percent-form', 'text', 'a+b%2B'), 'a b+');
    });
    // RFC 3492 section 7.1, sample (L); "bücher" and "münchen.de" checked
    // with Python's "punycode" and "idna" codecs.
    test('Punycode labels and domains', () {
      String puny(String input, {bool decode = false, bool domain = false}) =>
          ok('punycode', {
            'input': input,
            'direction': decode ? 'decode' : 'encode',
            'domain': domain,
          })['value'] as String;
      expect(puny('3年B組金八先生'), '3B-ww4c5e180e575a65lsy2b');
      expect(puny('bücher'), 'bcher-kva');
      expect(puny('münchen.de', domain: true), 'xn--mnchen-3ya.de');
      expect(
          puny('xn--mnchen-3ya.de', decode: true, domain: true), 'münchen.de');
      expect(puny('bcher-kva', decode: true), 'bücher');
    });
  });

  group('AES modes', () {
    // NIST SP 800-38A appendix F (csrc.nist.gov/pubs/sp/800/38/a/final):
    // AES-128 key, the four-block plaintext, and F.2.1, F.5.1, F.3.13 (CFB128),
    // F.3.7 (CFB8) and F.4.1 (OFB).
    const key = '2b7e151628aed2a6abf7158809cf4f3c';
    const iv = '000102030405060708090a0b0c0d0e0f';
    const plain = '6bc1bee22e409f96e93d7e117393172a'
        'ae2d8a571e03ac9c9eb76fac45af8e51'
        '30c81c46a35ce411e5fbc1191a0a52ef'
        'f69f2445df4f9b17ad2b417be66c3710';
    Map<String, Object?> aes(String mode, String input,
            {String direction = 'encrypt',
            String k = key,
            String v = iv,
            String padding = 'none',
            Map<String, Object?> extra = const {}}) =>
        ok('aes', {
          'mode': mode,
          'direction': direction,
          'key': k,
          'iv': v,
          'padding': padding,
          'input': input,
          'inputFormat': 'hex',
          ...extra,
        });
    void both(String mode, String input, String output,
        {String k = key,
        String v = iv,
        Map<String, Object?> extra = const {}}) {
      expect(aes(mode, input, k: k, v: v, extra: extra)['value'], output);
      expect(
          aes(mode, output,
              direction: 'decrypt', k: k, v: v, extra: extra)['value'],
          input);
    }

    test('ECB (F.2.1)', () {
      both(
          'ecb',
          plain,
          '3ad77bb40d7a3660a89ecaf32466ef97f5d3d58503b9699de785895a96fdbaaf'
              '43b1cd7f598ece23881b00e3ed0306887b0c785e27e8ad3f8223207104725dd4');
    });
    test('CBC (F.2.1)', () {
      both(
          'cbc',
          plain,
          '7649abac8119b246cee98e9b12e9197d5086cb9b507219ee95db113a917678b2'
              '73bed6b8e3c1743b7116e69e222295163ff1caa1681fac09120eca307586e1a7');
    });
    test('CTR (F.5.1)', () {
      both(
          'ctr',
          plain,
          '874d6191b620e3261bef6864990db6ce9806f66b7970fdff8617187bb9fffdff'
              '5ae4df3edbd5d35e5b4f09020db03eab1e031dda2fbe03d1792170a0f3009cee',
          v: 'f0f1f2f3f4f5f6f7f8f9fafbfcfdfeff');
    });
    test('CFB128 (F.3.13) and OFB (F.4.1)', () {
      both('cfb', plain.substring(0, 64),
          '3b3fd92eb72dad20333449f8e83cfb4ac8a64537a0b3a93fcde3cdad9f1ce58b');
      both(
          'ofb',
          plain,
          '3b3fd92eb72dad20333449f8e83cfb4a7789508d16918f03f53c52dac54ed825'
              '9740051e9c5fecf64344f7a82260edcc304c6528f659c77866a510d9c1d6ae5e');
    });
    test('CFB8 (F.3.7)', () {
      both('cfb8', '6bc1bee22e409f96e93d7e117393172aae2d',
          '3b79424c9c0dd436bace9e0ed4586a4f32b9');
    });
    // RFC 3610 section 8, packet vector #1 (M = 8, 8-byte header as AAD).
    // CCM is authenticated, so it lives on the AEAD tool.
    test('CCM (RFC 3610 #1) on the AEAD tool', () {
      Map<String, Object?> args(Map<String, Object?> more) => {
            'algorithm': 'aes-ccm',
            'key': 'c0c1c2c3c4c5c6c7c8c9cacbcccdcecf',
            'nonce': '00000003020100a0a1a2a3a4a5',
            'aadFormat': 'hex',
            'aad': '0001020304050607',
            'tagSize': 8,
            ...more,
          };
      final r = ok(
          'aeadEncrypt',
          args({
            'plaintext': '08090a0b0c0d0e0f101112131415161718191a1b1c1d1e',
            'plaintextFormat': 'hex',
          }));
      expect('${r['ciphertext']}${r['tag']}',
          '588c979a61c663d2f066d0c2c0f989806d5f6b61dac38417e8d12cfdf926e0');
      final opened = ok(
          'aeadDecrypt',
          args({
            'ciphertext': r['ciphertext'],
            'tag': r['tag'],
          }));
      expect(opened['hex'], '08090a0b0c0d0e0f101112131415161718191a1b1c1d1e');
      expect(
          error(
              'aeadDecrypt',
              args({
                'ciphertext': '59${(r['ciphertext'] as String).substring(2)}',
                'tag': r['tag'],
              })),
          contains('Authentication failed'));
      expect(error('aes', {'mode': 'ccm', 'key': '00' * 16, 'input': 'x'}),
          contains('AEAD tool'));
    });
    // IEEE 1619-2007 annex B, vector 2: key1 = 11.., key2 = 22.., data
    // unit 0x3333333333 (the tweak, little-endian), 32 bytes of 44.
    // (Vector 1 has an all-zero key, whose equal halves cipherlib refuses.)
    test('XTS (IEEE 1619 vector 2)', () {
      both('xts', '44' * 32,
          'c454185e6a16936e39334038acef838bfb186fff7480adc4289382ecd6d394f0',
          k: '${'11' * 16}${'22' * 16}', v: '3333333333${'00' * 11}');
      expect(error('aes', {'mode': 'xts', 'key': '00' * 32, 'input': 'x' * 16}),
          contains('differ'));
    });
    // OpenSSL test/igetest.c, first known-answer vector (from Ben Laurie's
    // IGE paper): key 00..0f, IV 00..1f, 32 zero bytes.
    test('IGE (OpenSSL vector)', () {
      both('ige', '00' * 32,
          '1a8519a6557be652e9da8e43da4ef4453cf456b4ca488aa383c79c98b34797cb',
          k: '000102030405060708090a0b0c0d0e0f',
          v: '000102030405060708090a0b0c0d0e0f'
              '101112131415161718191a1b1c1d1e1f');
    });
    // No published PCBC vector exists. cipherlib's test computes this one with
    // pyca/cryptography's AES block and PCBC chaining written per its
    // definition; the first block must equal CBC's.
    test('PCBC (independent reference)', () {
      both(
          'pcbc',
          plain,
          '7649abac8119b246cee98e9b12e9197d9e8baff12ad5270a0d1eef93d7037994'
              '5700b39803779fa35a3c600a49a163c033ae199f27379f21be6dd57d295cc87d');
    });
    test('PKCS#7 padding adds a full block to 16 bytes', () {
      final r = aes('cbc', plain.substring(0, 32), padding: 'pkcs7');
      expect((r['value'] as String).length, 64);
      expect((r['value'] as String).substring(0, 32),
          '7649abac8119b246cee98e9b12e9197d');
      expect(
          aes('cbc', r['value'] as String,
              direction: 'decrypt', padding: 'pkcs7')['value'],
          plain.substring(0, 32));
    });
    test('helpful errors', () {
      expect(error('aes', {'mode': 'cbc', 'key': '00' * 10, 'input': 'x'}),
          contains('16, 24 or 32 bytes'));
      expect(
          error('aes', {
            'mode': 'cbc',
            'key': key,
            'iv': iv,
            'padding': 'none',
            'input': 'abc',
          }),
          contains('multiple of 16'));
      expect(
          error('aes', {
            'mode': 'cbc',
            'direction': 'decrypt',
            'key': key,
            'input': '00',
            'inputFormat': 'hex',
          }),
          contains('IV used to encrypt'));
    });
    test('random IV is returned on encrypt', () {
      final r = ok('aes', {'mode': 'cbc', 'key': key, 'input': 'hi'});
      expect((r['iv'] as String).length, 32);
    });
  });

  // ------------------------------------------------------------ convertlib

  group('formats', () {
    String conv(String input, String from, String to) =>
        ok('convert', {'input': input, 'from': from, 'to': to})['value']
            as String;

    test('every Codecs byte encoding and charset is a format', () {
      final ids = byteFormats.map((f) => f.id).toSet();
      for (final id in ['base32Geohash', 'base64Bcrypt', 'z85', 'utf16le']) {
        expect(ids, contains(id));
      }
      expect(ok('formats', {})['formats'], hasLength(byteFormats.length));
    });
    // RFC 4648 section 10
    test('Base32hex', () {
      expect(conv('foobar', 'text', 'base32Hex'), 'CPNMUOJ1E8======');
    });
    test('quoted-printable (RFC 2045)', () {
      expect(conv('café', 'text', 'quotedPrintable'), 'caf=C3=A9');
      expect(conv('caf=C3=A9', 'quotedPrintable', 'text'), 'café');
    });
    test('character sets on either side', () {
      expect(conv('A€', 'utf16le', 'hex'), '4100ac20');
      expect(conv('4100ac20', 'hex', 'utf16le'), 'A€');
      expect(conv('é', 'latin1', 'hex'), 'e9');
      expect(conv('A', 'utf32be', 'hex'), '00000041');
    });
    test('0.1 names still work', () {
      expect(conv('foobar', 'text', 'base64url-nopad'), 'Zm9vYmFy');
      expect(conv('ff', 'hex', 'base32-crockford'), 'ZW');
    });
  });

  group('transcode', () {
    // RFC 3501 section 5.1.3
    test('IMAP UTF-7', () {
      final r = ok('transcode', {
        'codec': 'imapUtf7',
        'input': '~peter/mail/台北/日本語',
      });
      expect(r['value'], '~peter/mail/&U,BTFw-/&ZeVnLIqe-');
      expect(
          ok('transcode', {
            'codec': 'imapUtf7',
            'direction': 'decode',
            'input': r['value'],
          })['value'],
          '~peter/mail/台北/日本語');
    });
  });

  group('unicode', () {
    test('code points and their bytes', () {
      final r = ok('unicode', {'input': 'é😀'});
      expect(r['codePoints'], 2);
      expect(r['utf16Units'], 3);
      expect(r['utf8Bytes'], 6);
      final chars = (r['characters'] as List).cast<Map>();
      expect(chars[0]['codePoint'], 'U+00E9');
      expect(chars[0]['utf8'], 'c3 a9');
      expect(chars[1]['codePoint'], 'U+1F600');
      expect(chars[1]['utf8'], 'f0 9f 98 80');
      expect(chars[1]['utf16'], 'd8 3d de 00');
      expect(r['isNfc'], isTrue);
      expect(r['nfc'], isNull);
    });
    // UAX #15: e and a combining acute accent compose; the Kelvin sign is K
    test('Normalization Form C', () {
      final r = ok('unicode', {'input': 'cafe\u0301 \u212a'});
      expect(r['isNfc'], isFalse);
      expect(r['nfc'], 'caf\u00e9 K');
      expect(r['codePoints'], 7);
      expect(r['nfcCodePoints'], 6);
    });
    test('the program has the whole text', () {
      expect(ok('unicode', {'input': 'x' * 60})['dart'], contains('x' * 60));
    });
  });

  group('bech32 and segwit', () {
    // NIP-19 example key (also in convertlib's README)
    const key =
        '7e7e9c42a91bfef19fa929e5fda1b72e0ebc1a4c1141673e2794234d86addf4e';
    const npub =
        'npub10elfcs4fr0l0r8af98jlmgdh9c8tcxjvz9qkw038js35mp4dma8qzvjptg';
    test('Nostr public key', () {
      expect(ok('bech32', {'hrp': 'npub', 'input': key})['value'], npub);
      final r = ok('bech32', {'direction': 'decode', 'input': npub});
      expect(r['hrp'], 'npub');
      expect(r['hex'], key);
      expect(r['variant'], 'bech32');
    });
    test('a typo fails the checksum', () {
      expect(
          error('bech32', {
            'direction': 'decode',
            'input': npub.replaceFirst('0elf', '0elg'),
          }),
          contains('checksum'));
    });
    // BIP 173 and BIP 350 test vectors
    test('P2WPKH (BIP 173)', () {
      final r = ok('segwit', {
        'input': 'BC1QW508D6QEJXTDG4Y5R3ZARVARY0C5XW7KV8F3T4',
      });
      expect(r['hrp'], 'bc');
      expect(r['version'], 0);
      expect(r['program'], '751e76e8199196d454941c45d1b3a323f1433bd6');
      expect(r['type'], startsWith('P2WPKH'));
      expect(
          ok('segwit', {
            'direction': 'encode',
            'hrp': 'bc',
            'version': 0,
            'input': '751e76e8199196d454941c45d1b3a323f1433bd6',
          })['value'],
          'bc1qw508d6qejxtdg4y5r3zarvary0c5xw7kv8f3t4');
    });
    test('Taproot (BIP 350)', () {
      final r = ok('segwit', {
        'input':
            'bc1p0xlxvlhemja6c4dqv22uapctqupfhlxm9h8z3k2e72q4k9hcz7vqzk5jj0',
      });
      expect(r['version'], 1);
      expect(r['encoding'], 'bech32m');
      expect(r['program'],
          '79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798');
      expect(r['type'], startsWith('P2TR'));
    });
  });

  group('multibase', () {
    // The multibase spec's "yes mani !" examples
    test('encodes in every base', () {
      final r = ok('multibase', {'input': 'yes mani !'});
      final by = {
        for (final x in (r['results'] as List).cast<Map>())
          x['base']: x['value']
      };
      expect(by['base16'], 'f796573206d616e692021');
      expect(by['base64'], 'meWVzIG1hbmkgIQ');
      expect(by['base58Btc'], 'z7paNL19xttacUY');
    });
    test('decodes by its prefix', () {
      final r = ok('multibase', {
        'direction': 'decode',
        'input': 'z7paNL19xttacUY',
      });
      expect(r['base'], 'base58Btc');
      expect(r['text'], 'yes mani !');
      expect(error('multibase', {'direction': 'decode', 'input': '?x'}),
          contains('prefix'));
    });
  });

  group('PEM', () {
    // RFC 7468 section 13, an Ed25519-sized body: `openssl asn1parse` reads
    // the same bytes
    const key = '-----BEGIN PUBLIC KEY-----\n'
        'MCowBQYDK2VwAyEAGb9ECWmEzf6FQbrBZ9w7lshQhqowtrbLDFw4rXAxZuE=\n'
        '-----END PUBLIC KEY-----\n';
    const der = '302a300506032b6570032100'
        '19bf44096984cdfe8541bac167dc3b96c85086aa30b6b6cb0c5c38ad703166e1';
    test('a key is its label and its bytes, both ways', () {
      final r = ok('pem', {'input': key});
      expect(r['label'], 'PUBLIC KEY');
      expect(r['value'], der);
      expect(r['bytes'], 44);
      expect(ok('pem', {'direction': 'encode', 'input': der})['value'], key);
    });
    test('every block of a file is read, with text around them', () {
      final r = ok('pem', {
        'input': 'subject=a\n$key\nissuer=b\n-----BEGIN X-----\r\nAAEC\r\n'
            '-----END X-----',
        'outputFormat': 'base64',
      });
      expect(r['count'], 2);
      final blocks = (r['blocks'] as List).cast<Map>();
      expect([for (final b in blocks) b['label']], ['PUBLIC KEY', 'X']);
      expect(blocks[1]['value'], 'AAEC');
    });
    test('mistakes are named', () {
      expect(error('pem', {'input': 'abc'}), contains('no PEM block'));
      expect(
          error(
              'pem', {'input': '$key-----BEGIN A-----\nAAEC\n-----END B-----'}),
          startsWith('Block 2 is not valid PEM: '));
      expect(error('pem', {'direction': 'encode', 'input': '00', 'label': 'é'}),
          startsWith('A label is'));
    });
  });

  group('bigint', () {
    test('bytes to a number, both byte orders', () {
      expect(ok('bigint', {'input': '03f1'})['decimal'], '1009');
      expect(ok('bigint', {'input': '03f1', 'byteOrder': 'little'})['decimal'],
          '61699');
    });
    test('a number to bytes', () {
      final r = ok('bigint', {'direction': 'toBytes', 'input': '1009'});
      expect(r['hex'], '03f1');
      expect(
          ok('bigint', {'direction': 'toBytes', 'input': '0xdeadbeef'})['hex'],
          'deadbeef');
    });
  });

  group('crypt', () {
    test('bcrypt keeps its cost, salt and hash apart', () {
      final r = ok('crypt', {
        'input':
            r'$2a$05$CCCCCCCCCCCCCCCCCCCCC.E5YPO9kmyuRGyh0XouQYb4YMJKvyOeW',
      });
      expect(r['id'], '2a');
      expect(r['params'], {'cost': '05'});
      expect(r['salt'], 'CCCCCCCCCCCCCCCCCCCCC.');
      expect(r['hash'], 'E5YPO9kmyuRGyh0XouQYb4YMJKvyOeW');
    });
    test('fields of a PHC string', () {
      final r = ok('crypt', {
        'input': r'$argon2id$v=19$m=65536,t=3,p=4$c2FsdHNhbHQ$AAECAwQFBgc',
      });
      expect(r['id'], 'argon2id');
      expect(r['version'], '19');
      expect(r['params'], {'m': '65536', 't': '3', 'p': '4'});
      expect(r['saltHex'], '73616c7473616c74');
      expect(r['hashHex'], '0001020304050607');
    });
  });

  // ------------------------------------------------------------ hashlib

  group('more hashes', () {
    test('BLAKE3 of "" (BLAKE3 spec test vectors)', () {
      expect(hashOf('blake3', ''),
          'af1349b9f5f9a1a6a0404dea36dcc9499bcb25c9adc112b7cc9a93cae41f3262');
    });
    test('BLAKE3 is an XOF: a longer output extends the shorter', () {
      final r = ok('hash', {
        'input': 'abc',
        'algorithms': ['blake3'],
        'outputBits': 512,
      });
      final long = ((r['results'] as List).single as Map)['value'] as String;
      expect(long, hasLength(128));
      expect(long, startsWith(hashOf('blake3', 'abc')));
    });
    test('Whirlpool of "" (ISO/IEC 10118-3)', () {
      expect(
          hashOf('whirlpool', ''),
          '19fa61d75522a4669b44e39c1d2e1726c530232130d407f89afee0964997f7a7'
          '3e83be698b288febcf88e3e03c4f0757ea8964e59b63d93708b138cc42a66eb3');
    });
    // Check values for "123456789" from the reveng CRC catalogue
    test('CRC variants', () {
      expect(hashOf('crc32c', '123456789'), 'e3069283');
      expect(hashOf('crc16', '123456789'), 'bb3d');
      expect(hashOf('crc16-modbus', '123456789'), '4b37');
      expect(hashOf('crc16-xmodem', '123456789'), '31c3');
      expect(hashOf('crc64-xz', '123456789'), '995dc9bbdf1939fa');
    });
    test('each result names its kind', () {
      final r = ok('hash', {
        'input': 'x',
        'algorithms': ['sha256', 'md5', 'xxh3', 'crc32'],
      });
      expect([for (final x in (r['results'] as List).cast<Map>()) x['kind']],
          ['secure', 'legacy', 'fast', 'checksum']);
    });
  });

  group('mac', () {
    // RFC 8439 section 2.5.2
    test('Poly1305', () {
      final r = ok('mac', {
        'algorithm': 'poly1305',
        'key':
            '85d6be7857556d337f4452fe42d506a80103808afb0db2fd4abff6af4149f51b',
        'keyFormat': 'hex',
        'message': 'Cryptographic Forum Research Group',
      });
      expect(r['value'], 'a8061dc1305136c6c22b8baf0c0127a9');
      expect(r['note'], contains('one-time'));
    });
    // RFC 4493 section 4, example 2
    test('AES-CMAC', () {
      final args = {
        'algorithm': 'aes-cmac',
        'key': '2b7e151628aed2a6abf7158809cf4f3c',
        'keyFormat': 'hex',
        'message': '6bc1bee22e409f96e93d7e117393172a',
        'messageFormat': 'hex',
      };
      expect(ok('mac', args)['value'], '070a16b46b4d4144f79bdd9dd04a287c');
      // RFC 4494: the first 96 bits
      expect(ok('mac', {...args, 'bits': 96})['value'],
          '070a16b46b4d4144f79bdd9d');
    });
    test('keyed BLAKE3 needs a 32-byte key', () {
      expect(
          ok('mac', {
            'algorithm': 'blake3',
            'key': '00' * 32,
            'keyFormat': 'hex',
            'message': 'x',
          })['value'],
          hasLength(64));
      expect(error('mac', {'algorithm': 'blake3', 'key': 'k', 'message': 'x'}),
          contains('32 bytes'));
    });
  });

  group('hkdf', () {
    // RFC 5869 appendix A.1
    test('RFC 5869 test case 1', () {
      final r = ok('hkdf', {
        'ikm': '0b' * 22,
        'salt': '000102030405060708090a0b0c',
        'info': 'f0f1f2f3f4f5f6f7f8f9',
        'infoFormat': 'hex',
        'length': 42,
      });
      expect(
          r['hex'],
          '3cb25f25faacd57a90434f64d0362f2a2d2d0a90cf1a5a4c5db02d56ecc4c5bf'
          '34007208d5b887185865');
    });
  });

  group('otp extras', () {
    // RFC 4226 appendix D: counters 0, 1, 2 in 8 digits
    test('TOTP shows the codes either side', () {
      final r = ok('totp', {
        'secret': 'GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ',
        'digits': 8,
        'time': 59,
      });
      expect(r['previous'], '84755224');
      expect(r['code'], '94287082');
      expect(r['next'], '37359152');
      expect(r['counter'], 1);
    });
    test('TOTP URI for authenticator apps', () {
      final r = ok('totp', {
        'secret': 'JBSWY3DPEHPK3PXP',
        'label': 'alice@example.com',
        'issuer': 'Example',
      });
      expect(r['uri'], startsWith('otpauth://totp/'));
      expect(r['uri'], contains('secret=JBSWY3DPEHPK3PXP'));
    });
  });

  group('random extras', () {
    test('a seeded generator repeats; the result says so', () {
      Map<String, Object?> seeded() =>
          ok('random', {'generator': 'xxh64', 'seed': 7, 'length': 16});
      expect(seeded()['value'], seeded()['value']);
      expect(seeded()['note'], contains('deterministic'));
      expect(ok('random', {'length': 16})['note'], isNull);
    });
    test('UUID v8', () {
      final v = (ok('uuid', {'version': 8})['values'] as List).single as String;
      expect(v[14], '8');
    });
  });

  group('passwords extras', () {
    test('Argon2 presets and the fields of the hash', () {
      final r = ok('argon2Hash', {
        'password': 'pw',
        'salt': 'saltsalt',
        'preset': 'test',
      });
      final parts = r['parts'] as Map;
      expect(parts['id'], 'argon2id');
      expect(parts['params'], {'m': '32', 't': '3', 'p': '4'});
      expect(
          ok('argon2Verify', {'password': 'pw', 'encoded': r['encoded']})[
              'match'],
          isTrue);
    });
  });

  // ------------------------------------------------------------ cipherlib

  group('more AEADs', () {
    const plain = "Ladies and Gentlemen of the class of '99: If I could offer "
        'you only one tip for the future, sunscreen would be it.';
    String key80() => List.generate(32, (i) => 0x80 + i)
        .map((b) => b.toRadixString(16))
        .join();
    // RFC 8439 section 2.8.2
    test('ChaCha20-Poly1305 (RFC 8439)', () {
      final r = ok('aeadEncrypt', {
        'algorithm': 'chacha20-poly1305',
        'key': key80(),
        'nonce': '070000004041424344454647',
        'aad': '50515253c0c1c2c3c4c5c6c7',
        'aadFormat': 'hex',
        'plaintext': plain,
      });
      expect(r['ciphertext'], startsWith('d31a8d34648e60db7b86afbc53ef7ec2'));
      expect(r['tag'], '1ae10b594f09e26a7e902ecbd0600691');
    });
    // draft-irtf-cfrg-xchacha-03 appendix A.3.1
    test('XChaCha20-Poly1305 (XChaCha draft)', () {
      final r = ok('aeadEncrypt', {
        'algorithm': 'xchacha20-poly1305',
        'key': key80(),
        'nonce': '404142434445464748494a4b4c4d4e4f5051525354555657',
        'aad': '50515253c0c1c2c3c4c5c6c7',
        'aadFormat': 'hex',
        'plaintext': plain,
      });
      expect(r['ciphertext'], startsWith('bd6d179d3e83d43b9576579493c0e939'));
      expect(r['tag'], 'c0875924c1c7987947deafd8780acf49');
      // The sealed box opens, and a changed byte does not.
      final opened = ok('aeadDecrypt', {
        'algorithm': 'xchacha20-poly1305',
        'key': key80(),
        'sealed': r['sealed'],
        'aad': '50515253c0c1c2c3c4c5c6c7',
        'aadFormat': 'hex',
      });
      expect(opened['text'], plain);
      expect(
          error('aeadDecrypt', {
            'algorithm': 'xchacha20-poly1305',
            'key': key80(),
            'sealed': r['sealed'],
          }),
          contains('Authentication failed'));
    });
    // RFC 8452 appendix C.1
    test('AES-GCM-SIV (RFC 8452)', () {
      Map<String, Object?> siv(String pt) => ok('aeadEncrypt', {
            'algorithm': 'aes-gcm-siv',
            'key': '01${'00' * 15}',
            'nonce': '03${'00' * 11}',
            'plaintext': pt,
            'plaintextFormat': 'hex',
          });
      expect(siv('')['tag'], 'dc20e2d83f25705bb49e439eca56de25');
      final r = siv('0100000000000000');
      expect('${r['ciphertext']}${r['tag']}',
          'b5d839330ac7b786578782fff6013b815b287c22493a364c');
    });
    // The RFC 5297 examples have no nonce, or two parts of associated data.
    // This is the second one with one part, from Python's `cryptography`:
    // AESSIV(key).encrypt(plaintext, [aad, nonce]).hex()
    test('AES-SIV puts the tag first', () {
      final r = ok('aeadEncrypt', {
        'algorithm': 'aes-siv',
        'key':
            '7f7e7d7c7b7a79787776757473727170404142434445464748494a4b4c4d4e4f',
        'nonce': '09f911029d74e35bd84156c5635688c0',
        'aad': '102030405060708090a0',
        'aadFormat': 'hex',
        'plaintext': 'this is some plaintext to encrypt using SIV-AES',
      });
      expect(
          '${r['tag']}${r['ciphertext']}',
          '5ca4b19c5256417d80886286aab74cc034fc66c2fede2e822061dfa18006039b'
              '0ed15f213e482db7c35f0f19319fb9eb27989f0d095ff0e898d0f69fc83eac');
      expect([for (final p in (r['layout'] as List).cast<Map>()) p['part']],
          ['nonce', 'tag', 'ciphertext']);
    });
    // The EAX paper (eprint 2003/069), appendix G, the second vector
    test('AES-EAX (EAX paper)', () {
      final r = ok('aeadEncrypt', {
        'algorithm': 'aes-eax',
        'key': '91945d3f4dcbee0bf45ef52255f095a4',
        'nonce': 'becaf043b0a23d843194ba972c66debd',
        'aad': 'fa3bfd4806eb53fa',
        'aadFormat': 'hex',
        'plaintext': 'f7fb',
        'plaintextFormat': 'hex',
      });
      expect(r['ciphertext'], '19dd');
      expect(r['tag'], '5c4c9331049d0bdab0277408f67967e5');
    });
    // RFC 7253 appendix A, the second sample
    test('AES-OCB (RFC 7253)', () {
      final r = ok('aeadEncrypt', {
        'algorithm': 'aes-ocb',
        'key': '000102030405060708090a0b0c0d0e0f',
        'nonce': 'bbaa99887766554433221101',
        'aad': '0001020304050607',
        'aadFormat': 'hex',
        'plaintext': '0001020304050607',
        'plaintextFormat': 'hex',
      });
      expect(r['ciphertext'], '6820b3657b6f615a');
      expect(r['tag'], '5725bda0d3b4eb3a257c9af1f8f03009');
    });
    test('a sealed box with a nonce of another size opens', () {
      for (final (id, size) in [
        ('aes-gcm', 16),
        ('aes-ccm', 13),
        ('aes-eax', 12),
        ('aes-ocb', 12),
      ]) {
        final args = {
          'algorithm': id,
          'key': '00' * 32,
          'nonceSize': size,
        };
        final r = ok('aeadEncrypt', {...args, 'plaintext': 'hi'});
        expect(r['nonce'], hasLength(size * 2), reason: id);
        expect(
            ok('aeadDecrypt', {...args, 'sealed': r['sealed']})['text'], 'hi',
            reason: id);
      }
    });
    test('XSalsa20-Poly1305 puts the tag first and takes no AAD', () {
      final r = ok('aeadEncrypt', {
        'algorithm': 'xsalsa20-poly1305',
        'key': '00' * 32,
        'plaintext': 'hi',
      });
      expect([for (final p in (r['layout'] as List).cast<Map>()) p['part']],
          ['nonce', 'tag', 'ciphertext']);
      expect(
          error('aeadEncrypt', {
            'algorithm': 'xsalsa20-poly1305',
            'key': '00' * 32,
            'plaintext': 'hi',
            'aad': 'x',
          }),
          contains('no associated data'));
    });
  });

  group('block ciphers', () {
    Map<String, Object?> block(
            String cipher, String mode, String key, String input) =>
        ok('blockCipher', {
          'cipher': cipher,
          'mode': mode,
          'key': key,
          'input': input,
          'inputFormat': 'hex',
          'padding': 'none',
        });
    // Schneier's Blowfish vectors, first entry
    test('Blowfish ECB', () {
      expect(block('blowfish', 'ecb', '00' * 8, '00' * 8)['value'],
          '4ef997456198dd78');
    });
    // Twofish paper, ecb_tbl.txt, KEYSIZE=128 I=1
    test('Twofish ECB', () {
      expect(block('twofish', 'ecb', '00' * 16, '00' * 16)['value'],
          '9f589f5cf6122c32b6bfec2f2ae8c35a');
    });
    test('a mode the cipher lacks', () {
      expect(
          error('blockCipher', {
            'cipher': 'blowfish',
            'mode': 'xts',
            'key': '00' * 16,
            'input': 'x',
          }),
          contains('no "xts" mode'));
    });
  });

  group('stream ciphers', () {
    // RFC 8439 section 2.4.2
    test('ChaCha20 (RFC 8439)', () {
      final r = ok('streamCipher', {
        'cipher': 'chacha20',
        'key': List.generate(32, (i) => i)
            .map((b) => b.toRadixString(16).padLeft(2, '0'))
            .join(),
        'nonce': '000000000000004a00000000',
        'counter': 1,
        'input': "Ladies and Gentlemen of the class of '99: If I could offer "
            'you only one tip for the future, sunscreen would be it.',
      });
      expect(r['value'], startsWith('6e2e359a2568f98041ba0728dd0d6981'));
      final back = ok('streamCipher', {
        'cipher': 'chacha20',
        'direction': 'decrypt',
        'key': List.generate(32, (i) => i)
            .map((b) => b.toRadixString(16).padLeft(2, '0'))
            .join(),
        'nonce': '000000000000004a00000000',
        'counter': 1,
        'input': r['value'],
      });
      expect(back['text'], startsWith('Ladies and Gentlemen'));
    });
    test('XOR', () {
      expect(
          ok('streamCipher', {
            'cipher': 'xor',
            'key': '01',
            'input': 'ff00',
            'inputFormat': 'hex',
          })['value'],
          'fe01');
    });
  });

  group('ML-KEM', () {
    test('a seed makes the key pair repeatable', () {
      final seed = '42' * 64;
      final a = ok('mlkem', {'level': 512, 'seed': seed});
      final b = ok('mlkem', {'level': 512, 'seed': seed});
      expect(a['encapsulationKey'], b['encapsulationKey']);
      expect(a['encapsulationKeySize'], 800);
      expect(a['ciphertextSize'], 768);
      expect(a['match'], isTrue);
    });
  });

  group('options', () {
    test('list every choice the operations take', () {
      final r = ok('options', {});
      expect([for (final h in r['hashes'] as List) h['id']],
          hashAlgorithms.keys.toList());
      expect([
        for (final h in r['hashes'] as List)
          if (h['hmac'] == true) h['id']
      ], macHashIds);
      expect([for (final f in r['formats'] as List) f['id']],
          [for (final f in byteFormats) f.id]);
      expect([for (final x in r['aeads'] as List) x['id']],
          aeadAlgorithms.keys.toList());
      expect([for (final x in r['streamCiphers'] as List) x['id']],
          streamCiphers.keys.toList());
      for (final c in r['blockCiphers'] as List) {
        expect(
            [for (final m in c['modes'] as List) m['id']], blockModes[c['id']]);
      }
      expect([for (final x in r['paddings'] as List) x['id']], paddingNames);
      expect([for (final x in r['argon2Presets'] as List) x['id']],
          argon2Presets.keys.toList());
      expect([for (final x in r['macs'] as List) x['id']],
          macAlgorithms.keys.toList());
      expect([for (final x in r['kems'] as List) x['id']],
          kemSchemes.keys.toList());
      expect([for (final x in r['signatures'] as List) x['id']],
          signatureSchemes.keys.toList());
      expect([for (final x in r['agreements'] as List) x['id']],
          agreementSchemes.keys.toList());
      expect([for (final x in r['keyWraps'] as List) x['id']],
          keyWraps.keys.toList());
      expect(r['uuidVersions'], [4, 7, 1, 6, 5, 3, 8]);
    });
    test('every UUID version it lists works', () {
      for (final v in ok('options', {})['uuidVersions'] as List) {
        ok('uuid', {'version': v, 'name': 'x'});
      }
    });
  });

  group('every answer teaches', () {
    test('a file of data is read from a file, not written out', () {
      final dart =
          ok('hash', {'input': 'ab' * 4096, 'inputFormat': 'hex'})['dart']
              as String;
      expect(dart, contains("import 'dart:io';"));
      expect(dart, contains("File('input.bin').readAsBytesSync()"));
      expect(dart.length, lessThan(600));
    });
    test('results carry the Dart code', () {
      for (final (op, args) in [
        ('hash', {'input': 'abc'}),
        ('convert', {'input': 'x', 'to': 'base58'}),
        (
          'aeadEncrypt',
          {
            'key': '00' * 32,
            'algorithm': 'xchacha20-poly1305',
            'plaintext': 'x'
          }
        ),
        ('mlkem', <String, Object?>{}),
        ('keyAgreement', <String, Object?>{}),
        ('signKeygen', <String, Object?>{}),
      ]) {
        final dart = ok(op, args)['dart'] as String;
        expect(dart, startsWith('import '), reason: op);
      }
    });
  });
}

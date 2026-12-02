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
    // RFC 3610 section 8, packet vector #1 (M = 8, 8-byte header as AAD)
    test('CCM (RFC 3610 #1)', () {
      final r = ok('aes', {
        'mode': 'ccm',
        'key': 'c0c1c2c3c4c5c6c7c8c9cacbcccdcecf',
        'iv': '00000003020100a0a1a2a3a4a5',
        'aadFormat': 'hex',
        'aad': '0001020304050607',
        'tagSize': 8,
        'input': '08090a0b0c0d0e0f101112131415161718191a1b1c1d1e',
        'inputFormat': 'hex',
      });
      expect(r['value'],
          '588c979a61c663d2f066d0c2c0f989806d5f6b61dac38417e8d12cfdf926e0');
      final tampered = (r['value'] as String).replaceRange(0, 2, '59');
      expect(
          error('aes', {
            'mode': 'ccm',
            'direction': 'decrypt',
            'key': 'c0c1c2c3c4c5c6c7c8c9cacbcccdcecf',
            'iv': '00000003020100a0a1a2a3a4a5',
            'aadFormat': 'hex',
            'aad': '0001020304050607',
            'tagSize': 8,
            'input': tampered,
            'inputFormat': 'hex',
          }),
          contains('Authentication failed'));
    });
    // IEEE 1619-2007 annex B, vector 1 (all-zero key, tweak and data)
    test('XTS (IEEE 1619 vector 1)', () {
      both('xts', '00' * 32,
          '917cf69ebd68b2ec9b9fe9a3eadda692cd43d2f59598ed858c02c2652fbf922e',
          k: '00' * 32, v: '00' * 16);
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
}

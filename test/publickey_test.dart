// Copyright (c) 2026, Sudipto Chandra
// All rights reserved. Check LICENSE file for details.

// Known answers for signatures, key agreement, the KEM hybrids, AES key
// wrap and FF1, from the published vectors of each specification.

import 'package:test/test.dart';

import 'fixtures/publickey_vectors.dart';
import 'utils.dart';

String sha256(Object? hex) => hashOf('sha256', hex as String, 'hex');

void main() {
  group('signatures', () {
    // RFC 8032 section 7.1, tests 1 and 2
    for (final (name, key, public, message, signature) in [
      (
        'TEST 1',
        '9d61b19deffd5a60ba844af492ec2cc44449c5697b326919703bac031cae7f60',
        'd75a980182b10ab7d54bfed3c964073a0ee172f3daa62325af021a68f707511a',
        '',
        'e5564300c360ac729086e2cc806e828a84877f1eb8e5d974d873e06522490155'
            '5fb8821590a33bacc61e39701cf9b46bd25bf5f0595bbe24655141438e7a100b'
      ),
      (
        'TEST 2',
        '4ccd089b28ff96da9db6c346ec114e0f5b8a319f35aba624da8cf6ed4fb8a6fb',
        '3d4017c3e843895a92b70aa74d1b7ebc9c982ccf2ec4968cc0cd55f12af4660c',
        '72',
        '92a009a9f0d4cab8720e820b5f642540a2b27b5416503f8fb3762223ebdb69da'
            '085ac1e43e15996e458f3613d0f11d8c387b2eaeb4302aeeb00d291612bb0c00'
      ),
    ]) {
      test('Ed25519 (RFC 8032, $name)', () {
        expect(ok('signKeygen', {'seed': key})['publicKey'], public);
        final args = {'message': message, 'messageFormat': 'hex'};
        final r = ok('sign', {...args, 'privateKey': key});
        expect(r['signature'], signature);
        expect(r['publicKey'], public);
        final check = {...args, 'publicKey': public, 'signature': signature};
        expect(ok('verify', check)['match'], isTrue);
        expect(ok('verify', {...check, 'message': '73'})['match'], isFalse);
      });
    }
    // RFC 8032 section 7.2, "foo"
    test('Ed25519 with a context (RFC 8032)', () {
      const args = {
        'message': 'f726936d19c800494e3fdaff20b276a8',
        'messageFormat': 'hex',
        'context': 'foo',
      };
      final r = ok('sign', {
        ...args,
        'privateKey':
            '0305334e381af78f141cb666f6199f57bc3495335a256a95bd2a55bf546663f6',
      });
      expect(
          r['signature'],
          '55a4cc2f70a54e04288c5f4cd1e45a7bb520b36292911876cada7323198dd87a'
          '8b36950b95130022907a7fb7c4e9b2d5f6cca685a587b4b21f4b888e4e7edb0d');
      final check = {
        ...args,
        'publicKey': r['publicKey'],
        'signature': r['signature'],
      };
      expect(ok('verify', check)['match'], isTrue);
      expect(ok('verify', {...check, 'context': 'bar'})['match'], isFalse);
      expect(ok('verify', {...check, 'context': ''})['match'], isFalse);
    });
    // RFC 8032 section 7.3
    test('Ed25519ph (RFC 8032)', () {
      final r = ok('sign', {
        'algorithm': 'ed25519ph',
        'message': 'abc',
        'privateKey':
            '833fe62409237b9d62ec77587520911e9a759cec1d19755b7da901b96dca3d42',
      });
      expect(
          r['signature'],
          '98a70222f0b8121aa9d30f813d683f809e462b469c7ff87639499bb94e6dae41'
          '31f85042463c2a355a2003d062adf5aaa10b8c61e636062aaad11c2a26083406');
    });
    test('Ed25519 takes the 64-byte key of libsodium and OpenSSH', () {
      const seed =
          '9d61b19deffd5a60ba844af492ec2cc44449c5697b326919703bac031cae7f60';
      final keys = ok('signKeygen', {'seed': seed});
      final short = ok('sign', {'message': 'm', 'privateKey': seed});
      final long = ok(
          'sign', {'message': 'm', 'privateKey': '$seed${keys['publicKey']}'});
      expect(long['signature'], short['signature']);
      // A 64-byte key whose second half is another public key.
      expect(error('sign', {'message': 'm', 'privateKey': '$seed$seed'}),
          startsWith('The private key is not valid'));
    });

    // RFC 6979 appendix A.2.6, P-384 with SHA-384, "sample"
    const p384 =
        '6b9d3dad2e1b8c1c05b19875b6659f4de23c3b667bf297ba9aa47740787137d8'
        '96d5724e4c70a825f872c9ea60d2edf5';
    const p384Public =
        '04ec3a4e415b4e19a4568618029f427fa5da9a8bc4ae92e02e06aae5286b300c'
        '64def8f0ea9055866064a254515480bc138015d9b72d7d57244ea8ef9ac0c621'
        '896708a59367f9dfb9f54ca84b3f1c9db1288b231c3ae0d4fe7344fd25332647'
        '20';
    const p384Sample =
        '94edbb92a5ecb8aad4736e56c691916b3f88140666ce9fa73d64c4ea95ad133c'
        '81a648152e44acf96e36dd1e80fabe4699ef4aeb15f178cea1fe40db2603138f'
        '130e740a19624526203b6351d0a3a94fa329c145786e679e7b82c71a38628ac8';
    test('ECDSA P-384 (RFC 6979)', () {
      final r = ok('sign', {
        'algorithm': 'ecdsa-p384',
        'message': 'sample',
        'privateKey': p384,
        'deterministic': true,
      });
      expect(r['signature'], p384Sample);
      expect(r['publicKey'], p384Public);
      for (final public in [
        p384Public,
        // The same point, compressed: its y is even.
        '02${p384Public.substring(2, 98)}',
      ]) {
        expect(
            ok('verify', {
              'algorithm': 'ecdsa-p384',
              'message': 'sample',
              'publicKey': public,
              'signature': p384Sample,
            })['match'],
            isTrue);
      }
      // Without `deterministic` each signature is new, and still verifies.
      final fresh = ok('sign', {
        'algorithm': 'ecdsa-p384',
        'message': 'sample',
        'privateKey': p384,
      });
      expect(fresh['signature'], isNot(p384Sample));
      expect(
          ok('verify', {
            'algorithm': 'ecdsa-p384',
            'message': 'sample',
            'publicKey': p384Public,
            'signature': fresh['signature'],
          })['match'],
          isTrue);
    });
    // Project Wycheproof, ecdsa_secp384r1_sha384_test.json, tcId 2 and 6,
    // at commit cb2308fa39a7451e03405ef4796d62dc9924d82d
    test('ECDSA P-384 with DER signatures (Wycheproof)', () {
      for (final (valid, public, message, signature) in [
        (
          true,
          '0429bdb76d5fa741bfd70233cb3a66cc7d44beb3b0663d92a8136650478bcefb'
              '61ef182e155a54345a5e8e5e88f064e5bc9a525ab7f764dad3dae1468c2b419f'
              '3b62b9ba917d5e8c4fb1ec47404a3fc76474b2713081be9db4c00e043ada9fc4'
              'a3',
          '4d7367',
          '3066023100d7143a836608b25599a7f28dec6635494c2992ad1e2bbeecb7ef60'
              '1a9c01746e710ce0d9c48accb38a79ede5b9638f3402310080f9e165e8c61035'
              'bf8aa7b5533960e46dd0e211c904a064edb6de41f797c0eae4e327612ee3f816'
              'f4157272bb4fabc9'
        ),
        (
          false, // s is missing its leading zero
          '042da57dda1089276a543f9ffdac0bff0d976cad71eb7280e7d9bfd9fee4bdb2'
              'f20f47ff888274389772d98cc5752138aa4b6d054d69dcf3e25ec49df870715e'
              '34883b1836197d76f8ad962e78f6571bbc7407b0d6091f9e4d88f01427440617'
              '4f',
          '313233343030',
          '3064023012b30abef6b5476fe6b612ae557c0425661e26b44b1bfe19daf2ca28'
              'e3113083ba8e4ae4cc45a0320abd3394f1c548d70230e7bf25603e2d07076ff3'
              '0b7a2abec473da8b11c572b35fc631991d5de62ddca7525aaba89325dfd04fec'
              'c47bff426f82'
        ),
      ]) {
        final r = ok('verify', {
          'algorithm': 'ecdsa-p384-der',
          'message': message,
          'messageFormat': 'hex',
          'publicKey': public,
          'signature': signature,
        });
        expect(r['match'], valid);
      }
    });

    for (final v in mldsaKeygen) {
      test('ML-DSA-${v.set} key generation (ACVP)', () {
        final r =
            ok('signKeygen', {'algorithm': 'ml-dsa-${v.set}', 'seed': v.seed});
        expect(sha256(r['publicKey']), v.pkSha256);
        expect(sha256(r['privateKey']), v.skSha256);
        expect(r['name'], 'ML-DSA-${v.set}');
      });
    }
    for (final v in mldsaSign) {
      test('ML-DSA-44 signing (ACVP tcId ${v.tcId})', () {
        final r = ok('sign', {
          'algorithm': 'ml-dsa-44',
          'privateKey': v.privateKey,
          'message': v.message,
          'messageFormat': 'hex',
          'context': v.context,
          'contextFormat': 'hex',
          'deterministic': true,
        });
        expect(sha256(r['signature']), v.sigSha256);
        expect(sha256(r['publicKey']), v.pkSha256);
      });
    }
    for (final v in mldsaVerify) {
      test('ML-DSA-44 verification (ACVP tcId ${v.tcId})', () {
        final r = ok('verify', {
          'algorithm': 'ml-dsa-44',
          'publicKey': v.publicKey,
          'message': v.message,
          'messageFormat': 'hex',
          'context': v.context,
          'contextFormat': 'hex',
          'signature': v.signature,
        });
        expect(r['match'], v.valid);
      });
    }

    test('every scheme signs from its seed and verifies', () {
      for (final s in (ok('options', {})['signatures'] as List).cast<Map>()) {
        // SLH-DSA is slow here: see cipherlib_012_test.dart.
        if (s['family'] == 'SLH-DSA') continue;
        final keys = ok('signKeygen', {'algorithm': s['id']});
        final context = s['context'] == true
            ? {'context': 'login'}
            : const <String, String>{};
        final signed = ok('sign', {
          'algorithm': s['id'],
          'message': 'héllo',
          'seed': keys['seed'],
          ...context,
        });
        expect(signed['publicKey'], keys['publicKey']);
        for (final k in ['seed', 'privateKey', 'publicKey']) {
          expect(keys[k], hasLength((s[k] as int) * 2), reason: s['name']);
        }
        final check = {
          'algorithm': s['id'],
          'message': 'héllo',
          'publicKey': keys['publicKey'],
          'signature': signed['signature'],
          ...context,
        };
        expect(ok('verify', check)['match'], isTrue, reason: s['name']);
        expect(ok('verify', {...check, 'message': 'hello'})['match'], isFalse,
            reason: s['name']);
      }
    });

    test('mistakes are named', () {
      expect(error('sign', {'message': 'm'}),
          'Enter the private key, or the seed it comes from.');
      expect(
          error('sign', {'message': 'm', 'privateKey': '00' * 31}),
          'The Ed25519 private key must be 32 or 64 bytes. This one is 31 '
          'bytes.');
      expect(error('sign', {'algorithm': 'rsa', 'message': 'm'}),
          startsWith('Unknown algorithm "rsa". Choose one of: ed25519, '));
      expect(
          error('sign', {
            'algorithm': 'ecdsa-p384',
            'message': 'm',
            'privateKey': '01' * 48,
            'context': 'x',
          }),
          'ECDSA P-384 takes no context.');
      expect(
          error('sign', {
            'algorithm': 'ecdsa-p384',
            'message': 'm',
            'privateKey': '00' * 48,
          }),
          startsWith('The private key is not valid'));
      expect(
          error('sign', {
            'message': 'm',
            'privateKey': '00' * 32,
            'context': 'x' * 256,
          }),
          'The context must be at most 255 bytes. This one is 256 bytes.');
      expect(
          error('verify', {
            'algorithm': 'ecdsa-p384',
            'message': 'm',
            'publicKey': '04${'00' * 96}',
            'signature': '00' * 96,
          }),
          startsWith('The public key is not valid'));
      final short = ok('verify', {
        'message': 'm',
        'publicKey': '3d4017c3e843895a92b70aa74d1b7ebc'
            '9c982ccf2ec4968cc0cd55f12af4660c',
        'signature': '00' * 63,
      });
      expect(short['match'], isFalse);
      expect(short['note'],
          'An Ed25519 signature is 64 bytes. This one is 63 bytes.');
    });
  });

  group('key agreement', () {
    // RFC 7748 section 6.1
    const alice =
        '77076d0a7318a57d3c16c17251b26645df4c2f87ebc0992ab177fba51db92c2a';
    const alicePublic =
        '8520f0098930a754748b7ddcb43ef75a0dbf3a0d26381af4eba4a98eaa9b4e6a';
    const bob =
        '5dab087e624a8a4b79e17f8b83800ee66f3bb1292618b6fd1c2f8b27ff88e0eb';
    const bobPublic =
        'de9edb7d7b7dc1b4d35b61c2ece435373f8343c85b78674dadfc7e146f882b4f';
    test('X25519 (RFC 7748)', () {
      expect(ok('keyAgreement', {'mode': 'keygen', 'seed': alice})['publicKey'],
          alicePublic);
      for (final (mine, theirs) in [(alice, bobPublic), (bob, alicePublic)]) {
        final r = ok('keyAgreement',
            {'mode': 'shared', 'privateKey': mine, 'publicKey': theirs});
        expect(r['sharedSecret'],
            '4a5d9d5ba4ce2de1728e3bf480350f25e07e21c947d19e3376f09b3c1e161742');
      }
    });
    // Project Wycheproof, ecdh_secp384r1_ecpoint_test.json, tcId 1 and 2,
    // at commit cb2308fa39a7451e03405ef4796d62dc9924d82d
    test('ECDH P-384 (Wycheproof), and a compressed public key', () {
      const x =
          '790a6e059ef9a5940163183d4a7809135d29791643fc43a2f17ee8bf677ab84f'
          '791b64a6be15969ffa012dd9185d8796';
      const y =
          'd9b954baa8a75e82df711b3b56eadff6b0f668c3b26b4b1aeb308a1fcc1c680d'
          '329a6705025f1c98a0b5e5bfcb163caa';
      for (final public in ['04$x$y', '02$x']) {
        final r = ok('keyAgreement', {
          'algorithm': 'ecdh-p384',
          'mode': 'shared',
          'privateKey':
              '766e61425b2da9f846c09fc3564b93a6f8603b7392c785165bf20da948c49fd1'
                  'fb1dee4edd64356b9f21c588b75dfd81',
          'publicKey': public,
        });
        expect(
            r['sharedSecret'],
            '6461defb95d996b24296f5a1832b34db05ed031114fbe7d98d098f93859866e4'
            'de1e229da71fef0c77fe49b249190135');
      }
    });
    test('both sides derive one key, and it seals a message', () {
      for (final id in ['x25519', 'ecdh-p384']) {
        final r = ok('keyAgreement', {'algorithm': id, 'message': 'héllo'});
        expect(r['match'], isTrue);
        expect(r['aliceSecret'], r['bobSecret']);
        expect((r['message'] as Map)['opened'], 'héllo');
        // The key is HKDF-SHA-256 of the secret over both public keys.
        final key = ok('hkdf', {
          'ikm': r['aliceSecret'],
          'info': '${r['alicePublicKey']}${r['bobPublicKey']}',
          'infoFormat': 'hex',
        });
        expect(r['key'], key['hex']);
      }
    });
    test('public keys that give away the secret are refused', () {
      // Wycheproof x25519 tcId 32, and ECDH P-384 tcId 773
      expect(
          error('keyAgreement', {
            'mode': 'shared',
            'privateKey': alice,
            'publicKey': '00' * 32,
          }),
          startsWith('The public key is not valid'));
      expect(
          error('keyAgreement', {
            'algorithm': 'ecdh-p384',
            'mode': 'shared',
            'privateKey': '01' * 48,
            'publicKey': '04${'00' * 96}',
          }),
          startsWith('The public key is not valid'));
      expect(error('keyAgreement', {'mode': 'shared', 'privateKey': alice}),
          'Enter the X25519 public key.');
    });
  });

  group('hybrid KEMs', () {
    for (final (id, name, v) in [
      ('x-wing', 'X-Wing', xwing),
      ('mlkem1024-p384', 'MLKEM1024-P384', mlkem1024p384),
    ]) {
      test('$name (draft vector)', () {
        final keys =
            ok('mlkem', {'mode': 'keygen', 'algorithm': id, 'seed': v.seed});
        expect(keys['encapsulationKey'], v.encapsulationKey);
        expect(keys['name'], name);
        expect(keys['level'], isNull);
        for (final key in [
          {'seed': v.seed},
          {'decapsulationKey': keys['decapsulationKey']},
        ]) {
          final r = ok(
              'mlkem', {'mode': 'decaps', 'ciphertext': v.ciphertext, ...key});
          expect(r['name'], name);
          expect(r['sharedSecret'], v.sharedSecret);
        }
        final bob = ok('mlkem',
            {'mode': 'encaps', 'encapsulationKey': keys['encapsulationKey']});
        final again = ok('mlkem', {
          'mode': 'decaps',
          'ciphertext': bob['ciphertext'],
          'seed': v.seed
        });
        expect(again['sharedSecret'], bob['sharedSecret']);
      });
      test('$name runs a whole exchange', () {
        final r = ok('mlkem', {'algorithm': id, 'message': 'hi'});
        expect(r['match'], isTrue);
        expect((r['message'] as Map)['opened'], 'hi');
        final t =
            ok('mlkem', {'algorithm': id, 'message': 'hi', 'tamper': true});
        expect(t['match'], isFalse);
        expect((t['message'] as Map)['opened'], isNull);
      });
    }
    test('a key of another KEM is named', () {
      final keys = ok('mlkem', {'mode': 'keygen', 'level': 512});
      expect(
          error('mlkem', {
            'mode': 'decaps',
            'ciphertext': xwing.ciphertext,
            'decapsulationKey': keys['decapsulationKey'],
          }),
          'The decapsulation key is for ML-KEM-512, but the ciphertext is '
          'for X-Wing.');
      expect(error('mlkem', {'algorithm': 'kyber'}),
          startsWith('Unknown algorithm "kyber". Choose one of: ml-kem-512,'));
    });
  });

  group('AES key wrap', () {
    // RFC 3394 sections 4.1 and 4.6, RFC 5649 section 6
    for (final (name, id, kek, key, wrapped) in [
      (
        'AES-KW (RFC 3394, 4.1)',
        'aes-kw',
        '000102030405060708090a0b0c0d0e0f',
        '00112233445566778899aabbccddeeff',
        '1fa68b0a8112b447aef34bd8fb5a7b829d3e862371d2cfe5',
      ),
      (
        'AES-KW (RFC 3394, 4.6)',
        'aes-kw',
        '000102030405060708090a0b0c0d0e0f101112131415161718191a1b1c1d1e1f',
        '00112233445566778899aabbccddeeff000102030405060708090a0b0c0d0e0f',
        '28c9f404c4b810f4cbccb35cfb87f8263f5786e2d80ed326cbc7f0e71a99f43b'
            'fb988b9b7a02dd21',
      ),
      (
        'AES-KWP (RFC 5649, 20 bytes)',
        'aes-kwp',
        '5840df6e29b02af1ab493b705bf16ea1ae8338f4dcc176a8',
        'c37b7e6492584340bed12207808941155068f738',
        '138bdeaa9b8fa7fc61f97742e72248ee5ae6ae5360d1ae6a5f54f373fa543b6a',
      ),
      (
        'AES-KWP (RFC 5649, 7 bytes)',
        'aes-kwp',
        '5840df6e29b02af1ab493b705bf16ea1ae8338f4dcc176a8',
        '466f7250617369',
        'afbeb0f07dfbf5419200f2ccb50bb24f',
      ),
    ]) {
      test(name, () {
        final wrap = {'algorithm': id, 'key': kek, 'input': key};
        expect(ok('keyWrap', wrap)['value'], wrapped);
        final unwrap = {...wrap, 'input': wrapped, 'direction': 'unwrap'};
        expect(ok('keyWrap', unwrap)['value'], key);
        expect(error('keyWrap', {...unwrap, 'input': '00$wrapped'}),
            contains('Nothing was unwrapped'));
        expect(error('keyWrap', {...unwrap, 'key': '00' * 16}),
            contains('Nothing was unwrapped'));
      });
    }
    test('AES-KW names the lengths it takes', () {
      expect(
          error('keyWrap', {'key': '00' * 16, 'input': '00' * 20}),
          'AES-KW wraps keys of 16 bytes or more, in steps of 8. This one is '
          '20 bytes: use AES-KWP.');
      expect(error('keyWrap', {'key': '00' * 15, 'input': '00' * 16}),
          'The master key must be 16, 24 or 32 bytes. This one is 15 bytes.');
      expect(error('keyWrap', {'key': '00' * 16}), 'Enter the key to wrap.');
    });
  });

  group('FF1', () {
    // NIST FF1samples.pdf, samples 1, 2, 3 and 9
    const base36 = '0123456789abcdefghijklmnopqrstuvwxyz';
    for (final (n, key, alphabet, tweak, plain, cipher) in [
      (1, '', null, '', '0123456789', '2433477484'),
      (2, '', null, '39383736353433323130', '0123456789', '6124200773'),
      (
        3,
        '',
        base36,
        '3737373770717273373737',
        '0123456789abcdefghi',
        'a9tv40mll9kdu509eum'
      ),
      (
        9,
        'ef4359d8d580aa4f7f036d6f04fc6a94',
        base36,
        '3737373770717273373737',
        '0123456789abcdefghi',
        'xs8a0azh2avyalyzuwd'
      ),
    ]) {
      test('NIST sample $n', () {
        final args = {
          'key': '2b7e151628aed2a6abf7158809cf4f3c$key',
          'input': plain,
          'tweak': tweak,
          'tweakFormat': 'hex',
          if (alphabet != null) 'alphabet': alphabet,
        };
        expect(ok('ff1', args)['value'], cipher);
        expect(
            ok('ff1', {...args, 'input': cipher, 'direction': 'decrypt'})[
                'value'],
            plain);
      });
    }
    test('mistakes are named, without the text', () {
      final key = '00' * 16;
      expect(error('ff1', {'key': key, 'input': '4111-1111'}),
          startsWith('Character 5 of the text is not in the alphabet.'));
      expect(error('ff1', {'key': key, 'input': '12345'}),
          contains('must be 6 to '));
      expect(error('ff1', {'key': key, 'input': '123456', 'alphabet': '1'}),
          startsWith('The alphabet does not work'));
      expect(error('ff1', {'key': key, 'input': 'aabbaabb', 'alphabet': 'aab'}),
          startsWith('The alphabet does not work'));
      expect(error('ff1', {'key': key, 'input': ''}), 'Enter the text.');
    });
  });
}

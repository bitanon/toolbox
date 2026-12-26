// Copyright (c) 2026, Sudipto Chandra
// All rights reserved. Check LICENSE file for details.

// Known answers for the operations on what cipherlib 0.12 added: more
// curves, Schnorr, SLH-DSA, the stateful signatures, DH, FrodoKEM, HPKE,
// ECVRF, RSA and key files.

import 'package:test/test.dart';

import 'fixtures/cipherlib_012_vectors.dart';
import 'utils.dart';

String sha256(Object? hex) => hashOf('sha256', hex as String, 'hex');

/// [hex] with its last bit flipped.
String flipped(String hex) {
  final last = int.parse(hex.substring(hex.length - 1), radix: 16) ^ 1;
  return '${hex.substring(0, hex.length - 1)}${last.toRadixString(16)}';
}

void main() {
  group('signatures', () {
    for (final v in signatureVectors) {
      test('${v.scheme} (${v.source})', () {
        final args = {
          'algorithm': v.scheme,
          'message': v.message,
          'messageFormat': 'hex',
        };
        final r = ok(
            'sign', {...args, 'privateKey': v.private, 'deterministic': true});
        expect(r['signature'], v.signature);
        expect(r['publicKey'], v.public);
        final check = {
          ...args,
          'publicKey': v.public,
          'signature': v.signature,
        };
        expect(ok('verify', check)['match'], isTrue);
        expect(ok('verify', {...check, 'message': '${v.message}00'})['match'],
            isFalse);
      });
    }

    for (final v in slhdsaVectors) {
      final id = v.set.toLowerCase();
      test('${v.set} key generation (OpenSSL)', () {
        final r = ok('signKeygen', {'algorithm': id, 'seed': v.seed});
        expect(r['name'], v.set);
        expect(r['privateKey'], v.privateKey);
        expect(r['publicKey'], v.publicKey);
      });
      // The SHA-512 sets take up to a minute to sign outside a compiled
      // program: tool/check_cli.mjs signs with every set in the binary.
      if (!id.contains('128f') && id != 'slh-dsa-sha2-128s') continue;
      test('${v.set} signing (OpenSSL)', () {
        final args = {
          'algorithm': id,
          'message': v.message,
          'messageFormat': 'hex',
          'context': v.context,
          'contextFormat': 'hex',
        };
        final r = ok('sign',
            {...args, 'privateKey': v.privateKey, 'deterministic': true});
        expect(sha256(r['signature']), v.sigSha256);
        final check = {
          ...args,
          'publicKey': v.publicKey,
          'signature': r['signature'],
        };
        expect(ok('verify', check)['match'], isTrue);
        expect(ok('verify', {...check, 'context': '00'})['match'], isFalse);
      });
    }

    for (final v in statefulVectors) {
      test('${v.scheme} verification (${v.name})', () {
        final args = {
          'algorithm': v.scheme,
          'message': v.message,
          'messageFormat': 'hex',
          'publicKey': v.publicKey,
          'signature': v.signature,
        };
        expect(ok('verify', args)['match'], isTrue);
        expect(ok('verify', {...args, 'message': '${v.message}00'})['match'],
            isFalse);
        expect(error('verify', {...args, 'publicKey': '00'}),
            startsWith('The public key is not valid'));
        expect(error('verify', {...args, 'context': 'x'}),
            endsWith('takes no context.'));
      });
    }
    test('a stateful scheme does not sign', () {
      for (final op in ['sign', 'signKeygen']) {
        expect(error(op, {'algorithm': 'xmssmt', 'message': 'm'}),
            startsWith('XMSS^MT only verifies here'));
      }
    });
    test('a Schnorr signature of another size is named', () {
      final r = ok('verify', {
        'algorithm': 'schnorr',
        'message': 'm',
        'publicKey': signatureVectors.last.public,
        'signature': '00',
      });
      expect(r['match'], isFalse);
      expect(r['note'],
          'A Schnorr (BIP 340) signature is 64 bytes. This one is 1 bytes.');
    });
  });

  group('key agreement', () {
    for (final v in agreementVectors) {
      test('${v.scheme} (${v.source})', () {
        final r = ok('keyAgreement', {
          'algorithm': v.scheme,
          'mode': 'shared',
          'privateKey': v.private,
          'publicKey': v.public,
        });
        expect(r['sharedSecret'], v.secret);
      });
    }
    test('every scheme runs a whole exchange', () {
      for (final s in (ok('options', {})['agreements'] as List).cast<Map>()) {
        final r = ok('keyAgreement', {'algorithm': s['id'], 'message': 'hi'});
        expect((r['message'] as Map)['opened'], 'hi', reason: s['name']);
        for (final (field, size) in [
          ('alicePrivateKey', 'privateKey'),
          ('alicePublicKey', 'publicKey'),
          ('aliceSecret', 'sharedSecret'),
        ]) {
          expect(r[field], hasLength((s[size] as int) * 2), reason: s['name']);
        }
      }
    });
    test('a DH public key outside the group is refused', () {
      for (final public in ['00' * 256, '${'00' * 255}01', 'ff' * 256]) {
        expect(
            error('keyAgreement', {
              'algorithm': 'dh-ffdhe2048',
              'mode': 'shared',
              'privateKey': '42' * 29,
              'publicKey': public,
            }),
            startsWith('The public key is not valid'));
      }
    });
  });

  group('FrodoKEM', () {
    for (final v in frodokemVectors) {
      test(v.name, () {
        final id = v.name.toLowerCase();
        final keys =
            ok('mlkem', {'mode': 'keygen', 'algorithm': id, 'seed': v.seed});
        expect(sha256(keys['encapsulationKey']), v.pkSha256);
        expect(sha256(keys['decapsulationKey']), v.skSha256);
        final bob = {
          'mode': 'encaps',
          'encapsulationKey': keys['encapsulationKey'],
        };
        // Two sets have keys of this size.
        expect(error('mlkem', bob), contains('fits two KEMs'));
        final sent = ok('mlkem', {...bob, 'algorithm': id});
        for (final key in [
          {'seed': v.seed},
          {'decapsulationKey': keys['decapsulationKey']},
        ]) {
          final r = ok('mlkem', {
            'mode': 'decaps',
            'algorithm': id,
            'ciphertext': sent['ciphertext'],
            ...key,
          });
          expect(r['name'], v.name);
          expect(r['sharedSecret'], sent['sharedSecret']);
        }
        final r = ok('mlkem', {'algorithm': id, 'message': 'hi'});
        expect((r['message'] as Map)['opened'], 'hi');
        final t =
            ok('mlkem', {'algorithm': id, 'message': 'hi', 'tamper': true});
        expect(t['match'], isFalse);
        expect((t['message'] as Map)['opened'], isNull);
      });
    }
  });

  group('HPKE', () {
    for (final v in hpkeVectors) {
      final psk = v.psk.isNotEmpty;
      test('${v.kem} ${v.aead}${psk ? ' with a PSK' : ''} (RFC 9180)', () {
        final suite = {'kem': v.kem, 'kdf': v.kdf, 'aead': v.aead};
        final keys = ok('hpke', {...suite, 'mode': 'keygen', 'seed': v.seed});
        expect(keys['privateKey'], v.privateKey);
        expect(keys['publicKey'], v.publicKey);
        final shared = {
          ...suite,
          'info': v.info,
          'infoFormat': 'hex',
          'aad': v.aad,
          'aadFormat': 'hex',
          if (psk) ...{
            'psk': v.psk,
            'pskId': v.pskId,
            'pskIdFormat': 'hex',
          },
        };
        final open = {
          ...shared,
          'mode': 'open',
          'privateKey': v.privateKey,
          'enc': v.enc,
          'ciphertext': v.ciphertext,
        };
        expect(ok('hpke', open)['hex'], v.plaintext);
        expect(error('hpke', {...open, 'info': '00'}),
            startsWith('Nothing was opened'));
        expect(error('hpke', {...open, 'ciphertext': flipped(v.ciphertext)}),
            startsWith('Nothing was opened'));
        // And one that the engine seals.
        final sealed = ok('hpke', {
          ...shared,
          'mode': 'seal',
          'publicKey': v.publicKey,
          'message': 'héllo',
        });
        final opened = ok('hpke', {
          ...open,
          'enc': sealed['enc'],
          'ciphertext': sealed['ciphertext'],
        });
        expect(opened['text'], 'héllo');
      });
    }
    test('a whole exchange', () {
      expect(ok('hpke', {})['opened'], 'hello Bob');
      expect(ok('hpke', {'message': '00ff', 'messageFormat': 'hex'})['opened'],
          '00ff');
    });
    test('mistakes are named', () {
      expect(error('hpke', {'psk': '42' * 32}), contains('enter both'));
      expect(error('hpke', {'psk': '42', 'pskId': 'x'}),
          contains('at least 32 random bytes'));
      expect(error('hpke', {'mode': 'seal'}), 'Enter the public key.');
      expect(error('hpke', {'mode': 'keygen', 'seed': '42'}),
          contains('at least 32 bytes'));
      expect(error('hpke', {'kem': 'x448'}), startsWith('Unknown kem "x448"'));
      expect(error('hpke', {'mode': 'seal', 'publicKey': '00' * 32}),
          startsWith('The public key is not valid'));
    });
  });

  group('ECVRF', () {
    for (final v in vrfVectors) {
      test('${v.suite} (RFC 9381)', () {
        final args = {
          'algorithm': v.suite,
          'input': v.input,
          'inputFormat': 'hex',
        };
        final r = ok('vrf', {...args, 'privateKey': v.privateKey});
        expect(r['proof'], v.proof);
        expect(r['output'], v.output);
        for (final public in [v.publicKey, r['publicKey']]) {
          final check = {
            ...args,
            'mode': 'verify',
            'publicKey': public,
            'proof': v.proof,
          };
          final good = ok('vrf', check);
          expect(good['match'], isTrue);
          expect(good['output'], v.output);
          final bad = ok('vrf', {...check, 'input': '${v.input}00'});
          expect(bad['match'], isFalse);
          expect(bad['output'], isNull);
        }
        final keys = ok('vrf', {'mode': 'keygen', 'algorithm': v.suite});
        final again = ok('vrf',
            {'mode': 'keygen', 'algorithm': v.suite, 'seed': keys['seed']});
        expect(again['publicKey'], keys['publicKey']);
      });
    }
  });

  group('RSA', () {
    for (final v in rsaSignatures) {
      test('${v.scheme} with ${v.hash} (pyca/cryptography)', () {
        final args = {
          'scheme': v.scheme,
          'hash': v.hash,
          if (v.salt.isNotEmpty) 'saltLength': int.parse(v.salt),
          'message': v.message,
          'messageFormat': 'hex',
        };
        final check = {
          ...args,
          'publicKey': rsaSignatureKey.publicKey,
          'signature': v.signature,
        };
        expect(ok('rsaVerify', check)['match'], isTrue);
        expect(ok('rsaVerify', {...check, 'message': '00'})['match'], isFalse);
        final sign = {...args, 'privateKey': rsaSignatureKey.privateKey};
        if (v.hash == 'sha1') {
          expect(error('rsaSign', sign), startsWith('SHA-1 only verifies'));
          return;
        }
        final r = ok('rsaSign', sign);
        if (v.scheme == 'pkcs1') expect(r['signature'], v.signature);
        expect((r['publicKey'] as String).trim(),
            rsaSignatureKey.publicKey.trim());
        expect(
            ok('rsaVerify', {...check, 'signature': r['signature']})['match'],
            isTrue);
      });
    }
    for (final v in rsaOaepVectors) {
      test('OAEP with ${v.hash} and MGF1 ${v.mgf1Hash} (pyca/cryptography)',
          () {
        final args = {
          'hash': v.hash,
          'mgf1Hash': v.mgf1Hash,
          'privateKey': rsaOaepKey,
          'ciphertext': v.ciphertext,
        };
        final label = {'label': v.label, 'labelFormat': 'hex'};
        expect(ok('rsaDecrypt', {...args, ...label})['hex'], v.message);
        expect(error('rsaDecrypt', {...args, 'label': 'another'}),
            startsWith('Nothing was decrypted'));
      });
    }
    test('a new key pair signs and encrypts', () {
      final keys = ok('rsaKeygen', {'bits': 2048});
      // A file with both keys, as `rsa-keygen` prints them, works for either.
      final both = '${keys['privateKey']}${keys['publicKey']}';
      final signed = ok('rsaSign', {'privateKey': both, 'message': 'm'});
      expect(
          ok('rsaVerify', {
            'publicKey': both,
            'message': 'm',
            'signature': signed['signature'],
          })['match'],
          isTrue);
      final sealed = ok('rsaEncrypt', {'publicKey': both, 'plaintext': 'hé'});
      expect(sealed['maxBytes'], 190);
      expect(
          ok('rsaDecrypt', {
            'privateKey': both,
            'ciphertext': sealed['ciphertext'],
          })['text'],
          'hé');
    });
    test('mistakes are named', () {
      final public = rsaSignatureKey.publicKey;
      expect(error('rsaKeygen', {'bits': 2050}),
          'An RSA key has 2048, 3072 or 4096 bits.');
      expect(error('rsaSign', {'message': 'm'}), 'Enter the private key.');
      expect(error('rsaSign', {'message': 'm', 'privateKey': public}),
          startsWith('The private key is not valid'));
      expect(error('rsaEncrypt', {'publicKey': public, 'plaintext': 'x' * 191}),
          contains('takes at most 190 bytes. This is 191.'));
      expect(
          ok('rsaVerify', {
            'publicKey': public,
            'message': 'm',
            'signature': '00',
          })['note'],
          'A signature by this key is 256 bytes. This one is 1 bytes.');
    });
  });

  group('key files', () {
    for (final v in keyFileVectors) {
      test('${v.name} (pyca/cryptography)', () {
        for (final pem in [
          v.pkcs8,
          if (v.sec1.isNotEmpty) v.sec1,
        ]) {
          final r = ok('keyPem', {'input': pem});
          expect(r['name'], v.name);
          expect(r['kind'], 'private');
          expect(r['privateKey'], v.privateKey);
          expect(r['publicKey'], v.publicKey);
        }
        final r = ok('keyPem', {'input': v.spki});
        expect(r['kind'], 'public');
        expect(r['publicKey'], v.publicKey);
        final encode = {'direction': 'encode', 'algorithm': v.id};
        final private = {...encode, 'kind': 'private', 'input': v.privateKey};
        expect(ok('keyPem', private)['value'], v.pkcs8);
        if (v.sec1.isNotEmpty) {
          expect(ok('keyPem', {...private, 'sec1': true})['value'], v.sec1);
        }
        expect(
            ok('keyPem', {...encode, 'kind': 'public', 'input': v.publicKey})[
                'value'],
            v.spki);
      });
    }
    test('mistakes are named', () {
      final key = keyFileVectors.first;
      expect(error('keyPem', {'input': key.pkcs8, 'algorithm': 'ed25519'}),
          startsWith('The key is not valid'));
      expect(error('keyPem', {'input': rsaOaepKey}), contains('RSA'));
      expect(error('keyPem', {'direction': 'encode', 'input': '00'}),
          startsWith('Set the algorithm'));
      expect(
          error('keyPem', {
            'direction': 'encode',
            'algorithm': 'ed25519',
            'input': '00' * 32,
          }),
          startsWith('Say which key this is'));
    });
  });
}

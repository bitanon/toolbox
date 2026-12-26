#!/usr/bin/env node
// Runs known-answer checks against the engine compiled to JavaScript, the way
// bitanon.dev ships it. The Dart tests cover the VM; this covers the web
// build, where 64-bit arithmetic and typed data behave differently.
//
// Usage: node tool/check_js.mjs build/engine.js

import { createRequire } from 'node:module';
import path from 'node:path';

const file = process.argv[2];
if (!file) {
  console.error('usage: node tool/check_js.mjs <engine.js>');
  process.exit(2);
}
globalThis.self = globalThis;
createRequire(import.meta.url)(path.resolve(file));
const run = (op, args) => JSON.parse(globalThis.bitanonToolbox(op, JSON.stringify(args)));

const hash = (id, input, inputFormat = 'text') => run('hash', { input, inputFormat, algorithms: [id] }).results[0].value;

const checks = [
  // FIPS 180-4, FIPS 202, RFC 1321, RFC 7693 examples for "abc"
  ['SHA-256', () => hash('sha256', 'abc'), 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad'],
  ['SHA-512', () => hash('sha512', 'abc'), 'ddaf35a193617abacc417349ae20413112e6fa4e89a97ea20a9eeee64b55d39a2192992a274fc1a836ba3c23a3feebbd454d4423643ce80e2a9ac94fa54ca49f'],
  ['SHA3-256', () => hash('sha3-256', 'abc'), '3a985da74fe225b2045c172d6bd390bd855f086e3e9d525b46bfe24511431532'],
  ['MD5', () => hash('md5', 'abc'), '900150983cd24fb0d6963f7d28e17f72'],
  ['BLAKE2b-512', () => hash('blake2b512', 'abc'), 'ba80a53f981c4d0d6a2797b69f12f6e94c212f14685ac4b74b12bb6fdbffa2d17d87c5392aab792dc252d5de4533cc9518d38aa8dbf1925ab92386edd4009923'],
  // CRC-32 check value (reveng catalogue)
  ['CRC-32', () => hash('crc32', '123456789'), 'cbf43926'],
  // RFC 4231 test case 2
  ['HMAC-SHA-256', () => run('hmac', { key: 'Jefe', message: 'what do ya want for nothing?', algorithm: 'sha256' }).value, '5bdcc146bf60754e6a042426089575c75a003f089d2739839dec58b964ec3843'],
  // RFC 4648 section 10, draft-msporny-base58, ZeroMQ RFC 32
  ['Base64', () => run('convert', { input: 'foobar', from: 'text', to: 'base64' }).value, 'Zm9vYmFy'],
  ['Base32', () => run('convert', { input: 'foobar', from: 'text', to: 'base32' }).value, 'MZXW6YTBOI======'],
  ['Base58', () => run('convert', { input: 'Hello World!', from: 'text', to: 'base58' }).value, '2NEpo7TZRRrLZSi2U'],
  ['Z85', () => run('convert', { input: '864FD26FB559F75B', from: 'hex', to: 'z85' }).value, 'HelloWorld'],
  // RFC 7914 sections 11 and 12
  ['scrypt', () => run('scrypt', { password: 'password', salt: 'NaCl', n: 1024, r: 8, p: 16, length: 64 }).hex, 'fdbabe1c9d3472007856e7190d01e9fe7c6ad7cbc8237830e77376634b3731622eaf30d92e22a3886ff109279d9830dac727afb94a83ee6d8360cbdfa2cc0640'],
  // RFC 1319, Keccak team KAT, RIPEMD page, FIPS 202 (SHAKE128 at 128 bits)
  ['MD2', () => hash('md2', 'abc'), 'da853b0d3f88d99b30283a69e6ded6bb'],
  ['Keccak-224', () => hash('keccak224', ''), 'f71837502ba8e10837bdd8d365adb85591895602fc552b48b7390abd'],
  ['RIPEMD-320', () => hash('ripemd320', ''), '22d65d5661536cdc75c1fdf5c6de7b41b9f27325ebc61e8557177d705a0ec880151c3a32a00899b8'],
  ['SHAKE128/128', () => run('hash', { input: '', algorithms: ['shake128'], shakeBits: 128 }).results[0].value, '7f9c2ba4e88f827d616045507605853e'],
  // BLAKE2 reference KAT (blake2s-kat.txt, first entry)
  ['Keyed BLAKE2s', () => run('blake2mac', { variant: 'blake2s', key: '000102030405060708090a0b0c0d0e0f101112131415161718191a1b1c1d1e1f', keyFormat: 'hex', message: '' }).value, '48a8997da407876b3d79c0d92325ad3b89cbb754d86ab71aee047ad345fd2c49'],
  // RFC 4226 appendix D, counter 9
  ['HOTP', () => run('hotp', { secret: 'GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ', counter: 9, count: 1 }).codes[0].code, '520489'],
  // RFC 3492 sample (L); percent encoding as Python's urllib.parse.quote
  ['Punycode', () => run('punycode', { input: '3年B組金八先生' }).value, '3B-ww4c5e180e575a65lsy2b'],
  ['Percent', () => run('convert', { input: 'a b&é', from: 'text', to: 'percent' }).value, 'a%20b%26%C3%A9'],
  // NIST SP 800-38A F.2.1 (CBC), F.5.1 (CTR); RFC 3610 packet #1 (CCM); IEEE 1619 vector 2 (XTS)
  ['AES-CBC', () => run('aes', { mode: 'cbc', key: '2b7e151628aed2a6abf7158809cf4f3c', iv: '000102030405060708090a0b0c0d0e0f', padding: 'none', input: '6bc1bee22e409f96e93d7e117393172a', inputFormat: 'hex' }).value, '7649abac8119b246cee98e9b12e9197d'],
  ['AES-CTR', () => run('aes', { mode: 'ctr', key: '2b7e151628aed2a6abf7158809cf4f3c', iv: 'f0f1f2f3f4f5f6f7f8f9fafbfcfdfeff', input: '6bc1bee22e409f96e93d7e117393172a', inputFormat: 'hex' }).value, '874d6191b620e3261bef6864990db6ce'],
  [
    'AES-CCM',
    () => {
      const r = run('aeadEncrypt', { algorithm: 'aes-ccm', key: 'c0c1c2c3c4c5c6c7c8c9cacbcccdcecf', nonce: '00000003020100a0a1a2a3a4a5', aad: '0001020304050607', aadFormat: 'hex', tagSize: 8, plaintext: '08090a0b0c0d0e0f101112131415161718191a1b1c1d1e', plaintextFormat: 'hex' });
      return r.ciphertext + r.tag;
    },
    '588c979a61c663d2f066d0c2c0f989806d5f6b61dac38417e8d12cfdf926e0',
  ],
  ['AES-XTS', () => run('aes', { mode: 'xts', key: '11'.repeat(16) + '22'.repeat(16), iv: '3333333333' + '00'.repeat(11), input: '44'.repeat(32), inputFormat: 'hex' }).value, 'c454185e6a16936e39334038acef838bfb186fff7480adc4289382ecd6d394f0'],
  // OpenSSL igetest.c first vector
  ['AES-IGE', () => run('aes', { mode: 'ige', key: '000102030405060708090a0b0c0d0e0f', iv: '000102030405060708090a0b0c0d0e0f101112131415161718191a1b1c1d1e1f', padding: 'none', input: '00'.repeat(32), inputFormat: 'hex' }).value, '1a8519a6557be652e9da8e43da4ef4453cf456b4ca488aa383c79c98b34797cb'],
  ['PBKDF2', () => run('pbkdf2', { password: 'passwd', salt: 'salt', algorithm: 'sha256', iterations: 1, length: 64 }).hex, '55ac046e56e3089fec1691c22544b605f94185216dde0465e68b9d57c20dacbc49ca9cccf179b645991664b39d77ef317c71b845b1e30bd509112041d3a19783'],
  // OpenBSD / John the Ripper bcrypt vector
  ['bcrypt', () => run('bcryptVerify', { encoded: '$2a$05$CCCCCCCCCCCCCCCCCCCCC.E5YPO9kmyuRGyh0XouQYb4YMJKvyOeW', password: 'U*U' }).match, true],
  // NIST GCM test case 3
  [
    'AES-GCM',
    () => {
      const r = run('aeadEncrypt', {
        algorithm: 'aes-gcm',
        key: 'feffe9928665731c6d6a8f9467308308',
        nonce: 'cafebabefacedbaddecaf888',
        plaintext: 'd9313225f88406e5a55909c5aff5269a86a7a9531534f7da2e4c303d8a318a721c3c0c95956809532fcf0e2449a6b525b16aedf5aa0de657ba637b391aafd255',
        plaintextFormat: 'hex',
      });
      return r.ciphertext + r.tag;
    },
    '42831ec2217774244b7221b784d0d49ce3aa212f2c02a4e035c17e2329aca12e21d514b25466931c7d8f6a5aac84aa051ba30b396a0aac973d58e091473f59854d5c2af327cd64a62cf35abd2ba6fab4',
  ],
  // RFC 6238 Appendix B (SHA-1, T = 59)
  ['TOTP', () => run('totp', { secret: 'GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ', digits: 8, time: 59 }).code, '94287082'],
  // RFC 9562 / Python uuid.uuid5(NAMESPACE_DNS, 'www.example.com')
  ['UUIDv5', () => run('uuid', { version: 5, namespace: 'dns', name: 'www.example.com' }).values[0], '2ed6657d-e927-568b-95e1-2665a8aea6a2'],
  // New in 0.2. BLAKE3 spec, ISO 10118-3, reveng catalogue
  ['BLAKE3', () => hash('blake3', ''), 'af1349b9f5f9a1a6a0404dea36dcc9499bcb25c9adc112b7cc9a93cae41f3262'],
  ['Whirlpool', () => hash('whirlpool', ''), '19fa61d75522a4669b44e39c1d2e1726c530232130d407f89afee0964997f7a73e83be698b288febcf88e3e03c4f0757ea8964e59b63d93708b138cc42a66eb3'],
  ['CRC-64/XZ', () => hash('crc64-xz', '123456789'), '995dc9bbdf1939fa'],
  ['CRC-32C', () => hash('crc32c', '123456789'), 'e3069283'],
  // RFC 8439 2.5.2, RFC 5869 A.1
  ['Poly1305', () => run('mac', { algorithm: 'poly1305', key: '85d6be7857556d337f4452fe42d506a80103808afb0db2fd4abff6af4149f51b', keyFormat: 'hex', message: 'Cryptographic Forum Research Group' }).value, 'a8061dc1305136c6c22b8baf0c0127a9'],
  ['HKDF', () => run('hkdf', { ikm: '0b'.repeat(22), salt: '000102030405060708090a0b0c', info: 'f0f1f2f3f4f5f6f7f8f9', infoFormat: 'hex', length: 42 }).hex, '3cb25f25faacd57a90434f64d0362f2a2d2d0a90cf1a5a4c5db02d56ecc4c5bf34007208d5b887185865'],
  // NIP-19, BIP 350, multibase spec
  ['Bech32 npub', () => run('bech32', { hrp: 'npub', input: '7e7e9c42a91bfef19fa929e5fda1b72e0ebc1a4c1141673e2794234d86addf4e' }).value, 'npub10elfcs4fr0l0r8af98jlmgdh9c8tcxjvz9qkw038js35mp4dma8qzvjptg'],
  ['Taproot', () => run('segwit', { input: 'bc1p0xlxvlhemja6c4dqv22uapctqupfhlxm9h8z3k2e72q4k9hcz7vqzk5jj0' }).program, '79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798'],
  ['Multibase', () => run('multibase', { direction: 'decode', input: 'z7paNL19xttacUY' }).text, 'yes mani !'],
  ['BigInt', () => run('bigint', { direction: 'toBytes', input: '0xdeadbeef' }).hex, 'deadbeef'],
  // RFC 8439 2.4.2 and 2.8.2, draft-irtf-cfrg-xchacha A.3.1, RFC 8452 C.1
  ['ChaCha20', () => run('streamCipher', { cipher: 'chacha20', key: '000102030405060708090a0b0c0d0e0f101112131415161718191a1b1c1d1e1f', nonce: '000000000000004a00000000', counter: 1, input: "Ladies and Gentlemen of the class of '99: If I could offer you only one tip for the future, sunscreen would be it." }).value.slice(0, 32), '6e2e359a2568f98041ba0728dd0d6981'],
  ['ChaCha20-Poly1305', () => run('aeadEncrypt', { algorithm: 'chacha20-poly1305', key: '808182838485868788898a8b8c8d8e8f909192939495969798999a9b9c9d9e9f', nonce: '070000004041424344454647', aad: '50515253c0c1c2c3c4c5c6c7', aadFormat: 'hex', plaintext: "Ladies and Gentlemen of the class of '99: If I could offer you only one tip for the future, sunscreen would be it." }).tag, '1ae10b594f09e26a7e902ecbd0600691'],
  ['XChaCha20-Poly1305', () => run('aeadEncrypt', { algorithm: 'xchacha20-poly1305', key: '808182838485868788898a8b8c8d8e8f909192939495969798999a9b9c9d9e9f', nonce: '404142434445464748494a4b4c4d4e4f5051525354555657', aad: '50515253c0c1c2c3c4c5c6c7', aadFormat: 'hex', plaintext: "Ladies and Gentlemen of the class of '99: If I could offer you only one tip for the future, sunscreen would be it." }).tag, 'c0875924c1c7987947deafd8780acf49'],
  ['AES-GCM-SIV', () => { const r = run('aeadEncrypt', { algorithm: 'aes-gcm-siv', key: '01' + '00'.repeat(15), nonce: '03' + '00'.repeat(11), plaintext: '0100000000000000', plaintextFormat: 'hex' }); return r.ciphertext + r.tag; }, 'b5d839330ac7b786578782fff6013b815b287c22493a364c'],
  // Schneier's Blowfish vectors; Twofish ecb_tbl.txt
  ['Blowfish', () => run('blockCipher', { cipher: 'blowfish', mode: 'ecb', key: '00'.repeat(8), input: '00'.repeat(8), inputFormat: 'hex', padding: 'none' }).value, '4ef997456198dd78'],
  ['Twofish', () => run('blockCipher', { cipher: 'twofish', mode: 'ecb', key: '00'.repeat(16), input: '00'.repeat(16), inputFormat: 'hex', padding: 'none' }).value, '9f589f5cf6122c32b6bfec2f2ae8c35a'],
  ['Seeded RNG repeats', () => run('random', { generator: 'xxh64', seed: 7, length: 16 }).value === run('random', { generator: 'xxh64', seed: 7, length: 16 }).value, true],
  ['Results carry Dart code', () => run('hash', { input: 'abc' }).dart.startsWith('import '), true],
  // xxHash reference values for "abc" (seed 0); the web runs the 32-bit twins
  ['XXH32', () => hash('xxh32', 'abc'), '32d153ff'],
  ['XXH64', () => hash('xxh64', 'abc'), '44bc2cf5ad770999'],
  ['XXH3-64', () => hash('xxh3', 'abc'), '78af5f94892f3950'],
  ['XXH3-128', () => hash('xxh128', 'abc'), '06b05ab6733a618578af5f94892f3950'],
  ['Every hash runs on the web', () => run('hash', { input: 'abc' }).results.filter((r) => typeof r.value !== 'string').map((r) => r.id).join(', '), ''],
  ['Options list every hash', () => run('options', {}).hashes.length === run('hash', { input: '' }).results.length, true],
  ['ML-KEM-768', () => run('mlkem', { level: 768 }).match, true],
  // NIST ACVP ML-KEM-keyGen-FIPS203 AFT, ML-KEM-768 tcId 26 (SHA-256 of ek)
  ['ML-KEM keygen', () => hash('sha256', run('mlkem', { mode: 'keygen', level: 768, seed: 'E582B7D75E6C80B05AE392A1FC9F7153B12390FD99930368CC67A768BAEBC8A01CDACB8740C0B87C4A379575F187B367CBFA3B300BF591B109F79816E9CBE8F0' }).encapsulationKey, 'hex'), '4158f6afb5e516c99f1da07da8c651348422b17c1f4e9a08ad73fb1f91249b3e'],
  ['ML-KEM tamper', () => { const r = run('mlkem', { level: 512, tamper: true, message: 'hi' }); return !r.match && r.message.opened === null; }, true],
  // RFC 4493 example 2, RFC 7253 sample 2, the EAX paper's second vector
  ['AES-CMAC', () => run('mac', { algorithm: 'aes-cmac', key: '2b7e151628aed2a6abf7158809cf4f3c', keyFormat: 'hex', message: '6bc1bee22e409f96e93d7e117393172a', messageFormat: 'hex' }).value, '070a16b46b4d4144f79bdd9dd04a287c'],
  ['AES-OCB', () => run('aeadEncrypt', { algorithm: 'aes-ocb', key: '000102030405060708090a0b0c0d0e0f', nonce: 'bbaa99887766554433221101', aad: '0001020304050607', aadFormat: 'hex', plaintext: '0001020304050607', plaintextFormat: 'hex' }).tag, '5725bda0d3b4eb3a257c9af1f8f03009'],
  ['AES-EAX', () => run('aeadEncrypt', { algorithm: 'aes-eax', key: '91945d3f4dcbee0bf45ef52255f095a4', nonce: 'becaf043b0a23d843194ba972c66debd', aad: 'fa3bfd4806eb53fa', aadFormat: 'hex', plaintext: 'f7fb', plaintextFormat: 'hex' }).tag, '5c4c9331049d0bdab0277408f67967e5'],
  // Python's cryptography: AESSIV(key).encrypt(plaintext, [aad, nonce])
  ['AES-SIV', () => run('aeadEncrypt', { algorithm: 'aes-siv', key: '7f7e7d7c7b7a79787776757473727170404142434445464748494a4b4c4d4e4f', nonce: '09f911029d74e35bd84156c5635688c0', aad: '102030405060708090a0', aadFormat: 'hex', plaintext: 'this is some plaintext to encrypt using SIV-AES' }).tag, '5ca4b19c5256417d80886286aab74cc0'],
  // RFC 3394 4.1, NIST FF1 sample 2
  ['AES-KW', () => run('keyWrap', { key: '000102030405060708090a0b0c0d0e0f', input: '00112233445566778899aabbccddeeff' }).value, '1fa68b0a8112b447aef34bd8fb5a7b829d3e862371d2cfe5'],
  ['FF1', () => run('ff1', { key: '2b7e151628aed2a6abf7158809cf4f3c', input: '0123456789', tweak: '39383736353433323130', tweakFormat: 'hex' }).value, '6124200773'],
  // RFC 8032 7.1 TEST 2, RFC 6979 A.2.6 "sample", ACVP ML-DSA-keyGen (SHA-256 of pk)
  ['Ed25519', () => run('sign', { privateKey: '4ccd089b28ff96da9db6c346ec114e0f5b8a319f35aba624da8cf6ed4fb8a6fb', message: '72', messageFormat: 'hex' }).signature, '92a009a9f0d4cab8720e820b5f642540a2b27b5416503f8fb3762223ebdb69da085ac1e43e15996e458f3613d0f11d8c387b2eaeb4302aeeb00d291612bb0c00'],
  ['ECDSA P-384', () => run('sign', { algorithm: 'ecdsa-p384', privateKey: '6b9d3dad2e1b8c1c05b19875b6659f4de23c3b667bf297ba9aa47740787137d896d5724e4c70a825f872c9ea60d2edf5', message: 'sample', deterministic: true }).signature, '94edbb92a5ecb8aad4736e56c691916b3f88140666ce9fa73d64c4ea95ad133c81a648152e44acf96e36dd1e80fabe4699ef4aeb15f178cea1fe40db2603138f130e740a19624526203b6351d0a3a94fa329c145786e679e7b82c71a38628ac8'],
  ['ML-DSA keygen', () => hash('sha256', run('signKeygen', { algorithm: 'ml-dsa-44', seed: '0b12fa1c4d28bc2ee27d7973ae400991b26c7d97497b4f4eef66d2d945bdd22b' }).publicKey, 'hex'), 'a7c7d2055af14cf83f371b775bdc826a1f4c06ff753a141a9e99d15ddf27086b'],
  [
    'Every signature scheme verifies its own, and no other message',
    () =>
      // The slow SLH-DSA sets, and every one with SHAKE, take 2 to 30 seconds
      // each here: the compiled program signs with them in tool/check_cli.mjs.
      run('options', {})
        .signatures.filter(({ id, slow }) => !slow && !id.startsWith('slh-dsa-shake'))
        .filter(({ id }) => {
          const algorithm = id;
          const { signature, publicKey } = run('sign', { algorithm, message: 'm', seed: run('signKeygen', { algorithm }).seed });
          const check = (message) => run('verify', { algorithm, message, publicKey, signature }).match;
          return check('m') !== true || check('n') !== false;
        })
        .map((s) => s.id)
        .join(', '),
    '',
  ],
  // New with cipherlib 0.12. The sources are in test/fixtures/cipherlib_012_vectors.dart
  ['ecdsa-p521', () => run('sign', { algorithm: 'ecdsa-p521', privateKey: '00fad06daa62ba3b25d2fb40133da757205de67f5bb0018fee8c86e1b68c7e75caa896eb32f1f47c70855836a6d16fcc1466f6d8fbec67db89ec0c08b0e996b83538', message: '73616d706c65', messageFormat: 'hex', deterministic: true }).signature, '00c328fafcbd79dd77850370c46325d987cb525569fb63c5d3bc53950e6d4c5f174e25a1ee9017b5d450606add152b534931d7d4e8455cc91f9b15bf05ec36e377fa00617cce7cf5064806c467f678d3b4080d6f1cc50af26ca209417308281b68af282623eaa63e5b5c0723d8b8c37ff0777b1a20f8ccb1dccc43997f1ee0e44da4a67a'],
  ['ecdsa-secp256k1', () => run('sign', { algorithm: 'ecdsa-secp256k1', privateKey: 'd60ec882a7091f6c55fa04575d61729c76092505378f1341dd5eaccffc803719', message: '408d22d6784113fc9673946d423616888a4220aa609140fe8a762702c3e51064', messageFormat: 'hex', deterministic: true }).signature, '6d1f1ca9a971228472a8fa0ccbe459ed07f32aa0c0e8eb611d6e85ab7dc36a173f39f089df90b5a6a0f7901501c5f6d83364a97f8d35dec872546d02254a8347'],
  ['ecdsa-brainpool-p512r1-der', () => run('sign', { algorithm: 'ecdsa-brainpool-p512r1-der', privateKey: '5c3a92a09ac2a0d09808292e16aee19bb89fb8d96ac7add985b30490d965516591d5ee5af73427dfd39fb98285f756bc1a6865eab14710e8edf1ea6f2fa9bbf2', message: 'efd30c7949c8ba81d5084bce04318daa255e8680573558981924a70c77e851eb476004ea15250c1646894f84901ca869e32d0898b80160fb61e4aa2f5fbd3a15', messageFormat: 'hex', deterministic: true }).signature, '30818402406894e878e18785e3fa22ad5bbc1c795577d025232d0dea477ca12784f102e16389f104e4fab20f20354a488c6b7a4147b2e69ae4c7a59b1c879c6170e92c31d102400f312c019882a6b287ce66df255fc71c77ae662791a8887795a58fb163772bdb74a2475b5335bc2549ecc0eeb44153f588b1ebbb2a178d85cda3cb70b833833e'],
  ['schnorr', () => run('sign', { algorithm: 'schnorr', privateKey: '0000000000000000000000000000000000000000000000000000000000000003', message: '0000000000000000000000000000000000000000000000000000000000000000', messageFormat: 'hex', deterministic: true }).signature, 'e907831f80848d1069a5371b402410364bdf1c5f8307b0084c55f1ce2dca821525f66a4a85ea8b71e482a74f382d2ce5ebeee8fdb2172f477df4900d310536c0'],
  ['SLH-DSA-SHA2-128f keygen', () => run('signKeygen', { algorithm: 'slh-dsa-sha2-128f', seed: '9a4c50cf9b3162054dc38a2b1d4c582cf964916d6ce825f56fde5a80ef812aca4bc42c63f1d8ef68096ff61bd565753d' }).publicKey, '4bc42c63f1d8ef68096ff61bd565753dff34bb107e1b52dce38b1fce49f01389'],
  ['SLH-DSA-SHA2-192f keygen', () => run('signKeygen', { algorithm: 'slh-dsa-sha2-192f', seed: '26416aa8f4d86fc31bd998d4006c6e094111f697f20f565477564513cc6a1a387827594c83aea4cf3904bb840f756ce944cafe7cc4f4c79a4d3ce4f79e903c856fecbf2256f9271d' }).publicKey, '44cafe7cc4f4c79a4d3ce4f79e903c856fecbf2256f9271da963a69bff0242b0b4453885bac43715306dca3965817134'],
  ['SLH-DSA-SHA2-256f keygen', () => run('signKeygen', { algorithm: 'slh-dsa-sha2-256f', seed: '11e96c8c6810449f300be3a9047d90714a37d22e567b76bab4e26d99d2a42019a6422ab844d27a65c4a428c791a6545a45c145529316e471a1d12fdc4deeec73c55e8979f5ded6ac07d1d0b87f005f7a01a9a1dd87ac637d636c8d3fccdf808f' }).publicKey, 'c55e8979f5ded6ac07d1d0b87f005f7a01a9a1dd87ac637d636c8d3fccdf808f7013bfbee55ca047b817863898486c5239c8b78347e1044b54ab0bc347b935e0'],
  ['SLH-DSA-SHAKE-128f keygen', () => run('signKeygen', { algorithm: 'slh-dsa-shake-128f', seed: '8264c3f566d154d1729608cbb382d8be3bc0de9651b5ad3ea3a2cc32a309ea1d422243305ef89d1e43d745aee0650bdb' }).publicKey, '422243305ef89d1e43d745aee0650bdb9fd2f2f0680fddde0b8f79d29a445459'],
  ['SLH-DSA-SHAKE-192f keygen', () => run('signKeygen', { algorithm: 'slh-dsa-shake-192f', seed: '839efce9f7aaf7687f9affb2eee37775676fadbecd02d32f6b5a6a84600598d2a3a456607290085bdeb4766a42da528b140c69672d8aecc273dbba8729061906625f5e51e3b334d6' }).publicKey, '140c69672d8aecc273dbba8729061906625f5e51e3b334d69a7dc19c784b05cd62cac187a841d7e22590ae5b3069fbc6'],
  ['SLH-DSA-SHAKE-256f keygen', () => run('signKeygen', { algorithm: 'slh-dsa-shake-256f', seed: 'bdc318220f2ab84df17d7882d1ceebd1ced4d79d990e3bac1fd69a4297463049342daad35dbe08cf0c15c492b596c2b83ba1db8f8ca4e23e0067dfbba5016ae47932e4a87ff06dca1ad7b948c6d1a996e08e4d28511a90fac77269d5680efb76' }).publicKey, '7932e4a87ff06dca1ad7b948c6d1a996e08e4d28511a90fac77269d5680efb768f06ff36c585149ff83fd18b93aca4f6108cd5daf1be3b602c924d7c8722148a'],
  ['SLH-DSA-SHA2-128f signature', () => hash('sha256', run('sign', { algorithm: 'slh-dsa-sha2-128f', privateKey: '9a4c50cf9b3162054dc38a2b1d4c582cf964916d6ce825f56fde5a80ef812aca4bc42c63f1d8ef68096ff61bd565753dff34bb107e1b52dce38b1fce49f01389', message: '16', messageFormat: 'hex', context: 'f9382639070799593e687b90d3da976ce66c3b4a6f7f6664b903264564b6666b059e04afc679da3e031b0a84a3264f573d5a453afd58694e1b45d68cbac91ec1e5264da022f01f365301c366b67b810a94339ea1af54b287a2e4b7d572d51fad528bcff88c1b6da8b31143976ed66ad215dfbd668ae86c59986a19d0ad31d37c641a8d129ea1d6bf1542e701a87f84ff473b504924aad38bbebcecacc890b072b680d0b6b3a48e73ed090ebea510f18babc8a30ed3b0daf7d862903470901460d4b95f98091bb62643bc64dd8b99284181e3c6818b3d05aec3948b22aa10a891b02a75be00b35ba8a08e9ed13560bfec364a5884962a6e004866702da21330', contextFormat: 'hex', deterministic: true }).signature, 'hex'), 'f3ebf77e5d39d0a162a7a7b589263273b452f1553b4199310f3fc08fa47e7480'],
  ['SLH-DSA-SHAKE-128f signature', () => hash('sha256', run('sign', { algorithm: 'slh-dsa-shake-128f', privateKey: '8264c3f566d154d1729608cbb382d8be3bc0de9651b5ad3ea3a2cc32a309ea1d422243305ef89d1e43d745aee0650bdb9fd2f2f0680fddde0b8f79d29a445459', message: '63', messageFormat: 'hex', context: 'beba2ecd877d21323d2240e7598368117a1ac2769cbc0921e41a59518c8316cf', contextFormat: 'hex', deterministic: true }).signature, 'hex'), '510690bed39d5afac9617367370b5386d9bffe198874f76f2e185c8e58afb00f'],
  ['FrodoKEM-640-AES keygen', () => hash('sha256', run('mlkem', { mode: 'keygen', algorithm: 'frodokem-640-aes', seed: '3915654a99f30e900803cf52774f44d88b3efd6250583f8c453fdabf3e60a700c4e7a0210951796083005477295b681cc6f045a09ccd946d3225f35a3f003828' }).encapsulationKey, 'hex'), '7d154841c80451a3a7ce06e1ca0387541b6b4fb7df0cc4d964e84cc03e923fa6'],
  ['FrodoKEM-640-SHAKE keygen', () => hash('sha256', run('mlkem', { mode: 'keygen', algorithm: 'frodokem-640-shake', seed: 'eda9d05c320aca0f145b202f5a2f36ac275557105d6a45508dbda28597daec948a2a4a4241960211aa635750f1bc293895830827b708eeffe7788b3361dd042b' }).encapsulationKey, 'hex'), 'b8f743ea48ecf81aa899ea223b3fe82c8c09e4681b93f28e350dd0bb1bd0b848'],
  ['FrodoKEM-976-AES keygen', () => hash('sha256', run('mlkem', { mode: 'keygen', algorithm: 'frodokem-976-aes', seed: 'c00939dd815b368060747a03d77f7440572f740ac507038f257319fa906eb066ec2876f8ed00f3ecb6e9c602e20d8f7602da78e2f331a600edb3ae6d40dec64e1a35a1c404e07bab9609fa6903e32b88f29b4a02a6095d17' }).encapsulationKey, 'hex'), 'ea2826cf2a81e6bafb059dc940bb5fa8eb7b23181c0b96c73b18d95891462786'],
  ['FrodoKEM-976-SHAKE keygen', () => hash('sha256', run('mlkem', { mode: 'keygen', algorithm: 'frodokem-976-shake', seed: 'dfc91b19089862ec10fca940907002d7b16bd749256a99dc63f1d36f9f161ee1a2190a28be861a37eacaa1030efd44dd17f8072b41f8dace68925c28530674e207cc3b9fea34bef7a52cee89334aa1c9a305583ff395f1d6' }).encapsulationKey, 'hex'), 'ab472adee0f2a7a48a00987ba25d15266eb5e4d34e2994dd0fd81251deafd1a7'],
  ['FrodoKEM-1344-AES keygen', () => hash('sha256', run('mlkem', { mode: 'keygen', algorithm: 'frodokem-1344-aes', seed: '4c7f8f7da89ddb56e1cbb2f7e0d648db7bcf9281fb07c973d35055012fa01fdb38cd5c027490bab4fabe487d06baa2bbacef8b8de613246707904ce5123657611afa445c09976a7150229c2409149a4d22e2865a70207cd6472fb5a010a9221a1d123cdbb5b181b7b6dff3d77cf2e4e6' }).encapsulationKey, 'hex'), '98f668b73e555a4156c770c987f97f9770e02e67358702e51fe49b137f6bce37'],
  ['FrodoKEM-1344-SHAKE keygen', () => hash('sha256', run('mlkem', { mode: 'keygen', algorithm: 'frodokem-1344-shake', seed: '02311dc008753e4ad6dfcbc58e1f4de8916efd350a5be551061c021d97e8eb24615d4b77a72907eaedbfc87917ebd2f3a3c15d6568dbe749ab2c24376596ea652760991a086042a8b5a42bcc013d0414b0bec4d27334b95b05746473958fae7aa1288c5780c3c60bd72ca070eccfa264' }).encapsulationKey, 'hex'), 'ce46301d7c5118ce1aad8810703ed9b94711d8053ed7ea372cbedfb4ed28f4ff'],
  ['ECDH Brainpool', () => run('keyAgreement', { mode: 'shared', algorithm: 'ecdh-brainpool-p384r1', privateKey: '1e20f5e048a5886f1f157c74e91bde2b98c8b52d58e5003d57053fc4b0bd65d6f15eb5d1ee1610df870795143627d042', publicKey: '044d44326f269a597a5b58bba565da5556ed7fd9a8a9eb76c25f46db69d19dc8ce6ad18e404b15738b2086df37e71d1eb462d692136de56cbe93bf5fa3188ef58bc8a3a0ec6c1e151a21038a42e9185329b5b275903d192f8d4e1f32fe9cc78c48' }).sharedSecret, '0bd9d3a7ea0b3d519d09d8e48d0785fb744a6b355e6304bc51c229fbbce239bbadf6403715c35d4fb2a5444f575d4f42'],
  ['HPKE x25519 aes-128-gcm', () => run('hpke', { mode: 'open', kem: 'x25519', kdf: 'sha256', aead: 'aes-128-gcm', privateKey: '4612c550263fc8ad58375df3f557aac531d26850903e55a9f23f21d8534e8ac8', enc: '37fda3567bdbd628e88668c3c8d7e97d1d1253b6d4ea6d44c150f741f1bf4431', info: '4f6465206f6e2061204772656369616e2055726e', infoFormat: 'hex', aad: '436f756e742d30', aadFormat: 'hex', ciphertext: 'f938558b5d72f1a23810b4be2ab4f84331acc02fc97babc53a52ae8218a355a96d8770ac83d07bea87e13c512a' }).hex, '4265617574792069732074727574682c20747275746820626561757479'],
  ['HPKE x25519 aes-128-gcm', () => run('hpke', { mode: 'open', kem: 'x25519', kdf: 'sha256', aead: 'aes-128-gcm', privateKey: 'c5eb01eb457fe6c6f57577c5413b931550a162c71a03ac8d196babbd4e5ce0fd', enc: '0ad0950d9fb9588e59690b74f1237ecdf1d775cd60be2eca57af5a4b0471c91b', info: '4f6465206f6e2061204772656369616e2055726e', infoFormat: 'hex', aad: '436f756e742d30', aadFormat: 'hex', ciphertext: 'e52c6fed7f758d0cf7145689f21bc1be6ec9ea097fef4e959440012f4feb73fb611b946199e681f4cfc34db8ea', psk: '0247fd33b913760fa1fa51e1892d9f307fbe65eb171e8132c2af18555a738b82', pskId: '456e6e796e20447572696e206172616e204d6f726961', pskIdFormat: 'hex' }).hex, '4265617574792069732074727574682c20747275746820626561757479'],
  ['ECVRF p256-tai', () => run('vrf', { algorithm: 'p256-tai', privateKey: 'c9afa9d845ba75166b5c215767b1d6934e50c3db36e89b127b8a622b120f6721', input: '73616d706c65', inputFormat: 'hex' }).output, 'a3ad7b0ef73d8fc6655053ea22f9bede8c743f08bbed3d38821f0e16474b505e'],
  ['ECVRF p256-sswu', () => run('vrf', { algorithm: 'p256-sswu', privateKey: 'c9afa9d845ba75166b5c215767b1d6934e50c3db36e89b127b8a622b120f6721', input: '73616d706c65', inputFormat: 'hex' }).output, '21e66dc9747430f17ed9efeda054cf4a264b097b9e8956a1787526ed00dc664b'],
  ['ECVRF edwards25519-tai', () => run('vrf', { algorithm: 'edwards25519-tai', privateKey: '4ccd089b28ff96da9db6c346ec114e0f5b8a319f35aba624da8cf6ed4fb8a6fb', input: '72', inputFormat: 'hex' }).output, 'eb4440665d3891d668e7e0fcaf587f1b4bd7fbfe99d0eb2211ccec90496310eb5e33821bc613efb94db5e5b54c70a848a0bef4553a41befc57663b56373a5031'],
  ['ECVRF edwards25519-ell2', () => run('vrf', { algorithm: 'edwards25519-ell2', privateKey: '4ccd089b28ff96da9db6c346ec114e0f5b8a319f35aba624da8cf6ed4fb8a6fb', input: '72', inputFormat: 'hex' }).output, '38561d6b77b71d30eb97a062168ae12b667ce5c28caccdf76bc88e093e4635987cd96814ce55b4689b3dd2947f80e59aac7b7675f8083865b46c89b2ce9cc735'],
  [
    'RSA signs and encrypts',
    () => {
      const { privateKey, publicKey } = run('rsaKeygen', { bits: 2048 });
      const signed = ['pss', 'pkcs1'].every((scheme) => {
        const { signature } = run('rsaSign', { scheme, privateKey, message: 'm' });
        const check = (message) => run('rsaVerify', { scheme, publicKey, message, signature }).match;
        return check('m') === true && check('n') === false;
      });
      const { ciphertext } = run('rsaEncrypt', { publicKey, plaintext: 'hi' });
      return `${signed} ${run('rsaDecrypt', { privateKey, ciphertext }).text}`;
    },
    'true hi',
  ],
  ['Key files', () => { const r = run('signKeygen', { algorithm: 'ecdsa-p521' }); return run('keyPem', { input: run('keyPem', { direction: 'encode', algorithm: 'p521', kind: 'private', input: r.privateKey }).value }).privateKey === r.privateKey; }, true],
  // RFC 7748 6.1
  ['X25519', () => run('keyAgreement', { mode: 'shared', privateKey: '77076d0a7318a57d3c16c17251b26645df4c2f87ebc0992ab177fba51db92c2a', publicKey: 'de9edb7d7b7dc1b4d35b61c2ece435373f8343c85b78674dadfc7e146f882b4f' }).sharedSecret, '4a5d9d5ba4ce2de1728e3bf480350f25e07e21c947d19e3376f09b3c1e161742'],
  ['Key agreements agree', () => run('options', {}).agreements.every(({ id }) => run('keyAgreement', { algorithm: id, message: 'hi' }).message.opened === 'hi'), true],
  ['Every KEM agrees', () => run('options', {}).kems.every(({ id }) => run('mlkem', { algorithm: id }).match), true],
  ['PEM', () => run('pem', { input: '-----BEGIN X-----\nAP8=\n-----END X-----' }).value, '00ff'],
  ['Normalization', () => run('unicode', { input: 'e\u0301' }).nfc, '\u00e9'],
];

let failed = 0;
for (const [name, fn, want] of checks) {
  let got;
  try {
    got = fn();
  } catch (e) {
    got = `threw ${e}`;
  }
  const ok = got === want;
  if (!ok) failed++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${ok ? '' : `\n     want ${want}\n     got  ${got}`}`);
}
console.log(failed ? `${failed} of ${checks.length} checks failed` : `all ${checks.length} checks passed`);
process.exit(failed ? 1 : 0);

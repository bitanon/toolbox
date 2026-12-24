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
      run('options', {})
        .signatures.filter(({ id }) => {
          const algorithm = id;
          const { signature, publicKey } = run('sign', { algorithm, message: 'm', seed: run('signKeygen', { algorithm }).seed });
          const check = (message) => run('verify', { algorithm, message, publicKey, signature }).match;
          return check('m') !== true || check('n') !== false;
        })
        .map((s) => s.id)
        .join(', '),
    '',
  ],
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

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
  // NIST SP 800-38A F.2.1 (CBC), F.5.1 (CTR); RFC 3610 packet #1 (CCM); IEEE 1619 vector 1 (XTS)
  ['AES-CBC', () => run('aes', { mode: 'cbc', key: '2b7e151628aed2a6abf7158809cf4f3c', iv: '000102030405060708090a0b0c0d0e0f', padding: 'none', input: '6bc1bee22e409f96e93d7e117393172a', inputFormat: 'hex' }).value, '7649abac8119b246cee98e9b12e9197d'],
  ['AES-CTR', () => run('aes', { mode: 'ctr', key: '2b7e151628aed2a6abf7158809cf4f3c', iv: 'f0f1f2f3f4f5f6f7f8f9fafbfcfdfeff', input: '6bc1bee22e409f96e93d7e117393172a', inputFormat: 'hex' }).value, '874d6191b620e3261bef6864990db6ce'],
  ['AES-CCM', () => run('aes', { mode: 'ccm', key: 'c0c1c2c3c4c5c6c7c8c9cacbcccdcecf', iv: '00000003020100a0a1a2a3a4a5', aad: '0001020304050607', aadFormat: 'hex', tagSize: 8, input: '08090a0b0c0d0e0f101112131415161718191a1b1c1d1e', inputFormat: 'hex' }).value, '588c979a61c663d2f066d0c2c0f989806d5f6b61dac38417e8d12cfdf926e0'],
  ['AES-XTS', () => run('aes', { mode: 'xts', key: '00'.repeat(32), iv: '00'.repeat(16), input: '00'.repeat(32), inputFormat: 'hex' }).value, '917cf69ebd68b2ec9b9fe9a3eadda692cd43d2f59598ed858c02c2652fbf922e'],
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
  ['ML-KEM-768', () => run('mlkem', { level: 768 }).match, true],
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

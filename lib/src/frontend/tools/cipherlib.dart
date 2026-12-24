// Copyright (c) 2026, Sudipto Chandra
// All rights reserved. Check LICENSE file for details.

// The tools on cipherlib: encryption and public-key cryptography.

import '../../../engine.dart'
    show aeadAlgorithms, allBlockModes, mlkemModes, paddingNames, streamCiphers;
import 'tool.dart';

/// The cipherlib tools, in the order `bitanon help` lists them.
final List<Tool> cipherlibTools = [
  Tool(
    name: 'aead-encrypt',
    library: 'cipherlib',
    summary: 'Encrypt with XChaCha20-Poly1305, AES-GCM and 4 more AEADs',
    op: 'aeadEncrypt',
    title: 'Authenticated encryption',
    description: 'Encrypt and tag with an AEAD: XChaCha20-Poly1305, '
        'ChaCha20-Poly1305, AES-GCM, AES-GCM-SIV, AES-CCM or '
        'XSalsa20-Poly1305. Returns the ciphertext, tag and nonce in hex, '
        'and all three as one Base64 box.',
    data: 'plaintext',
    dataFormat: 'plaintextFormat',
    idempotent: false,
    defaults: const {'algorithm': 'xchacha20-poly1305'},
    params: [
      const Param('plaintext', 'string', 'The data to encrypt.',
          required: true),
      formatParam('plaintextFormat', 'the plaintext'),
      const Param(
          'key',
          'string',
          'The key in hex: 32 bytes, or 16, 24 or 32 for AES (16 or 32 for '
              'GCM-SIV).',
          required: true),
      Param('algorithm', 'string', 'The cipher.',
          choices: aeadAlgorithms.keys.toList(),
          defaultValue: 'xchacha20-poly1305'),
      const Param(
          'nonce',
          'string',
          'The nonce in hex (12 bytes, 24 for the X ciphers). Random when '
              'empty. Never reuse a nonce with the same key.'),
      const Param('aad', 'string', 'Associated data, authenticated only.'),
      formatParam('aadFormat', 'the associated data'),
      const Param('tagSize', 'integer',
          'AES-GCM and AES-CCM only: the tag size in bytes.',
          defaultValue: 16),
    ],
  ),
  Tool(
    name: 'aead-decrypt',
    library: 'cipherlib',
    summary: 'Check and decrypt an AEAD message',
    op: 'aeadDecrypt',
    title: 'Authenticated decryption',
    description: 'Check the tag and decrypt an AEAD message, given as hex '
        'ciphertext, tag and nonce, or as the sealed Base64 box. Fails '
        'without output if anything was changed.',
    defaults: const {'algorithm': 'xchacha20-poly1305'},
    params: [
      const Param('ciphertext', 'string', 'The ciphertext in hex.'),
      const Param('tag', 'string', 'The tag in hex.'),
      const Param('nonce', 'string', 'The nonce in hex.'),
      const Param('sealed', 'string',
          'Or: nonce, ciphertext and tag as one Base64 box.'),
      const Param('key', 'string', 'The key in hex.', required: true),
      Param('algorithm', 'string', 'The cipher.',
          choices: aeadAlgorithms.keys.toList(),
          defaultValue: 'xchacha20-poly1305'),
      const Param('aad', 'string', 'Associated data used to encrypt.'),
      formatParam('aadFormat', 'the associated data'),
      const Param('tagSize', 'integer',
          'AES-GCM and AES-CCM only: the tag size in bytes.',
          defaultValue: 16),
    ],
  ),
  Tool(
    name: 'block-cipher',
    library: 'cipherlib',
    summary: 'AES, Blowfish or Twofish in CBC, CTR, ECB, XTS and more',
    op: 'blockCipher',
    title: 'Block cipher',
    description: 'Encrypt or decrypt with a block cipher in a classic mode: '
        'AES in CBC, CTR, ECB, CFB, CFB8, OFB, PCBC, IGE or XTS; Blowfish '
        'or Twofish in CBC, CTR or ECB. These modes have no tag; for '
        'messages use aead-encrypt.',
    data: 'input',
    dataFormat: 'inputFormat',
    idempotent: false,
    params: [
      const Param('input', 'string', 'The data.', required: true),
      formatParam('inputFormat', 'the input'),
      const Param(
          'key',
          'string',
          'The key in hex: 16, 24 or 32 bytes (XTS: 32 or 64; Blowfish: 4 '
              'to 56).',
          required: true),
      const Param('cipher', 'string', 'The block cipher.',
          choices: ['aes', 'blowfish', 'twofish'], defaultValue: 'aes'),
      const Param('mode', 'string', 'The mode.',
          choices: allBlockModes, defaultValue: 'cbc'),
      const Param('direction', 'string', 'Encrypt or decrypt.',
          choices: ['encrypt', 'decrypt'], defaultValue: 'encrypt'),
      const Param('iv', 'string',
          'The IV (or XTS tweak) in hex. Random when encrypting with none.'),
      Param('padding', 'string', 'Padding for ECB, CBC, PCBC and IGE.',
          choices: paddingNames, defaultValue: 'pkcs7'),
      Param('outputFormat', 'string', outputNote,
          choices: formats, defaultValue: 'hex'),
    ],
  ),
  Tool(
    name: 'stream-cipher',
    library: 'cipherlib',
    summary: 'ChaCha20, XChaCha20, Salsa20, XSalsa20 or XOR',
    op: 'streamCipher',
    title: 'Stream cipher',
    description: 'Encrypt or decrypt with a stream cipher: ChaCha20 '
        '(RFC 8439), XChaCha20, Salsa20, XSalsa20, or a repeating XOR key. '
        'These have no tag; for messages use aead-encrypt.',
    data: 'input',
    dataFormat: 'inputFormat',
    idempotent: false,
    params: [
      const Param('input', 'string', 'The data.', required: true),
      formatParam('inputFormat', 'the input'),
      const Param(
          'key',
          'string',
          'The key in hex: 32 bytes (16 also '
              'works for ChaCha20 and Salsa20; any length for XOR).',
          required: true),
      Param('cipher', 'string', 'The stream cipher.',
          choices: streamCiphers.keys.toList(), defaultValue: 'chacha20'),
      const Param('direction', 'string', 'Encrypt or decrypt.',
          choices: ['encrypt', 'decrypt'], defaultValue: 'encrypt'),
      const Param(
          'nonce',
          'string',
          'The nonce in hex (ChaCha20: 12 or 8; Salsa20: 8; X ciphers: 24). '
              'Random when encrypting with none.'),
      const Param('counter', 'integer', 'The first block number.'),
      Param('outputFormat', 'string', outputNote,
          choices: formats, defaultValue: 'hex'),
    ],
  ),
  Tool(
    name: 'mlkem',
    library: 'cipherlib',
    summary: 'ML-KEM post-quantum key exchange, or one step of it',
    op: 'mlkem',
    title: 'ML-KEM',
    description: 'ML-KEM (FIPS 203) key encapsulation. `exchange` runs all '
        'three steps and compares the shared secrets; with a message, the '
        'secret then seals and opens it with XChaCha20-Poly1305, and '
        '`tamper` flips one ciphertext bit to show implicit rejection. '
        '`keygen`, `encaps` and `decaps` run one step on your own keys; the '
        'key and ciphertext sizes name the parameter set.',
    idempotent: false,
    params: [
      const Param('mode', 'string', 'What to run.',
          choices: mlkemModes, defaultValue: 'exchange'),
      const Param('level', 'integer',
          'Parameter set for exchange and keygen: 512, 768 or 1024.',
          defaultValue: 768),
      const Param(
          'seed',
          'string',
          'The 64-byte seed (d and z) in hex: a repeatable key pair, or the '
              'key to decapsulate with.'),
      const Param('encapsulationKey', 'string',
          'For encaps: the encapsulation key, in hex.'),
      const Param('decapsulationKey', 'string',
          'For decaps: the decapsulation key, in hex (or give the seed).'),
      const Param(
          'ciphertext', 'string', 'For decaps: the ciphertext, in hex.'),
      const Param('message', 'string',
          'For exchange: text to seal with the shared secret.'),
      const Param('tamper', 'boolean',
          'For exchange: flip one bit of the ciphertext on the way.'),
      Param('outputFormat', 'string', outputNote,
          choices: formats, defaultValue: 'hex'),
    ],
  ),
];

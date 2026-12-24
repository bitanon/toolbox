// Copyright (c) 2026, Sudipto Chandra
// All rights reserved. Check LICENSE file for details.

// The tools on cipherlib: encryption and public-key cryptography.

import '../../../engine.dart'
    show
        aeadAlgorithms,
        agreementModes,
        agreementSchemes,
        allBlockModes,
        kemSchemes,
        keyWraps,
        mlkemModes,
        paddingNames,
        signatureSchemes,
        streamCiphers;
import 'tool.dart';

const _nonceSize = Param(
    'nonceSize',
    'integer',
    'For AES-GCM, CCM, SIV, EAX and OCB: the size of a random nonce, or of '
        'the one in the sealed box, when not the usual one.');

const _tagSize = Param('tagSize', 'integer',
    'For AES-GCM, CCM, EAX and OCB: the tag size in bytes.',
    defaultValue: 16);

final _signature = Param('algorithm', 'string', 'The signature scheme.',
    choices: signatureSchemes.keys.toList(), defaultValue: 'ed25519');

const _context = Param(
    'context',
    'string',
    'What the signature is for, up to 255 bytes. It verifies only with the '
        'same one. Not for ECDSA.');

/// The cipherlib tools, in the order `bitanon help` lists them.
final List<Tool> cipherlibTools = [
  Tool(
    name: 'aead-encrypt',
    library: 'cipherlib',
    summary: 'Encrypt with XChaCha20-Poly1305, AES-GCM and 7 more AEADs',
    op: 'aeadEncrypt',
    title: 'Authenticated encryption',
    description: 'Encrypt and tag with an AEAD: XChaCha20-Poly1305, '
        'ChaCha20-Poly1305, AES-GCM, AES-GCM-SIV, AES-CCM, AES-SIV, '
        'AES-EAX, AES-OCB or XSalsa20-Poly1305. Returns the ciphertext, tag '
        'and nonce in hex, and all three as one Base64 box.',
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
              'GCM-SIV; 32, 48 or 64 for SIV).',
          required: true),
      Param('algorithm', 'string', 'The cipher.',
          choices: aeadAlgorithms.keys.toList(),
          defaultValue: 'xchacha20-poly1305'),
      const Param(
          'nonce',
          'string',
          'The nonce in hex: 12 bytes, 24 for the X ciphers, 16 for SIV and '
              'EAX, 15 for OCB. Random when empty. Never reuse a nonce with '
              'the same key.'),
      const Param('aad', 'string', 'Associated data, authenticated only.'),
      formatParam('aadFormat', 'the associated data'),
      _nonceSize,
      _tagSize,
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
      _nonceSize,
      _tagSize,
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
    name: 'key-wrap',
    library: 'cipherlib',
    summary: 'Wrap a key under a master key with AES-KW or AES-KWP',
    op: 'keyWrap',
    title: 'AES key wrap',
    description: 'Encrypt a key under a master key with AES-KW (RFC 3394) '
        'or AES-KWP (RFC 5649), as key stores do, or unwrap it. Unwrapping '
        'fails without output when the wrapped key was changed or the '
        'master key is another.',
    data: 'input',
    dataFormat: 'inputFormat',
    params: [
      const Param('input', 'string', 'The key to wrap, or the wrapped key.',
          required: true),
      formatParam('inputFormat', 'the input', fallback: 'hex'),
      const Param('key', 'string', 'The master key in hex: 16, 24 or 32 bytes.',
          required: true),
      Param(
          'algorithm',
          'string',
          'aes-kw takes keys of 16 bytes or more in steps of 8, aes-kwp any '
              'length.',
          choices: keyWraps.keys.toList(),
          defaultValue: 'aes-kw'),
      const Param('direction', 'string', 'Wrap or unwrap.',
          choices: ['wrap', 'unwrap'], defaultValue: 'wrap'),
      Param('outputFormat', 'string', outputNote,
          choices: formats, defaultValue: 'hex'),
    ],
  ),
  Tool(
    name: 'ff1',
    library: 'cipherlib',
    summary: 'Encrypt digits into digits: format-preserving AES-FF1',
    op: 'ff1',
    title: 'Format-preserving encryption',
    description: 'Encrypt or decrypt text into text of the same length over '
        'the same alphabet with AES-FF1 (NIST SP 800-38G): a card number '
        'becomes another string of digits. It has no tag, and equal values '
        'under one key and tweak give equal results.',
    data: 'input',
    params: [
      const Param('input', 'string',
          'The text. Every character must be in the alphabet.',
          required: true),
      const Param('key', 'string', 'The AES key in hex: 16, 24 or 32 bytes.',
          required: true),
      const Param(
          'tweak',
          'string',
          'Public data that goes with the value, such as the digits left in '
              'the clear. Decrypt with the same one.'),
      formatParam('tweakFormat', 'the tweak'),
      const Param('alphabet', 'string',
          'The characters of the text, each once and in order.',
          defaultValue: '0123456789'),
      const Param('direction', 'string', 'Encrypt or decrypt.',
          choices: ['encrypt', 'decrypt'], defaultValue: 'encrypt'),
    ],
  ),
  Tool(
    name: 'sign-keygen',
    library: 'cipherlib',
    summary: 'Make a key pair for Ed25519, ECDSA P-384 or ML-DSA signatures',
    op: 'signKeygen',
    title: 'Signature key pair',
    description: 'Make a key pair to sign with. The seed gives the same '
        'pair back, so it is all there is to store.',
    idempotent: false,
    params: [
      _signature,
      const Param('seed', 'string',
          'The seed in hex, for a repeatable pair. Random when empty.'),
      Param('outputFormat', 'string', outputNote,
          choices: formats, defaultValue: 'hex'),
    ],
  ),
  Tool(
    name: 'sign',
    library: 'cipherlib',
    summary: 'Sign a message with Ed25519, ECDSA P-384 or ML-DSA',
    op: 'sign',
    title: 'Sign',
    description: 'Sign a message with a private key, or the seed it comes '
        'from: Ed25519 (RFC 8032), ECDSA on P-384 with SHA-384 (FIPS '
        '186-5), or the post-quantum ML-DSA (FIPS 204). Returns the '
        'signature and the public key that checks it.',
    data: 'message',
    dataFormat: 'messageFormat',
    idempotent: false,
    params: [
      const Param('message', 'string', 'The message to sign.', required: true),
      formatParam('messageFormat', 'the message'),
      _signature,
      const Param('privateKey', 'string', 'The private key in hex.'),
      const Param('seed', 'string', 'Or: the seed of the key pair, in hex.'),
      _context,
      formatParam('contextFormat', 'the context'),
      const Param(
          'deterministic',
          'boolean',
          'For ECDSA and ML-DSA: give the same signature each time. '
              'Ed25519 always does.',
          defaultValue: false),
      Param('outputFormat', 'string', outputNote,
          choices: formats, defaultValue: 'hex'),
    ],
  ),
  Tool(
    name: 'verify',
    library: 'cipherlib',
    summary: 'Check a signature of a message',
    op: 'verify',
    title: 'Verify a signature',
    description: 'Check that a signature of a message was made with the '
        'private key of a public key.',
    data: 'message',
    dataFormat: 'messageFormat',
    params: [
      const Param('message', 'string', 'The message that was signed.',
          required: true),
      formatParam('messageFormat', 'the message'),
      _signature,
      const Param('publicKey', 'string', 'The public key in hex.',
          required: true),
      const Param('signature', 'string', 'The signature.', required: true),
      formatParam('signatureFormat', 'the signature', fallback: 'hex'),
      _context,
      formatParam('contextFormat', 'the context'),
    ],
  ),
  Tool(
    name: 'key-agreement',
    library: 'cipherlib',
    summary: 'Diffie-Hellman with X25519 or ECDH P-384, or one step of it',
    op: 'keyAgreement',
    title: 'Key agreement',
    description: 'Elliptic-curve Diffie-Hellman with X25519 (RFC 7748) or '
        'ECDH on P-384. `exchange` makes both key pairs, compares the two '
        'secrets and derives a key from them with HKDF; with a message, '
        'the key then seals and opens it with XChaCha20-Poly1305. `keygen` '
        'and `shared` run one side on your own keys.',
    idempotent: false,
    params: [
      const Param('mode', 'string', 'What to run.',
          choices: agreementModes, defaultValue: 'exchange'),
      Param('algorithm', 'string', 'The curve.',
          choices: agreementSchemes.keys.toList(), defaultValue: 'x25519'),
      const Param('seed', 'string',
          'For keygen: the seed in hex, for a repeatable pair.'),
      const Param(
          'privateKey', 'string', 'For shared: your private key, in hex.'),
      const Param('publicKey', 'string',
          'For shared: the public key of the other side, in hex.'),
      const Param('message', 'string',
          'For exchange: text to seal with the derived key.'),
      Param('outputFormat', 'string', outputNote,
          choices: formats, defaultValue: 'hex'),
    ],
  ),
  Tool(
    name: 'mlkem',
    library: 'cipherlib',
    summary: 'Post-quantum key exchange with ML-KEM, X-Wing or '
        'MLKEM1024-P384',
    op: 'mlkem',
    title: 'ML-KEM',
    description: 'Key encapsulation with ML-KEM (FIPS 203), or with a '
        'hybrid of it and a curve: X-Wing or MLKEM1024-P384. `exchange` runs all '
        'three steps and compares the shared secrets; with a message, the '
        'secret then seals and opens it with XChaCha20-Poly1305, and '
        '`tamper` flips one ciphertext bit to show implicit rejection. '
        '`keygen`, `encaps` and `decaps` run one step on your own keys; the '
        'key and ciphertext sizes name the algorithm.',
    idempotent: false,
    params: [
      const Param('mode', 'string', 'What to run.',
          choices: mlkemModes, defaultValue: 'exchange'),
      Param('algorithm', 'string',
          'For exchange and keygen: the KEM. ML-KEM-768 when empty.',
          choices: kemSchemes.keys.toList()),
      const Param(
          'level', 'integer', 'Or: the ML-KEM parameter set, 512, 768 or 1024.',
          defaultValue: 768),
      const Param(
          'seed',
          'string',
          'The seed in hex, 64 bytes for ML-KEM (d and z) and 32 for a '
              'hybrid: a repeatable key pair, or the '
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

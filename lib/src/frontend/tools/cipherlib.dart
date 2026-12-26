// Copyright (c) 2026, Sudipto Chandra
// All rights reserved. Check LICENSE file for details.

// The tools on cipherlib: encryption and public-key cryptography.

import '../../../engine.dart'
    show
        aeadAlgorithms,
        agreementModes,
        agreementSchemes,
        allBlockModes,
        hpkeAeads,
        hpkeKdfs,
        hpkeKems,
        hpkeModes,
        kemSchemes,
        keyFileNames,
        keyWraps,
        mlkemModes,
        paddingNames,
        rsaHashes,
        rsaSignatures,
        signatureSchemes,
        streamCiphers,
        verifyOnlySchemes,
        vrfModes,
        vrfSuites;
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
        'same one. For Ed25519, ML-DSA and SLH-DSA.');

final _rsaHash = Param('hash', 'string', 'The hash of the message.',
    choices: rsaHashes.keys.toList(), defaultValue: 'sha256');

final _rsaScheme = Param('scheme', 'string',
    'RSASSA-PSS, or RSASSA-PKCS1-v1_5 for what still asks for it.',
    choices: rsaSignatures.keys.toList(), defaultValue: 'pss');

const _rsaSalt = Param(
    'saltLength',
    'integer',
    'For PSS: the bytes of salt, up to the size of the hash, which is the '
        'default.');

final _oaep = [
  Param('hash', 'string', 'The hash of the padding.',
      choices: rsaHashes.keys.toList(), defaultValue: 'sha256'),
  Param('mgf1Hash', 'string', 'The hash of MGF1, when it is another one.',
      choices: rsaHashes.keys.toList()),
  const Param('label', 'string',
      'What the message is for. It decrypts only with the same one.'),
  formatParam('labelFormat', 'the label'),
];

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
    summary: 'Make a key pair for Ed25519, ECDSA, ML-DSA and more',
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
    summary: 'Sign with Ed25519, ECDSA, Schnorr, ML-DSA or SLH-DSA',
    op: 'sign',
    title: 'Sign',
    description: 'Sign a message with a private key, or the seed it comes '
        'from: Ed25519 (RFC 8032), ECDSA (FIPS 186-5) on the NIST curves, '
        'secp256k1 and Brainpool, Schnorr (BIP 340), or the post-quantum '
        'ML-DSA (FIPS 204) and SLH-DSA (FIPS 205), whose sets that end in '
        '`s` take seconds. Returns the signature and the public key that '
        'checks it.',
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
      const Param('deterministic', 'boolean',
          'Give the same signature each time. Ed25519 always does.',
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
        'private key of a public key. Besides the schemes of `sign`, it '
        'checks the stateful LMS and HSS (RFC 8554) and XMSS and XMSS^MT '
        '(RFC 8391) of firmware updates.',
    data: 'message',
    dataFormat: 'messageFormat',
    params: [
      const Param('message', 'string', 'The message that was signed.',
          required: true),
      formatParam('messageFormat', 'the message'),
      Param('algorithm', 'string', 'The signature scheme.',
          choices: [...signatureSchemes.keys, ...verifyOnlySchemes.keys],
          defaultValue: 'ed25519'),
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
    summary: 'Diffie-Hellman with X25519, ECDH or DH, or one step of it',
    op: 'keyAgreement',
    title: 'Key agreement',
    description: 'Diffie-Hellman with X25519 (RFC 7748), ECDH on the NIST '
        'curves, secp256k1 and Brainpool, or DH in the groups of TLS '
        '(RFC 7919) and SSH (RFC 3526). `exchange` makes both key pairs, '
        'compares the two secrets and derives a key from them with HKDF; with a message, '
        'the key then seals and opens it with XChaCha20-Poly1305. `keygen` '
        'and `shared` run one side on your own keys.',
    idempotent: false,
    params: [
      const Param('mode', 'string', 'What to run.',
          choices: agreementModes, defaultValue: 'exchange'),
      Param('algorithm', 'string', 'The curve or group.',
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
    summary: 'Post-quantum key exchange: ML-KEM, its hybrids, FrodoKEM',
    op: 'mlkem',
    title: 'ML-KEM',
    description: 'Key encapsulation with ML-KEM (FIPS 203), or with a '
        'hybrid of it and a curve, X-Wing or MLKEM1024-P384, or with '
        'FrodoKEM (ISO/IEC 18033-2). `exchange` runs all '
        'three steps and compares the shared secrets; with a message, the '
        'secret then seals and opens it with XChaCha20-Poly1305, and '
        '`tamper` flips one ciphertext bit to show implicit rejection. '
        '`keygen`, `encaps` and `decaps` run one step on your own keys; the '
        'key and ciphertext sizes name the algorithm, except for FrodoKEM.',
    idempotent: false,
    params: [
      const Param('mode', 'string', 'What to run.',
          choices: mlkemModes, defaultValue: 'exchange'),
      Param(
          'algorithm',
          'string',
          'For exchange and keygen, and for any step of FrodoKEM: the KEM. '
              'ML-KEM-768 when empty.',
          choices: kemSchemes.keys.toList()),
      const Param(
          'level', 'integer', 'Or: the ML-KEM parameter set, 512, 768 or 1024.',
          defaultValue: 768),
      const Param(
          'seed',
          'string',
          'The seed in hex, 64 bytes for ML-KEM (d and z), 32 for a hybrid '
              'and 48 to 112 for FrodoKEM: a repeatable key pair, or the '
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
  Tool(
    name: 'hpke',
    library: 'cipherlib',
    summary: 'Encrypt a message to a public key with HPKE',
    op: 'hpke',
    title: 'HPKE',
    description: 'Hybrid public-key encryption (RFC 9180): seal a message of '
        'any length to a public key, so that only its private key opens it. '
        '`exchange` makes a key pair, seals a message and opens it; '
        '`keygen`, `seal` and `open` run one step on your own keys. Both '
        'sides use the same suite, info, associated data and pre-shared key.',
    data: 'message',
    dataModes: ['exchange', 'seal'],
    dataFormat: 'messageFormat',
    idempotent: false,
    params: [
      const Param('message', 'string', 'For exchange and seal: the message.'),
      formatParam('messageFormat', 'the message'),
      const Param('mode', 'string', 'What to run.',
          choices: hpkeModes, defaultValue: 'exchange'),
      Param('kem', 'string', 'The curve of the key pair.',
          choices: hpkeKems.keys.toList(), defaultValue: 'x25519'),
      Param('kdf', 'string', 'The hash of the key derivation.',
          choices: hpkeKdfs.keys.toList(), defaultValue: 'sha256'),
      Param('aead', 'string', 'The cipher of the message.',
          choices: hpkeAeads.keys.toList(), defaultValue: 'chacha20-poly1305'),
      const Param('publicKey', 'string',
          'For seal: the public key of the receiver, in hex.'),
      const Param(
          'privateKey', 'string', 'For open: your private key, in hex.'),
      const Param('enc', 'string',
          'For open: the encapsulated key that came with the message, in hex.'),
      const Param('ciphertext', 'string', 'For open: the ciphertext, in hex.'),
      const Param('seed', 'string',
          'For exchange and keygen: a seed in hex, for a repeatable pair.'),
      const Param('info', 'string', 'What the message is for.'),
      formatParam('infoFormat', 'the info'),
      const Param('aad', 'string', 'Associated data, authenticated only.'),
      formatParam('aadFormat', 'the associated data'),
      const Param(
          'psk',
          'string',
          'A pre-shared key in hex, 32 bytes or more: only its holders can '
              'seal.'),
      const Param('pskId', 'string', 'The name of the pre-shared key.'),
      Param('outputFormat', 'string', outputNote,
          choices: formats, defaultValue: 'hex'),
    ],
  ),
  Tool(
    name: 'vrf',
    library: 'cipherlib',
    summary: 'Verifiable random function: a random output with a proof',
    op: 'vrf',
    title: 'Verifiable random function',
    description: 'ECVRF (RFC 9381): only the private key can compute the '
        'output for an input, and anyone can check it with the proof and the '
        'public key. There is one output for each input. `prove` gives the '
        'output and the proof, `verify` checks a proof and gives its output, '
        'and `keygen` makes a key pair.',
    data: 'input',
    dataModes: ['prove', 'verify'],
    dataFormat: 'inputFormat',
    idempotent: false,
    params: [
      const Param('input', 'string', 'The input.'),
      formatParam('inputFormat', 'the input'),
      const Param('mode', 'string', 'What to run.',
          choices: vrfModes, defaultValue: 'prove'),
      Param('algorithm', 'string',
          'The suite. The input may be secret with ELL2 and SSWU.',
          choices: vrfSuites.keys.toList(), defaultValue: 'edwards25519-ell2'),
      const Param(
          'privateKey', 'string', 'For prove: the private key, in hex.'),
      const Param('publicKey', 'string', 'For verify: the public key, in hex.'),
      const Param('proof', 'string', 'For verify: the proof, in hex.'),
      const Param('seed', 'string',
          'For keygen: the seed in hex, for a repeatable pair.'),
      Param('outputFormat', 'string', outputNote,
          choices: formats, defaultValue: 'hex'),
    ],
  ),
  Tool(
    name: 'key-pem',
    library: 'cipherlib',
    summary: 'Read an elliptic-curve key from PEM, or write one',
    op: 'keyPem',
    title: 'Key files',
    description: 'Read an Ed25519, X25519, NIST, secp256k1 or Brainpool key '
        'from a PEM file, as OpenSSL writes them, into the raw bytes that '
        'the other tools take, or write raw bytes as PEM. Keys are checked '
        'as they are read. RSA keys are PEM in every tool already.',
    data: 'input',
    dataFormat: 'inputFormat',
    textDirection: 'decode',
    params: [
      const Param('input', 'string', 'The PEM text, or the key to write.',
          required: true),
      const Param('direction', 'string', 'Decode or encode.',
          choices: ['decode', 'encode'], defaultValue: 'decode'),
      formatParam('inputFormat', 'the key to encode', fallback: 'hex'),
      Param(
          'algorithm',
          'string',
          'What the key is for. To decode, the file says so; give it to '
              'refuse any other.',
          choices: keyFileNames.keys.toList()),
      const Param('kind', 'string', 'To encode: which key it is.',
          choices: ['private', 'public']),
      const Param('sec1', 'boolean',
          'To encode a private key: the older EC PRIVATE KEY form.',
          defaultValue: false),
      Param('outputFormat', 'string', 'To decode: $outputNote',
          choices: formats, defaultValue: 'hex'),
    ],
  ),
  const Tool(
    name: 'rsa-keygen',
    library: 'cipherlib',
    summary: 'Make an RSA key pair, as PEM',
    op: 'rsaKeygen',
    title: 'RSA key pair',
    description: 'Make an RSA key pair of 2048, 3072 or 4096 bits, as PEM: '
        'PKCS #8 and SubjectPublicKeyInfo. It can take some seconds.',
    idempotent: false,
    params: [
      Param('bits', 'integer', 'The size: 2048, 3072 or 4096.',
          defaultValue: 3072),
    ],
  ),
  Tool(
    name: 'rsa-sign',
    library: 'cipherlib',
    summary: 'Sign a message with RSA-PSS or RSA PKCS #1 v1.5',
    op: 'rsaSign',
    title: 'RSA sign',
    description: 'Sign a message with an RSA private key (RFC 8017): '
        'RSASSA-PSS, or RSASSA-PKCS1-v1_5, the PS256 and RS256 families of '
        'JWT.',
    data: 'message',
    dataFormat: 'messageFormat',
    idempotent: false,
    params: [
      const Param('message', 'string', 'The message to sign.', required: true),
      formatParam('messageFormat', 'the message'),
      const Param('privateKey', 'string', 'The private key, as PEM.',
          required: true),
      _rsaScheme,
      Param('hash', 'string', 'The hash of the message.',
          choices: [
            for (final h in rsaHashes.keys)
              if (h != 'sha1') h
          ],
          defaultValue: 'sha256'),
      _rsaSalt,
      Param('outputFormat', 'string', outputNote,
          choices: formats, defaultValue: 'hex'),
    ],
  ),
  Tool(
    name: 'rsa-verify',
    library: 'cipherlib',
    summary: 'Check an RSA signature of a message',
    op: 'rsaVerify',
    title: 'RSA verify',
    description: 'Check an RSASSA-PSS or RSASSA-PKCS1-v1_5 signature of a '
        'message with the public key. SHA-1 is here for old signatures.',
    data: 'message',
    dataFormat: 'messageFormat',
    params: [
      const Param('message', 'string', 'The message that was signed.',
          required: true),
      formatParam('messageFormat', 'the message'),
      const Param('publicKey', 'string', 'The public key, as PEM.',
          required: true),
      const Param('signature', 'string', 'The signature.', required: true),
      formatParam('signatureFormat', 'the signature', fallback: 'hex'),
      _rsaScheme,
      _rsaHash,
      _rsaSalt,
    ],
  ),
  Tool(
    name: 'rsa-encrypt',
    library: 'cipherlib',
    summary: 'Encrypt a short message to an RSA key with OAEP',
    op: 'rsaEncrypt',
    title: 'RSA encrypt',
    description: 'Encrypt a short message, such as the key of an AEAD, to an '
        'RSA public key with RSAES-OAEP (RFC 8017): at most 318 bytes with a '
        '3072-bit key and SHA-256. For longer data use hpke.',
    data: 'plaintext',
    dataFormat: 'plaintextFormat',
    idempotent: false,
    params: [
      const Param('plaintext', 'string', 'The message.', required: true),
      formatParam('plaintextFormat', 'the message'),
      const Param('publicKey', 'string', 'The public key, as PEM.',
          required: true),
      ..._oaep,
      Param('outputFormat', 'string', outputNote,
          choices: formats, defaultValue: 'hex'),
    ],
  ),
  Tool(
    name: 'rsa-decrypt',
    library: 'cipherlib',
    summary: 'Decrypt an RSA-OAEP message',
    op: 'rsaDecrypt',
    title: 'RSA decrypt',
    description: 'Decrypt an RSAES-OAEP message with the RSA private key. '
        'Fails without output if anything was changed.',
    data: 'ciphertext',
    dataFormat: 'ciphertextFormat',
    params: [
      const Param('ciphertext', 'string', 'The ciphertext.', required: true),
      formatParam('ciphertextFormat', 'the ciphertext', fallback: 'hex'),
      const Param('privateKey', 'string', 'The private key, as PEM.',
          required: true),
      ..._oaep,
    ],
  ),
];

// Copyright (c) 2026, Sudipto Chandra
// All rights reserved. Check LICENSE file for details.

// The list of tools that the command line and the MCP server offer. Each
// entry describes one engine operation: its parameters (as JSON Schema for
// MCP, and as --flags for the command line), its defaults, and which
// parameter takes data from a file or standard input.

import '../engine.dart' show hashAlgorithms;

/// One parameter of a tool.
class Param {
  /// The engine's argument name, e.g. `inputFormat`.
  final String name;

  /// JSON Schema type: `string`, `integer`, `boolean` or `array`.
  final String type;

  final String description;

  /// Allowed values, when the parameter is a choice.
  final List<String>? choices;

  final bool required;

  /// The default the engine (or this front end) applies, for documentation.
  final Object? defaultValue;

  const Param(
    this.name,
    this.type,
    this.description, {
    this.choices,
    this.required = false,
    this.defaultValue,
  });

  /// The command-line flag: `inputFormat` -> `--input-format`.
  String get flag =>
      '--${name.replaceAllMapped(RegExp('[A-Z]'), (m) => '-${m[0]!.toLowerCase()}')}';

  Map<String, Object?> get schema => {
        'type': type,
        if (type == 'array')
          'items': {
            'type': 'string',
            if (choices != null) 'enum': choices,
          },
        if (type != 'array' && choices != null) 'enum': choices,
        if (defaultValue != null) 'default': defaultValue,
        'description': description,
      };
}

/// One tool: an engine operation with a name and a description.
class Tool {
  /// The command and MCP tool name, e.g. `argon2-hash`.
  final String name;

  /// The engine operation, e.g. `argon2Hash`.
  final String op;

  final String title;

  /// One line for the tool list in `bitanon help`.
  final String summary;

  /// What the tool does, for `--help` and for MCP clients.
  final String description;

  final List<Param> params;

  /// The parameter that takes the positional argument, a file (`--file`) or
  /// standard input.
  final String? data;

  /// The format parameter of [data]. Raw bytes from a file or standard input
  /// are passed as hex through it, unless the user picked a format.
  final String? dataFormat;

  /// Values this front end sends when the user leaves a parameter out, where
  /// they differ from the engine's (which suit the web page).
  final Map<String, Object?> defaults;

  /// Whether the same arguments always give the same answer. Random keys,
  /// salts, nonces and IVs make most generators non-deterministic.
  final bool idempotent;

  const Tool({
    required this.name,
    required this.op,
    required this.title,
    required this.summary,
    required this.description,
    required this.params,
    this.data,
    this.dataFormat,
    this.defaults = const {},
    this.idempotent = true,
  });

  Param? param(String name) {
    for (final p in params) {
      if (p.name == name) return p;
    }
    return null;
  }

  /// The MCP `inputSchema`.
  Map<String, Object?> get inputSchema => {
        'type': 'object',
        'properties': {for (final p in params) p.name: p.schema},
        'required': [
          for (final p in params)
            if (p.required) p.name
        ],
        'additionalProperties': false,
      };

  /// The MCP tool definition.
  Map<String, Object?> get mcp => {
        'name': name,
        'title': title,
        'description': description,
        'inputSchema': inputSchema,
        'annotations': {
          'title': title,
          'readOnlyHint': true,
          'destructiveHint': false,
          'idempotentHint': idempotent,
          'openWorldHint': false,
        },
      };
}

/// Byte formats the engine reads and writes.
const formats = [
  'text', 'hex', 'HEX', 'binary', 'octal', 'decimal', //
  'base64', 'base64-nopad', 'base64url', 'base64url-nopad',
  'base32', 'base32-lower', 'base32-nopad', 'base32-hex',
  'base32-crockford', 'base32-z', 'base36', 'base45',
  'base58', 'base58-flickr', 'base58-ripple', 'base62',
  'base85', 'z85', 'percent', 'percent-component', 'percent-form',
];

List<String> get _hashIds => hashAlgorithms.keys.toList();

List<String> get _macHashIds => [
      for (final id in hashAlgorithms.keys)
        if (!id.startsWith('shake') &&
            !id.startsWith('crc') &&
            !id.startsWith('xxh') &&
            id != 'adler32')
          id
    ];

Param _format(String name, String what, {String fallback = 'text'}) =>
    Param(name, 'string', 'How $what is written.',
        choices: formats, defaultValue: fallback);

const _outputNote = 'How the result is written.';

/// Every tool, in the order `bitanon help` lists them.
final List<Tool> tools = [
  Tool(
    name: 'hash',
    summary: 'Hash data with SHA-2, SHA-3, BLAKE2, MD5, CRC and more',
    op: 'hash',
    title: 'Hash',
    description: 'Compute message digests and checksums: SHA-2, SHA-3, '
        'SHAKE, Keccak, BLAKE2, RIPEMD, SM3, SHA-1, MD5, MD4, MD2, CRC, '
        'Adler-32 and xxHash.',
    data: 'input',
    dataFormat: 'inputFormat',
    defaults: const {
      'algorithms': ['sha256'],
    },
    params: [
      const Param('input', 'string', 'The data to hash.', required: true),
      _format('inputFormat', 'the input'),
      Param('algorithms', 'array', 'Algorithms to run.',
          choices: _hashIds, defaultValue: const ['sha256']),
      Param('outputFormat', 'string', _outputNote,
          choices: formats, defaultValue: 'hex'),
      const Param('shakeBits', 'integer',
          'Output length of SHAKE128 and SHAKE256 in bits (8 to 8192).'),
    ],
  ),
  Tool(
    name: 'hmac',
    summary: 'HMAC with any cryptographic hash',
    op: 'hmac',
    title: 'HMAC',
    description: 'Compute an HMAC (RFC 2104) with a cryptographic hash.',
    data: 'message',
    dataFormat: 'messageFormat',
    defaults: const {'algorithm': 'sha256'},
    params: [
      const Param('message', 'string', 'The message to authenticate.',
          required: true),
      _format('messageFormat', 'the message'),
      const Param('key', 'string', 'The secret key.', required: true),
      _format('keyFormat', 'the key'),
      Param('algorithm', 'string', 'The hash function.',
          choices: _macHashIds, defaultValue: 'sha256'),
      Param('outputFormat', 'string', _outputNote,
          choices: formats, defaultValue: 'hex'),
    ],
  ),
  Tool(
    name: 'blake2-mac',
    summary: 'Keyed BLAKE2b or BLAKE2s MAC',
    op: 'blake2mac',
    title: 'Keyed BLAKE2',
    description: 'Compute a keyed BLAKE2b or BLAKE2s MAC (RFC 7693).',
    data: 'message',
    dataFormat: 'messageFormat',
    params: [
      const Param('message', 'string', 'The message to authenticate.',
          required: true),
      _format('messageFormat', 'the message'),
      const Param('key', 'string',
          'The secret key: 1 to 64 bytes for BLAKE2b, 1 to 32 for BLAKE2s.',
          required: true),
      _format('keyFormat', 'the key'),
      const Param('variant', 'string', 'BLAKE2b or BLAKE2s.',
          choices: ['blake2b', 'blake2s'], defaultValue: 'blake2b'),
      const Param('bits', 'integer',
          'Output length in bits. Defaults to the largest (512 or 256).'),
      Param('outputFormat', 'string', _outputNote,
          choices: formats, defaultValue: 'hex'),
    ],
  ),
  Tool(
    name: 'convert',
    summary: 'Convert between text, hex, Base64, Base58 and other formats',
    op: 'convert',
    title: 'Convert',
    description: 'Convert data between text, hex, binary, octal, decimal '
        'bytes, Base32, Base36, Base45, Base58, Base62, Base64, Base85, Z85 '
        'and percent (URL) encoding.',
    data: 'input',
    dataFormat: 'from',
    defaults: const {'from': 'text', 'to': 'hex'},
    params: [
      const Param('input', 'string', 'The data to convert.', required: true),
      const Param('from', 'string', 'How the input is written.',
          choices: formats, defaultValue: 'text'),
      const Param('to', 'string', 'The format to write.',
          choices: formats, defaultValue: 'hex'),
    ],
  ),
  Tool(
    name: 'punycode',
    summary: 'Encode or decode Punycode and internationalized domains',
    op: 'punycode',
    title: 'Punycode',
    description: 'Encode or decode Punycode (RFC 3492), for one label or a '
        'whole internationalized domain name.',
    data: 'input',
    params: const [
      Param('input', 'string', 'The label or domain.', required: true),
      Param('direction', 'string', 'Encode or decode.',
          choices: ['encode', 'decode'], defaultValue: 'encode'),
      Param('domain', 'boolean',
          'Treat the input as a domain: each non-ASCII label becomes xn--.',
          defaultValue: false),
    ],
  ),
  Tool(
    name: 'argon2-hash',
    summary: 'Hash a password with Argon2',
    op: 'argon2Hash',
    title: 'Argon2 hash',
    description: 'Hash a password with Argon2 (RFC 9106) and return the '
        'encoded hash string.',
    data: 'password',
    idempotent: false,
    params: [
      const Param('password', 'string', 'The password.', required: true),
      const Param('type', 'string', 'The Argon2 variant.',
          choices: ['argon2id', 'argon2i', 'argon2d'],
          defaultValue: 'argon2id'),
      const Param('memory', 'integer', 'Memory in KiB.', defaultValue: 19456),
      const Param('iterations', 'integer', 'Number of passes.',
          defaultValue: 2),
      const Param('parallelism', 'integer', 'Number of lanes.',
          defaultValue: 1),
      const Param('length', 'integer', 'Hash length in bytes.',
          defaultValue: 32),
      const Param('salt', 'string', 'The salt. Random 16 bytes when empty.'),
      _format('saltFormat', 'the salt'),
    ],
  ),
  const Tool(
    name: 'argon2-verify',
    summary: 'Check a password against an Argon2 hash',
    op: 'argon2Verify',
    title: 'Argon2 verify',
    description: 'Check a password against an encoded Argon2 hash.',
    data: 'password',
    params: [
      Param('password', 'string', 'The password.', required: true),
      Param('encoded', 'string', r'The encoded hash, starting with $argon2.',
          required: true),
    ],
  ),
  const Tool(
    name: 'bcrypt-hash',
    summary: 'Hash a password with bcrypt',
    op: 'bcryptHash',
    title: 'bcrypt hash',
    description: 'Hash a password with bcrypt and a random salt.',
    data: 'password',
    idempotent: false,
    params: [
      Param('password', 'string', 'The password.', required: true),
      Param('cost', 'integer', 'Cost factor, 4 to 16.', defaultValue: 10),
    ],
  ),
  const Tool(
    name: 'bcrypt-verify',
    summary: 'Check a password against a bcrypt hash',
    op: 'bcryptVerify',
    title: 'bcrypt verify',
    description: 'Check a password against a bcrypt hash.',
    data: 'password',
    params: [
      Param('password', 'string', 'The password.', required: true),
      Param('encoded', 'string', r'The bcrypt hash, starting with $2.',
          required: true),
    ],
  ),
  Tool(
    name: 'scrypt',
    summary: 'Derive a key with scrypt',
    op: 'scrypt',
    title: 'scrypt',
    description: 'Derive a key from a password with scrypt (RFC 7914).',
    data: 'password',
    idempotent: false,
    params: [
      const Param('password', 'string', 'The password.', required: true),
      const Param('salt', 'string', 'The salt. Random 16 bytes when empty.'),
      _format('saltFormat', 'the salt'),
      const Param('n', 'integer', 'CPU and memory cost, a power of two.',
          defaultValue: 16384),
      const Param('r', 'integer', 'Block size.', defaultValue: 8),
      const Param('p', 'integer', 'Parallelism.', defaultValue: 1),
      const Param('length', 'integer', 'Key length in bytes.',
          defaultValue: 32),
    ],
  ),
  Tool(
    name: 'pbkdf2',
    summary: 'Derive a key with PBKDF2',
    op: 'pbkdf2',
    title: 'PBKDF2',
    description: 'Derive a key from a password with PBKDF2-HMAC '
        '(RFC 8018).',
    data: 'password',
    idempotent: false,
    params: [
      const Param('password', 'string', 'The password.', required: true),
      const Param('salt', 'string', 'The salt. Random 16 bytes when empty.'),
      _format('saltFormat', 'the salt'),
      Param('algorithm', 'string', 'The hash function.',
          choices: _macHashIds, defaultValue: 'sha256'),
      const Param('iterations', 'integer', 'Number of iterations.',
          defaultValue: 600000),
      const Param('length', 'integer', 'Key length in bytes.',
          defaultValue: 32),
    ],
  ),
  Tool(
    name: 'aead-encrypt',
    summary: 'Encrypt with AES-GCM or (X)ChaCha20-Poly1305',
    op: 'aeadEncrypt',
    title: 'Authenticated encryption',
    description: 'Encrypt with AES-GCM, ChaCha20-Poly1305 or '
        'XChaCha20-Poly1305. Returns hex ciphertext, tag and nonce.',
    data: 'plaintext',
    dataFormat: 'plaintextFormat',
    idempotent: false,
    params: [
      const Param('plaintext', 'string', 'The data to encrypt.',
          required: true),
      _format('plaintextFormat', 'the plaintext'),
      const Param('key', 'string',
          'The key in hex: 16, 24 or 32 bytes for AES-GCM, 32 otherwise.',
          required: true),
      const Param('algorithm', 'string', 'The cipher.',
          choices: ['aes-gcm', 'chacha20-poly1305', 'xchacha20-poly1305'],
          defaultValue: 'aes-gcm'),
      const Param(
          'nonce',
          'string',
          'The nonce in hex (12 bytes, 24 for XChaCha20). Random when empty. '
              'Never reuse a nonce with the same key.'),
      const Param('aad', 'string', 'Associated data, authenticated only.'),
      _format('aadFormat', 'the associated data'),
    ],
  ),
  const Tool(
    name: 'aead-decrypt',
    summary: 'Decrypt and verify AES-GCM or (X)ChaCha20-Poly1305',
    op: 'aeadDecrypt',
    title: 'Authenticated decryption',
    description: 'Decrypt and verify AES-GCM, ChaCha20-Poly1305 or '
        'XChaCha20-Poly1305. Fails without output if anything was changed.',
    data: 'ciphertext',
    params: [
      Param('ciphertext', 'string', 'The ciphertext in hex.', required: true),
      Param('tag', 'string', 'The 16-byte tag in hex.', required: true),
      Param('key', 'string', 'The key in hex.', required: true),
      Param('nonce', 'string', 'The nonce in hex.', required: true),
      Param('algorithm', 'string', 'The cipher.',
          choices: ['aes-gcm', 'chacha20-poly1305', 'xchacha20-poly1305'],
          defaultValue: 'aes-gcm'),
      Param('aad', 'string', 'Associated data used to encrypt.'),
      Param('aadFormat', 'string', 'How the associated data is written.',
          choices: formats, defaultValue: 'text'),
    ],
  ),
  Tool(
    name: 'aes',
    summary: 'Encrypt or decrypt with AES in ten classic modes',
    op: 'aes',
    title: 'AES',
    description: 'Encrypt or decrypt with AES in ECB, CBC, CTR, CFB, CFB8, '
        'OFB, CCM, PCBC, IGE or XTS mode. For AES-GCM use aead-encrypt.',
    data: 'input',
    dataFormat: 'inputFormat',
    idempotent: false,
    params: [
      const Param('input', 'string', 'The data.', required: true),
      _format('inputFormat', 'the input'),
      const Param('key', 'string',
          'The key in hex: 16, 24 or 32 bytes (XTS: 32, 48 or 64).',
          required: true),
      const Param('mode', 'string', 'The block cipher mode.',
          choices: [
            'ecb', 'cbc', 'ctr', 'cfb', 'cfb8', 'ofb', 'ccm', 'pcbc', //
            'ige', 'xts',
          ],
          defaultValue: 'cbc'),
      const Param('direction', 'string', 'Encrypt or decrypt.',
          choices: ['encrypt', 'decrypt'], defaultValue: 'encrypt'),
      const Param(
          'iv',
          'string',
          'The IV, nonce (CCM) or tweak (XTS) in hex. Random when '
              'encrypting with none.'),
      const Param('padding', 'string', 'Padding for ECB, CBC, PCBC and IGE.',
          choices: ['pkcs7', 'ansi', 'byte', 'zero', 'none'],
          defaultValue: 'pkcs7'),
      const Param('aad', 'string', 'Associated data (CCM only).'),
      _format('aadFormat', 'the associated data'),
      const Param('tagSize', 'integer', 'CCM tag size in bytes.',
          defaultValue: 16),
      Param('outputFormat', 'string', _outputNote,
          choices: formats, defaultValue: 'hex'),
    ],
  ),
  const Tool(
    name: 'mlkem',
    summary: 'Run an ML-KEM post-quantum key exchange',
    op: 'mlkem',
    title: 'ML-KEM',
    description: 'Run an ML-KEM (FIPS 203) key exchange: generate a key '
        'pair, encapsulate, decapsulate and compare the shared secrets.',
    idempotent: false,
    params: [
      Param('level', 'integer', 'Security level: 512, 768 or 1024.',
          defaultValue: 768),
    ],
  ),
  const Tool(
    name: 'random',
    summary: 'Generate secure random bytes or strings',
    op: 'random',
    title: 'Random',
    description: 'Generate secure random bytes or a random string.',
    idempotent: false,
    params: [
      Param('kind', 'string', 'Bytes or a string of characters.',
          choices: ['bytes', 'string'], defaultValue: 'bytes'),
      Param('length', 'integer', 'Number of bytes or characters.',
          defaultValue: 32),
      Param('format', 'string', 'How random bytes are written.',
          choices: formats, defaultValue: 'hex'),
      Param('lower', 'boolean', 'Strings: use a-z.', defaultValue: true),
      Param('upper', 'boolean', 'Strings: use A-Z.', defaultValue: true),
      Param('numeric', 'boolean', 'Strings: use 0-9.', defaultValue: true),
      Param('symbols', 'boolean', 'Strings: use punctuation.',
          defaultValue: false),
    ],
  ),
  const Tool(
    name: 'uuid',
    summary: 'Generate UUIDs, versions 1 to 7',
    op: 'uuid',
    title: 'UUID',
    description: 'Generate UUIDs (RFC 9562), versions 1, 3, 4, 5, 6 and 7.',
    idempotent: false,
    params: [
      Param('version', 'integer', 'UUID version.', defaultValue: 4),
      Param('count', 'integer', 'How many, 1 to 100.', defaultValue: 1),
      Param('namespace', 'string',
          'Versions 3 and 5: dns, url, oid, x500 or a UUID.',
          defaultValue: 'dns'),
      Param('name', 'string', 'Versions 3 and 5: the name to hash.'),
    ],
  ),
  const Tool(
    name: 'totp',
    summary: 'Time-based one-time password',
    op: 'totp',
    title: 'TOTP',
    description: 'Compute a time-based one-time password (RFC 6238) from a '
        'Base32 secret.',
    idempotent: false,
    params: [
      Param('secret', 'string', 'The shared secret in Base32.', required: true),
      Param('algorithm', 'string', 'The hash function.',
          choices: ['sha1', 'sha256', 'sha512'], defaultValue: 'sha1'),
      Param('digits', 'integer', 'Code length, 6 to 8.', defaultValue: 6),
      Param('period', 'integer', 'Time step in seconds.', defaultValue: 30),
      Param('time', 'integer',
          'Unix time in seconds to compute the code for. Defaults to now.'),
    ],
  ),
  const Tool(
    name: 'hotp',
    summary: 'Counter-based one-time passwords',
    op: 'hotp',
    title: 'HOTP',
    description: 'Compute counter-based one-time passwords (RFC 4226) from a '
        'Base32 secret: the code at a counter and the next few.',
    params: [
      Param('secret', 'string', 'The shared secret in Base32.', required: true),
      Param('counter', 'integer', 'The first counter value.', defaultValue: 0),
      Param('count', 'integer', 'How many codes, 1 to 20.', defaultValue: 5),
      Param('algorithm', 'string', 'The hash function.',
          choices: ['sha1', 'sha256', 'sha512'], defaultValue: 'sha1'),
      Param('digits', 'integer', 'Code length, 6 to 8.', defaultValue: 6),
    ],
  ),
];

/// The tool called [name], or null.
Tool? findTool(String name) {
  for (final t in tools) {
    if (t.name == name) return t;
  }
  return null;
}

// Copyright (c) 2026, Sudipto Chandra
// All rights reserved. Check LICENSE file for details.

// The list of tools that the command line and the MCP server offer. Each
// entry describes one engine operation: its parameters (as JSON Schema for
// MCP, and as --flags for the command line), its defaults, and which
// parameter takes data from a file or standard input.

import '../../engine.dart'
    show
        aeadAlgorithms,
        allBlockModes,
        argon2Presets,
        formatIds,
        hashAlgorithms,
        macHashIds,
        mlkemModes,
        paddingNames,
        streamCiphers;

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

  /// The library that does the work: convertlib, hashlib or cipherlib.
  final String library;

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
    required this.library,
  });

  /// The library's page, to learn more.
  String get learnMore => 'https://bitanon.dev/$library/';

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

/// Byte formats the engine reads and writes: every value of convertlib's
/// `Codecs` enum that writes bytes as text or text as bytes, plus `text`
/// and `decimal`, and the 0.1 names.
List<String> get formats => formatIds;

List<String> get _hashIds => hashAlgorithms.keys.toList();

Param _format(String name, String what, {String fallback = 'text'}) =>
    Param(name, 'string', 'How $what is written.',
        choices: formats, defaultValue: fallback);

const _outputNote = 'How the result is written.';

const _direction = Param('direction', 'string', 'Encode or decode.',
    choices: ['encode', 'decode'], defaultValue: 'encode');

/// Every tool, in the order `bitanon help` lists them: convertlib, then
/// hashlib, then cipherlib.
final List<Tool> tools = [
  // ------------------------------------------------------------ convertlib
  Tool(
    name: 'convert',
    library: 'convertlib',
    summary: 'Convert between text, hex, Base64, Base58 and 40 more formats',
    op: 'convert',
    title: 'Convert',
    description: 'Convert data between any two formats of convertlib: text '
        'in UTF-8, UTF-16, UTF-32, Latin-1 or ASCII; hex, binary, octal and '
        'decimal bytes; Base32 (8 alphabets), Base36, Base45, Base58 (3), '
        'Base62, Base64 (URL-safe, unpadded, MIME, PEM, bcrypt, IMAP), '
        'Base85 (Ascii85, Z85, Git, RFC 1924), percent (URL) and '
        'quoted-printable encoding.',
    data: 'input',
    dataFormat: 'from',
    defaults: const {'from': 'text', 'to': 'hex'},
    params: [
      const Param('input', 'string', 'The data to convert.', required: true),
      Param('from', 'string', 'How the input is written.',
          choices: formats, defaultValue: 'text'),
      Param('to', 'string', 'The format to write.',
          choices: formats, defaultValue: 'hex'),
    ],
  ),
  const Tool(
    name: 'transcode',
    library: 'convertlib',
    summary: 'Text to text: Punycode domains and IMAP UTF-7 mailbox names',
    op: 'transcode',
    title: 'Transcode text',
    description: 'Encode or decode text with Punycode (RFC 3492), for one '
        'label or a whole internationalized domain name, or with the '
        'modified UTF-7 of IMAP mailbox names (RFC 3501).',
    data: 'input',
    params: [
      Param('input', 'string', 'The text.', required: true),
      Param('codec', 'string', 'The codec.',
          choices: ['punycode', 'punycodeDomain', 'imapUtf7'],
          defaultValue: 'punycode'),
      _direction,
    ],
  ),
  const Tool(
    name: 'punycode',
    library: 'convertlib',
    summary: 'Encode or decode Punycode and internationalized domains',
    op: 'punycode',
    title: 'Punycode',
    description: 'Encode or decode Punycode (RFC 3492), for one label or a '
        'whole internationalized domain name.',
    data: 'input',
    params: [
      Param('input', 'string', 'The label or domain.', required: true),
      _direction,
      Param('domain', 'boolean',
          'Treat the input as a domain: each non-ASCII label becomes xn--.',
          defaultValue: false),
    ],
  ),
  const Tool(
    name: 'unicode',
    library: 'convertlib',
    summary: 'Inspect text: code points and their UTF-8, UTF-16, UTF-32 bytes',
    op: 'unicode',
    title: 'Unicode inspector',
    description: 'List the code points of a string, with the bytes of each '
        'in UTF-8, UTF-16 and UTF-32, and the length of the string in each.',
    data: 'input',
    params: [
      Param('input', 'string', 'The text.', required: true),
    ],
  ),
  Tool(
    name: 'bech32',
    library: 'convertlib',
    summary: 'Encode or decode Bech32 and Bech32m (Nostr keys, Lightning)',
    op: 'bech32',
    title: 'Bech32',
    description: 'Put bytes under a human-readable prefix with Bech32 '
        '(BIP 173) or Bech32m (BIP 350), as Nostr keys do, or decode a '
        'Bech32 string and check its checksum.',
    data: 'input',
    dataFormat: 'inputFormat',
    params: [
      const Param('input', 'string',
          'The bytes to encode, or the Bech32 string to decode.',
          required: true),
      _direction,
      _format('inputFormat', 'the bytes to encode', fallback: 'hex'),
      const Param('hrp', 'string', 'To encode: the human-readable prefix.',
          defaultValue: 'npub'),
      const Param('variant', 'string', 'To encode: Bech32 or Bech32m.',
          choices: ['bech32', 'bech32m'], defaultValue: 'bech32'),
    ],
  ),
  const Tool(
    name: 'segwit',
    library: 'convertlib',
    summary: 'Decode or build Bitcoin SegWit addresses',
    op: 'segwit',
    title: 'SegWit address',
    description: 'Decode a Bitcoin SegWit address (BIP 173, BIP 350) into '
        'its network, witness version and program, checking the checksum, '
        'or build one.',
    data: 'input',
    defaults: {'direction': 'decode'},
    params: [
      Param('input', 'string',
          'The address to decode, or the witness program in hex to encode.',
          required: true),
      Param('direction', 'string', 'Decode or encode.',
          choices: ['decode', 'encode'], defaultValue: 'decode'),
      Param('hrp', 'string', 'To encode: the network prefix (bc, tb).',
          defaultValue: 'bc'),
      Param('version', 'integer', 'To encode: the witness version, 0 to 16.',
          defaultValue: 0),
    ],
  ),
  Tool(
    name: 'multibase',
    library: 'convertlib',
    summary: 'Self-describing encodings: encode in every multibase, or decode',
    op: 'multibase',
    title: 'Multibase',
    description: 'Encode bytes as multibase text, whose first character '
        'names the encoding (as IPFS CIDs use), in one base or all of them; '
        'or decode multibase text in whatever base it names.',
    data: 'input',
    dataFormat: 'inputFormat',
    params: [
      const Param('input', 'string', 'The bytes, or the multibase text.',
          required: true),
      _direction,
      _format('inputFormat', 'the input to encode'),
      const Param('base', 'string',
          'To encode: one multibase name, such as base58Btc. All when empty.'),
      Param('outputFormat', 'string', 'To decode: $_outputNote',
          choices: formats, defaultValue: 'hex'),
    ],
  ),
  Tool(
    name: 'bigint',
    library: 'convertlib',
    summary: 'Read bytes as one large number, or write a number as bytes',
    op: 'bigint',
    title: 'Big integers',
    description: 'Read bytes as one unsigned number in decimal and hex, or '
        'write a decimal or 0x-hex number as bytes, big- or little-endian.',
    data: 'input',
    params: [
      const Param('input', 'string',
          'The bytes to read, or the number to write (decimal, or 0x hex).',
          required: true),
      _format('inputFormat', 'the bytes', fallback: 'hex'),
      const Param('direction', 'string',
          'toNumber: bytes to a number; toBytes: a number to bytes.',
          choices: ['toNumber', 'toBytes'], defaultValue: 'toNumber'),
      const Param('byteOrder', 'string', 'Most significant byte first or last.',
          choices: ['big', 'little'], defaultValue: 'big'),
    ],
  ),
  const Tool(
    name: 'crypt',
    library: 'convertlib',
    summary: r'Take a password hash string ($argon2id$..., $2b$...) apart',
    op: 'crypt',
    title: 'Password hash string',
    description: 'Read the fields of a PHC or Modular Crypt Format string: '
        'the algorithm, version, parameters, salt and hash.',
    data: 'input',
    params: [
      Param('input', 'string', r'The string, such as $argon2id$v=19$....',
          required: true),
    ],
  ),
  // ------------------------------------------------------------ hashlib
  Tool(
    name: 'hash',
    library: 'hashlib',
    summary: 'Hash data with SHA-2, SHA-3, BLAKE3, MD5, CRC and 40 more',
    op: 'hash',
    title: 'Hash',
    description: 'Compute message digests and checksums: SHA-2, SHA-3, '
        'SHAKE, Keccak, BLAKE2, BLAKE3, RIPEMD, SM3, Streebog, Whirlpool, '
        'SHA-1, MD5, MD4, MD2, xxHash, rapidhash, CRC and Adler-32. Each '
        'result says its kind: secure, legacy, fast or checksum.',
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
      const Param('outputBits', 'integer',
          'Output length of SHAKE128, SHAKE256 and BLAKE3 in bits (8 to 8192).'),
    ],
  ),
  Tool(
    name: 'hmac',
    library: 'hashlib',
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
          choices: macHashIds, defaultValue: 'sha256'),
      Param('outputFormat', 'string', _outputNote,
          choices: formats, defaultValue: 'hex'),
    ],
  ),
  Tool(
    name: 'mac',
    library: 'hashlib',
    summary: 'Keyed BLAKE2b, BLAKE2s, BLAKE3 or one-time Poly1305',
    op: 'mac',
    title: 'Keyed MAC',
    description: 'Compute a MAC with a hash that takes a key directly: '
        'keyed BLAKE2b or BLAKE2s (RFC 7693), keyed BLAKE3, or Poly1305 '
        '(RFC 8439), a one-time MAC.',
    data: 'message',
    dataFormat: 'messageFormat',
    params: [
      const Param('message', 'string', 'The message to authenticate.',
          required: true),
      _format('messageFormat', 'the message'),
      const Param(
          'key',
          'string',
          'The secret key: 1 to 64 bytes for BLAKE2b, 1 to 32 for BLAKE2s, '
              '32 for BLAKE3 and Poly1305.',
          required: true),
      _format('keyFormat', 'the key'),
      const Param('algorithm', 'string', 'The MAC.',
          choices: ['blake2b', 'blake2s', 'blake3', 'poly1305'],
          defaultValue: 'blake2b'),
      const Param(
          'bits',
          'integer',
          'Output length in bits for BLAKE2 and BLAKE3. Defaults to 512 '
              '(BLAKE2b) or 256.'),
      Param('outputFormat', 'string', _outputNote,
          choices: formats, defaultValue: 'hex'),
    ],
  ),
  Tool(
    name: 'argon2-hash',
    library: 'hashlib',
    summary: 'Hash a password with Argon2',
    op: 'argon2Hash',
    title: 'Argon2 hash',
    description: 'Hash a password with Argon2 (RFC 9106) and return the '
        'encoded hash string and its fields.',
    data: 'password',
    idempotent: false,
    params: [
      const Param('password', 'string', 'The password.', required: true),
      const Param('type', 'string', 'The Argon2 variant.',
          choices: ['argon2id', 'argon2i', 'argon2d'],
          defaultValue: 'argon2id'),
      Param(
          'preset',
          'string',
          'A cost preset of hashlib, in place of memory, iterations and '
              'parallelism.',
          choices: argon2Presets.keys.toList()),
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
    library: 'hashlib',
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
    library: 'hashlib',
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
    library: 'hashlib',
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
    library: 'hashlib',
    summary: 'Derive a key from a password with scrypt',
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
    library: 'hashlib',
    summary: 'Derive a key from a password with PBKDF2',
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
          choices: macHashIds, defaultValue: 'sha256'),
      const Param('iterations', 'integer', 'Number of iterations.',
          defaultValue: 600000),
      const Param('length', 'integer', 'Key length in bytes.',
          defaultValue: 32),
    ],
  ),
  Tool(
    name: 'hkdf',
    library: 'hashlib',
    summary: 'Derive keys from a strong secret with HKDF',
    op: 'hkdf',
    title: 'HKDF',
    description: 'Derive one or more keys from a secret that is already '
        'strong, such as a shared secret, with HKDF (RFC 5869). Not for '
        'passwords: use Argon2, scrypt or PBKDF2.',
    data: 'ikm',
    dataFormat: 'ikmFormat',
    params: [
      const Param('ikm', 'string', 'The input key material.', required: true),
      _format('ikmFormat', 'the input key material', fallback: 'hex'),
      const Param('salt', 'string', 'Optional salt.'),
      _format('saltFormat', 'the salt', fallback: 'hex'),
      const Param('info', 'string',
          'Optional context, such as the name of what the key is for.'),
      _format('infoFormat', 'the info'),
      Param('algorithm', 'string', 'The hash function.',
          choices: macHashIds, defaultValue: 'sha256'),
      const Param('length', 'integer',
          'Key length in bytes. Defaults to the hash length.'),
    ],
  ),
  const Tool(
    name: 'totp',
    library: 'hashlib',
    summary: 'Time-based one-time password (2FA code)',
    op: 'totp',
    title: 'TOTP',
    description: 'Compute a time-based one-time password (RFC 6238) from a '
        'Base32 secret, with the codes before and after it, and the '
        'otpauth:// URI for a label.',
    idempotent: false,
    params: [
      Param('secret', 'string', 'The shared secret in Base32.', required: true),
      Param('algorithm', 'string', 'The hash function.',
          choices: ['sha1', 'sha256', 'sha512'], defaultValue: 'sha1'),
      Param('digits', 'integer', 'Code length, 6 to 8.', defaultValue: 6),
      Param('period', 'integer', 'Time step in seconds.', defaultValue: 30),
      Param('time', 'integer',
          'Unix time in seconds to compute the code for. Defaults to now.'),
      Param('label', 'string',
          'The account name, such as alice@example.com, for the URI.'),
      Param('issuer', 'string', 'The service name, for the URI.'),
    ],
  ),
  const Tool(
    name: 'hotp',
    library: 'hashlib',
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
  Tool(
    name: 'random',
    library: 'hashlib',
    summary: 'Generate secure random bytes or strings',
    op: 'random',
    title: 'Random',
    description: 'Generate secure random bytes or a random string, or a '
        'repeatable sequence from a seeded generator (for tests only).',
    idempotent: false,
    params: [
      const Param('kind', 'string', 'Bytes or a string of characters.',
          choices: ['bytes', 'string'], defaultValue: 'bytes'),
      const Param('length', 'integer', 'Number of bytes or characters.',
          defaultValue: 32),
      Param('format', 'string', 'How random bytes are written.',
          choices: formats, defaultValue: 'hex'),
      const Param('lower', 'boolean', 'Strings: use a-z.', defaultValue: true),
      const Param('upper', 'boolean', 'Strings: use A-Z.', defaultValue: true),
      const Param('numeric', 'boolean', 'Strings: use 0-9.',
          defaultValue: true),
      const Param('symbols', 'boolean', 'Strings: use punctuation.',
          defaultValue: false),
      const Param(
          'generator',
          'string',
          'The source: secure (the system), or a seeded generator that '
              'repeats its values.',
          choices: [
            'secure',
            'system',
            'keccak',
            'sha256',
            'md5',
            'xxh64',
            'sm3'
          ],
          defaultValue: 'secure'),
      const Param('seed', 'integer', 'The seed of a seeded generator.',
          defaultValue: 42),
    ],
  ),
  const Tool(
    name: 'uuid',
    library: 'hashlib',
    summary: 'Generate UUIDs, versions 1 to 8',
    op: 'uuid',
    title: 'UUID',
    description: 'Generate UUIDs (RFC 9562), versions 1, 3, 4, 5, 6, 7 and '
        '8.',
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
  // ------------------------------------------------------------ cipherlib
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
      _format('plaintextFormat', 'the plaintext'),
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
      _format('aadFormat', 'the associated data'),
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
      _format('aadFormat', 'the associated data'),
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
      _format('inputFormat', 'the input'),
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
      Param('outputFormat', 'string', _outputNote,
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
      _format('inputFormat', 'the input'),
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
      Param('outputFormat', 'string', _outputNote,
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
      Param('outputFormat', 'string', _outputNote,
          choices: formats, defaultValue: 'hex'),
    ],
  ),
];

/// Names of 0.1 tools, kept so scripts keep working.
const toolAliases = {'aes': 'block-cipher', 'blake2-mac': 'mac'};

/// The tool called [name] (or one of its old names), or null.
Tool? findTool(String name) {
  final n = toolAliases[name] ?? name;
  for (final t in tools) {
    if (t.name == n) return t;
  }
  return null;
}

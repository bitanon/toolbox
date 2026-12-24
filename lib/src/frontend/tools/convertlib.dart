// Copyright (c) 2026, Sudipto Chandra
// All rights reserved. Check LICENSE file for details.

// The tools on convertlib: encodings, addresses and password hash strings.

import 'tool.dart';

/// The convertlib tools, in the order `bitanon help` lists them.
final List<Tool> convertlibTools = [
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
      directionParam,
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
      directionParam,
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
        'in UTF-8, UTF-16 and UTF-32, and the length of the string in each. '
        'Also gives the text in Normalization Form C when it is not in it: '
        'two strings that look the same may differ in this.',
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
    textDirection: 'decode',
    params: [
      const Param('input', 'string',
          'The bytes to encode, or the Bech32 string to decode.',
          required: true),
      directionParam,
      formatParam('inputFormat', 'the bytes to encode', fallback: 'hex'),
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
    textDirection: 'decode',
    params: [
      const Param('input', 'string', 'The bytes, or the multibase text.',
          required: true),
      directionParam,
      formatParam('inputFormat', 'the input to encode'),
      const Param('base', 'string',
          'To encode: one multibase name, such as base58Btc. All when empty.'),
      Param('outputFormat', 'string', 'To decode: $outputNote',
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
      formatParam('inputFormat', 'the bytes', fallback: 'hex'),
      const Param('direction', 'string',
          'toNumber: bytes to a number; toBytes: a number to bytes.',
          choices: ['toNumber', 'toBytes'], defaultValue: 'toNumber'),
      const Param('byteOrder', 'string', 'Most significant byte first or last.',
          choices: ['big', 'little'], defaultValue: 'big'),
    ],
  ),
  Tool(
    name: 'pem',
    library: 'convertlib',
    summary: 'Read the bytes of a PEM file, or write bytes as PEM',
    op: 'pem',
    title: 'PEM',
    description: 'Read every block of a PEM text (RFC 7468), such as a key '
        'or a certificate chain: its label and its bytes, usually DER. Or '
        'write bytes as one block. It does not read the fields inside.',
    data: 'input',
    dataFormat: 'inputFormat',
    textDirection: 'decode',
    defaults: const {'direction': 'decode'},
    params: [
      const Param('input', 'string', 'The PEM text, or the bytes to write.',
          required: true),
      const Param('direction', 'string', 'Decode or encode.',
          choices: ['decode', 'encode'], defaultValue: 'decode'),
      formatParam('inputFormat', 'the bytes to encode', fallback: 'hex'),
      const Param('label', 'string',
          'To encode: what the bytes are, such as CERTIFICATE.',
          defaultValue: 'PUBLIC KEY'),
      Param('outputFormat', 'string', 'To decode: $outputNote',
          choices: formats, defaultValue: 'hex'),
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
];

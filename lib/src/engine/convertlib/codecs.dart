// Copyright (c) 2026, Sudipto Chandra
// All rights reserved. Check LICENSE file for details.

// convertlib: turning bytes into text and back.
//
// A computer stores bytes; people and protocols exchange text. Every codec
// here is a reversible mapping between the two, and the tools show what
// each one is for:
//
// - `convert`: the Base-N family (hex to Base85), percent and
//   quoted-printable encoding, and the character sets, between any pair.
// - `transcode`: text to text, as DNS (Punycode) and IMAP (modified UTF-7)
//   need for names outside ASCII.
// - `unicode`: what a string is made of: code points, and their bytes in
//   UTF-8, UTF-16 and UTF-32.
// - `bech32`, `segwit`: the checksummed format of Bitcoin addresses and
//   Nostr keys.
// - `multibase`: self-describing text, whose first character names its
//   encoding, as IPFS uses.
// - `bigint`: bytes as one large number, as public keys are often written.
// - `crypt`: the fields of a password hash string (`$argon2id$v=19$...`).

import 'package:convertlib/convertlib.dart';

import '../args.dart';
import '../formats.dart';
import '../snippet.dart';

/// `convert`: bytes written in one format, rewritten in another.
Map<String, Object?> convert(Args a) {
  final from = a.format('from', 'text');
  final to = a.format('to', 'hex');
  final input = a.str('input');
  if (input.trim().isEmpty) return {'value': '', 'bytes': 0};
  final bytes = decodeFormat(input, from);
  final s = Snippet()..use('convertlib');
  s.add('final bytes = ${bytesExpr(s, input, from)};');
  s.add('print(${formatExpr('bytes', to)});');
  return {
    'value': encodeFormat(bytes, to),
    'bytes': bytes.length,
    'dart': '$s',
  };
}

/// `formats`: every format `convert` reads and writes.
Map<String, Object?> formats(Args a) => {
      'formats': [for (final f in byteFormats) f.toJson()],
      'aliases': formatAliases,
    };

// ---------------------------------------------------------------- transcode

const _transcoders = {
  'punycode': ('Punycode', 'toPunycode', 'fromPunycode', ''),
  'punycodeDomain': (
    'Punycode (domain)',
    'toPunycode',
    'fromPunycode',
    'domain: true'
  ),
  'imapUtf7': ('IMAP UTF-7', 'toImapUtf7', 'fromImapUtf7', ''),
};

/// The codecs of `transcode`, by id, with their names.
Map<String, String> get transcoderNames =>
    {for (final e in _transcoders.entries) e.key: e.value.$1};

/// `transcode`: text to text with Punycode or IMAP's modified UTF-7.
Map<String, Object?> transcode(Args a) {
  final id = a.choice('codec', 'punycode');
  final t = _transcoders[id] ??
      (throw ToolError('Unknown codec "$id". Choose one of: '
          '${_transcoders.keys.join(', ')}.'));
  final input = a.str('input').trim();
  final decode = a.choice('direction', 'encode') == 'decode';
  if (input.isEmpty) return {'value': ''};
  final codec = Codecs.values.byName(id) as Transcoder;
  final value = decode ? codec.decode(input) : codec.encode(input);
  final s = Snippet()..use('convertlib');
  final extra = t.$4.isEmpty ? '' : ', ${t.$4}';
  s.add('print(${decode ? t.$3 : t.$2}(${lit(input)}$extra));');
  s.note('or: Codecs.$id.${decode ? 'decode' : 'encode'}(...)');
  return {'name': t.$1, 'value': value, 'dart': '$s'};
}

/// `punycode`: the 0.1 form of [transcode] for Punycode.
Map<String, Object?> punycode(Args a) => transcode(Args({
      ...a.map,
      'codec': a.flag('domain') ? 'punycodeDomain' : 'punycode',
    }));

// ---------------------------------------------------------------- unicode

/// `unicode`: the code points of a string and their bytes in each UTF.
Map<String, Object?> unicode(Args a) {
  final input = a.str('input');
  final runes = input.runes.toList();
  const limit = 256;
  String hex(List<int> b) =>
      toHex(b).replaceAllMapped(RegExp('..(?!\$)'), (m) => '${m[0]} ');
  final chars = [
    for (final r in runes.take(limit))
      () {
        final c = String.fromCharCode(r);
        return {
          'char': c,
          'codePoint': 'U+${r.toRadixString(16).toUpperCase().padLeft(4, '0')}',
          'utf8': hex(toUtf8(c)),
          'utf16': hex(toUtf16(c)),
          'utf32': hex(toUtf32(c)),
        };
      }(),
  ];
  final nfc = toNfc(input);
  final s = Snippet()..use('convertlib');
  if (input.length <= longData) {
    s.add('const text = ${lit(input)};');
  } else {
    s.use('dart:io');
    s.add("final text = File('input.txt').readAsStringSync();");
  }
  s.add('print(text.runes.length); // code points');
  s.add('print(toUtf8(text).length); // UTF-8 bytes');
  s.add('print(toHex(toUtf16(text))); // UTF-16, big-endian');
  s.add('print(toHex(toUtf32(text, littleEndian: true)));');
  s.add('print(toNfc(text) == text); // in Normalization Form C?');
  return {
    'codePoints': runes.length,
    'utf16Units': input.length,
    'utf8Bytes': toUtf8(input).length,
    'utf16Bytes': input.length * 2,
    'utf32Bytes': runes.length * 4,
    'isNfc': nfc == input,
    if (nfc != input) 'nfc': nfc,
    if (nfc != input) 'nfcCodePoints': nfc.runes.length,
    'characters': chars,
    'truncated': runes.length > limit,
    'dart': '$s',
  };
}

// ---------------------------------------------------------------- bech32

/// `bech32`: any bytes under a human-readable prefix, with a checksum that
/// catches typos (BIP 173), or the Bech32m form of BIP 350.
Map<String, Object?> bech32(Args a) {
  final s = Snippet()..use('convertlib');
  if (a.choice('direction', 'encode') == 'decode') {
    final input = a.str('input').trim();
    if (input.isEmpty) throw const ToolError('Enter a Bech32 string.');
    for (final (variant, codec, arg) in [
      ('bech32', Bech32Codec.bech32, ''),
      ('bech32m', Bech32Codec.bech32m, ', m: true'),
      ('lightning', Bech32Codec.lightning, ', codec: Bech32Codec.lightning'),
    ]) {
      final Bech32Data data;
      try {
        data = fromBech32(input, codec: codec);
      } on FormatException {
        continue;
      }
      s.add('final data = fromBech32(${lit(input)}$arg);');
      s.add('print(data.hrp);');
      s.add('print(toHex(data.bytes));');
      final bytes = data.bytes;
      return {
        'variant': variant,
        'hrp': data.hrp,
        'words': data.words.length,
        'bytes': bytes.length,
        'hex': toHex(bytes),
        'text': utf8OrNull(bytes),
        'dart': '$s',
      };
    }
    throw const ToolError('Not a valid Bech32 or Bech32m string: the '
        'checksum, the characters or the length is wrong.');
  }
  final hrp = a.choice('hrp', 'npub');
  final m = a.choice('variant', 'bech32') == 'bech32m';
  final format = a.format('inputFormat', 'hex');
  final bytes = a.bytes('input', 'inputFormat', fallback: 'hex');
  final value = toBech32(hrp, bytes, m: m);
  s.add('final data = ${bytesExpr(s, a.str('input'), format)};');
  s.add('print(toBech32(${lit(hrp)}, data${m ? ', m: true' : ''}));');
  return {'value': value, 'bytes': bytes.length, 'dart': '$s'};
}

/// `segwit`: Bitcoin SegWit addresses: a witness version and program
/// under the network prefix, in Bech32 (version 0) or Bech32m.
Map<String, Object?> segwit(Args a) {
  final s = Snippet()..use('convertlib');
  if (a.choice('direction', 'decode') == 'encode') {
    final hrp = a.choice('hrp', 'bc');
    final version = a.integer('version', 0, min: 0, max: 16);
    final program = a.bytes('input', 'inputFormat', fallback: 'hex');
    s.add('final program = fromHex(${lit(toHex(program))});');
    s.add('print(toSegwitAddress(${lit(hrp)}, $version, program));');
    return {
      'value': toSegwitAddress(hrp, version, program),
      'type': _addressType(version, program.length),
      'dart': '$s',
    };
  }
  final input = a.str('input').trim();
  if (input.isEmpty) throw const ToolError('Enter a SegWit address.');
  final address = fromSegwitAddress(input);
  s.add('final address = fromSegwitAddress(${lit(input)});');
  s.add('print(address.hrp); // the network');
  s.add('print(address.version);');
  s.add('print(toHex(address.program));');
  return {
    'hrp': address.hrp,
    'network': switch (address.hrp) {
      'bc' => 'Bitcoin mainnet',
      'tb' => 'Bitcoin testnet',
      'bcrt' => 'Bitcoin regtest',
      _ => null,
    },
    'version': address.version,
    'encoding': address.version == 0 ? 'bech32' : 'bech32m',
    'program': toHex(address.program),
    'type': _addressType(address.version, address.program.length),
    'dart': '$s',
  };
}

String? _addressType(int version, int length) => switch ((version, length)) {
      (0, 20) => 'P2WPKH (pay to witness public key hash)',
      (0, 32) => 'P2WSH (pay to witness script hash)',
      (1, 32) => 'P2TR (Taproot)',
      _ => null,
    };

// ---------------------------------------------------------------- multibase

/// `multibase`: text that names its own encoding with its first character.
Map<String, Object?> multibase(Args a) {
  final s = Snippet()..use('convertlib');
  if (a.choice('direction', 'encode') == 'decode') {
    final input = a.str('input').trim();
    final base = Multibase.of(input) ??
        (throw ToolError(input.isEmpty
            ? 'Enter multibase text.'
            : 'Unknown multibase prefix "${String.fromCharCode(input.runes.first)}".'));
    final bytes = fromMultibase(input);
    final out = a.format('outputFormat', 'hex');
    s.add('final text = ${lit(input)};');
    s.add('print(Multibase.of(text)); // Multibase.${base.name}');
    s.add('print(${formatExpr('fromMultibase(text)', out)});');
    return {
      'base': base.name,
      'code': base.code,
      'prefix': base.prefix,
      'bytes': bytes.length,
      'value': encodeFormat(bytes, out),
      'text': utf8OrNull(bytes),
      'dart': '$s',
    };
  }
  final format = a.format('inputFormat', 'text');
  final bytes = a.bytes('input', 'inputFormat');
  final only = a.opt('base');
  final bases = only == null || only.isEmpty || only == 'all'
      ? Multibase.values
      : [
          Multibase.values.asNameMap()[only] ??
              (throw ToolError('Unknown multibase encoding "$only".'))
        ];
  s.add('final bytes = ${bytesExpr(s, a.str('input'), format)};');
  s.add('print(toMultibase(bytes, Multibase.${bases.first.name}));');
  return {
    'results': [
      for (final b in bases)
        {
          'base': b.name,
          'code': b.code,
          'prefix': b.prefix,
          'value': toMultibase(bytes, b),
        },
    ],
    'dart': '$s',
  };
}

// ---------------------------------------------------------------- bigint

/// `bigint`: bytes read as one unsigned number, and a number as bytes.
Map<String, Object?> bigint(Args a) {
  final msb = a.choice('byteOrder', 'big') != 'little';
  final order = msb ? ', msbFirst: true' : '';
  final s = Snippet()..use('convertlib');
  if (a.choice('direction', 'toNumber') == 'toBytes') {
    final text = a.str('input').trim().replaceAll(RegExp(r'[\s_,]'), '');
    if (text.isEmpty) throw const ToolError('Enter a number.');
    final hex = text.startsWith('0x') || text.startsWith('0X');
    final n = BigInt.tryParse(hex ? text.substring(2) : text,
            radix: hex ? 16 : 10) ??
        (throw ToolError('"$text" is not a whole number. Write it in decimal, '
            'or in hex after 0x.'));
    if (n.isNegative) throw const ToolError('The number must not be negative.');
    final bytes = fromBigInt(n, msbFirst: msb);
    s.add('final n = BigInt.parse(${lit(hex ? text.substring(2) : text)}'
        '${hex ? ', radix: 16' : ''});');
    s.add('print(toHex(fromBigInt(n$order)));');
    return {
      'hex': toHex(bytes),
      'bytes': bytes.length,
      'bits': n.bitLength,
      'decimal': n.toString(),
      'dart': '$s',
    };
  }
  final format = a.format('inputFormat', 'hex');
  final bytes = a.bytes('input', 'inputFormat', fallback: 'hex');
  if (bytes.isEmpty) throw const ToolError('Enter some bytes.');
  final n = toBigInt(bytes, msbFirst: msb);
  s.add('final bytes = ${bytesExpr(s, a.str('input'), format)};');
  s.add('final n = toBigInt(bytes$order);');
  s.add('print(n); // decimal');
  s.add('print(n.toRadixString(16));');
  return {
    'decimal': n.toString(),
    'hex': '0x${n.toRadixString(16)}',
    'bits': n.bitLength,
    'bytes': bytes.length,
    'dart': '$s',
  };
}

// ---------------------------------------------------------------- crypt

/// `crypt`: the fields of a PHC or Modular Crypt Format string.
Map<String, Object?> crypt(Args a) {
  final input = a.str('input').trim();
  if (input.isEmpty) throw const ToolError('Enter a password hash string.');
  final data = fromCrypt(input);
  final bcrypt = RegExp(r'^2[abxy]?$').hasMatch(data.id);
  String? decoded(String? Function() f) {
    try {
      final v = f();
      return v;
    } on Object {
      return null;
    }
  }

  final s = Snippet()..use('convertlib');
  s.add('final data = fromCrypt(${lit(input)});');
  s.add('print(data.id);');
  if (data.version != null) s.add('print(data.versionInt());');
  for (final k in data.params?.keys ?? const <String>[]) {
    s.add("print(data.getParam('$k'));");
  }
  if (bcrypt) {
    // bcrypt is older than the PHC format: its "salt" field is the cost,
    // and the last field holds the salt (22 characters) and the hash.
    final rest = data.hash ?? '';
    s.note('bcrypt: the cost, then 22 characters of salt, then the hash');
    s.add('print(data.salt); // the cost');
    s.add('print(data.hash!.substring(0, 22)); // the salt');
    s.add('print(data.hash!.substring(22)); // the hash');
    return {
      'id': data.id,
      'version': null,
      'params': {'cost': data.salt},
      'salt': rest.length >= 22 ? rest.substring(0, 22) : rest,
      'saltHex': null,
      'hash': rest.length > 22 ? rest.substring(22) : null,
      'hashHex': null,
      'note': 'bcrypt predates the PHC format: its second field is the cost, '
          'and its last field is 22 characters of salt and then the hash, '
          "in bcrypt's own Base64 alphabet.",
      'dart': '$s',
    };
  }
  if (data.salt != null) s.add('print(data.salt);');
  if (data.hash != null) s.add('print(data.hash);');
  return {
    'id': data.id,
    'version': data.version,
    'params': data.params ?? const {},
    'salt': data.salt,
    'saltHex': decoded(() {
      final b = data.saltBytes();
      return b == null ? null : toHex(b);
    }),
    'hash': data.hash,
    'hashHex': decoded(() {
      final b = data.hashBytes();
      return b == null ? null : toHex(b);
    }),
    'dart': '$s',
  };
}

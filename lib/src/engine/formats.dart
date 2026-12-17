// Copyright (c) 2026, Sudipto Chandra
// All rights reserved. Check LICENSE file for details.

// How bytes are written as text. Every format here is a value of
// convertlib's `Codecs` enum, so the Toolbox offers exactly what the library
// does: when convertlib adds an encoding, it shows up here without a change.
//
// - A `ByteEncoding` (`Codecs<List<int>, String>`) writes bytes as text:
//   hex, the Base-N family, percent and quoted-printable encoding.
// - A `Charset` (`Codecs<String, List<int>>`) goes the other way: it turns
//   text into bytes, as UTF-8, UTF-16, UTF-32, Latin-1 or ASCII.
//
// `text` is UTF-8 and `decimal` (bytes as numbers 0 to 255) is the only
// format convertlib does not have.

import 'dart:typed_data';

import 'package:convertlib/convertlib.dart';

import 'args.dart';
import 'snippet.dart';

/// One way to write bytes as text.
final class ByteFormat {
  /// The id: the name of the `Codecs` value, or `text` or `decimal`.
  final String id;

  /// What a person sees.
  final String label;

  /// `encoding` (bytes as text), `charset` (text as bytes) or `numbers`.
  final String kind;

  /// The convertlib value, when there is one.
  final Codecs? codec;

  const ByteFormat(this.id, this.label, this.kind, this.codec);

  Map<String, Object?> toJson() => {'id': id, 'label': label, 'kind': kind};
}

/// Readable names for the `Codecs` values.
const _labels = {
  'binary': 'Binary',
  'octal': 'Octal',
  'hex': 'Hex',
  'hexUpper': 'Hex (upper case)',
  'base32': 'Base32',
  'base32NoPadding': 'Base32, no padding',
  'base32Lower': 'Base32 (lower case)',
  'base32LowerNoPadding': 'Base32 (lower case), no padding',
  'base32Hex': 'Base32hex',
  'base32HexLower': 'Base32hex (lower case)',
  'base32Crockford': 'Crockford Base32',
  'base32Geohash': 'Geohash Base32',
  'base32Z': 'z-base-32',
  'base32WordSafe': 'Word-safe Base32',
  'base36': 'Base36',
  'base36Upper': 'Base36 (upper case)',
  'base45': 'Base45',
  'base58': 'Base58 (Bitcoin)',
  'base58Flickr': 'Base58 (Flickr)',
  'base58Ripple': 'Base58 (Ripple)',
  'base62': 'Base62',
  'base62LowerFirst': 'Base62 (lower case first)',
  'base64': 'Base64',
  'base64NoPadding': 'Base64, no padding',
  'base64UrlSafe': 'Base64url',
  'base64UrlSafeNoPadding': 'Base64url, no padding',
  'base64Mime': 'Base64 (MIME lines)',
  'base64Pem': 'Base64 (PEM lines)',
  'base64Imap': 'Base64 (IMAP)',
  'base64Bcrypt': 'Base64 (bcrypt)',
  'base85': 'Ascii85',
  'base85Git': 'Base85 (Git)',
  'base85Ipv6': 'Base85 (RFC 1924, 16 bytes)',
  'z85': 'Z85',
  'percent': 'Percent (URL)',
  'percentComponent': 'Percent (URI component)',
  'percentForm': 'Percent (HTML form)',
  'quotedPrintable': 'Quoted-printable',
  'quotedPrintableBinary': 'Quoted-printable (binary)',
  'quotedPrintableHeader': 'Quoted-printable (RFC 2047 header)',
  'utf8': 'UTF-8 text',
  'utf16': 'UTF-16 text (with BOM)',
  'utf16be': 'UTF-16BE text',
  'utf16le': 'UTF-16LE text',
  'utf32': 'UTF-32 text (with BOM)',
  'utf32be': 'UTF-32BE text',
  'utf32le': 'UTF-32LE text',
  'latin1': 'Latin-1 text',
  'ascii': 'ASCII text',
};

/// Every format, in display order: text first, then the byte encodings in
/// the order of the `Codecs` enum, then the other character sets.
final List<ByteFormat> byteFormats = [
  const ByteFormat('text', 'Text (UTF-8)', 'charset', Codecs.utf8),
  for (final c in Codecs.values.whereType<ByteEncoding>())
    ByteFormat(c.name, _labels[c.name] ?? c.name, 'encoding', c),
  const ByteFormat('decimal', 'Decimal bytes', 'numbers', null),
  for (final c in Codecs.values.whereType<Charset>())
    if (!c.name.endsWith('Lenient'))
      ByteFormat(c.name, _labels[c.name] ?? c.name, 'charset', c),
];

/// The ids the Toolbox 0.1 used, kept so old links and scripts still work.
const formatAliases = {
  'HEX': 'hexUpper',
  'base64url': 'base64UrlSafe',
  'base64-nopad': 'base64NoPadding',
  'base64url-nopad': 'base64UrlSafeNoPadding',
  'base32-lower': 'base32Lower',
  'base32-nopad': 'base32NoPadding',
  'base32-hex': 'base32Hex',
  'base32-crockford': 'base32Crockford',
  'base32-z': 'base32Z',
  'base58-flickr': 'base58Flickr',
  'base58-ripple': 'base58Ripple',
  'percent-component': 'percentComponent',
  'percent-form': 'percentForm',
};

/// Every id a format parameter accepts: the format ids and their aliases.
final List<String> formatIds = [
  for (final f in byteFormats) f.id,
  ...formatAliases.keys,
];

ByteFormat? _find(String id) {
  final name = formatAliases[id] ?? id;
  for (final f in byteFormats) {
    if (f.id == name) return f;
  }
  return null;
}

/// The format called [id] (or one of its aliases). Throws [ToolError].
ByteFormat formatOf(String id) =>
    _find(id) ?? (throw ToolError('Unknown format "$id".'));

/// Returns the canonical id of format [id]. Throws [ToolError].
String checkFormat(String id) => formatOf(id).id;

/// Formats whose alphabet has no white space, so spaces and line breaks
/// in the input can be dropped before decoding: people paste hex in groups.
const _spaceFree = {'percent', 'percentComponent', 'percentForm', 'base45'};

/// Parses [text] written in format [id] into bytes.
///
/// The decoders are a little forgiving where that is safe: white space is
/// skipped, hex may start with `0x`, Base64 takes either alphabet with or
/// without padding, and Base32 takes either case.
Uint8List decodeFormat(String text, String id) {
  final f = formatOf(id);
  final codec = f.codec;
  if (f.kind == 'numbers') return _decimal(text);
  if (codec is Charset) return Uint8List.fromList(codec.encode(text));
  var s = text;
  if (!_spaceFree.contains(f.id) && !f.id.startsWith('quoted')) {
    s = s.replaceAll(RegExp(r'\s+'), '');
  } else {
    s = s.trim();
  }
  switch (f.id) {
    case 'hex':
    case 'hexUpper':
      if (s.startsWith('0x') || s.startsWith('0X')) s = s.substring(2);
      return fromHex(s);
    case 'base64':
    case 'base64NoPadding':
    case 'base64UrlSafe':
    case 'base64UrlSafeNoPadding':
      s = s.replaceAll('-', '+').replaceAll('_', '/').replaceAll('=', '');
      return fromBase64(s, padding: false);
    case 'base32':
    case 'base32NoPadding':
    case 'base32Lower':
    case 'base32LowerNoPadding':
      return fromBase32(s.toUpperCase().replaceAll('=', ''), padding: false);
    case 'base36':
      return fromBase36(s.toLowerCase());
  }
  return Uint8List.fromList((codec as ByteEncoding).decode(s));
}

/// Writes [bytes] in format [id].
String encodeFormat(List<int> bytes, String id) {
  final f = formatOf(id);
  final codec = f.codec;
  if (f.kind == 'numbers') return bytes.join(' ');
  if (codec is Charset) {
    try {
      return codec.decode(bytes);
    } on FormatException {
      throw ToolError('These bytes are not valid ${f.label}. '
          'Pick hex or Base64 to see them.');
    }
  }
  return (codec as ByteEncoding).encode(bytes);
}

/// Reads bytes the user typed as numbers: `104 105`, `104,105`.
Uint8List _decimal(String text) {
  final parts = text.trim().split(RegExp(r'[\s,]+'));
  if (parts.length == 1 && parts[0].isEmpty) return Uint8List(0);
  return Uint8List.fromList([
    for (final p in parts)
      () {
        final n = int.tryParse(p);
        if (n == null || n < 0 || n > 255) {
          throw ToolError('"$p" is not a byte (0 to 255).');
        }
        return n;
      }(),
  ]);
}

/// Text written as UTF-8 if it is valid, else null.
String? utf8OrNull(List<int> bytes) => tryFromUtf8(bytes);

// --------------------------------------------------------------- snippets

/// Data longer than this many characters is read from a file in the Dart
/// program instead of being written out.
const longData = 1024;

/// Dart that gives the bytes of [text] in format [id], as the engine read
/// them.
String bytesExpr(Snippet s, String text, String id) {
  final f = formatOf(id);
  if (text.length > longData) {
    // A file's worth of data would drown the lesson: read it from a file.
    s.use('dart:io');
    return f.id == 'text'
        ? "toUtf8(File('input.txt').readAsStringSync())"
        : "File('input.bin').readAsBytesSync()";
  }
  switch (f.id) {
    case 'text':
      return 'toUtf8(${lit(text)})';
    case 'hex':
    case 'hexUpper':
      return 'fromHex(${lit(_compact(text, f.id))})';
    case 'decimal':
      return '<int>[${_decimal(text).join(', ')}]';
  }
  final value = f.codec is Charset ? text : _compact(text, f.id);
  return 'Codecs.${f.id}.${f.codec is Charset ? 'encode' : 'decode'}'
      '(${lit(value)})';
}

String _compact(String text, String id) {
  var s = _spaceFree.contains(id) || id.startsWith('quoted')
      ? text.trim()
      : text.replaceAll(RegExp(r'\s+'), '');
  if ((id == 'hex' || id == 'hexUpper') &&
      (s.startsWith('0x') || s.startsWith('0X'))) {
    s = s.substring(2);
  }
  return s;
}

/// Dart that writes the bytes in [expr] in format [id].
String formatExpr(String expr, String id) {
  final f = formatOf(id);
  return switch (f.id) {
    'text' => 'fromUtf8($expr)',
    'hex' => 'toHex($expr)',
    'hexUpper' => 'toHex($expr, upper: true)',
    'decimal' => "$expr.join(' ')",
    _ => 'Codecs.${f.id}.${f.codec is Charset ? 'decode' : 'encode'}($expr)',
  };
}

/// Dart that writes a `HashDigest` in [expr] in format [id], with the
/// digest's own methods where it has one.
String digestExpr(String expr, String id) => switch (formatOf(id).id) {
      'hex' => '$expr.hex()',
      'hexUpper' => '$expr.hex(true)',
      'base64' => '$expr.base64()',
      'binary' => '$expr.binary()',
      'octal' => '$expr.octal()',
      'base58' => '$expr.base58()',
      _ => formatExpr('$expr.bytes', id),
    };

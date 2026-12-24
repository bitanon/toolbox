// Copyright (c) 2026, Sudipto Chandra
// All rights reserved. Check LICENSE file for details.

// convertlib: PEM (RFC 7468), the text form of keys and certificates.
//
// A PEM block is bytes in Base64, between a line that says what they are,
// `-----BEGIN CERTIFICATE-----`, and one that ends them. The bytes are
// usually DER, whose fields the Toolbox does not read. One file may hold
// several blocks, such as a certificate and the ones that signed it.

import 'package:convertlib/convertlib.dart';

import '../args.dart';
import '../formats.dart';
import '../snippet.dart';

/// One block, its two lines included.
const _block = r'-----BEGIN [^\n]*?-----[\s\S]*?-----END [^\n]*?-----';

/// `pem`: the blocks of a PEM text, or bytes written as a block.
Map<String, Object?> pemOp(Args a) {
  final s = Snippet()..use('convertlib');
  if (a.choice('direction', 'decode') == 'encode') {
    final label = a.choice('label', 'PUBLIC KEY');
    final format = a.format('inputFormat', 'hex');
    final data =
        PemData(label, a.bytes('input', 'inputFormat', fallback: 'hex'));
    final String text;
    try {
      text = toPem(data);
    } on ArgumentError {
      throw const ToolError('A label is words of printable ASCII, with single '
          'spaces or dashes between them, such as CERTIFICATE.');
    }
    s.add('final bytes = ${bytesExpr(s, a.str('input'), format)};');
    s.add('print(toPem(PemData(${lit(label)}, bytes)));');
    return {'value': text, 'label': label, 'dart': '$s'};
  }

  final input = a.str('input');
  final out = a.format('outputFormat', 'hex');
  final found = [for (final m in RegExp(_block).allMatches(input)) m[0]!];
  if (found.isEmpty) {
    throw const ToolError('There is no PEM block here. One starts with a '
        'line such as -----BEGIN CERTIFICATE----- and has an END line with '
        'the same label.');
  }
  final blocks = <Map<String, Object?>>[];
  for (final (i, text) in found.indexed) {
    final PemData data;
    try {
      data = fromPem(text);
    } on FormatException catch (e) {
      throw ToolError('Block ${i + 1} is not valid PEM: ${e.message}.');
    }
    blocks.add({
      'label': data.label,
      'bytes': data.bytes.length,
      'value': encodeFormat(data.bytes, out),
    });
  }

  String text(String t, String file) {
    if (t.length <= longData) return lit(t);
    s.use('dart:io');
    return "File('$file').readAsStringSync()";
  }

  if (found.length == 1) {
    s.add('final data = fromPem(${text(found.single, 'input.pem')});');
    s.add('print(data.label);');
    s.add('print(${formatExpr('data.bytes', out)});');
  } else {
    s.add('final text = ${text(input, 'input.pem')};');
    s.note('fromPem reads one block, so split the text into blocks first');
    s.add("final block = RegExp(r'$_block');");
    s.add('for (final m in block.allMatches(text)) {');
    s.add('  final data = fromPem(m[0]!);');
    s.add('  print(data.label);');
    s.add('  print(${formatExpr('data.bytes', out)});');
    s.add('}');
  }
  return {
    'count': blocks.length,
    'label': blocks.first['label'],
    'bytes': blocks.first['bytes'],
    'value': blocks.first['value'],
    'blocks': blocks,
    'dart': '$s',
  };
}

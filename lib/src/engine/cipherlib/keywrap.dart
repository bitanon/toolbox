// Copyright (c) 2026, Sudipto Chandra
// All rights reserved. Check LICENSE file for details.

// cipherlib: AES key wrap, which encrypts one key under another.
//
// A master key (the key-encryption key, KEK) protects many data keys: each
// is stored wrapped, next to the data it opens. There is no nonce to keep:
// the same key wraps the same way each time, which is safe because keys are
// random. `unwrap` checks 8 bytes inside, so a changed byte or the wrong
// master key is refused.
//
// - AES-KW (RFC 3394): keys that are a multiple of 8 bytes, 16 or more.
// - AES-KWP (RFC 5649): any length from 1 byte, padded.

import 'dart:typed_data';

import 'package:cipherlib/cipherlib.dart';

import '../args.dart';
import '../formats.dart';
import '../snippet.dart';
import 'keys.dart';

/// The key wraps: id -> display name.
const keyWraps = {'aes-kw': 'AES-KW', 'aes-kwp': 'AES-KWP (any length)'};

/// `keyWrap`: wraps a key under a master key, or unwraps it.
Map<String, Object?> keyWrap(Args a) {
  final id = a.choice('algorithm', 'aes-kw');
  if (!keyWraps.containsKey(id)) {
    throw ToolError('Unknown algorithm "$id". Choose one of: '
        '${keyWraps.keys.join(', ')}.');
  }
  final padded = id == 'aes-kwp';
  final unwrap = a.choice('direction', 'wrap') == 'unwrap';
  final out = a.format('outputFormat', 'hex');
  final master = keyBytes(a, 'key', 'master key', const [16, 24, 32]);
  if (!a.has('input')) {
    throw ToolError(
        unwrap ? 'Enter the wrapped key.' : 'Enter the key to wrap.');
  }
  final input = a.bytes('input', 'inputFormat', fallback: 'hex');
  if (!unwrap && !padded && (input.length < 16 || input.length % 8 != 0)) {
    throw ToolError('AES-KW wraps keys of 16 bytes or more, in steps of 8. '
        'This one is ${input.length} bytes: use AES-KWP.');
  }

  final aes = AES(master);
  final Uint8List output;
  try {
    output = switch ((padded, unwrap)) {
      (false, false) => aes.kw().wrap(input),
      (false, true) => aes.kw().unwrap(input),
      (true, false) => aes.kwp().wrap(input),
      (true, true) => aes.kwp().unwrap(input),
    };
  } on AuthenticationException {
    throw ToolError('This is not a key that ${id.toUpperCase()} wrapped '
        'under this master key, or it was changed. Nothing was unwrapped.');
  } finally {
    aes.dispose();
  }

  final s = Snippet()..use('cipherlib');
  s.add('final master = AES(${keyExpr(s, a, 'key', 'master.hex')});');
  s.add('final kw = master.${padded ? 'kwp' : 'kw'}();');
  s.add('final input = ${keyExpr(s, a, 'input', 'input.hex')};');
  if (unwrap) s.note('Throws an AuthenticationException if it was changed');
  s.add('final output = kw.${unwrap ? 'unwrap' : 'wrap'}(input);');
  s.add('print(${formatExpr('output', out)});');
  s.add('master.dispose(); // zeroes the key schedule');
  return {
    'name': id.toUpperCase(),
    'value': encodeFormat(output, out),
    'bytes': output.length,
    'dart': '$s',
  };
}

// Copyright (c) 2026, Sudipto Chandra
// All rights reserved. Check LICENSE file for details.

// cipherlib: stream ciphers.
//
// A stream cipher turns a key and a nonce into a keystream of any length,
// and encrypting is XOR with it, so decrypting is the same operation. The
// keystream must never repeat: two messages under one key and nonce XOR to
// the XOR of the plaintexts.
//
// - ChaCha20 (RFC 8439) and Salsa20: 32-byte keys, nonces of 12 and 8
//   bytes; fast everywhere, with no table lookups to leak timing.
// - XChaCha20 and XSalsa20: 24-byte nonces, safe to pick at random.
// - XOR with a repeating key: no security at all, but the idea in its
//   simplest form, and what the others make safe.
//
// Like the block modes, these have no tag. The AEADs add one.

import 'dart:typed_data';

import 'package:cipherlib/cipherlib.dart';
import 'package:convertlib/convertlib.dart';
import 'package:hashlib/random.dart';

import '../args.dart';
import '../formats.dart';
import '../snippet.dart';

/// Every stream cipher, by id: (name, Dart class, default nonce size).
const streamCiphers = {
  'chacha20': ('ChaCha20', 'ChaCha20', 12),
  'xchacha20': ('XChaCha20', 'XChaCha20', 24),
  'salsa20': ('Salsa20', 'Salsa20', 8),
  'xsalsa20': ('XSalsa20', 'XSalsa20', 24),
  'xor': ('XOR', 'XOR', 0),
};

/// `streamCipher`: encrypts or decrypts with a stream cipher.
Map<String, Object?> streamCipher(Args a) {
  final id = a.choice('cipher', 'chacha20');
  final c = streamCiphers[id] ??
      (throw ToolError('Unknown cipher "$id". Choose one of: '
          '${streamCiphers.keys.join(', ')}.'));
  final decrypt = a.choice('direction', 'encrypt') == 'decrypt';
  final keyFormat = a.format('keyFormat', 'hex');
  final key = a.bytes('key', 'keyFormat', fallback: 'hex');
  final inputFormat = a.format('inputFormat', decrypt ? 'hex' : 'text');
  final input =
      a.bytes('input', 'inputFormat', fallback: decrypt ? 'hex' : 'text');
  final out = a.format('outputFormat', 'hex');
  final s = Snippet()..use('cipherlib');
  s.add('final key = ${bytesExpr(s, a.str('key'), keyFormat)};');
  s.add('final input = ${bytesExpr(s, a.str('input'), inputFormat)};');

  if (id == 'xor') {
    if (key.isEmpty) throw const ToolError('Enter a key of at least 1 byte.');
    final xor = XOR(key);
    final output = decrypt ? xor.decrypt(input) : xor.encrypt(input);
    xor.dispose();
    s.add('final xor = XOR(key);');
    s.add(
        'print(${formatExpr('xor.${decrypt ? 'decrypt' : 'encrypt'}(input)', out)});');
    s.add('xor.dispose();');
    return {
      'name': 'XOR',
      'value': encodeFormat(output, out),
      if (decrypt) 'text': utf8OrNull(output),
      'note': 'A repeating XOR key is trivially broken: it is here to show '
          'the idea that ChaCha20 and Salsa20 make safe.',
      'dart': '$s',
    };
  }

  final nonceGiven = a.has('nonce');
  if (!nonceGiven && decrypt) {
    throw const ToolError('Enter the nonce used to encrypt.');
  }
  final nonce = nonceGiven
      ? a.bytes('nonce', 'nonceFormat', fallback: 'hex')
      : randomBytes(c.$3);
  final counter = a.map['counter'] == null
      ? null
      : a.integer('counter', 0, min: 0, max: 0xFFFFFFFF);
  final Uint8List output;
  switch (id) {
    case 'chacha20':
      final x = ChaCha20(key);
      output = x.encrypt(input, nonce: nonce, counter: counter);
      x.dispose();
    case 'xchacha20':
      final x = XChaCha20(key);
      output = x.encrypt(input, nonce: nonce, counter: counter);
      x.dispose();
    case 'salsa20':
      final x = Salsa20(key);
      output = x.encrypt(input, nonce: nonce, counter: counter);
      x.dispose();
    default:
      final x = XSalsa20(key);
      output = x.encrypt(input, nonce: nonce, counter: counter);
      x.dispose();
  }
  if (nonceGiven) {
    s.add('final nonce = fromHex(${lit(toHex(nonce))});');
  } else {
    s.use('cipherlib/random');
    s.add('final nonce = randomBytes(${c.$3}); // never reuse with this key');
  }
  final variable = id;
  s.add('final $variable = ${c.$2}(key);');
  s.add('final output = $variable.${decrypt ? 'decrypt' : 'encrypt'}'
      '(input, nonce: nonce${counter == null ? '' : ', counter: $counter'});');
  s.add('print(${formatExpr('output', out)});');
  s.add('$variable.dispose();');
  return {
    'name': c.$1,
    'value': encodeFormat(output, out),
    'nonce': toHex(nonce),
    if (decrypt) 'text': utf8OrNull(output),
    'dart': '$s',
  };
}

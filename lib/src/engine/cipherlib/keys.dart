// Copyright (c) 2026, Sudipto Chandra
// All rights reserved. Check LICENSE file for details.

// Reading keys, seeds, signatures and ciphertexts, which all have a fixed
// size, and writing them in the Dart programs.

import 'dart:typed_data';

import 'package:cipherlib/cipherlib.dart';
import 'package:convertlib/convertlib.dart';
import 'package:hashlib/random.dart';

import '../args.dart';
import '../formats.dart';
import '../snippet.dart';

/// The bytes at [key], in hex unless `<key>Format` says otherwise. [what]
/// names them in the messages, and [sizes] are the lengths they may have.
Uint8List keyBytes(Args a, String key, String what, List<int> sizes) {
  if (!a.has(key)) throw ToolError('Enter the $what.');
  final bytes = a.bytes(key, '${key}Format', fallback: 'hex');
  if (!sizes.contains(bytes.length)) {
    throw ToolError('The $what must be ${orList(sizes)} bytes. '
        'This one is ${bytes.length} bytes.');
  }
  return bytes;
}

/// The seed at `seed`, checked to be [size] bytes, or null when none is
/// given. [owner] is the algorithm, for the message.
Uint8List? seedBytes(Args a, String owner, int size) {
  if (!a.has('seed')) return null;
  final seed = a.bytes('seed', 'seedFormat', fallback: 'hex');
  if (seed.length != size) {
    throw ToolError('The $owner seed must be $size bytes (${size * 2} hex '
        'digits). This one is ${seed.length} bytes.');
  }
  return seed;
}

/// `1, 2 or 3`.
String orList(List<Object> items) => items.length == 1
    ? '${items.single}'
    : '${items.sublist(0, items.length - 1).join(', ')} or ${items.last}';

/// Dart for the bytes the user gave at [key]: written out when short, read
/// from [file] (hex text) when it would drown the program.
String keyExpr(Snippet s, Args a, String key, String file) {
  final text = a.str(key);
  final format = a.format('${key}Format', 'hex');
  if (text.length <= longData) return bytesExpr(s, text, format);
  s.use('dart:io');
  final read = "File('$file').readAsStringSync().trim()";
  return format == 'hex' || format == 'hexUpper'
      ? 'fromHex($read)'
      : 'Codecs.$format.decode($read)';
}

/// Adds the line that makes `seed`: [given], or [size] random bytes.
void seedLine(Snippet s, Uint8List? given, int size) {
  if (given == null) {
    s.use('cipherlib/random');
    s.note('store these $size bytes: they give the key pair back');
    s.add('final seed = randomBytes($size);');
  } else {
    s.add('final seed = fromHex(${lit(toHex(given))});');
  }
}

/// [given], or a new random seed of [size] bytes.
Uint8List seedOrRandom(Uint8List? given, int size) =>
    given ?? randomBytes(size);

/// Seals [message] under [sender] with XChaCha20-Poly1305 and opens it
/// under [receiver]: what a shared secret is for. `opened` is null when the
/// two keys differ.
Map<String, Object?> sealWith(
    List<int> sender, List<int> receiver, String message) {
  final box = XChaCha20Poly1305(sender);
  final sealed = box.seal(toUtf8(message));
  box.dispose();
  final open = XChaCha20Poly1305(receiver);
  String? opened;
  try {
    opened = fromUtf8(open.open(sealed));
  } on AuthenticationException {
    opened = null;
  } finally {
    open.dispose();
  }
  return {
    'algorithm': 'XChaCha20-Poly1305',
    'sealed': toBase64(sealed),
    'opened': opened,
  };
}

/// Dart for a PEM text: read from [file], as a program should keep its keys,
/// unless it is short.
String pemExpr(Snippet s, String pem, String file) {
  if (pem.length <= 400) return lit(pem);
  s.use('dart:io');
  return "File('$file').readAsStringSync()";
}

/// The block of [text] whose label ends with [label], from a file that may
/// hold others too, such as both keys of a pair. The whole text when there
/// is none, for the reader to refuse.
String pemBlock(String text, String label) {
  final block =
      RegExp('-----BEGIN ([A-Z0-9 ]*$label)-----[\\s\\S]*?-----END \\1-----');
  return block.firstMatch(text)?[0] ?? text.trim();
}

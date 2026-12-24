// Copyright (c) 2026, Sudipto Chandra
// All rights reserved. Check LICENSE file for details.

// Runs engine operations the way the web page does, through JSON.

import 'dart:convert';

import 'package:bitanon_toolbox/engine.dart';
import 'package:test/test.dart';

/// The answer of [op], which must succeed.
Map<String, Object?> ok(String op, Map<String, Object?> args) {
  final r = jsonDecode(runJson(op, jsonEncode(args))) as Map<String, Object?>;
  expect(r['ok'], isTrue, reason: '${r['error']}');
  return r;
}

/// The message of [op], which must fail.
String error(String op, Map<String, Object?> args) {
  final r = jsonDecode(runJson(op, jsonEncode(args))) as Map<String, Object?>;
  expect(r['ok'], isFalse);
  return r['error'] as String;
}

/// The hash called [id] of [input].
String hashOf(String id, String input, [String format = 'text']) {
  final r = ok('hash', {
    'input': input,
    'inputFormat': format,
    'algorithms': [id],
  });
  return ((r['results'] as List).single as Map)['value'] as String;
}

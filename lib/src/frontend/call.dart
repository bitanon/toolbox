// Copyright (c) 2026, Sudipto Chandra
// All rights reserved. Check LICENSE file for details.

import 'dart:convert' show jsonDecode, jsonEncode;

import '../../engine.dart' show runJson;
import 'tools.dart';

/// Checks [args] against [tool]'s parameters, fills in the front-end
/// defaults and runs the engine. Returns the engine's answer:
/// `{"ok": true, ...}` or `{"ok": false, "error": "..."}`.
///
/// The engine's `dart` field, the program that gives the same result, is
/// left out unless [withDart]: the command prints it for `--dart`.
Map<String, Object?> callTool(Tool tool, Map<String, Object?> args,
    {bool withDart = false}) {
  final problem = checkArguments(tool, args);
  if (problem != null) return {'ok': false, 'error': problem};
  final full = {...tool.defaults, ...args};
  final r =
      jsonDecode(runJson(tool.op, jsonEncode(full))) as Map<String, Object?>;
  if (!withDart) r.remove('dart');
  return r;
}

/// A message describing what is wrong with [args], or null if they fit.
String? checkArguments(Tool tool, Map<String, Object?> args) {
  for (final entry in args.entries) {
    final p = tool.param(entry.key);
    if (p == null) {
      return '"${tool.name}" has no parameter "${entry.key}".';
    }
    final v = entry.value;
    if (v == null) continue;
    final ok = switch (p.type) {
      'string' => v is String,
      'integer' => v is int || (v is num && v == v.roundToDouble()),
      'boolean' => v is bool,
      'array' => v is List && v.every((x) => x is String),
      _ => true,
    };
    if (!ok) {
      final what = switch (p.type) {
        'string' => 'text',
        'integer' => 'a whole number',
        'boolean' => 'true or false',
        _ => 'a list of names',
      };
      return '"${p.name}" must be $what.';
    }
    final choices = p.choices;
    if (choices != null) {
      final values = v is List ? v : [v];
      for (final x in values) {
        if (!choices.contains(x)) {
          return '"$x" is not a valid ${p.name}. '
              'Choose one of: ${choices.join(', ')}.';
        }
      }
    }
  }
  for (final p in tool.params) {
    if (p.required && args[p.name] == null) {
      return '"${tool.name}" needs "${p.name}".';
    }
  }
  return null;
}

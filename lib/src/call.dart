// Copyright (c) 2026, Sudipto Chandra
// All rights reserved. Check LICENSE file for details.

import 'dart:convert' show jsonDecode, jsonEncode;

import '../engine.dart' show runJson;
import 'catalog.dart';

/// Checks [args] against [tool]'s parameters, fills in the front-end
/// defaults and runs the engine. Returns the engine's answer:
/// `{"ok": true, ...}` or `{"ok": false, "error": "..."}`.
Map<String, Object?> callTool(Tool tool, Map<String, Object?> args) {
  final problem = checkArguments(tool, args);
  if (problem != null) return {'ok': false, 'error': problem};
  final full = {...tool.defaults, ...args};
  final result =
      jsonDecode(runJson(tool.op, jsonEncode(full))) as Map<String, Object?>;
  // The engine's note for hashes missing from JavaScript builds speaks of
  // the browser; outside one, point to the build that has them.
  final results = result['results'];
  if (results is List) {
    for (final r in results) {
      if (r is Map && r['value'] == null && r['note'] != null) {
        r['note'] = 'Not available in the JavaScript build yet. '
            'The native binary has it.';
      }
    }
  }
  return result;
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

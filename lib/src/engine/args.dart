// Copyright (c) 2026, Sudipto Chandra
// All rights reserved. Check LICENSE file for details.

// Reading a tool's JSON arguments. Every engine operation receives a plain
// `Map<String, Object?>` (decoded JSON), and these helpers turn it into Dart
// values with messages a person can act on.

import 'dart:typed_data';

import 'formats.dart';

/// A mistake in the input that the user can fix. Its message is shown as is.
class ToolError implements Exception {
  /// What went wrong, written for the person using the tool.
  final String message;

  /// Creates an error with [message].
  const ToolError(this.message);

  @override
  String toString() => message;
}

/// The arguments of one call, with typed readers.
extension type const Args(Map<String, Object?> map) {
  /// The text at [key], or `''` when it is missing.
  String str(String key) {
    final v = map[key];
    if (v is String) return v;
    if (v == null) return '';
    throw ToolError('"$key" must be text.');
  }

  /// The text at [key], or null when it is missing or not text.
  String? opt(String key) {
    final v = map[key];
    return v is String ? v : null;
  }

  /// The text at [key], or [fallback] when it is missing or empty.
  String choice(String key, String fallback) {
    final v = opt(key)?.trim();
    return v == null || v.isEmpty ? fallback : v;
  }

  /// Whether [key] holds non-blank text.
  bool has(String key) => (opt(key) ?? '').trim().isNotEmpty;

  /// The list of names at [key], or null.
  List<String>? list(String key) {
    final v = map[key];
    if (v is List) return [for (final x in v) '$x'];
    if (v is String && v.trim().isNotEmpty) {
      return [for (final x in v.split(',')) x.trim()];
    }
    return null;
  }

  /// The boolean at [key]: true, false, or [fallback] when missing.
  bool flag(String key, {bool fallback = false}) {
    final v = map[key];
    if (v is bool) return v;
    if (v is String) return v == 'true' || v == '1';
    return fallback;
  }

  /// The whole number at [key], between [min] and [max], or [fallback].
  int integer(String key, int fallback, {required int min, required int max}) {
    final v = map[key];
    final n = v is num
        ? (v == v.roundToDouble() ? v.toInt() : null)
        : v is String && v.trim().isNotEmpty
            ? int.tryParse(v.trim())
            : fallback;
    if (n == null) throw ToolError('"$key" must be a whole number.');
    if (n < min || n > max) {
      throw ToolError('"$key" must be between $min and $max.');
    }
    return n;
  }

  /// The bytes of the text at [key], read in the format named at
  /// [formatKey] (UTF-8 text by default).
  Uint8List bytes(String key, String formatKey, {String fallback = 'text'}) =>
      decodeFormat(str(key), choice(formatKey, fallback));

  /// The format named at [key], or [fallback].
  String format(String key, String fallback) =>
      checkFormat(choice(key, fallback));
}

// Copyright (c) 2026, Sudipto Chandra
// All rights reserved. Check LICENSE file for details.

// What a tool is: its parameters (as JSON Schema for MCP, and as --flags for
// the command line), its defaults, and which parameter takes data from a file
// or standard input.

import '../../../engine.dart' show formatIds;

/// One parameter of a tool.
class Param {
  /// The engine's argument name, e.g. `inputFormat`.
  final String name;

  /// JSON Schema type: `string`, `integer`, `boolean` or `array`.
  final String type;

  final String description;

  /// Allowed values, when the parameter is a choice.
  final List<String>? choices;

  final bool required;

  /// The default the engine (or this front end) applies, for documentation.
  final Object? defaultValue;

  const Param(
    this.name,
    this.type,
    this.description, {
    this.choices,
    this.required = false,
    this.defaultValue,
  });

  /// The command-line flag: `inputFormat` -> `--input-format`.
  String get flag =>
      '--${name.replaceAllMapped(RegExp('[A-Z]'), (m) => '-${m[0]!.toLowerCase()}')}';

  Map<String, Object?> get schema => {
        'type': type,
        if (type == 'array')
          'items': {
            'type': 'string',
            if (choices != null) 'enum': choices,
          },
        if (type != 'array' && choices != null) 'enum': choices,
        if (defaultValue != null) 'default': defaultValue,
        'description': description,
      };
}

/// One tool: an engine operation with a name and a description.
class Tool {
  /// The command and MCP tool name, e.g. `argon2-hash`.
  final String name;

  /// The engine operation, e.g. `argon2Hash`.
  final String op;

  final String title;

  /// One line for the tool list in `bitanon help`.
  final String summary;

  /// What the tool does, for `--help` and for MCP clients.
  final String description;

  final List<Param> params;

  /// The parameter that takes the positional argument, a file (`--file`) or
  /// standard input.
  final String? data;

  /// The `mode`s that take [data], for a tool that also has modes without:
  /// only in these is it read from standard input.
  final List<String>? dataModes;

  /// The format parameter of [data]. Raw bytes from a file or standard input
  /// are passed as hex through it, unless the user picked a format.
  final String? dataFormat;

  /// The `direction` in which [data] is text that names its own encoding,
  /// such as a Bech32 string to decode: a file or standard input is then
  /// read as text, not as raw bytes.
  final String? textDirection;

  /// Values this front end sends when the user leaves a parameter out, where
  /// they differ from the engine's (which suit the web page).
  final Map<String, Object?> defaults;

  /// Whether the same arguments always give the same answer. Random keys,
  /// salts, nonces and IVs make most generators non-deterministic.
  final bool idempotent;

  /// The library that does the work: convertlib, hashlib or cipherlib.
  final String library;

  const Tool({
    required this.name,
    required this.op,
    required this.title,
    required this.summary,
    required this.description,
    required this.params,
    this.data,
    this.dataModes,
    this.dataFormat,
    this.textDirection,
    this.defaults = const {},
    this.idempotent = true,
    required this.library,
  });

  /// The library's page, to learn more.
  String get learnMore => 'https://bitanon.dev/$library/';

  /// Whether standard input is the [data], given the other [values].
  bool readsStdin(Map<String, Object?> values) =>
      data != null &&
      (dataModes?.contains(values['mode'] ?? param('mode')?.defaultValue) ??
          param(data!)!.required);

  /// Whether raw bytes from a file or standard input go in as they are,
  /// given the other [values]. Otherwise they are read as text.
  bool takesRawBytes(Map<String, Object?> values) =>
      dataFormat != null &&
      !values.containsKey(dataFormat) &&
      (textDirection == null ||
          textDirection !=
              (values['direction'] ??
                  defaults['direction'] ??
                  param('direction')?.defaultValue));

  Param? param(String name) {
    for (final p in params) {
      if (p.name == name) return p;
    }
    return null;
  }

  /// The MCP `inputSchema`.
  Map<String, Object?> get inputSchema => {
        'type': 'object',
        'properties': {for (final p in params) p.name: p.schema},
        'required': [
          for (final p in params)
            if (p.required) p.name
        ],
        'additionalProperties': false,
      };

  /// The MCP tool definition.
  Map<String, Object?> get mcp => {
        'name': name,
        'title': title,
        'description': description,
        'inputSchema': inputSchema,
        'annotations': {
          'title': title,
          'readOnlyHint': true,
          'destructiveHint': false,
          'idempotentHint': idempotent,
          'openWorldHint': false,
        },
      };
}

/// Byte formats the engine reads and writes: every value of convertlib's
/// `Codecs` enum that writes bytes as text or text as bytes, plus `text`
/// and `decimal`, and the 0.1 names.
List<String> get formats => formatIds;

/// A parameter that names the format of [what].
Param formatParam(String name, String what, {String fallback = 'text'}) =>
    Param(name, 'string', 'How $what is written.',
        choices: formats, defaultValue: fallback);

/// The description of every `outputFormat` parameter.
const outputNote = 'How the result is written.';

/// Encode or decode, for the codecs.
const directionParam = Param('direction', 'string', 'Encode or decode.',
    choices: ['encode', 'decode'], defaultValue: 'encode');

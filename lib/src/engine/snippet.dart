// Copyright (c) 2026, Sudipto Chandra
// All rights reserved. Check LICENSE file for details.

// Every result carries `dart`: a short program that gives the same answer
// with the library's public API. The Toolbox is a way to learn the
// libraries, so each tool shows the exact calls behind what it just did.

/// A Dart program under construction, written as a `main` function: its imports and its lines.
final class Snippet {
  final _uses = <String>{};
  final _lines = <String>[];

  /// Uses a library: `convertlib`, `hashlib`, `hashlib/random`, `cipherlib`,
  /// `cipherlib/random`.
  void use(String library) => _uses.add(library);

  /// Adds one line (or several, separated by `\n`).
  void add(String line) => _lines.add(line);

  /// Adds a blank line between steps.
  void gap() {
    if (_lines.isNotEmpty && _lines.last.isNotEmpty) _lines.add('');
  }

  /// Adds a comment line.
  void note(String text) => _lines.add('// $text');

  /// The program. The codec functions come from the package the program
  /// depends on: cipherlib and hashlib re-export convertlib in their
  /// `codecs.dart`, and cipherlib re-exports hashlib, so a program needs no
  /// second dependency.
  @override
  String toString() {
    final cipher = _uses.any((u) => u.startsWith('cipherlib'));
    final hash = _uses.any((u) => u.startsWith('hashlib'));
    final top = cipher ? 'cipherlib' : (hash ? 'hashlib' : null);
    final imports = <String>{};
    final body = _lines.join('\n');
    final uses = {..._uses};
    // convertlib's functions (toHex, fromUtf8, ...) and the Codecs enum. A
    // method of the same name, as in `key.toPem()`, is not one of them.
    if (RegExp(r'(?<!\.)\b(?:try)?(?:to|from)[A-Z][A-Za-z0-9]*\(|\bCodecs\.')
        .hasMatch(body)) {
      uses.add('convertlib');
    }
    for (final u in uses) {
      switch (u) {
        case final d when d.startsWith('dart:'):
          imports.add(d);
        case 'convertlib':
          imports.add(top == null
              ? 'package:convertlib/convertlib.dart'
              : 'package:$top/codecs.dart');
        case 'hashlib':
          imports.add('package:${top ?? 'hashlib'}/hashlib.dart');
        case 'cipherlib':
          imports.add('package:cipherlib/cipherlib.dart');
        case 'hashlib/random':
        case 'cipherlib/random':
          imports.add('package:${top ?? 'hashlib'}/random.dart');
      }
    }
    final head = [for (final i in imports.toList()..sort()) "import '$i';"];
    final lines = [...?_trim(_lines)];
    return [
      ...head,
      '',
      'void main() {',
      for (final l in lines) l.isEmpty ? '' : '  $l',
      '}',
    ].join('\n');
  }

  static List<String>? _trim(List<String> lines) {
    final all = lines.join('\n').trim();
    return all.isEmpty ? null : all.split('\n');
  }
}

/// A Dart string literal for [text]: single quotes, escaped.
String lit(String text) {
  final b = StringBuffer("'");
  for (final r in text.runes) {
    switch (r) {
      case 0x5C:
        b.write(r'\\');
      case 0x27:
        b.write(r"\'");
      case 0x24:
        b.write(r'\$');
      case 0x0A:
        b.write(r'\n');
      case 0x0D:
        b.write(r'\r');
      case 0x09:
        b.write(r'\t');
      default:
        if (r < 0x20 || r == 0x7F) {
          b.write('\\u{${r.toRadixString(16)}}');
        } else {
          b.writeCharCode(r);
        }
    }
  }
  b.write("'");
  return b.toString();
}

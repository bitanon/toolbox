// Copyright (c) 2026, Sudipto Chandra
// All rights reserved. Check LICENSE file for details.

import 'dart:typed_data';

/// What the command line and the MCP server need from the platform:
/// `dart:io` in bin/bitanon.dart, a fake in the tests.
abstract class Host {
  /// Command-line arguments, without the program name.
  List<String> get arguments;

  /// Whether standard input is a terminal (nothing was piped in).
  bool get stdinIsTerminal;

  /// Standard input as byte chunks.
  Stream<List<int>> get stdin;

  void writeOut(String text);

  void writeErr(String text);

  /// The bytes of the file at [path]. Throws [HostError] if it can't be read.
  Uint8List readFile(String path);
}

/// A platform failure, such as a file that can't be read.
class HostError implements Exception {
  final String message;
  const HostError(this.message);
  @override
  String toString() => message;
}

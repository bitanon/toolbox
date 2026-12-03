// Copyright (c) 2026, Sudipto Chandra
// All rights reserved. Check LICENSE file for details.

// The native `bitanon` command: `dart compile exe bin/bitanon.dart`, or
// `dart pub global activate --source git https://github.com/bitanon/toolbox`.

import 'dart:io' as io;
import 'dart:typed_data';

import 'package:bitanon_toolbox/cli.dart';

class _IoHost implements Host {
  @override
  final List<String> arguments;
  _IoHost(this.arguments);

  @override
  bool get stdinIsTerminal => io.stdin.hasTerminal;

  @override
  Stream<List<int>> get stdin => io.stdin;

  @override
  void writeOut(String text) => io.stdout.write(text);

  @override
  void writeErr(String text) => io.stderr.write(text);

  @override
  Uint8List readFile(String path) {
    try {
      return io.File(path).readAsBytesSync();
    } on io.FileSystemException catch (e) {
      throw HostError(
          'Cannot read "$path": ${e.osError?.message ?? e.message}');
    }
  }
}

Future<void> main(List<String> arguments) async {
  final code = await runCli(_IoHost(arguments));
  await io.stdout.flush();
  io.exitCode = code;
}

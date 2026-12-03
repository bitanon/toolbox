// Copyright (c) 2026, Sudipto Chandra
// All rights reserved. Check LICENSE file for details.

// The `bitanon` command for Node.js, compiled to JavaScript for the npm
// package. npm/bin/bitanon.js sets up `bitanonHost` (process and file
// access) and then loads this file.

import 'dart:async';
import 'dart:js_interop';
import 'dart:typed_data';

import 'package:bitanon_toolbox/cli.dart';

extension type _NodeHost._(JSObject _) implements JSObject {
  external JSArray<JSString> get argv;
  external bool get stdinIsTTY;
  external void out(String text);
  external void err(String text);
  external JSAny readFile(String path);
  external void stdin(JSFunction onData, JSFunction onEnd);
  external void exit(int code);
}

@JS('bitanonHost')
external _NodeHost get _node;

class _JsHost implements Host {
  @override
  List<String> get arguments => [for (final a in _node.argv.toDart) a.toDart];

  @override
  bool get stdinIsTerminal => _node.stdinIsTTY;

  @override
  Stream<List<int>> get stdin {
    final controller = StreamController<List<int>>();
    _node.stdin(
      ((JSUint8Array chunk) => controller.add(chunk.toDart)).toJS,
      () {
        controller.close();
      }.toJS,
    );
    return controller.stream;
  }

  @override
  void writeOut(String text) => _node.out(text);

  @override
  void writeErr(String text) => _node.err(text);

  @override
  Uint8List readFile(String path) {
    final r = _node.readFile(path);
    if (r.typeofEquals('string')) {
      throw HostError('Cannot read "$path": ${(r as JSString).toDart}');
    }
    return (r as JSUint8Array).toDart;
  }
}

Future<void> main() async {
  _node.exit(await runCli(_JsHost()));
}

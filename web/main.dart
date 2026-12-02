// Copyright (c) 2026, Sudipto Chandra
// All rights reserved. Check LICENSE file for details.

// Entry point compiled to JavaScript for the browser. It publishes one
// function, `bitanonToolbox(op, argsJson)`, on the global object. The site
// loads it inside a Web Worker (public/toolbox/worker.js), so slow tools
// such as Argon2 never block the page.

import 'dart:js_interop';

import 'package:bitanon_toolbox/engine.dart';

@JS('bitanonToolbox')
external set _bitanonToolbox(JSFunction value);

void main() {
  _bitanonToolbox = ((JSString op, JSString args) =>
      runJson(op.toDart, args.toDart).toJS).toJS;
}

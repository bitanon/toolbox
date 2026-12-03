#!/usr/bin/env node
// Copyright (c) 2026, Sudipto Chandra
// All rights reserved. Check LICENSE file for details.
//
// Entry point of the `bitanon` npm package. The command itself is Dart
// (bitanon/toolbox, node/bitanon.dart) compiled to JavaScript; this file
// gives it process and file access, then loads it.
'use strict';

const fs = require('node:fs');
const path = require('node:path');

globalThis.self = globalThis;
globalThis.bitanonHost = {
  argv: process.argv.slice(2),
  stdinIsTTY: Boolean(process.stdin.isTTY),
  out: (text) => process.stdout.write(text),
  err: (text) => process.stderr.write(text),
  readFile: (file) => {
    try {
      const b = fs.readFileSync(file);
      return new Uint8Array(b.buffer, b.byteOffset, b.length);
    } catch (e) {
      return e.code === 'ENOENT' ? 'no such file' : String(e.message);
    }
  },
  stdin: (onData, onEnd) => {
    process.stdin.on('data', (b) => onData(new Uint8Array(b.buffer, b.byteOffset, b.length)));
    process.stdin.on('end', () => onEnd());
  },
  exit: (code) => {
    process.exitCode = code;
  },
};

require(path.join(__dirname, '..', 'lib', 'bitanon.js'));

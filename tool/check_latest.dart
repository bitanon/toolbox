// Copyright (c) 2026, Sudipto Chandra
// All rights reserved. Check LICENSE file for details.

// Fails when pubspec.yaml holds the Toolbox back from the newest published
// convertlib, hashlib or cipherlib. A caret range on a 0.x version stops at
// the next minor (`^0.10.0` never takes 0.11.0), and nothing else says so:
// every build stays green on the old version.
//
//   dart run tool/check_latest.dart

import 'dart:convert';
import 'dart:io';

const _libraries = ['convertlib', 'hashlib', 'cipherlib'];

void main() {
  final r = Process.runSync(
      Platform.resolvedExecutable, ['pub', 'outdated', '--json', '--show-all']);
  if (r.exitCode != 0) {
    stderr.writeln('dart pub outdated: ${r.stderr}');
    exitCode = 2;
    return;
  }
  final packages = {
    for (final Map p in (jsonDecode('${r.stdout}') as Map)['packages'] as List)
      p['package']: p
  };
  String? version(String name, String key) =>
      (packages[name]?[key] as Map?)?['version'] as String?;
  for (final name in _libraries) {
    final latest = version(name, 'latest');
    final ours = version(name, 'upgradable');
    if (latest == null || ours == null) {
      stderr.writeln('$name: not in the output of dart pub outdated');
      exitCode = 2;
    } else if (ours != latest) {
      stderr.writeln('$name: pubspec.yaml allows $ours, but $latest is out');
      exitCode = 1;
    } else {
      stdout.writeln('$name: $latest');
    }
  }
}

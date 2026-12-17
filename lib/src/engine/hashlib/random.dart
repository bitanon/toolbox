// Copyright (c) 2026, Sudipto Chandra
// All rights reserved. Check LICENSE file for details.

// hashlib: random values and UUIDs.
//
// Keys, salts, nonces and tokens need a cryptographically secure source:
// the operating system's, which `randomBytes` and `RNG.secure` read.
// hashlib also has seeded generators (`RNG.keccak`, `RNG.xxh64`, ...) that
// give the same sequence for the same seed: right for tests and
// simulations, wrong for anything secret.
//
// A UUID is a 128-bit identifier (RFC 9562): v4 is random, v7 starts with
// the time so new ids sort last, v3 and v5 are a hash of a name, so the
// same name always gives the same id.

import 'dart:typed_data';

import 'package:hashlib/random.dart';

import '../args.dart';
import '../formats.dart';
import '../snippet.dart';

/// `random`: secure random bytes or a random string, or a seeded sequence.
Map<String, Object?> random(Args a) {
  final length = a.integer('length', 32, min: 1, max: 4096);
  final kind = a.choice('kind', 'bytes');
  final generatorName = a.choice('generator', 'secure');
  final generator = RNG.values.asNameMap()[generatorName] ??
      (throw ToolError('Unknown generator "$generatorName". Choose one of: '
          '${RNG.values.map((r) => r.name).join(', ')}.'));
  final secure = generator == RNG.secure;
  final seed = secure ? null : a.integer('seed', 42, min: 0, max: 0x7FFFFFFF);
  final rng = HashlibRandom(generator, seed: seed);
  final s = Snippet()..use('hashlib/random');
  final source = secure
      ? ''
      : 'final rng = HashlibRandom(RNG.$generatorName, seed: $seed);';
  if (!secure) {
    s.note('Seeded: the same seed gives the same values. Never for secrets.');
    s.add(source);
  }
  final note = secure
      ? null
      : 'RNG.$generatorName is deterministic: anyone with the seed gets the '
          'same values. Use it for tests, never for keys or passwords.';
  if (kind == 'bytes') {
    final format = a.format('format', 'hex');
    final bytes = Uint8List(length);
    rng.fill(bytes.buffer);
    if (secure) {
      s.add('final bytes = randomBytes($length);');
    } else {
      s.use('dart:typed_data');
      s.add('final bytes = Uint8List($length);');
      s.add('rng.fill(bytes.buffer);');
    }
    s.use('convertlib');
    s.add('print(${formatExpr('bytes', format)});');
    return {
      'value': encodeFormat(bytes, format),
      if (note != null) 'note': note,
      'bits': length * 8,
      'dart': '$s',
    };
  }
  final lower = a.flag('lower', fallback: true);
  final upper = a.flag('upper', fallback: true);
  final numeric = a.flag('numeric', fallback: true);
  final symbols = a.flag('symbols');
  if (!lower && !upper && !numeric && !symbols) {
    throw const ToolError('Pick at least one set of characters.');
  }
  final alphabet = (lower ? 26 : 0) +
      (upper ? 26 : 0) +
      (numeric ? 10 : 0) +
      (symbols ? 32 : 0);
  final value = rng.nextString(
    length,
    lower: lower,
    upper: upper,
    numeric: numeric,
    punctuations: symbols,
  );
  final flags = [
    'lower: $lower',
    'upper: $upper',
    'numeric: $numeric',
    if (symbols) 'punctuations: true',
  ].join(', ');
  s.add(secure
      ? 'print(randomString($length, $flags));'
      : 'print(rng.nextString($length, $flags));');
  return {
    'value': value,
    if (note != null) 'note': note,
    // Each character is one of `alphabet`, so it carries log2(alphabet)
    // bits: the strength against guessing.
    'bits': (length * _log2(alphabet)).floor(),
    'dart': '$s',
  };
}

double _log2(int n) {
  var bits = 0.0;
  var x = n.toDouble();
  while (x >= 2) {
    x /= 2;
    bits++;
  }
  // The fraction: log2(x) for 1 <= x < 2, by a few rounds of squaring.
  var frac = 0.5;
  for (var i = 0; i < 20; i++) {
    x *= x;
    if (x >= 2) {
      x /= 2;
      bits += frac;
    }
    frac /= 2;
  }
  return bits;
}

/// `uuid`: UUIDs of version 1, 3, 4, 5, 6, 7 or 8.
Map<String, Object?> uuidOp(Args a) {
  final version = a.integer('version', 4, min: 1, max: 8);
  final count = a.integer('count', 1, min: 1, max: 100);
  final s = Snippet()..use('hashlib/random');
  String one() {
    switch (version) {
      case 1:
        return uuid.v1();
      case 3:
      case 5:
        final ns = _namespace(a.choice('namespace', 'dns'));
        final name = a.str('name');
        if (name.isEmpty) throw const ToolError('Enter a name to hash.');
        return version == 3
            ? uuid.v3(namespace: ns.$2, name: name)
            : uuid.v5(namespace: ns.$2, name: name);
      case 4:
        return uuid.v4();
      case 6:
        return uuid.v6();
      case 7:
        return uuid.v7();
      case 8:
        return uuid.v8();
      default:
        throw ToolError('UUID version $version is not offered here.');
    }
  }

  final deterministic = version == 3 || version == 5;
  if (deterministic) {
    final ns = _namespace(a.choice('namespace', 'dns'));
    s.add('print(uuid.v$version(namespace: ${ns.$1}, '
        'name: ${lit(a.str('name'))}));');
    s.note('The same name always gives the same UUID.');
  } else {
    s.add('print(uuid.v$version());');
  }
  final values = [for (var i = 0; i < (deterministic ? 1 : count); i++) one()];
  return {
    'values': values,
    'about': _about[version],
    'dart': '$s',
  };
}

const _about = {
  1: 'Time and node: the time in 100 ns steps and a random node id.',
  3: 'MD5 of a namespace and a name: the same name gives the same id.',
  4: 'Random: 122 random bits.',
  5: 'SHA-1 of a namespace and a name: the same name gives the same id.',
  6: 'Version 1 reordered so ids sort by time.',
  7: 'Unix time in milliseconds, then random bits: sorts by creation time.',
  8: 'Custom: 122 bits laid out as the application wants.',
};

/// The namespace [id] as (Dart expression, UUID string).
(String, String) _namespace(String id) {
  switch (id) {
    case 'dns':
      return ('Namespace.dns.value', Namespace.dns.value);
    case 'url':
      return ('Namespace.url.value', Namespace.url.value);
    case 'oid':
      return ('Namespace.oid.value', Namespace.oid.value);
    case 'x500':
      return ('Namespace.x500.value', Namespace.x500.value);
    default:
      final ok =
          RegExp(r'^[0-9a-fA-F]{8}-([0-9a-fA-F]{4}-){3}[0-9a-fA-F]{12}$');
      if (!ok.hasMatch(id)) {
        throw const ToolError('The namespace must be dns, url, oid, x500 '
            'or a UUID.');
      }
      return (lit(id.toLowerCase()), id.toLowerCase());
  }
}

// Copyright (c) 2026, Sudipto Chandra
// All rights reserved. Check LICENSE file for details.

// hashlib: password hashing and key derivation.
//
// A password is guessable, so storing even its SHA-256 is unsafe: an
// attacker tries billions of guesses a second. A password hash is made slow
// and memory-hungry on purpose, and salted so equal passwords hash
// differently:
//
// - Argon2 (RFC 9106) is the modern choice; argon2id resists both GPU
//   cracking and side channels. Its encoded string carries the salt and
//   the cost, so verifying needs nothing else.
// - bcrypt is older and still fine at a cost of 10 or more.
// - scrypt (RFC 7914) and PBKDF2 (RFC 8018) derive raw keys from a
//   password, for encryption rather than storage.
// - HKDF (RFC 5869) is different: it turns a key that is already strong
//   (a shared secret, a master key) into several keys, quickly.

import 'dart:typed_data';

import 'package:convertlib/convertlib.dart';
import 'package:hashlib/hashlib.dart';
import 'package:hashlib/random.dart';

import '../args.dart';
import '../formats.dart';
import '../snippet.dart';
import 'hashes.dart';

/// The Argon2 presets of hashlib, by the name of their constant.
const argon2Presets = {
  'owasp': Argon2Security.owasp,
  'owasp2': Argon2Security.owasp2,
  'owasp3': Argon2Security.owasp3,
  'owasp4': Argon2Security.owasp4,
  'owasp5': Argon2Security.owasp5,
  'test': Argon2Security.test,
  'little': Argon2Security.little,
  'moderate': Argon2Security.moderate,
  'good': Argon2Security.good,
  'strong': Argon2Security.strong,
};

/// `argon2Hash`: an Argon2 hash in the PHC string format.
Map<String, Object?> argon2Hash(Args a) {
  final typeName = a.choice('type', 'argon2id');
  final type = switch (typeName) {
    'argon2id' => Argon2Type.argon2id,
    'argon2i' => Argon2Type.argon2i,
    'argon2d' => Argon2Type.argon2d,
    final t => throw ToolError('Unknown Argon2 type "$t".'),
  };
  final presetName = a.opt('preset');
  final preset = presetName == null || presetName.isEmpty
      ? null
      : argon2Presets[presetName] ??
          (throw ToolError('Unknown preset "$presetName". Choose one of: '
              '${argon2Presets.keys.join(', ')}.'));
  final memory = preset?.m ?? a.integer('memory', 19456, min: 8, max: 1 << 20);
  final parallelism = preset?.p ?? a.integer('parallelism', 1, min: 1, max: 16);
  final iterations = preset?.t ?? a.integer('iterations', 2, min: 1, max: 64);
  final length = a.integer('length', 32, min: 4, max: 1024);
  if (memory < 8 * parallelism) {
    throw const ToolError('Memory must be at least 8 KiB per lane.');
  }
  if (memory > 1 << 20) {
    throw const ToolError('This preset needs more memory than the Toolbox '
        'allows (1 GiB).');
  }
  final s = Snippet()..use('hashlib');
  final salt = _salt(a, s);
  final password = _password(a);
  final argon2 = Argon2(
    type: type,
    salt: salt,
    hashLength: length,
    iterations: iterations,
    parallelism: parallelism,
    memorySizeKB: memory,
  );
  final digest = argon2.convert(password);
  argon2.dispose();
  s.add('final password = toUtf8(${lit(a.str('password'))});');
  // The short form when the cost is one of hashlib's presets.
  final named = argon2Presets.entries
      .where((e) =>
          e.value.m == memory &&
          e.value.t == iterations &&
          e.value.p == parallelism)
      .map((e) => e.key)
      .firstOrNull;
  if (named != null && length == 32) {
    s.add('final hash = $typeName(password, salt, '
        'security: Argon2Security.$named);');
  } else {
    s.add('final argon2 = Argon2(');
    s.add('  type: Argon2Type.$typeName,');
    s.add('  salt: salt,');
    s.add('  memorySizeKB: $memory,');
    s.add('  iterations: $iterations,');
    s.add('  parallelism: $parallelism,');
    s.add('  hashLength: $length,');
    s.add(');');
    s.add('final hash = argon2.convert(password);');
  }
  s.add('print(hash.encoded()); // store this string');
  s.gap();
  s.add('print(argon2Verify(hash.encoded(), password)); // true');
  final encoded = digest.encoded();
  return {
    'encoded': encoded,
    'hex': digest.hex(),
    'salt': toHex(salt),
    'parts': _parts(encoded),
    'cost': {
      'memory': memory,
      'iterations': iterations,
      'parallelism': parallelism
    },
    'dart': '$s',
  };
}

/// `argon2Verify`: checks a password against an encoded Argon2 hash.
Map<String, Object?> argon2Check(Args a) {
  final encoded = a.str('encoded').trim();
  final s = Snippet()..use('hashlib');
  s.add('final ok = argon2Verify(');
  s.add('  ${lit(encoded)},');
  s.add('  toUtf8(${lit(a.str('password'))}),');
  s.add('  maxMemoryKB: 1 << 20, // bound the work of a hash from outside');
  s.add(');');
  s.add('print(ok);');
  return {
    'match': argon2Verify(encoded, _password(a), maxMemoryKB: 1 << 20),
    'parts': _parts(encoded),
    'dart': '$s',
  };
}

/// `bcryptHash`: a bcrypt hash with a new random salt.
Map<String, Object?> bcryptHash(Args a) {
  final cost = a.integer('cost', 10, min: 4, max: 16);
  final encoded = bcrypt(_password(a), bcryptSalt(nb: cost));
  final s = Snippet()
    ..use('hashlib')
    ..add('final password = toUtf8(${lit(a.str('password'))});')
    ..add('final hash = bcrypt(password, bcryptSalt(nb: $cost));')
    ..add('print(hash);')
    ..gap()
    ..add('print(bcryptVerify(hash, password)); // true');
  return {'encoded': encoded, 'parts': _parts(encoded), 'dart': '$s'};
}

/// `bcryptVerify`: checks a password against a bcrypt hash.
Map<String, Object?> bcryptCheck(Args a) {
  final encoded = a.str('encoded').trim();
  final s = Snippet()
    ..use('hashlib')
    ..add('final ok = bcryptVerify(')
    ..add('  ${lit(encoded)},')
    ..add('  toUtf8(${lit(a.str('password'))}),')
    ..add('  maxCost: 16, // bound the work of a hash from outside')
    ..add(');')
    ..add('print(ok);');
  return {
    'match': bcryptVerify(encoded, _password(a), maxCost: 16),
    'parts': _parts(encoded),
    'dart': '$s',
  };
}

/// `scrypt`: a key from a password (RFC 7914).
Map<String, Object?> scryptKey(Args a) {
  final n = a.integer('n', 16384, min: 2, max: 1 << 20);
  if (n & (n - 1) != 0) throw const ToolError('N must be a power of two.');
  final r = a.integer('r', 8, min: 1, max: 64);
  final p = a.integer('p', 1, min: 1, max: 16);
  final length = a.integer('length', 32, min: 1, max: 1024);
  final s = Snippet()..use('hashlib');
  final salt = _salt(a, s);
  final key = scrypt(_password(a), salt, N: n, r: r, p: p, dklen: length);
  s.add('final password = toUtf8(${lit(a.str('password'))});');
  s.add('final key = scrypt(password, salt, N: $n, r: $r, p: $p, '
      'dklen: $length);');
  s.add('print(key.hex());');
  return {
    'hex': key.hex(),
    'base64': key.base64(),
    'salt': toHex(salt),
    'memory': 128 * n * r,
    'dart': '$s',
  };
}

/// `pbkdf2`: a key from a password with PBKDF2-HMAC (RFC 8018).
Map<String, Object?> pbkdf2Key(Args a) {
  final id = a.choice('algorithm', 'sha256');
  final h = macHash(id, 'PBKDF2');
  final iterations = a.integer('iterations', 600000, min: 1, max: 10000000);
  final length = a.integer('length', 32, min: 1, max: 1024);
  final s = Snippet()..use('hashlib');
  final salt = _salt(a, s);
  final key = (h.algo as BlockHashBase)
      .pbkdf2(salt, iterations: iterations, keyLength: length)
      .convert(_password(a));
  s.add('final password = toUtf8(${lit(a.str('password'))});');
  s.add('final key = ${h.dart}');
  s.add('    .pbkdf2(salt, iterations: $iterations, keyLength: $length)');
  s.add('    .convert(password);');
  s.add('print(key.hex());');
  return {
    'hex': key.hex(),
    'base64': key.base64(),
    'salt': toHex(salt),
    'dart': '$s',
  };
}

/// `hkdf`: keys from a strong secret (RFC 5869): extract, then expand.
Map<String, Object?> hkdfKey(Args a) {
  final id = a.choice('algorithm', 'sha256');
  final h = macHash(id, 'HKDF');
  final hashBytes = h.algo.convert(const []).bytes.length;
  final length = a.integer('length', hashBytes, min: 1, max: 255 * hashBytes);
  final ikmFormat = a.format('ikmFormat', 'hex');
  final ikm = a.bytes('ikm', 'ikmFormat', fallback: 'hex');
  final salt =
      a.has('salt') ? a.bytes('salt', 'saltFormat', fallback: 'hex') : null;
  final info =
      a.has('info') ? a.bytes('info', 'infoFormat', fallback: 'text') : null;
  final key = (h.algo as BlockHashBase)
      .hkdf(salt: salt, info: info, keyLength: length)
      .convert(ikm);
  final s = Snippet()..use('hashlib');
  s.add('final secret = ${bytesExpr(s, a.str('ikm'), ikmFormat)};');
  final args = [
    if (salt != null)
      'salt: ${bytesExpr(s, a.str('salt'), a.format('saltFormat', 'hex'))}',
    if (info != null)
      'info: ${bytesExpr(s, a.str('info'), a.format('infoFormat', 'text'))}',
    'keyLength: $length',
  ];
  s.add('final key = ${h.dart}.hkdf(');
  for (final x in args) {
    s.add('  $x,');
  }
  s.add(').convert(secret);');
  s.add('print(key.hex());');
  return {'hex': key.hex(), 'base64': key.base64(), 'dart': '$s'};
}

// ---------------------------------------------------------------- helpers

List<int> _password(Args a) => toUtf8(a.str('password'));

/// The salt from `salt` + `saltFormat`, or 16 random bytes when empty. The
/// snippet [s] gets the line that makes it.
Uint8List _salt(Args a, Snippet s) {
  if (!a.has('salt')) {
    s.use('hashlib/random');
    s.add('final salt = randomBytes(16); // new for every password');
    return randomBytes(16);
  }
  final format = a.format('saltFormat', 'text');
  s.add('final salt = ${bytesExpr(s, a.str('salt'), format)};');
  return a.bytes('salt', 'saltFormat');
}

/// The fields of an encoded hash, as convertlib's `fromCrypt` reads them.
Map<String, Object?>? _parts(String encoded) {
  try {
    final d = fromCrypt(encoded);
    return {
      'id': d.id,
      if (d.version != null) 'version': d.version,
      if (d.params != null) 'params': d.params,
      if (d.salt != null) 'salt': d.salt,
      if (d.hash != null) 'hash': d.hash,
    };
  } on FormatException {
    return null;
  }
}

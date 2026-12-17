// Copyright (c) 2026, Sudipto Chandra
// All rights reserved. Check LICENSE file for details.

// hashlib: one-time passwords, the codes of two-factor apps.
//
// HOTP (RFC 4226) is an HMAC of a counter, cut down to a few digits. TOTP
// (RFC 6238) uses the time as the counter: the number of 30-second periods
// since 1970, so a phone and a server that share the secret show the same
// code without talking to each other. The secret travels once, usually as
// an `otpauth://` URI in a QR code, written in Base32.

import 'dart:typed_data';

import 'package:hashlib/hashlib.dart';

import '../args.dart';
import '../formats.dart';
import '../snippet.dart';

/// `totp`: the code for now (or `time`), with the codes either side.
Map<String, Object?> totp(Args a) {
  final secret = _secret(a);
  final (algoName, algo) = _algo(a);
  final period = a.integer('period', 30, min: 1, max: 3600);
  final digits = a.integer('digits', 6, min: 6, max: 8);
  final label = a.opt('label');
  final issuer = a.opt('issuer');
  final generator = TOTP(
    secret,
    algo: algo,
    digits: digits,
    period: Duration(seconds: period),
    label: label == null || label.isEmpty ? null : label,
    issuer: issuer == null || issuer.isEmpty ? null : issuer,
  );
  // `time` (Unix seconds) pins the clock, for tests and for checking a code
  // from another moment.
  final t = a.map['time'];
  final now = t is num
      ? DateTime.fromMillisecondsSinceEpoch((t * 1000).round(), isUtc: true)
      : DateTime.now().toUtc();
  final ms = now.millisecondsSinceEpoch;
  final periodMs = period * 1000;
  final step = Duration(seconds: period);
  final result = {
    'code': generator.valueStringAt(now),
    'previous': generator.valueStringAt(now.subtract(step)),
    'next': generator.valueStringAt(now.add(step)),
    'counter': ms ~/ periodMs,
    'remaining': (periodMs - ms % periodMs) / 1000,
    'period': period,
    'uri': label == null || label.isEmpty ? null : generator.uri,
  };
  generator.dispose();
  final s = Snippet()
    ..use('hashlib')
    ..use('convertlib');
  s.add('final secret = fromBase32(${lit(_secretText(a))});');
  s.add('final totp = TOTP(');
  s.add('  secret,');
  if (algoName != 'sha1') s.add('  algo: $algoName,');
  if (digits != 6) s.add('  digits: $digits,');
  if (period != 30) s.add('  period: Duration(seconds: $period),');
  if (label != null && label.isNotEmpty) s.add('  label: ${lit(label)},');
  if (issuer != null && issuer.isNotEmpty) s.add('  issuer: ${lit(issuer)},');
  s.add(');');
  s.add(t is num
      ? 'print(totp.valueStringAt(DateTime.fromMillisecondsSinceEpoch($ms)));'
      : 'print(totp.valueString()); // the code for now');
  if (label != null && label.isNotEmpty) {
    s.add('print(totp.uri); // put this in a QR code');
  }
  s.add('totp.dispose();');
  return {...result, 'dart': '$s'};
}

/// `hotp`: the code at `counter` and the next few, so a person can find
/// where an out-of-sync token is.
Map<String, Object?> hotp(Args a) {
  final secret = _secret(a);
  final (algoName, algo) = _algo(a);
  final digits = a.integer('digits', 6, min: 6, max: 8);
  final counter = a.integer('counter', 0, min: 0, max: 0x1FFFFFFFFFFFFF);
  final count = a.integer('count', 5, min: 1, max: 20);
  String code(int c) {
    final h =
        HOTP(secret, counter: _counterBytes(c), digits: digits, algo: algo);
    final v = h.valueString();
    h.dispose();
    return v;
  }

  final s = Snippet()
    ..use('hashlib')
    ..use('convertlib');
  s.add('final secret = fromBase32(${lit(_secretText(a))});');
  s.add('final counter = fromNumber($counter, 8, msbFirst: true);');
  s.add('final hotp = HOTP(secret, counter: counter'
      '${algoName == 'sha1' ? '' : ', algo: $algoName'}'
      '${digits == 6 ? '' : ', digits: $digits'});');
  s.add('print(hotp.valueString());');
  s.add('hotp.dispose();');
  return {
    'codes': [
      for (var i = 0; i < count; i++)
        {'counter': counter + i, 'code': code(counter + i)},
    ],
    'dart': '$s',
  };
}

/// [c] as 8 big-endian bytes, without 64-bit integer operations (exact on
/// the web up to 2^53).
Uint8List _counterBytes(int c) {
  final out = Uint8List(8);
  var v = c;
  for (var i = 7; i >= 0; i--) {
    out[i] = v % 256;
    v = v ~/ 256;
  }
  return out;
}

String _secretText(Args a) =>
    a.str('secret').replaceAll(RegExp(r'[\s-]'), '').toUpperCase();

Uint8List _secret(Args a) {
  final text = _secretText(a);
  if (text.isEmpty) throw const ToolError('Enter the shared secret (Base32).');
  return decodeFormat(text, 'base32');
}

(String, BlockHashBase) _algo(Args a) =>
    switch (a.choice('algorithm', 'sha1')) {
      'sha1' => ('sha1', sha1),
      'sha256' => ('sha256', sha256),
      'sha512' => ('sha512', sha512),
      final t => throw ToolError('Unknown algorithm "$t".'),
    };

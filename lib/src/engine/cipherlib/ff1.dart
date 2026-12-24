// Copyright (c) 2026, Sudipto Chandra
// All rights reserved. Check LICENSE file for details.

// cipherlib: format-preserving encryption with AES-FF1 (NIST SP 800-38G).
//
// FF1 encrypts a string over an alphabet into another string of the same
// length over the same alphabet: 16 digits become 16 other digits, so the
// result still fits a card number field. The tweak is public data that goes
// with the value, such as the digits left in the clear: equal values under
// different tweaks encrypt differently.
//
// There is no tag, so a change goes unnoticed, and equal values under one
// tweak give equal results. A short value could be found by trying them
// all, so FF1 asks for at least a million possible ones: 6 digits, or 4
// characters of base 36.

import 'package:cipherlib/cipherlib.dart';

import '../args.dart';
import '../formats.dart';
import '../snippet.dart';
import 'keys.dart';

const _digits = '0123456789';

/// `ff1`: encrypts text into text of the same length and alphabet.
Map<String, Object?> ff1(Args a) {
  final decrypt = a.choice('direction', 'encrypt') == 'decrypt';
  final key = keyBytes(a, 'key', 'key', const [16, 24, 32]);
  final alphabet = a.choice('alphabet', _digits);
  final input = a.str('input').trim();
  if (input.isEmpty) throw const ToolError('Enter the text.');
  final tweaked = (a.opt('tweak') ?? '').isNotEmpty;
  final tweak = tweaked ? a.bytes('tweak', 'tweakFormat') : null;

  final aes = AES(key);
  final String output;
  final int radix;
  try {
    final AESFF1 cipher;
    try {
      cipher = aes.ff1(alphabet: alphabet);
    } on ArgumentError catch (e) {
      throw ToolError('The alphabet does not work: ${e.message}.');
    }
    radix = cipher.radix;
    for (var i = 0; i < input.length; i++) {
      if (!alphabet.contains(input[i])) {
        throw ToolError('Character ${i + 1} of the text is not in the '
            'alphabet. FF1 keeps the alphabet, so take out separators such '
            'as spaces and dashes first.');
      }
    }
    if (input.length < cipher.minLength || input.length > cipher.maxLength) {
      throw ToolError('With an alphabet of $radix characters, the text must '
          'be ${cipher.minLength} to ${cipher.maxLength} characters. This '
          'one is ${input.length}. A shorter one has under a million '
          'possible values, too few to hide.');
    }
    output = decrypt
        ? cipher.decryptString(input, tweak: tweak)
        : cipher.encryptString(input, tweak: tweak);
  } finally {
    aes.dispose();
  }

  final s = Snippet()..use('cipherlib');
  s.add('final aes = AES(${keyExpr(s, a, 'key', 'key.hex')});');
  s.add('final ff1 = aes.ff1('
      '${alphabet == _digits ? '' : 'alphabet: ${lit(alphabet)}'});');
  if (tweaked) {
    s.add('final tweak = '
        '${bytesExpr(s, a.str('tweak'), a.format('tweakFormat', 'text'))};');
  }
  s.add('final output = ff1.${decrypt ? 'decryptString' : 'encryptString'}'
      '(${lit(input)}${tweaked ? ', tweak: tweak' : ''});');
  s.add('print(output);');
  s.add('aes.dispose(); // zeroes the key schedule');
  return {
    'name': 'AES-FF1',
    'value': output,
    'radix': radix,
    'dart': '$s',
  };
}

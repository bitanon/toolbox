// Copyright (c) 2026, Sudipto Chandra
// All rights reserved. Check LICENSE file for details.

// cipherlib: block ciphers and their modes.
//
// A block cipher (AES, Twofish: 16-byte blocks; Blowfish: 8) encrypts one
// block under a key. A mode turns it into a cipher for messages of any
// length, and the mode decides what leaks:
//
// - ECB encrypts each block alone, so equal blocks give equal ciphertext
//   (the "ECB penguin"). Shown here to learn from, not to use.
// - CBC, PCBC and IGE chain each block into the next and need padding to a
//   whole block (PKCS#7 by default).
// - CTR, CFB and OFB turn the block cipher into a stream cipher: no
//   padding, and the IV must never repeat under one key.
// - XTS is for disk sectors: the tweak (sector number) makes each sector
//   encrypt differently, and the output is as long as the input.
//
// None of these modes has a tag: a change to the ciphertext goes
// unnoticed. For messages, use an AEAD.

import 'dart:typed_data';

import 'package:cipherlib/cipherlib.dart';
import 'package:convertlib/convertlib.dart';
import 'package:hashlib/random.dart';

import '../args.dart';
import '../formats.dart';
import '../snippet.dart';

/// The modes of each cipher.
const blockModes = {
  'aes': ['cbc', 'ctr', 'ecb', 'cfb', 'cfb8', 'ofb', 'pcbc', 'ige', 'xts'],
  'blowfish': ['cbc', 'ctr', 'ecb'],
  'twofish': ['cbc', 'ctr', 'ecb'],
};

/// Every mode name `blockCipher` takes.
const allBlockModes = [
  'cbc', 'ctr', 'ecb', 'cfb', 'cfb8', 'ofb', 'pcbc', 'ige', 'xts', //
];

const _paddings = {
  'pkcs7': (Padding.pkcs7, 'Padding.pkcs7'),
  'ansi': (Padding.ansi, 'Padding.ansi'),
  'byte': (Padding.byte, 'Padding.byte'),
  'zero': (Padding.zero, 'Padding.zero'),
  'none': (Padding.none, 'Padding.none'),
};

/// Paddings `blockCipher` takes.
List<String> get paddingNames => _paddings.keys.toList();

/// Display names of the block modes.
const blockModeNames = {
  'cbc': 'CBC',
  'ctr': 'CTR',
  'ecb': 'ECB',
  'cfb': 'CFB (128-bit)',
  'cfb8': 'CFB8',
  'ofb': 'OFB',
  'pcbc': 'PCBC',
  'ige': 'IGE',
  'xts': 'XTS (disk encryption)',
};

/// Display names of the paddings.
const paddingLabels = {
  'pkcs7': 'PKCS#7',
  'ansi': 'ANSI X9.23',
  'byte': 'ISO/IEC 7816-4',
  'zero': 'Zero bytes',
  'none': 'None',
};

/// The ciphers of `blockCipher`: id -> (name, block size in bytes).
const blockCiphers = {
  'aes': ('AES', 16),
  'twofish': ('Twofish', 16),
  'blowfish': ('Blowfish', 8),
};

typedef _Run = Uint8List Function(List<int> data, List<int> iv);

/// `blockCipher` (and `aes`): a block cipher in one of its modes.
Map<String, Object?> blockCipher(Args a) {
  final cipher = a.choice('cipher', 'aes');
  final title = blockCiphers[cipher]?.$1 ??
      (throw ToolError('Unknown cipher "$cipher". Choose aes, blowfish or '
          'twofish.'));
  final mode = a.choice('mode', 'cbc');
  if (mode == 'ccm' || mode == 'gcm' || mode == 'gcm-siv') {
    throw ToolError('AES-${mode.toUpperCase()} is authenticated encryption: '
        'use the AEAD tool (aeadEncrypt, algorithm aes-$mode).');
  }
  if (!blockModes[cipher]!.contains(mode)) {
    throw ToolError('$title has no "$mode" mode. Choose one of: '
        '${blockModes[cipher]!.join(', ')}.');
  }
  final decrypt = a.choice('direction', 'encrypt') == 'decrypt';
  final key = a.bytes('key', 'keyFormat', fallback: 'hex');
  _checkKey(cipher, mode, key);
  final block = cipher == 'blowfish' ? 8 : 16;
  final padded = const {'ecb', 'cbc', 'pcbc', 'ige'}.contains(mode);
  final paddingName = a.choice('padding', 'pkcs7');
  final padding = _paddings[paddingName] ??
      (throw ToolError('Unknown padding "$paddingName".'));
  final ivSize = switch (mode) {
    'ecb' => 0,
    'ige' => 2 * block,
    _ => block,
  };
  final ivWord = mode == 'xts' ? 'tweak' : 'IV';

  // The IV: given, or new and random when encrypting.
  final ivGiven = a.has('iv');
  Uint8List iv;
  if (ivSize == 0) {
    iv = Uint8List(0);
  } else if (!ivGiven) {
    if (decrypt) throw ToolError('Enter the $ivWord used to encrypt.');
    iv = randomBytes(ivSize);
  } else {
    iv = a.bytes('iv', 'ivFormat', fallback: 'hex');
    final ok = mode == 'ige'
        ? iv.length == 2 * block || iv.length == block
        : iv.length == block;
    if (!ok) {
      throw ToolError(
          'The $ivWord must be ${ivSize == 32 && mode == 'ige' ? '32 bytes (16 is also accepted)' : '$block bytes (${block * 2} hex digits)'}. '
          'This one is ${iv.length} bytes.');
    }
  }

  final inputFormat = a.format('inputFormat', decrypt ? 'hex' : 'text');
  final input =
      a.bytes('input', 'inputFormat', fallback: decrypt ? 'hex' : 'text');
  if (mode == 'xts' && input.length < 16) {
    throw const ToolError('XTS needs at least 16 bytes of data.');
  }

  final p = padding.$1;
  final dispose = <void Function()>[];
  final _Run run;
  switch (cipher) {
    case 'aes':
      if (mode == 'xts') {
        final xts = AES.xts(key);
        dispose.add(xts.dispose);
        run = decrypt
            ? (d, t) => xts.decrypt(d, tweak: t)
            : (d, t) => xts.encrypt(d, tweak: t);
        break;
      }
      final aes = AES(key);
      dispose.add(aes.dispose);
      run = switch (mode) {
        'ecb' => _ecb(
            aes.ecb(padding: p).encrypt, aes.ecb(padding: p).decrypt, decrypt),
        'cbc' => _iv(
            aes.cbc(padding: p).encrypt, aes.cbc(padding: p).decrypt, decrypt),
        'pcbc' => _iv(aes.pcbc(padding: p).encrypt,
            aes.pcbc(padding: p).decrypt, decrypt),
        'ige' => _iv(
            aes.ige(padding: p).encrypt, aes.ige(padding: p).decrypt, decrypt),
        'ctr' => _iv(aes.ctr().encrypt, aes.ctr().decrypt, decrypt),
        'cfb' => _iv(aes.cfb().encrypt, aes.cfb().decrypt, decrypt),
        'cfb8' => _iv(aes.cfb8().encrypt, aes.cfb8().decrypt, decrypt),
        _ => _iv(aes.ofb().encrypt, aes.ofb().decrypt, decrypt),
      };
    case 'blowfish':
      final bf = Blowfish(key);
      dispose.add(bf.dispose);
      run = switch (mode) {
        'ecb' =>
          _ecb(bf.ecb(padding: p).encrypt, bf.ecb(padding: p).decrypt, decrypt),
        'cbc' =>
          _iv(bf.cbc(padding: p).encrypt, bf.cbc(padding: p).decrypt, decrypt),
        _ => _iv(bf.ctr().encrypt, bf.ctr().decrypt, decrypt),
      };
    default:
      final tf = Twofish(key);
      dispose.add(tf.dispose);
      run = switch (mode) {
        'ecb' =>
          _ecb(tf.ecb(padding: p).encrypt, tf.ecb(padding: p).decrypt, decrypt),
        'cbc' =>
          _iv(tf.cbc(padding: p).encrypt, tf.cbc(padding: p).decrypt, decrypt),
        _ => _iv(tf.ctr().encrypt, tf.ctr().decrypt, decrypt),
      };
  }

  Uint8List output;
  try {
    output = run(input, iv);
  } on StateError catch (e) {
    throw ToolError(_message(e.message, mode, decrypt, block));
  } on ArgumentError catch (e) {
    throw ToolError(_message('${e.message}', mode, decrypt, block));
  } finally {
    for (final d in dispose) {
      d();
    }
  }

  // The same, in Dart.
  final s = Snippet()..use('cipherlib');
  s.add('final key = fromHex(${lit(toHex(key))});');
  final object = cipher == 'aes' ? 'aes' : (cipher == 'blowfish' ? 'bf' : 'tf');
  final paddingArg =
      padded && paddingName != 'pkcs7' ? 'padding: ${padding.$2}' : '';
  if (mode == 'xts') {
    s.add('final xts = AES.xts(key); // two AES keys, joined');
  } else {
    s.add('final $object = $title(key);');
    s.add('final $mode = $object.$mode($paddingArg);');
  }
  final verb = decrypt ? 'decrypt' : 'encrypt';
  s.add('final input = ${bytesExpr(s, a.str('input'), inputFormat)};');
  if (ivSize > 0) {
    if (ivGiven || decrypt) {
      s.add('final iv = fromHex(${lit(toHex(iv))});');
    } else {
      s.use('cipherlib/random');
      s.add('final iv = randomBytes($ivSize); // new for every message');
    }
  }
  final ivArg = switch (mode) {
    'ecb' => '',
    'xts' => ', tweak: iv',
    _ => ', iv: iv',
  };
  final out = a.format('outputFormat', 'hex');
  s.add('final output = ${mode == 'xts' ? 'xts' : mode}.$verb(input$ivArg);');
  s.add('print(${formatExpr('output', out)});');
  s.add(
      '${mode == 'xts' ? 'xts' : object}.dispose(); // zeroes the key schedule');

  final result = <String, Object?>{
    'name': '$title-${key.length * 8}/${mode.toUpperCase()}'
        '${padded ? '/${paddingName.toUpperCase()}' : ''}',
    'value': encodeFormat(output, out),
    'bytes': output.length,
    if (ivSize > 0) 'iv': toHex(iv),
    if (mode == 'ecb')
      'note': 'ECB encrypts equal blocks to equal ciphertext, so patterns '
          'show through. Use it only to learn or to match old data.',
    'dart': '$s',
  };
  if (decrypt) result['text'] = utf8OrNull(output);
  return result;
}

_Run _ecb(Uint8List Function(List<int>) enc, Uint8List Function(List<int>) dec,
        bool decrypt) =>
    decrypt ? (d, _) => dec(d) : (d, _) => enc(d);

_Run _iv(
  Uint8List Function(List<int>, {required List<int> iv}) enc,
  Uint8List Function(List<int>, {required List<int> iv}) dec,
  bool decrypt,
) =>
    decrypt ? (d, iv) => dec(d, iv: iv) : (d, iv) => enc(d, iv: iv);

void _checkKey(String cipher, String mode, List<int> key) {
  final n = key.length;
  final String? want = switch ((cipher, mode)) {
    ('aes', 'xts') => n == 32 || n == 64
        ? null
        : 'An XTS key is two AES keys joined: 32 or 64 bytes '
            '(64 or 128 hex digits), with different halves',
    ('blowfish', _) =>
      n >= 4 && n <= 56 ? null : 'A Blowfish key is 4 to 56 bytes',
    _ => const [16, 24, 32].contains(n)
        ? null
        : 'An ${cipher == 'aes' ? 'AES' : 'Twofish'} key must be 16, 24 or '
            '32 bytes (32, 48 or 64 hex digits)',
  };
  if (want != null) throw ToolError('$want. This one is $n bytes.');
}

String _message(String message, String mode, bool decrypt, int block) {
  final lower = message.toLowerCase();
  if (lower.contains('pad') ||
      lower.contains('block') ||
      lower.contains('multiple') ||
      lower.contains('size') ||
      lower.contains('length')) {
    return decrypt
        ? 'The data could not be decrypted with this key, IV and padding. '
            'Check them, and that the input is the whole ciphertext.'
        : 'Without padding, ${mode.toUpperCase()} needs the data to be a '
            'multiple of $block bytes.';
  }
  return message;
}

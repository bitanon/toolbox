// Copyright (c) 2026, Sudipto Chandra
// All rights reserved. Check LICENSE file for details.

// cipherlib: authenticated encryption (AEAD).
//
// Encryption alone hides a message but does not stop anyone from changing
// it. An AEAD also computes a tag over the ciphertext and any associated
// data (AAD: headers, ids, anything sent in the clear), and decryption
// checks the tag before it returns a single byte. Each message needs a
// nonce that is never reused with the same key:
//
// - XChaCha20-Poly1305: a 24-byte nonce, safe to pick at random for any
//   number of messages. The one to start with.
// - ChaCha20-Poly1305 (RFC 8439) and AES-GCM (NIST SP 800-38D): 12-byte
//   nonces, random for up to about 2^32 messages per key.
// - AES-GCM-SIV (RFC 8452): a repeated nonce only reveals whether two
//   messages were the same.
// - AES-CCM (RFC 3610): AES in counter mode with a CBC-MAC.
// - XSalsa20-Poly1305: NaCl's secretbox, tag first, no AAD.
//
// `seal` in cipherlib puts the nonce in front of what `encrypt` returns;
// the Toolbox shows that same layout as `sealed`.

import 'dart:typed_data';

import 'package:cipherlib/cipherlib.dart';
import 'package:convertlib/convertlib.dart';
import 'package:hashlib/random.dart';

import '../args.dart';
import '../formats.dart';
import '../snippet.dart';

/// One AEAD the Toolbox offers.
typedef AeadAlgorithm = ({
  String name,
  List<int> keySizes,
  bool aad,
  bool tagFirst,
  String dart,
  (AEAD, void Function()) Function(
      List<int> key, int nonceSize, int tagSize) make,
});

/// Every AEAD, by id. Order is display order.
final Map<String, AeadAlgorithm> aeadAlgorithms = {
  'xchacha20-poly1305': (
    name: 'XChaCha20-Poly1305',
    keySizes: const [32],
    aad: true,
    tagFirst: false,
    dart: 'XChaCha20Poly1305(key)',
    make: (k, _, __) {
      final c = XChaCha20Poly1305(k);
      return (c, c.dispose);
    },
  ),
  'chacha20-poly1305': (
    name: 'ChaCha20-Poly1305',
    keySizes: const [32],
    aad: true,
    tagFirst: false,
    dart: 'ChaCha20Poly1305(key)',
    make: (k, _, __) {
      final c = ChaCha20Poly1305(k);
      return (c, c.dispose);
    },
  ),
  'aes-gcm': (
    name: 'AES-GCM',
    keySizes: const [16, 24, 32],
    aad: true,
    tagFirst: false,
    dart: 'aes.gcm()',
    make: (k, n, t) {
      final aes = AES(k);
      return (aes.gcm(nonceSize: n, tagSize: t), aes.dispose);
    },
  ),
  'aes-gcm-siv': (
    name: 'AES-GCM-SIV',
    keySizes: const [16, 32],
    aad: true,
    tagFirst: false,
    dart: 'aes.gcmSiv()',
    make: (k, _, __) {
      final aes = AES(k);
      return (aes.gcmSiv(), aes.dispose);
    },
  ),
  'aes-ccm': (
    name: 'AES-CCM',
    keySizes: const [16, 24, 32],
    aad: true,
    tagFirst: false,
    dart: 'aes.ccm()',
    make: (k, n, t) {
      final aes = AES(k);
      return (aes.ccm(nonceSize: n, tagSize: t), aes.dispose);
    },
  ),
  'xsalsa20-poly1305': (
    name: 'XSalsa20-Poly1305 (secretbox)',
    keySizes: const [32],
    aad: false,
    tagFirst: true,
    dart: 'XSalsa20Poly1305(key)',
    make: (k, _, __) {
      final c = XSalsa20Poly1305(k);
      return (c, c.dispose);
    },
  ),
};

const authFailed = 'Authentication failed: the key, nonce, associated data, '
    'ciphertext or tag is wrong. Nothing was decrypted.';

/// `aeadEncrypt`: encrypts and tags a message.
Map<String, Object?> aeadEncrypt(Args a) {
  final (id, alg) = _algorithm(a);
  final key = _key(a, alg);
  final (nonceSize, tagSize) = _sizes(a, id);
  final (aead, dispose) = alg.make(key, nonceSize, tagSize);
  try {
    final s = _start(a, alg);
    final nonceGiven = a.has('nonce');
    final nonce =
        nonceGiven ? _nonce(a, aead.nonceSize) : randomBytes(aead.nonceSize);
    final aad = _aad(a, alg);
    final format = a.format('plaintextFormat', 'text');
    final plain = a.bytes('plaintext', 'plaintextFormat');
    final out = aead.encryptDetached(plain, nonce: nonce, aad: aad);
    final sealed = Uint8List.fromList([
      ...nonce,
      if (alg.tagFirst) ...out.tag,
      ...out.cipherText,
      if (!alg.tagFirst) ...out.tag,
    ]);
    s.add('final message = ${bytesExpr(s, a.str('plaintext'), format)};');
    if (aad != null) {
      s.add(
          'final aad = ${bytesExpr(s, a.str('aad'), a.format('aadFormat', 'text'))};');
    }
    final aadArg = aad == null ? '' : ', aad: aad';
    if (nonceGiven) {
      s.add('final nonce = fromHex(${lit(toHex(nonce))});');
      s.add('final out = aead.encryptDetached(message, nonce: nonce$aadArg);');
      s.add('print(toHex(out.cipherText));');
      s.add('print(toHex(out.tag));');
      s.gap();
      s.add('final back = aead.decrypt(out.cipherText, nonce: nonce, '
          'tag: out.tag$aadArg); // throws if changed');
      s.add('print(${format == 'text' ? 'fromUtf8(back)' : 'toHex(back)'});');
    } else {
      s.note('seal picks a new random nonce and puts it in front');
      s.add('final sealed = aead.seal(message$aadArg);');
      s.add('print(toBase64(sealed));');
      s.gap();
      s.add('final back = aead.open(sealed$aadArg); // throws if changed');
      s.add('print(${format == 'text' ? 'fromUtf8(back)' : 'toHex(back)'});');
    }
    s.add(alg.dart.startsWith('aes.')
        ? 'aes.dispose(); // zeroes the key schedule'
        : 'aead.dispose(); // zeroes the key');
    return {
      'name': alg.name,
      'ciphertext': toHex(out.cipherText),
      'tag': toHex(out.tag),
      'nonce': toHex(nonce),
      'sealed': toBase64(sealed),
      'combined': toBase64(sealed),
      'layout': [
        {'part': 'nonce', 'bytes': nonce.length},
        if (alg.tagFirst) {'part': 'tag', 'bytes': out.tag.length},
        {'part': 'ciphertext', 'bytes': out.cipherText.length},
        if (!alg.tagFirst) {'part': 'tag', 'bytes': out.tag.length},
      ],
      'dart': '$s',
    };
  } finally {
    dispose();
  }
}

/// `aeadDecrypt`: checks the tag, then decrypts. Takes the parts
/// (`ciphertext`, `tag`, `nonce`) or the `sealed` box of [aeadEncrypt].
Map<String, Object?> aeadDecrypt(Args a) {
  final (id, alg) = _algorithm(a);
  final key = _key(a, alg);
  final (nonceSize, tagSize) = _sizes(a, id);
  final (aead, dispose) = alg.make(key, nonceSize, tagSize);
  try {
    final s = _start(a, alg);
    final aad = _aad(a, alg);
    final aadArg = aad == null ? '' : ', aad: aad';
    if (aad != null) {
      s.add(
          'final aad = ${bytesExpr(s, a.str('aad'), a.format('aadFormat', 'text'))};');
    }
    final Uint8List plain;
    if (a.has('sealed')) {
      final format = a.format('sealedFormat', 'base64');
      final box = a.bytes('sealed', 'sealedFormat', fallback: 'base64');
      s.add('final sealed = ${bytesExpr(s, a.str('sealed'), format)};');
      s.add('final message = aead.open(sealed$aadArg);');
      plain = _check(() => aead.open(box, aad: aad));
    } else {
      if (!a.has('nonce')) {
        throw const ToolError('Enter the nonce used to encrypt.');
      }
      final nonce = _nonce(a, aead.nonceSize);
      final cipher = a.bytes('ciphertext', 'ciphertextFormat', fallback: 'hex');
      final tag = a.bytes('tag', 'tagFormat', fallback: 'hex');
      if (tag.length != aead.tagSize) {
        throw ToolError('The tag must be ${aead.tagSize} bytes. '
            'This one is ${tag.length} bytes.');
      }
      s.add('final message = aead.decrypt(');
      s.add('  fromHex(${lit(toHex(cipher))}),');
      s.add('  nonce: fromHex(${lit(toHex(nonce))}),');
      s.add('  tag: fromHex(${lit(toHex(tag))}),');
      if (aad != null) s.add('  aad: aad,');
      s.add(');');
      plain =
          _check(() => aead.decrypt(cipher, nonce: nonce, aad: aad, tag: tag));
    }
    s.add('print(fromUtf8(message));');
    s.add(alg.dart.startsWith('aes.')
        ? 'aes.dispose(); // zeroes the key schedule'
        : 'aead.dispose(); // zeroes the key');
    return {
      'name': alg.name,
      'text': utf8OrNull(plain),
      'hex': toHex(plain),
      'dart': '$s',
    };
  } finally {
    dispose();
  }
}

/// The nonce and tag sizes: AES-GCM and AES-CCM take the nonce's length
/// and a `tagSize`; the others have fixed sizes.
(int, int) _sizes(Args a, String id) {
  if (id != 'aes-gcm' && id != 'aes-ccm') return (12, 16);
  final tag = a.integer('tagSize', 16, min: 4, max: 16);
  final nonce = a.has('nonce')
      ? a.bytes('nonce', 'nonceFormat', fallback: 'hex').length
      : 12;
  return (nonce, tag);
}

Uint8List _check(Uint8List Function() f) {
  try {
    return f();
  } on AuthenticationException {
    throw const ToolError(authFailed);
  }
}

(String, AeadAlgorithm) _algorithm(Args a) {
  final id = a.choice('algorithm', 'aes-gcm');
  final alg = aeadAlgorithms[id] ??
      (throw ToolError('Unknown algorithm "$id". Choose one of: '
          '${aeadAlgorithms.keys.join(', ')}.'));
  return (id, alg);
}

Snippet _start(Args a, AeadAlgorithm alg) {
  final s = Snippet()..use('cipherlib');
  s.add('final key = fromHex(${lit(toHex(_key(a, alg)))});');
  final aes = alg.dart.startsWith('aes.');
  if (aes) s.add('final aes = AES(key);');
  var make = alg.dart;
  final (nonce, tag) = _sizes(a, _algorithm(a).$1);
  if (make == 'aes.gcm()' || make == 'aes.ccm()') {
    final args = [
      if (nonce != 12) 'nonceSize: $nonce',
      if (tag != 16) 'tagSize: $tag',
    ];
    make = make.replaceFirst('()', '(${args.join(', ')})');
  }
  s.add('final aead = $make;');
  return s;
}

Uint8List _key(Args a, AeadAlgorithm alg) {
  final key = a.bytes('key', 'keyFormat', fallback: 'hex');
  if (!alg.keySizes.contains(key.length)) {
    final sizes = alg.keySizes;
    final want = sizes.length == 1
        ? '${sizes.single} bytes (${sizes.single * 2} hex digits)'
        : '${sizes.sublist(0, sizes.length - 1).join(', ')} or ${sizes.last} '
            'bytes';
    throw ToolError('The ${alg.name} key must be $want. '
        'This one is ${key.length} bytes.');
  }
  return key;
}

Uint8List _nonce(Args a, int size) {
  final nonce = a.bytes('nonce', 'nonceFormat', fallback: 'hex');
  if (nonce.length != size) {
    throw ToolError('The nonce must be $size bytes (${size * 2} hex digits). '
        'This one is ${nonce.length} bytes.');
  }
  return nonce;
}

List<int>? _aad(Args a, AeadAlgorithm alg) {
  if ((a.opt('aad') ?? '').isEmpty) return null;
  if (!alg.aad) {
    throw ToolError('${alg.name} takes no associated data.');
  }
  return a.bytes('aad', 'aadFormat');
}

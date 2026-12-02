// Copyright (c) 2026, Sudipto Chandra
// All rights reserved. Check LICENSE file for details.

// The Bitanon Toolbox engine: every tool on bitanon.dev/toolbox is one call
// to [run], with plain JSON in and out, so the web page (and later a CLI or
// an MCP server) can drive it without knowing any Dart types.
//
// The engine only parses inputs, calls convertlib, hashlib or cipherlib, and
// formats the outputs. All cryptography lives in those libraries.

import 'dart:convert' show jsonDecode, jsonEncode;
import 'dart:typed_data';

import 'package:cipherlib/cipherlib.dart';
import 'package:convertlib/convertlib.dart';
import 'package:hashlib/hashlib.dart';
import 'package:hashlib/random.dart';

/// A mistake in the input that the user can fix. Its message is shown as is.
class ToolError implements Exception {
  final String message;
  const ToolError(this.message);
  @override
  String toString() => message;
}

/// Runs [op] with JSON-encoded [args] and returns a JSON object:
/// `{"ok": true, ...result}` or `{"ok": false, "error": "..."}`.
String runJson(String op, String args) {
  Map<String, Object?> result;
  try {
    final decoded = args.isEmpty ? const <String, Object?>{} : jsonDecode(args);
    if (decoded is! Map<String, Object?>) {
      throw const ToolError('Arguments must be a JSON object.');
    }
    result = {'ok': true, ...run(op, decoded)};
  } on ToolError catch (e) {
    result = {'ok': false, 'error': e.message};
  } on FormatException catch (e) {
    result = {'ok': false, 'error': _formatMessage(e)};
  } on ArgumentError catch (e) {
    result = {'ok': false, 'error': _argumentMessage(e)};
  } on StateError catch (e) {
    result = {'ok': false, 'error': e.message};
  } catch (e) {
    result = {'ok': false, 'error': 'Something went wrong: $e'};
  }
  return jsonEncode(result);
}

/// Runs one tool operation. Throws [ToolError] for bad input.
Map<String, Object?> run(String op, Map<String, Object?> a) {
  switch (op) {
    case 'hash':
      return _hash(a);
    case 'hmac':
      return _hmac(a);
    case 'convert':
      return _convert(a);
    case 'argon2Hash':
      return _argon2Hash(a);
    case 'argon2Verify':
      return {'match': argon2Verify(_str(a, 'encoded').trim(), _password(a))};
    case 'bcryptHash':
      return _bcryptHash(a);
    case 'bcryptVerify':
      return {'match': bcryptVerify(_str(a, 'encoded').trim(), _password(a))};
    case 'scrypt':
      return _scrypt(a);
    case 'pbkdf2':
      return _pbkdf2(a);
    case 'aeadEncrypt':
      return _aeadEncrypt(a);
    case 'aeadDecrypt':
      return _aeadDecrypt(a);
    case 'random':
      return _random(a);
    case 'uuid':
      return _uuid(a);
    case 'totp':
      return _totp(a);
    case 'mlkem':
      return _mlkem(a);
    default:
      throw ToolError('Unknown operation "$op".');
  }
}

// ---------------------------------------------------------------- hashing

/// Every digest the Toolbox offers, by id. Order is display order.
final Map<String, ({String name, HashBase algo})> hashAlgorithms = {
  'sha256': (name: 'SHA-256', algo: sha256),
  'sha512': (name: 'SHA-512', algo: sha512),
  'sha384': (name: 'SHA-384', algo: sha384),
  'sha224': (name: 'SHA-224', algo: sha224),
  'sha512-256': (name: 'SHA-512/256', algo: sha512t256),
  'sha512-224': (name: 'SHA-512/224', algo: sha512t224),
  'sha3-256': (name: 'SHA3-256', algo: sha3_256),
  'sha3-512': (name: 'SHA3-512', algo: sha3_512),
  'sha3-384': (name: 'SHA3-384', algo: sha3_384),
  'sha3-224': (name: 'SHA3-224', algo: sha3_224),
  'shake128': (name: 'SHAKE128 (256 bits)', algo: shake128_256),
  'shake256': (name: 'SHAKE256 (512 bits)', algo: shake256_512),
  'keccak256': (name: 'Keccak-256', algo: keccak256),
  'keccak512': (name: 'Keccak-512', algo: keccak512),
  'blake2b512': (name: 'BLAKE2b-512', algo: blake2b512),
  'blake2b256': (name: 'BLAKE2b-256', algo: blake2b256),
  'blake2s256': (name: 'BLAKE2s-256', algo: blake2s256),
  'ripemd160': (name: 'RIPEMD-160', algo: ripemd160),
  'sm3': (name: 'SM3', algo: sm3),
  'sha1': (name: 'SHA-1', algo: sha1),
  'md5': (name: 'MD5', algo: md5),
  'md4': (name: 'MD4', algo: md4),
  // Checksums and fast non-cryptographic hashes
  'crc16': (name: 'CRC-16', algo: crc16),
  'crc32': (name: 'CRC-32', algo: crc32),
  'crc64': (name: 'CRC-64', algo: crc64),
  'adler32': (name: 'Adler-32', algo: adler32),
  'xxh32': (name: 'XXH32', algo: xxh32),
  'xxh64': (name: 'XXH64', algo: xxh64),
  'xxh3': (name: 'XXH3-64', algo: xxh3),
  'xxh128': (name: 'XXH3-128', algo: xxh128),
};

Map<String, Object?> _hash(Map<String, Object?> a) {
  final input = _bytes(a, 'input', 'inputFormat');
  final ids = _list(a, 'algorithms') ?? hashAlgorithms.keys.toList();
  final format = _opt(a, 'outputFormat') ?? 'hex';
  return {
    'bytes': input.length,
    'results': [
      for (final id in ids)
        () {
          final entry = hashAlgorithms[id] ??
              (throw ToolError('Unknown hash algorithm "$id".'));
          try {
            return {
              'id': id,
              'name': entry.name,
              'value': _encode(entry.algo.convert(input).bytes, format),
            };
          } on UnimplementedError {
            // Some 64-bit hashes have no JavaScript build yet.
            return {
              'id': id,
              'name': entry.name,
              'value': null,
              'note': 'Not available in the browser yet.',
            };
          }
        }(),
    ],
  };
}

Map<String, Object?> _hmac(Map<String, Object?> a) {
  final id = _str(a, 'algorithm');
  final entry = hashAlgorithms[id];
  final algo = entry?.algo;
  if (algo is! BlockHashBase || id.startsWith('shake') || _isChecksum(id)) {
    throw ToolError('HMAC is not available for "$id".');
  }
  final key = _bytes(a, 'key', 'keyFormat');
  final message = _bytes(a, 'message', 'messageFormat');
  final mac = HMAC(algo).by(key).convert(message);
  return {
    'name': 'HMAC-${entry!.name}',
    'value': _encode(mac.bytes, _opt(a, 'outputFormat') ?? 'hex'),
  };
}

bool _isChecksum(String id) =>
    id.startsWith('crc') || id.startsWith('xxh') || id == 'adler32';

// ---------------------------------------------------------------- codecs

/// Converts between any two byte formats, e.g. text -> base64, hex -> base58.
Map<String, Object?> _convert(Map<String, Object?> a) {
  final from = _str(a, 'from');
  final to = _str(a, 'to');
  final input = _str(a, 'input');
  if (input.trim().isEmpty) return {'value': '', 'bytes': 0};
  final bytes = _decode(input, from);
  return {'value': _encode(bytes, to), 'bytes': bytes.length};
}

/// Parses [text] written in [format] into bytes.
Uint8List _decode(String text, String format) {
  String compact() => text.replaceAll(RegExp(r'\s+'), '');
  switch (format) {
    case 'text':
      return toUtf8(text);
    case 'hex':
    case 'HEX':
      var hex = compact();
      if (hex.startsWith('0x') || hex.startsWith('0X')) hex = hex.substring(2);
      return fromHex(hex);
    case 'binary':
      return fromBinary(compact());
    case 'decimal':
      final parts = text.trim().split(RegExp(r'[\s,]+'));
      if (parts.length == 1 && parts[0].isEmpty) return Uint8List(0);
      return Uint8List.fromList([
        for (final p in parts)
          () {
            final n = int.tryParse(p);
            if (n == null || n < 0 || n > 255) {
              throw ToolError('"$p" is not a byte (0 to 255).');
            }
            return n;
          }(),
      ]);
    case 'octal':
      return fromOctal(compact());
    case 'base64':
    case 'base64url':
    case 'base64-nopad':
    case 'base64url-nopad':
      var s = compact().replaceAll('-', '+').replaceAll('_', '/');
      s = s.replaceAll('=', '');
      return fromBase64(s, padding: false);
    case 'base32':
    case 'base32-lower':
    case 'base32-nopad':
      var s = compact().toUpperCase().replaceAll('=', '');
      return fromBase32(s, padding: false);
    case 'base32-hex':
      return fromBase32(compact().toUpperCase(), codec: Base32Codec.hex);
    case 'base32-crockford':
      return fromBase32(compact(), codec: Base32Codec.crockford);
    case 'base32-z':
      return fromBase32(compact(), codec: Base32Codec.z);
    case 'base58':
      return fromBase58(compact());
    case 'base58-flickr':
      return fromBase58(compact(), codec: Base58Codec.flickr);
    case 'base58-ripple':
      return fromBase58(compact(), codec: Base58Codec.ripple);
    case 'base85':
      return fromBase85(compact());
    case 'z85':
      return fromBase85(compact(), codec: Base85Codec.z85);
    case 'base36':
      return fromBase36(compact().toLowerCase());
    case 'base62':
      return fromBase62(compact());
    case 'base45':
      return fromBase45(text.trim());
    default:
      throw ToolError('Unknown format "$format".');
  }
}

/// Writes [bytes] in [format].
String _encode(List<int> bytes, String format) {
  switch (format) {
    case 'text':
      try {
        return fromUtf8(bytes);
      } catch (_) {
        throw const ToolError('These bytes are not valid UTF-8 text. '
            'Pick hex or Base64 to see them.');
      }
    case 'hex':
      return toHex(bytes);
    case 'HEX':
      return toHex(bytes, upper: true);
    case 'binary':
      return toBinary(bytes);
    case 'octal':
      return toOctal(bytes);
    case 'base64':
      return toBase64(bytes);
    case 'base64-nopad':
      return toBase64(bytes, padding: false);
    case 'base64url':
      return toBase64(bytes, url: true);
    case 'base64url-nopad':
      return toBase64(bytes, url: true, padding: false);
    case 'base32':
      return toBase32(bytes);
    case 'base32-lower':
      return toBase32(bytes, lower: true);
    case 'base32-nopad':
      return toBase32(bytes, padding: false);
    case 'base32-hex':
      return toBase32(bytes, codec: Base32Codec.hex);
    case 'base32-crockford':
      return toBase32(bytes, codec: Base32Codec.crockford);
    case 'base32-z':
      return toBase32(bytes, codec: Base32Codec.z);
    case 'base58':
      return toBase58(bytes);
    case 'base58-flickr':
      return toBase58(bytes, codec: Base58Codec.flickr);
    case 'base58-ripple':
      return toBase58(bytes, codec: Base58Codec.ripple);
    case 'base85':
      return toBase85(bytes);
    case 'z85':
      return toBase85(bytes, codec: Base85Codec.z85);
    case 'base36':
      return toBase36(bytes);
    case 'base62':
      return toBase62(bytes);
    case 'base45':
      return toBase45(bytes);
    case 'decimal':
      return bytes.join(' ');
    default:
      throw ToolError('Unknown format "$format".');
  }
}

// ---------------------------------------------------------------- passwords

Map<String, Object?> _argon2Hash(Map<String, Object?> a) {
  final type = switch (_opt(a, 'type') ?? 'argon2id') {
    'argon2id' => Argon2Type.argon2id,
    'argon2i' => Argon2Type.argon2i,
    'argon2d' => Argon2Type.argon2d,
    final t => throw ToolError('Unknown Argon2 type "$t".'),
  };
  final memory = _int(a, 'memory', 19456, min: 8, max: 1 << 20);
  final parallelism = _int(a, 'parallelism', 1, min: 1, max: 16);
  if (memory < 8 * parallelism) {
    throw const ToolError('Memory must be at least 8 KiB per lane.');
  }
  final digest = Argon2(
    type: type,
    salt: _salt(a, 16),
    hashLength: _int(a, 'length', 32, min: 4, max: 1024),
    iterations: _int(a, 'iterations', 2, min: 1, max: 64),
    parallelism: parallelism,
    memorySizeKB: memory,
  ).convert(_password(a));
  return {'encoded': digest.encoded(), 'hex': digest.hex()};
}

Map<String, Object?> _bcryptHash(Map<String, Object?> a) {
  final cost = _int(a, 'cost', 10, min: 4, max: 16);
  return {'encoded': bcrypt(_password(a), bcryptSalt(nb: cost))};
}

Map<String, Object?> _scrypt(Map<String, Object?> a) {
  final n = _int(a, 'n', 16384, min: 2, max: 1 << 20);
  if (n & (n - 1) != 0) throw const ToolError('N must be a power of two.');
  final key = scrypt(
    _password(a),
    _salt(a, 16),
    N: n,
    r: _int(a, 'r', 8, min: 1, max: 64),
    p: _int(a, 'p', 1, min: 1, max: 16),
    dklen: _int(a, 'length', 32, min: 1, max: 1024),
  );
  return {'hex': key.hex(), 'base64': key.base64()};
}

Map<String, Object?> _pbkdf2(Map<String, Object?> a) {
  final id = _opt(a, 'algorithm') ?? 'sha256';
  final algo = hashAlgorithms[id]?.algo;
  if (algo is! BlockHashBase || _isChecksum(id) || id.startsWith('shake')) {
    throw ToolError('PBKDF2 is not available with "$id".');
  }
  final key = algo
      .pbkdf2(
        _salt(a, 16),
        iterations: _int(a, 'iterations', 600000, min: 1, max: 10000000),
        keyLength: _int(a, 'length', 32, min: 1, max: 1024),
      )
      .convert(_password(a));
  return {'hex': key.hex(), 'base64': key.base64()};
}

List<int> _password(Map<String, Object?> a) => toUtf8(_str(a, 'password'));

/// The salt from `salt` + `saltFormat`, or [size] random bytes when empty.
List<int> _salt(Map<String, Object?> a, int size) {
  final text = _opt(a, 'salt') ?? '';
  if (text.isEmpty) return randomBytes(size);
  return _bytes(a, 'salt', 'saltFormat');
}

// ---------------------------------------------------------------- encryption

const _aeadNonceSizes = {
  'aes-gcm': 12,
  'chacha20-poly1305': 12,
  'xchacha20-poly1305': 24,
};

Map<String, Object?> _aeadEncrypt(Map<String, Object?> a) {
  final algorithm = _aeadAlgorithm(a);
  final key = _key(a);
  final nonce = _nonce(a, algorithm);
  final aad = _aad(a);
  final plain = _bytes(a, 'plaintext', 'plaintextFormat');
  Uint8List cipher;
  Uint8List tag;
  if (algorithm == 'aes-gcm') {
    final sealed = AES(key).gcm(nonce, aad: aad).encrypt(plain);
    cipher = sealed.sublist(0, sealed.length - 16);
    tag = sealed.sublist(sealed.length - 16);
  } else {
    final f =
        algorithm == 'chacha20-poly1305' ? chacha20poly1305 : xchacha20poly1305;
    final sealed = f(plain, key, nonce: nonce, aad: aad);
    cipher = Uint8List.fromList(sealed.data);
    tag = Uint8List.fromList(sealed.mac.bytes);
  }
  return {
    'ciphertext': toHex(cipher),
    'tag': toHex(tag),
    'nonce': toHex(nonce),
    'combined': toBase64([...nonce, ...cipher, ...tag]),
  };
}

Map<String, Object?> _aeadDecrypt(Map<String, Object?> a) {
  final algorithm = _aeadAlgorithm(a);
  final key = _key(a);
  final nonce = _nonce(a, algorithm, generate: false);
  final aad = _aad(a);
  final cipher = _decode(_str(a, 'ciphertext'), 'hex');
  final tag = _decode(_str(a, 'tag'), 'hex');
  if (tag.length != 16) throw const ToolError('The tag must be 16 bytes.');
  Uint8List plain;
  if (algorithm == 'aes-gcm') {
    try {
      plain = AES(key).gcm(nonce, aad: aad).decrypt([...cipher, ...tag]);
    } on StateError {
      throw const ToolError(_authFailed);
    }
  } else {
    final f =
        algorithm == 'chacha20-poly1305' ? chacha20poly1305 : xchacha20poly1305;
    try {
      plain = Uint8List.fromList(
          f(cipher, key, nonce: nonce, aad: aad, mac: tag).data);
    } on StateError {
      throw const ToolError(_authFailed);
    }
  }
  String? text;
  try {
    text = fromUtf8(plain);
  } catch (_) {}
  return {'text': text, 'hex': toHex(plain)};
}

const _authFailed = 'Authentication failed: the key, nonce, associated data, '
    'ciphertext or tag is wrong. Nothing was decrypted.';

String _aeadAlgorithm(Map<String, Object?> a) {
  final id = _opt(a, 'algorithm') ?? 'aes-gcm';
  if (!_aeadNonceSizes.containsKey(id)) {
    throw ToolError('Unknown algorithm "$id".');
  }
  return id;
}

Uint8List _key(Map<String, Object?> a) {
  final key = _decode(_str(a, 'key'), 'hex');
  final aes = _opt(a, 'algorithm') == 'aes-gcm';
  if (aes && !const [16, 24, 32].contains(key.length)) {
    throw ToolError('An AES key must be 16, 24 or 32 bytes '
        '(32, 48 or 64 hex digits). This one is ${key.length} bytes.');
  }
  if (!aes && key.length != 32) {
    throw ToolError('The key must be 32 bytes (64 hex digits). '
        'This one is ${key.length} bytes.');
  }
  return key;
}

Uint8List _nonce(Map<String, Object?> a, String algorithm,
    {bool generate = true}) {
  final size = _aeadNonceSizes[algorithm]!;
  final text = _opt(a, 'nonce') ?? '';
  if (text.trim().isEmpty) {
    if (!generate) throw const ToolError('Enter the nonce used to encrypt.');
    return randomBytes(size);
  }
  final nonce = _decode(text, 'hex');
  if (nonce.length != size) {
    throw ToolError('The nonce must be $size bytes (${size * 2} hex digits). '
        'This one is ${nonce.length} bytes.');
  }
  return nonce;
}

List<int>? _aad(Map<String, Object?> a) {
  final text = _opt(a, 'aad') ?? '';
  return text.isEmpty ? null : toUtf8(text);
}

// ---------------------------------------------------------------- generators

Map<String, Object?> _random(Map<String, Object?> a) {
  final length = _int(a, 'length', 32, min: 1, max: 4096);
  if ((_opt(a, 'kind') ?? 'bytes') == 'bytes') {
    return {'value': _encode(randomBytes(length), _opt(a, 'format') ?? 'hex')};
  }
  final lower = a['lower'] != false;
  final upper = a['upper'] != false;
  final numeric = a['numeric'] != false;
  final symbols = a['symbols'] == true;
  if (!lower && !upper && !numeric && !symbols) {
    throw const ToolError('Pick at least one set of characters.');
  }
  return {
    'value': randomString(
      length,
      lower: lower,
      upper: upper,
      numeric: numeric,
      punctuations: symbols,
    ),
  };
}

Map<String, Object?> _uuid(Map<String, Object?> a) {
  final version = _int(a, 'version', 4, min: 1, max: 8);
  final count = _int(a, 'count', 1, min: 1, max: 100);
  String one() {
    switch (version) {
      case 1:
        return uuid.v1();
      case 3:
      case 5:
        final ns = _namespace(_opt(a, 'namespace') ?? 'dns');
        final name = _opt(a, 'name') ?? '';
        if (name.isEmpty) throw const ToolError('Enter a name to hash.');
        return version == 3
            ? uuid.v3(namespace: ns, name: name)
            : uuid.v5(namespace: ns, name: name);
      case 4:
        return uuid.v4();
      case 6:
        return uuid.v6();
      case 7:
        return uuid.v7();
      default:
        throw ToolError('UUID version $version is not offered here.');
    }
  }

  final deterministic = version == 3 || version == 5;
  return {
    'values': [for (var i = 0; i < (deterministic ? 1 : count); i++) one()],
  };
}

String _namespace(String id) {
  switch (id) {
    case 'dns':
      return Namespace.dns.value;
    case 'url':
      return Namespace.url.value;
    case 'oid':
      return Namespace.oid.value;
    case 'x500':
      return Namespace.x500.value;
    default:
      final ok =
          RegExp(r'^[0-9a-fA-F]{8}-([0-9a-fA-F]{4}-){3}[0-9a-fA-F]{12}$');
      if (!ok.hasMatch(id)) {
        throw const ToolError('The namespace must be dns, url, oid, x500 '
            'or a UUID.');
      }
      return id.toLowerCase();
  }
}

Map<String, Object?> _totp(Map<String, Object?> a) {
  final secretText = (_opt(a, 'secret') ?? '').replaceAll(RegExp(r'[\s-]'), '');
  if (secretText.isEmpty) {
    throw const ToolError('Enter the shared secret (Base32).');
  }
  final secret = _decode(secretText, 'base32');
  final algo = switch (_opt(a, 'algorithm') ?? 'sha1') {
    'sha1' => sha1,
    'sha256' => sha256,
    'sha512' => sha512,
    final t => throw ToolError('Unknown algorithm "$t".'),
  };
  final period = _int(a, 'period', 30, min: 1, max: 3600);
  final digits = _int(a, 'digits', 6, min: 6, max: 8);
  final totp = TOTP(
    secret,
    algo: algo,
    digits: digits,
    period: Duration(seconds: period),
  );
  // `time` (Unix seconds) pins the clock, for tests and for checking a code
  // from another moment.
  final at = a['time'];
  if (at is num) {
    totp.adjustClock(at.toInt() * 1000 - DateTime.now().millisecondsSinceEpoch);
  }
  final now = totp.currentTime;
  final periodMs = period * 1000;
  return {
    'code': totp.valueString(),
    'remaining': (periodMs - now % periodMs) / 1000,
    'period': period,
  };
}

Map<String, Object?> _mlkem(Map<String, Object?> a) {
  final level = _int(a, 'level', 768, min: 512, max: 1024);
  final kem = switch (level) {
    512 => MLKEM.kem512(),
    768 => MLKEM.kem768(),
    1024 => MLKEM.kem1024(),
    _ => throw const ToolError('Pick ML-KEM-512, ML-KEM-768 or ML-KEM-1024.'),
  };
  final alice = kem.keygen();
  final bob = kem.encaps(alice.encapsulationKey);
  final shared = kem.decaps(alice.decapsulationKey, bob.cipherText);
  return {
    'name': 'ML-KEM-$level',
    'encapsulationKey': toHex(alice.encapsulationKey),
    'decapsulationKeySize': alice.decapsulationKey.length,
    'ciphertext': toHex(bob.cipherText),
    'bobSecret': bob.sharedSecret.hex(),
    'aliceSecret': shared.hex(),
    'match': shared.isEqual(bob.sharedSecret),
  };
}

// ---------------------------------------------------------------- arguments

String _str(Map<String, Object?> a, String key) {
  final v = a[key];
  if (v is String) return v;
  if (v == null) return '';
  throw ToolError('"$key" must be text.');
}

String? _opt(Map<String, Object?> a, String key) {
  final v = a[key];
  return v is String ? v : null;
}

List<String>? _list(Map<String, Object?> a, String key) {
  final v = a[key];
  if (v is List) return [for (final x in v) '$x'];
  return null;
}

int _int(Map<String, Object?> a, String key, int fallback,
    {required int min, required int max}) {
  final v = a[key];
  final n = v is num
      ? v.toInt()
      : v is String && v.trim().isNotEmpty
          ? int.tryParse(v.trim())
          : fallback;
  if (n == null) throw ToolError('"$key" must be a whole number.');
  if (n < min || n > max) {
    throw ToolError('"$key" must be between $min and $max.');
  }
  return n;
}

Uint8List _bytes(Map<String, Object?> a, String key, String formatKey) =>
    _decode(_str(a, key), _opt(a, formatKey) ?? 'text');

String _formatMessage(FormatException e) {
  final m = e.message;
  if (m.isEmpty) return 'The input is not valid for the chosen format.';
  return 'The input is not valid for the chosen format: $m';
}

String _argumentMessage(ArgumentError e) {
  final m = e.message?.toString() ?? '';
  final name = e.name == null ? '' : '${e.name}: ';
  return m.isEmpty ? 'Invalid input.' : '$name$m';
}

// Copyright (c) 2026, Sudipto Chandra
// All rights reserved. Check LICENSE file for details.

// hashlib: digests, checksums and message authentication codes.
//
// A hash function maps any input to a fixed-size digest. hashlib's hashes
// fall into four kinds, and the Toolbox labels each result with its kind,
// because using one for the job of another is the common mistake:
//
// - `secure`: cryptographic hashes for integrity and signatures (SHA-2,
//   SHA-3, BLAKE2, BLAKE3, ...).
// - `legacy`: broken or weak (MD5, SHA-1, ...): only to match old values.
// - `fast`: non-cryptographic hashes for hash tables and deduplication
//   (xxHash, rapidhash). An attacker can make them collide.
// - `checksum`: catch accidental errors only (CRC, Adler-32).
//
// A MAC is a hash with a secret key, so only the key holder can make a
// tag: HMAC turns any secure hash into one; BLAKE2 and BLAKE3 take a key
// directly; Poly1305 is a one-time MAC, safe for a single message per key.

import 'package:cipherlib/cipherlib.dart' show AES;
import 'package:hashlib/hashlib.dart';

import '../args.dart';
import '../formats.dart';
import '../snippet.dart';

/// One digest the Toolbox offers.
typedef HashAlgorithm = ({
  String name,
  HashBase algo,
  String kind,
  String dart,
});

/// Every digest the Toolbox offers, by id. Order is display order.
final Map<String, HashAlgorithm> hashAlgorithms = {
  'sha256': (name: 'SHA-256', algo: sha256, kind: 'secure', dart: 'sha256'),
  'sha512': (name: 'SHA-512', algo: sha512, kind: 'secure', dart: 'sha512'),
  'sha384': (name: 'SHA-384', algo: sha384, kind: 'secure', dart: 'sha384'),
  'sha224': (name: 'SHA-224', algo: sha224, kind: 'secure', dart: 'sha224'),
  'sha512-256': (
    name: 'SHA-512/256',
    algo: sha512t256,
    kind: 'secure',
    dart: 'sha512t256'
  ),
  'sha512-224': (
    name: 'SHA-512/224',
    algo: sha512t224,
    kind: 'secure',
    dart: 'sha512t224'
  ),
  'sha3-256': (
    name: 'SHA3-256',
    algo: sha3_256,
    kind: 'secure',
    dart: 'sha3_256'
  ),
  'sha3-512': (
    name: 'SHA3-512',
    algo: sha3_512,
    kind: 'secure',
    dart: 'sha3_512'
  ),
  'sha3-384': (
    name: 'SHA3-384',
    algo: sha3_384,
    kind: 'secure',
    dart: 'sha3_384'
  ),
  'sha3-224': (
    name: 'SHA3-224',
    algo: sha3_224,
    kind: 'secure',
    dart: 'sha3_224'
  ),
  'shake128': (
    name: 'SHAKE128 (256 bits)',
    algo: shake128_256,
    kind: 'secure',
    dart: 'shake128_256'
  ),
  'shake256': (
    name: 'SHAKE256 (512 bits)',
    algo: shake256_512,
    kind: 'secure',
    dart: 'shake256_512'
  ),
  'blake3': (name: 'BLAKE3', algo: blake3, kind: 'secure', dart: 'blake3'),
  'keccak256': (
    name: 'Keccak-256',
    algo: keccak256,
    kind: 'secure',
    dart: 'keccak256'
  ),
  'keccak512': (
    name: 'Keccak-512',
    algo: keccak512,
    kind: 'secure',
    dart: 'keccak512'
  ),
  'keccak384': (
    name: 'Keccak-384',
    algo: keccak384,
    kind: 'secure',
    dart: 'keccak384'
  ),
  'keccak224': (
    name: 'Keccak-224',
    algo: keccak224,
    kind: 'secure',
    dart: 'keccak224'
  ),
  'blake2b512': (
    name: 'BLAKE2b-512',
    algo: blake2b512,
    kind: 'secure',
    dart: 'blake2b512'
  ),
  'blake2b384': (
    name: 'BLAKE2b-384',
    algo: blake2b384,
    kind: 'secure',
    dart: 'blake2b384'
  ),
  'blake2b256': (
    name: 'BLAKE2b-256',
    algo: blake2b256,
    kind: 'secure',
    dart: 'blake2b256'
  ),
  'blake2b160': (
    name: 'BLAKE2b-160',
    algo: blake2b160,
    kind: 'secure',
    dart: 'blake2b160'
  ),
  'blake2s256': (
    name: 'BLAKE2s-256',
    algo: blake2s256,
    kind: 'secure',
    dart: 'blake2s256'
  ),
  'blake2s224': (
    name: 'BLAKE2s-224',
    algo: blake2s224,
    kind: 'secure',
    dart: 'blake2s224'
  ),
  'blake2s160': (
    name: 'BLAKE2s-160',
    algo: blake2s160,
    kind: 'secure',
    dart: 'blake2s160'
  ),
  'blake2s128': (
    name: 'BLAKE2s-128',
    algo: blake2s128,
    kind: 'secure',
    dart: 'blake2s128'
  ),
  'ripemd160': (
    name: 'RIPEMD-160',
    algo: ripemd160,
    kind: 'secure',
    dart: 'ripemd160'
  ),
  'ripemd256': (
    name: 'RIPEMD-256',
    algo: ripemd256,
    kind: 'secure',
    dart: 'ripemd256'
  ),
  'ripemd320': (
    name: 'RIPEMD-320',
    algo: ripemd320,
    kind: 'secure',
    dart: 'ripemd320'
  ),
  'sm3': (name: 'SM3', algo: sm3, kind: 'secure', dart: 'sm3'),
  'streebog256': (
    name: 'Streebog-256',
    algo: streebog256,
    kind: 'secure',
    dart: 'streebog256'
  ),
  'streebog512': (
    name: 'Streebog-512',
    algo: streebog512,
    kind: 'secure',
    dart: 'streebog512'
  ),
  'whirlpool': (
    name: 'Whirlpool',
    algo: whirlpool,
    kind: 'secure',
    dart: 'whirlpool'
  ),
  'ripemd128': (
    name: 'RIPEMD-128',
    algo: ripemd128,
    kind: 'legacy',
    dart: 'ripemd128'
  ),
  'sha1': (name: 'SHA-1', algo: sha1, kind: 'legacy', dart: 'sha1'),
  'md5': (name: 'MD5', algo: md5, kind: 'legacy', dart: 'md5'),
  'md4': (name: 'MD4', algo: md4, kind: 'legacy', dart: 'md4'),
  'md2': (name: 'MD2', algo: md2, kind: 'legacy', dart: 'md2'),
  // Fast non-cryptographic hashes
  'xxh32': (name: 'XXH32', algo: xxh32, kind: 'fast', dart: 'xxh32'),
  'xxh64': (name: 'XXH64', algo: xxh64, kind: 'fast', dart: 'xxh64'),
  'xxh3': (name: 'XXH3-64', algo: xxh3, kind: 'fast', dart: 'xxh3'),
  'xxh128': (name: 'XXH3-128', algo: xxh128, kind: 'fast', dart: 'xxh128'),
  'rapidhash': (
    name: 'rapidhash',
    algo: rapidhash,
    kind: 'fast',
    dart: 'rapidhash'
  ),
  // Checksums
  'crc32': (name: 'CRC-32', algo: crc32, kind: 'checksum', dart: 'crc32'),
  'crc32c': (
    name: 'CRC-32C (Castagnoli)',
    algo: const CRC32(CRC32Params.castagnoli),
    kind: 'checksum',
    dart: 'const CRC32(CRC32Params.castagnoli)'
  ),
  'crc16': (name: 'CRC-16 (ARC)', algo: crc16, kind: 'checksum', dart: 'crc16'),
  'crc16-modbus': (
    name: 'CRC-16/MODBUS',
    algo: const CRC16(CRC16Params.modbus),
    kind: 'checksum',
    dart: 'const CRC16(CRC16Params.modbus)'
  ),
  'crc16-xmodem': (
    name: 'CRC-16/XMODEM',
    algo: const CRC16(CRC16Params.xmodem),
    kind: 'checksum',
    dart: 'const CRC16(CRC16Params.xmodem)'
  ),
  'crc64': (name: 'CRC-64 (ISO)', algo: crc64, kind: 'checksum', dart: 'crc64'),
  'crc64-xz': (
    name: 'CRC-64/XZ',
    algo: const CRC64(CRC64Params.xz),
    kind: 'checksum',
    dart: 'const CRC64(CRC64Params.xz)'
  ),
  'adler32': (
    name: 'Adler-32',
    algo: adler32,
    kind: 'checksum',
    dart: 'adler32'
  ),
};

/// What each kind of hash is for.
const hashKinds = {
  'secure': 'Cryptographic: for integrity, signatures and identifiers.',
  'legacy': 'Broken or weak: only to match existing values.',
  'fast': 'Not cryptographic: for hash tables, caches and deduplication.',
  'checksum': 'Catches accidental errors only, not tampering.',
};

/// The ids of the hashes that may key a MAC or a KDF: the secure and
/// legacy ones built on blocks (HMAC needs a block size).
List<String> get macHashIds => [
      for (final e in hashAlgorithms.entries)
        if (_hmacAble(e.value)) e.key
    ];

bool _hmacAble(HashAlgorithm h) =>
    (h.kind == 'secure' || h.kind == 'legacy') &&
    h.algo is BlockHashBase &&
    !h.dart.startsWith('shake');

/// The hash called [id] for HMAC, PBKDF2 or HKDF. Throws [ToolError].
HashAlgorithm macHash(String id, String what) {
  final h = hashAlgorithms[id];
  if (h == null || !_hmacAble(h)) {
    throw ToolError('$what is not available for "$id".');
  }
  return h;
}

/// `hash`: digests of one input under many algorithms.
Map<String, Object?> hash(Args a) {
  final inputFormat = a.format('inputFormat', 'text');
  final input = a.bytes('input', 'inputFormat');
  final ids = a.list('algorithms') ?? hashAlgorithms.keys.toList();
  final format = a.format('outputFormat', 'hex');
  // `outputBits` sets the length of the functions with output of any
  // length (XOFs): SHAKE128, SHAKE256 and BLAKE3. `shakeBits` is its 0.1
  // name.
  final key = a.map['outputBits'] != null ? 'outputBits' : 'shakeBits';
  final bits =
      a.map[key] == null ? null : a.integer(key, 256, min: 8, max: 8192);
  if (bits != null && bits % 8 != 0) {
    throw const ToolError('The output length must be a whole number of '
        'bytes (a multiple of 8 bits).');
  }
  final s = Snippet()..use('hashlib');
  s.add('final input = ${bytesExpr(s, a.str('input'), inputFormat)};');
  var shown = 0;
  final results = <Map<String, Object?>>[];
  for (final id in ids) {
    var h = hashAlgorithms[id] ??
        (throw ToolError('Unknown hash algorithm "$id".'));
    if (bits != null) h = _sized(id, h, bits >>> 3) ?? h;
    final value = encodeFormat(h.algo.convert(input).bytes, format);
    if (shown < 6) {
      final expr = h.dart.startsWith('const') ? '(${h.dart})' : h.dart;
      s.add('print(${digestExpr('$expr.convert(input)', format)}); '
          '// ${h.name}');
    } else if (shown == 6) {
      s.note('... and the same for every other algorithm');
    }
    shown++;
    results.add({
      'id': id,
      'name': h.name,
      'kind': h.kind,
      'value': value,
    });
  }
  return {'bytes': input.length, 'results': results, 'dart': '$s'};
}

/// [h] with an output of [bytes] bytes, if it can have any length.
HashAlgorithm? _sized(String id, HashAlgorithm h, int bytes) {
  final bits = bytes * 8;
  return switch (id) {
    'shake128' => (
        name: 'SHAKE128 ($bits bits)',
        algo: shake128.of(bytes),
        kind: h.kind,
        dart: 'shake128.of($bytes)'
      ),
    'shake256' => (
        name: 'SHAKE256 ($bits bits)',
        algo: shake256.of(bytes),
        kind: h.kind,
        dart: 'shake256.of($bytes)'
      ),
    'blake3' => (
        name: 'BLAKE3 ($bits bits)',
        algo: blake3.of(bytes),
        kind: h.kind,
        dart: 'blake3.of($bytes)'
      ),
    _ => null,
  };
}

// ---------------------------------------------------------------- MACs

/// `hmac`: HMAC (RFC 2104) with any secure hash.
Map<String, Object?> hmac(Args a) {
  final id = a.choice('algorithm', 'sha256');
  final h = macHash(id, 'HMAC');
  final keyFormat = a.format('keyFormat', 'text');
  final messageFormat = a.format('messageFormat', 'text');
  final key = a.bytes('key', 'keyFormat');
  final message = a.bytes('message', 'messageFormat');
  final format = a.format('outputFormat', 'hex');
  final mac = (h.algo as BlockHashBase).hmac.by(key);
  final tag = mac.convert(message);
  mac.dispose();
  final s = Snippet()..use('hashlib');
  s.add('final key = ${bytesExpr(s, a.str('key'), keyFormat)};');
  s.add('final message = ${bytesExpr(s, a.str('message'), messageFormat)};');
  s.add('final mac = ${h.dart}.hmac.by(key);');
  s.add('final tag = mac.convert(message);');
  s.add('print(${digestExpr('tag', format)});');
  s.gap();
  s.note('Check a tag in constant time, never with ==');
  s.add('print(mac.verify(tag.bytes, message));');
  s.add('mac.dispose(); // zeroes the copy of the key');
  return {
    'name': 'HMAC-${h.name}',
    'value': encodeFormat(tag.bytes, format),
    if (h.kind == 'legacy')
      'note': 'HMAC-${h.name} is still unbroken as a MAC, but pick a modern '
          'hash for new work.',
    'dart': '$s',
  };
}

/// The MACs of `mac`, by id: name, key sizes and output sizes in bytes.
const macAlgorithms = {
  'blake3': (name: 'BLAKE3', keySizes: [32], maxBits: 8192),
  'blake2b': (name: 'BLAKE2b', keySizes: null, maxBits: 512),
  'blake2s': (name: 'BLAKE2s', keySizes: null, maxBits: 256),
  'aes-cmac': (name: 'AES-CMAC', keySizes: [16, 24, 32], maxBits: 128),
  'poly1305': (name: 'Poly1305', keySizes: [32], maxBits: 128),
};

/// `mac`: the MACs that take a key directly: keyed BLAKE2b and BLAKE2s
/// (RFC 7693), keyed BLAKE3, Poly1305 (RFC 8439), and AES-CMAC (RFC 4493),
/// which is in cipherlib.
Map<String, Object?> mac(Args a) {
  final variant = a.choice('algorithm', a.choice('variant', 'blake2b'));
  final keyFormat = a.format('keyFormat', 'text');
  final messageFormat = a.format('messageFormat', 'text');
  final key = a.bytes('key', 'keyFormat');
  final message = a.bytes('message', 'messageFormat');
  final format = a.format('outputFormat', 'hex');
  final s = Snippet()..use(variant == 'aes-cmac' ? 'cipherlib' : 'hashlib');
  s.add('final key = ${bytesExpr(s, a.str('key'), keyFormat)};');
  s.add('final message = ${bytesExpr(s, a.str('message'), messageFormat)};');
  final String name;
  final HashDigest tag;
  var dispose = 'mac.dispose();';
  String? note;
  switch (variant) {
    case 'blake2b':
    case 'blake2s':
      final small = variant == 'blake2s';
      final max = small ? 32 : 64;
      final bits = a.integer('bits', max * 8, min: 8, max: max * 8);
      if (bits % 8 != 0) {
        throw const ToolError('The length must be a multiple of 8 bits.');
      }
      if (key.isEmpty || key.length > max) {
        throw ToolError('The key must be 1 to $max bytes. '
            'This one is ${key.length} bytes.');
      }
      final n = bits >>> 3;
      final m = small ? Blake2s(n).mac.by(key) : Blake2b(n).mac.by(key);
      tag = m.convert(message);
      m.dispose();
      name = '${small ? 'BLAKE2s' : 'BLAKE2b'}-$bits (keyed)';
      s.add('final mac = ${small ? 'Blake2s' : 'Blake2b'}($n).mac.by(key);');
    case 'blake3':
      if (key.length != 32) {
        throw ToolError('A BLAKE3 key is 32 bytes. '
            'This one is ${key.length} bytes.');
      }
      final bits = a.integer('bits', 256, min: 8, max: 8192);
      if (bits % 8 != 0) {
        throw const ToolError('The length must be a multiple of 8 bits.');
      }
      final m = Blake3MAC(bits >>> 3).by(key);
      tag = m.convert(message);
      m.dispose();
      name = 'BLAKE3-$bits (keyed)';
      s.add(bits == 256
          ? 'final mac = blake3.mac.by(key);'
          : 'final mac = Blake3MAC(${bits >>> 3}).by(key);');
    case 'poly1305':
      if (key.length != 32) {
        throw ToolError('A Poly1305 key is 32 bytes: r and s, 16 each. '
            'This one is ${key.length} bytes.');
      }
      final m = poly1305.by(key);
      tag = m.convert(message);
      m.dispose();
      name = 'Poly1305';
      note = 'Poly1305 is a one-time MAC: never sign two messages with one '
          'key. AEADs such as ChaCha20-Poly1305 derive a fresh key for '
          'every message.';
      s.add('final mac = poly1305.by(key); // one message per key!');
    case 'aes-cmac':
      if (!const [16, 24, 32].contains(key.length)) {
        throw ToolError('An AES-CMAC key is 16, 24 or 32 bytes. '
            'This one is ${key.length} bytes.');
      }
      final bits = a.integer('bits', 128, min: 32, max: 128);
      if (bits % 8 != 0) {
        throw const ToolError('The length must be a multiple of 8 bits.');
      }
      final aes = AES(key);
      tag = aes.cmac(tagSize: bits >>> 3).convert(message);
      aes.dispose();
      name = bits == 128 ? 'AES-CMAC' : 'AES-CMAC-$bits';
      s.add('final aes = AES(key);');
      s.add('final mac = aes.cmac(${bits == 128 ? '' : 'tagSize: '
          '${bits >>> 3}'});');
      dispose = 'aes.dispose(); // zeroes the key schedule';
    default:
      throw ToolError('Unknown MAC "$variant". Choose one of: '
          '${macAlgorithms.keys.join(', ')}.');
  }
  s.add('print(${digestExpr('mac.convert(message)', format)});');
  s.add(dispose);
  return {
    'name': name,
    'value': encodeFormat(tag.bytes, format),
    if (note != null) 'note': note,
    'dart': '$s',
  };
}

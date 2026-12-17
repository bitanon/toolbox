// Copyright (c) 2026, Sudipto Chandra
// All rights reserved. Check LICENSE file for details.

// Every engine operation, by name, with the library it shows off. The
// folders under lib/src/engine/ follow the libraries: convertlib/ for
// encodings, hashlib/ for hashes, passwords, codes and random values, and
// cipherlib/ for encryption. Each file starts with a short lesson on its
// topic.

import 'args.dart';
import 'cipherlib/aead.dart';
import 'cipherlib/block.dart';
import 'cipherlib/mlkem.dart';
import 'cipherlib/stream.dart';
import 'convertlib/codecs.dart';
import 'hashlib/hashes.dart';
import 'hashlib/otp.dart';
import 'hashlib/passwords.dart';
import 'hashlib/random.dart';
import 'options.dart';

/// One engine operation.
typedef Operation = ({
  String library,
  Map<String, Object?> Function(Args args) run,
});

/// Every operation, by the name `runJson` takes.
final Map<String, Operation> operations = {
  // every choice below, with display names, for front ends
  'options': (library: 'toolbox', run: options),
  // convertlib
  'convert': (library: 'convertlib', run: convert),
  'formats': (library: 'convertlib', run: formats),
  'transcode': (library: 'convertlib', run: transcode),
  'punycode': (library: 'convertlib', run: punycode),
  'unicode': (library: 'convertlib', run: unicode),
  'bech32': (library: 'convertlib', run: bech32),
  'segwit': (library: 'convertlib', run: segwit),
  'multibase': (library: 'convertlib', run: multibase),
  'bigint': (library: 'convertlib', run: bigint),
  'crypt': (library: 'convertlib', run: crypt),
  // hashlib
  'hash': (library: 'hashlib', run: hash),
  'hmac': (library: 'hashlib', run: hmac),
  'mac': (library: 'hashlib', run: mac),
  'blake2mac': (library: 'hashlib', run: mac),
  'argon2Hash': (library: 'hashlib', run: argon2Hash),
  'argon2Verify': (library: 'hashlib', run: argon2Check),
  'bcryptHash': (library: 'hashlib', run: bcryptHash),
  'bcryptVerify': (library: 'hashlib', run: bcryptCheck),
  'scrypt': (library: 'hashlib', run: scryptKey),
  'pbkdf2': (library: 'hashlib', run: pbkdf2Key),
  'hkdf': (library: 'hashlib', run: hkdfKey),
  'totp': (library: 'hashlib', run: totp),
  'hotp': (library: 'hashlib', run: hotp),
  'random': (library: 'hashlib', run: random),
  'uuid': (library: 'hashlib', run: uuidOp),
  // cipherlib
  'aeadEncrypt': (library: 'cipherlib', run: aeadEncrypt),
  'aeadDecrypt': (library: 'cipherlib', run: aeadDecrypt),
  'blockCipher': (library: 'cipherlib', run: blockCipher),
  'aes': (library: 'cipherlib', run: blockCipher),
  'streamCipher': (library: 'cipherlib', run: streamCipher),
  'mlkem': (library: 'cipherlib', run: mlkem),
};

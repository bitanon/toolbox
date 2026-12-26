// Copyright (c) 2026, Sudipto Chandra
// All rights reserved. Check LICENSE file for details.

// The list of tools that the command line and the MCP server offer, each
// describing one engine operation. The command's flags, its help and the MCP
// schemas all come from it. The tools themselves are in tools/, one file per
// library.

import 'tools/cipherlib.dart';
import 'tools/convertlib.dart';
import 'tools/hashlib.dart';
import 'tools/tool.dart';

export 'tools/tool.dart' show Param, Tool, formats;

/// The tools by topic: the order of `bitanon help`, and of the reference on
/// bitanon.dev. Every tool is in one group.
const toolGroups = <String, List<String>>{
  'Hashes and MACs': ['hash', 'hmac', 'mac'],
  'Encodings and text': [
    'convert',
    'transcode',
    'punycode',
    'unicode',
    'multibase',
    'bigint',
  ],
  'Addresses and key files': ['bech32', 'segwit', 'key-pem', 'pem'],
  'Passwords and key derivation': [
    'argon2-hash',
    'argon2-verify',
    'bcrypt-hash',
    'bcrypt-verify',
    'scrypt',
    'pbkdf2',
    'hkdf',
    'crypt',
  ],
  'Random values and one-time codes': ['random', 'uuid', 'totp', 'hotp'],
  'Encryption with a shared key': [
    'aead-encrypt',
    'aead-decrypt',
    'block-cipher',
    'stream-cipher',
    'key-wrap',
    'ff1',
  ],
  'Key exchange and encryption to a public key': [
    'key-agreement',
    'mlkem',
    'hpke',
    'rsa-encrypt',
    'rsa-decrypt',
  ],
  'Signatures and proofs': [
    'sign-keygen',
    'sign',
    'verify',
    'rsa-keygen',
    'rsa-sign',
    'rsa-verify',
    'vrf',
  ],
};

/// Every tool, in the order of [toolGroups].
final List<Tool> tools = () {
  final all = {
    for (final t in [...convertlibTools, ...hashlibTools, ...cipherlibTools])
      t.name: t
  };
  return [
    for (final names in toolGroups.values)
      for (final name in names) all.remove(name)!,
    // A tool without a group is still a tool; a test says so.
    ...all.values,
  ];
}();

/// The group that the tool called [name] is in.
String? groupOf(String name) {
  for (final e in toolGroups.entries) {
    if (e.value.contains(name)) return e.key;
  }
  return null;
}

/// Names of 0.1 tools, kept so scripts keep working.
const toolAliases = {'aes': 'block-cipher', 'blake2-mac': 'mac'};

/// The tool called [name] (or one of its old names), or null.
Tool? findTool(String name) {
  final n = toolAliases[name] ?? name;
  for (final t in tools) {
    if (t.name == n) return t;
  }
  return null;
}

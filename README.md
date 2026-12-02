# Bitanon Toolbox

Developer tools you can trust with your data: hash, encode, encrypt and
generate, right in your browser at **[bitanon.dev/toolbox](https://bitanon.dev/toolbox/)**.

- **Verified.** Every tool runs on a Bitanon library ([convertlib](https://bitanon.dev/convertlib/),
  [hashlib](https://bitanon.dev/hashlib/), [cipherlib](https://bitanon.dev/cipherlib/))
  that is tested against the official test vectors of its specification. This
  engine re-checks known answers on the Dart VM and in the compiled JavaScript
  before every deploy.
- **Private.** Everything runs on your device, in a Web Worker. Nothing you
  type or drop in is uploaded.
- **Open.** BSD-3-Clause, like the libraries.

## What's here

This repository is the engine: one Dart function, `runJson(op, argsJson)`,
that wraps the libraries behind plain JSON. The site compiles it to
JavaScript; a command-line tool and an MCP server for AI agents are planned on
the same engine.

| Operation | What it does | Library |
| --- | --- | --- |
| `hash` | SHA-2, SHA-3, SHAKE, Keccak, BLAKE2, RIPEMD-160, SM3, SHA-1, MD5, MD4, CRC, Adler-32, xxHash | hashlib |
| `hmac` | HMAC with any of the cryptographic hashes above | hashlib |
| `convert` | Text, hex, binary, octal, decimal, Base32 (4 alphabets), Base36, Base45, Base58 (3), Base62, Base64 (URL-safe, unpadded), Base85, Z85 | convertlib |
| `argon2Hash`, `argon2Verify` | Argon2id, Argon2i, Argon2d | hashlib |
| `bcryptHash`, `bcryptVerify` | bcrypt | hashlib |
| `scrypt`, `pbkdf2` | Key derivation | hashlib |
| `aeadEncrypt`, `aeadDecrypt` | AES-GCM, ChaCha20-Poly1305, XChaCha20-Poly1305 | cipherlib |
| `mlkem` | ML-KEM-512/768/1024 key exchange | cipherlib |
| `uuid`, `random`, `totp` | UUID v1/3/4/5/6/7, secure random bytes and strings, TOTP codes | hashlib |

```dart
import 'package:bitanon_toolbox/engine.dart';

print(runJson('hash', '{"input": "abc", "algorithms": ["sha256"]}'));
// {"ok":true,"bytes":3,"results":[{"id":"sha256","name":"SHA-256","value":"ba7816bf..."}]}
```

Errors come back as `{"ok": false, "error": "..."}` with a message meant for
the person using the tool.

## Development

```sh
dart pub upgrade          # newest published libraries (no lockfile on purpose)
dart test -p vm           # known-answer tests
dart compile js -O2 --no-source-maps web/main.dart -o build/engine.js
node tool/check_js.mjs build/engine.js   # the same answers in JavaScript
```

The web pages live in [bitanon/bitanon.github.io](https://github.com/bitanon/bitanon.github.io)
(`src/pages/toolbox/`), which builds this engine on every deploy.

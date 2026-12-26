<h1 align="center">
  <img src="brand/icon.png" width="128" alt="The Bitanon Toolbox logo: three rounded squares and an amber dot"><br>
  Bitanon Toolbox
</h1>

<p align="center">
  <b>Hash, encode, encrypt and generate, on your own device.</b>
</p>

<p align="center">
  In the browser &middot; On the command line &middot; From an AI agent, over MCP
</p>

<p align="center">
  <a href="https://github.com/bitanon/toolbox/releases/latest"><img src="https://img.shields.io/github/v/release/bitanon/toolbox?label=release&amp;color=f59e0b" alt="Latest release"></a>
  <a href="https://github.com/bitanon/toolbox/actions/workflows/test.yml"><img src="https://github.com/bitanon/toolbox/actions/workflows/test.yml/badge.svg?branch=main" alt="Test"></a>
  <a href="pubspec.yaml"><img src="https://img.shields.io/badge/built_with-Dart-0175C2?logo=dart&amp;logoColor=white" alt="Built with Dart"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-BSD--3--Clause-2c6e49" alt="License: BSD-3-Clause"></a>
</p>

<p align="center">
  <b>
    <a href="https://bitanon.dev/toolbox/">Open the Toolbox</a> &nbsp;|&nbsp;
    <a href="#command-line">Command line</a> &nbsp;|&nbsp;
    <a href="#mcp-server">MCP server</a> &nbsp;|&nbsp;
    <a href="#development">Development</a>
  </b>
</p>

Hash, encode, encrypt and generate in your browser at
**[bitanon.dev/toolbox](https://bitanon.dev/toolbox/)**, on the command line
with `bitanon`, or from an AI agent with `bitanon mcp`.

- **Verified.** Every tool runs on a Bitanon library ([convertlib](https://bitanon.dev/convertlib/),
  [hashlib](https://bitanon.dev/hashlib/), [cipherlib](https://bitanon.dev/cipherlib/))
  that is tested against the official test vectors of its specification. This
  engine re-checks known answers on the Dart VM and in the compiled JavaScript
  before every deploy.
- **Private.** Everything runs on your device: in a Web Worker on the site,
  locally for the command and the MCP server. Nothing is uploaded.
- **Open.** BSD-3-Clause, like the libraries.

## What's here

This repository is the engine: one Dart function, `runJson(op, argsJson)`,
that wraps the libraries behind plain JSON. The site compiles it to
JavaScript, and the `bitanon` command and MCP server below run the same
engine.

It is also a tour of the three libraries. Every result carries `dart`, a
short program on the library's public API that gives the same answer, so
each tool shows how to do what it just did.

| Library | Operations |
| --- | --- |
| [convertlib](https://bitanon.dev/convertlib/) | `convert` (51 formats: every Base-N, Base32, Base64 and Base85 variant, percent, quoted-printable, UTF-8/16/32, Latin-1, ASCII), `formats`, `transcode` (Punycode, IDNA, IMAP UTF-7), `unicode` (code points and Normalization Form C), `bech32` (Bech32, Bech32m, Nostr keys), `segwit` (Bitcoin addresses), `multibase`, `bigint`, `pem` (RFC 7468: keys and certificate chains), `crypt` |
| [hashlib](https://bitanon.dev/hashlib/) | `hash` (SHA-2, SHA-3, SHAKE, Keccak, BLAKE2, BLAKE3, RIPEMD, SM3, Streebog, Whirlpool, SHA-1, MD5, MD4, MD2, CRC, Adler-32, xxHash, rapidhash), `hmac`, `mac` (keyed BLAKE2b, BLAKE2s, BLAKE3, AES-CMAC, Poly1305), `argon2Hash`, `argon2Verify`, `bcryptHash`, `bcryptVerify`, `scrypt`, `pbkdf2`, `hkdf`, `totp`, `hotp`, `random`, `uuid` (v1 to v8) |
| [cipherlib](https://bitanon.dev/cipherlib/), shared keys | `aeadEncrypt`, `aeadDecrypt` (XChaCha20-Poly1305, ChaCha20-Poly1305, AES-GCM, AES-GCM-SIV, AES-CCM, AES-SIV, AES-EAX, AES-OCB, XSalsa20-Poly1305), `blockCipher` (AES in ECB, CBC, CTR, CFB, CFB8, OFB, PCBC, IGE and XTS; Blowfish and Twofish in ECB, CBC and CTR; five paddings), `streamCipher` (ChaCha20, XChaCha20, Salsa20, XSalsa20, XOR), `keyWrap` (AES-KW, AES-KWP), `ff1` (format-preserving encryption) |
| cipherlib, public keys | `keyAgreement` (X25519; ECDH on P-256, P-384, P-521, secp256k1 and Brainpool; Diffie-Hellman in the ffdhe and modp groups), `mlkem` (ML-KEM-512/768/1024, the hybrids X-Wing and MLKEM1024-P384, and FrodoKEM: a full exchange with an AEAD step and a tamper demo, or keygen, encaps and decaps on their own), `hpke` (RFC 9180), `rsaEncrypt` and `rsaDecrypt` (OAEP), `keyPem` (elliptic-curve keys to and from PEM files) |
| cipherlib, signatures | `signKeygen`, `sign` and `verify` (Ed25519, Ed25519ph; ECDSA on the curves above; Schnorr for Bitcoin; the post-quantum ML-DSA-44/65/87 and all twelve sets of SLH-DSA), `verify` alone for LMS, HSS, XMSS and XMSS^MT, `rsaKeygen`, `rsaSign` and `rsaVerify` (PSS, PKCS#1 v1.5), `vrf` (ECVRF, RFC 9381) |

The code is laid out the same way: `lib/src/engine/<library>/`, one file
per topic, each opening with what it teaches.

```dart
import 'package:bitanon_toolbox/engine.dart';

print(runJson('hash', '{"input": "abc", "algorithms": ["sha256"]}'));
// {"ok":true,"bytes":3,"results":[{"id":"sha256","name":"SHA-256",
//   "kind":"secure","value":"ba7816bf..."}],"dart":"import 'package:hashlib..."}
```

Errors come back as `{"ok": false, "error": "..."}` with a message meant for
the person using the tool.

## Command line

Linux and macOS (installs to `~/.local/bin`):

```sh
curl -fsSL https://raw.githubusercontent.com/bitanon/toolbox/main/install.sh | sh
```

Windows (PowerShell; installs to `%LOCALAPPDATA%\bitanon\bin` and adds it to
your `PATH`):

```powershell
irm https://raw.githubusercontent.com/bitanon/toolbox/main/install.ps1 | iex
```

Both download the binary for your system from the latest
[release](https://github.com/bitanon/toolbox/releases) and check it against
the release's `SHA256SUMS`. Set `BITANON_VERSION` to pick a version, or
`BITANON_INSTALL_DIR` to install elsewhere. You can also download a binary
from the releases page yourself, or, with the Dart SDK, install from source:

```sh
dart pub global activate --source git https://github.com/bitanon/toolbox
```

### Use

```sh
bitanon hash abc
bitanon hash --file archive.zip --algorithm sha256,blake2b256
echo -n "hello" | bitanon convert --to base64
bitanon aead-encrypt "secret" --key $(bitanon random --length 32)
bitanon uuid --version 7 --count 3
bitanon sign-keygen                      # then: sign, verify (exit code 1 if not valid)
bitanon bech32 --direction decode npub10elfcs4fr0l0r8af98jlmgdh9c8tcxjvz9qkw038js35mp4dma8qzvjptg
bitanon hash abc --dart                  # the Dart program behind the answer
bitanon rsa-keygen > key.pem             # then: rsa-sign, rsa-verify, rsa-encrypt, rsa-decrypt
bitanon help                             # every tool by topic; bitanon help <tool> for options
```

Data comes from the argument, `--file`, or standard input (read byte for
byte). `--json` prints the full result, and `--dart` the Dart program that
gives it. Exit codes: 0 success, 1 failure or
no match, 2 usage mistake.

## MCP server

`bitanon mcp` is a [Model Context Protocol](https://modelcontextprotocol.io)
server on stdio that offers every tool to AI agents, so they compute hashes,
encodings and keys with tested code instead of guessing. It reads nothing
from disk and makes no network requests.

```json
{
  "mcpServers": {
    "bitanon": { "command": "/home/you/.local/bin/bitanon", "args": ["mcp"] }
  }
}
```

With Claude Code: `claude mcp add bitanon -- ~/.local/bin/bitanon mcp`. If
`bitanon` is on your `PATH`, the bare name works as the command.

## Development

```sh
dart pub upgrade          # newest published libraries (no lockfile on purpose)
dart test -p vm           # known-answer tests
dart compile js -O2 --no-source-maps web/main.dart -o build/engine.js
node tool/check_js.mjs build/engine.js   # the same answers in JavaScript

dart run bin/bitanon.dart hash abc       # the command, from source
dart compile exe bin/bitanon.dart -o build/bitanon
node tool/check_cli.mjs build/bitanon    # the binary, end to end
dart run tool/check_snippets.dart        # every `dart` program compiles, runs and agrees
dart run tool/check_latest.dart          # no library is held back by pubspec.yaml
```

Layout: `lib/src/engine/` is the engine, one folder per library
(`convertlib/`, `hashlib/`, `cipherlib/`) and one file per topic;
`lib/src/engine/options.dart` lists every choice the operations take, with
display names, and bitanon.dev builds its menus from it.
`lib/src/frontend/` holds the `bitanon` command and MCP server:
`tools.dart` lists the tools once, grouped by topic, and the command's
flags, its help and the MCP schemas all come from it.

Releases: bump `version:` in `pubspec.yaml` and
`lib/src/frontend/version.dart`, rename `# _next_` in the
CHANGELOG to `# X.Y.Z`, and push that commit to main. CI sees the untagged
version, builds the binaries, and creates the `vX.Y.Z` tag and GitHub
release.

The web pages live in [bitanon/bitanon.github.io](https://github.com/bitanon/bitanon.github.io)
(`src/pages/toolbox/`), which builds this engine on every deploy.

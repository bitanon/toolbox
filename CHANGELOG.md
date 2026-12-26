# _next_

- On cipherlib 0.12 and hashlib 4.2.6.
- The tools are grouped by topic, such as hashes, passwords or signatures, in place of the library they run on: `bitanon help` lists them so, and over MCP each names its group in `_meta` as `bitanon.dev/group`. In `options`, signatures, key agreements and KEMs name their `family`, to group long menus.
- `sign-keygen`, `sign` and `verify`: ECDSA on P-256, P-521, secp256k1 and the Brainpool curves (as `r` then `s`, or DER), Schnorr signatures as Bitcoin uses them (BIP 340), and the twelve sets of the post-quantum SLH-DSA. `verify` also takes the stateful LMS, HSS, XMSS and XMSS^MT, which only verify. In `options`, `slow` marks the SLH-DSA sets that take seconds to sign with.
- `key-agreement`: ECDH on the same curves, and Diffie-Hellman in the ffdhe (RFC 7919) and modp (RFC 3526) groups. In `options`, `privateKeys` lists the sizes a private key can have, in place of `privateKey`.
- `mlkem`: FrodoKEM, with AES or SHAKE. Both have keys of the same size, so `encaps` and `decaps` need the `algorithm` for these.
- New `rsa-keygen`, `rsa-sign`, `rsa-verify` (PSS and PKCS#1 v1.5), `rsa-encrypt` and `rsa-decrypt` (OAEP), with keys in PEM.
- New `hpke` (RFC 9180), to encrypt a message to a public key; `vrf` (RFC 9381), a random output with a proof; and `key-pem`, which reads elliptic-curve keys from PEM files, as OpenSSL writes them, and writes them.

# 0.3.0

- On cipherlib 0.11, hashlib 4.2.5 and convertlib 4.4.4. A weekly CI job fails when `pubspec.yaml` holds a newer library back, as it did with cipherlib 0.11.
- `sign-keygen`, `sign` and `verify`: Ed25519, Ed25519ph, ECDSA P-384 (as `r` then `s`, or DER) and the post-quantum ML-DSA-44, 65 and 87, with a context where the scheme takes one.
- `key-agreement`: X25519 and ECDH P-384, a whole exchange with HKDF and a sealed message, or one side on its own.
- `mlkem` runs the hybrids X-Wing and MLKEM1024-P384 too, picked with `algorithm`; `level` still works. In `options`, `kems` replaces `mlkem`.
- `aead-encrypt` and `aead-decrypt`: AES-SIV, AES-EAX and AES-OCB. `mac`: AES-CMAC. In `options`, a MAC has `keySizes` in place of `keySize`.
- `key-wrap`: AES-KW and AES-KWP. `ff1`: format-preserving encryption.
- `pem` reads every block of a PEM file, or writes one. `unicode` says whether text is in Normalization Form C, and gives it if not.
- Fix: a sealed box made with a nonce of an unusual size, such as 13 bytes for AES-CCM, could not be opened. `nonceSize` names the size.
- Fix: `bech32` and `multibase` with `--direction decode` took text from a file or standard input as raw bytes, and failed.
- Fix: the Dart program for `unicode` cut text after 40 characters.

# 0.2.0

- **Breaking:** on cipherlib 0.10, hashlib 4.2 and convertlib 4.4. The `aes` operation is now `blockCipher` (the `aes` op and tool name still work); its CCM mode moved to `aeadEncrypt`/`aeadDecrypt` as `aes-ccm`. AES-XTS refuses a key whose two halves are equal, as cipherlib 0.10 does. Format ids are now the names of convertlib's `Codecs` (`base64UrlSafeNoPadding`, `base32Crockford`, ...); the 0.1 ids still work.
- Every result carries `dart`: a program, on the libraries' public API, that gives the same answer. `bitanon <tool> --dart` prints it; MCP results leave it out. `tool/check_snippets.dart` checks that each one compiles and runs.
- Tools are grouped by the library they run on, and each names it in its help, with a link to its documentation.
- convertlib: each of its byte encodings and character sets as a `convert` format (51 in all: Base32 Geohash and z-base-32, Base64 MIME, IMAP and bcrypt, Base85 Git and IPv6, quoted-printable, UTF-16/32, Latin-1, ASCII, ...); `transcode` (Punycode, IDNA, IMAP UTF-7); `unicode` (code points and their UTF-8/16/32 bytes); `bech32` (Bech32, Bech32m, Nostr keys); `segwit` (Bitcoin addresses); `multibase`; `bigint`; `crypt` (the fields of a PHC or crypt string).
- hashlib: BLAKE3, Whirlpool, Streebog, rapidhash, CRC-32C, CRC-16/MODBUS and /XMODEM, CRC-64/XZ, each labelled secure, legacy, fast or checksum; `mac` with keyed BLAKE2b, BLAKE2s, BLAKE3 and Poly1305; `hkdf`; Argon2 presets; TOTP codes either side of now and the `otpauth://` URI; seeded generators for `random`; UUID v8.
- cipherlib: AES-GCM-SIV, AES-CCM and XSalsa20-Poly1305 (secretbox) as AEADs, with the sealed box (nonce, ciphertext and tag in one Base64 string); `blockCipher` adds Blowfish and Twofish; `streamCipher` for ChaCha20, XChaCha20, Salsa20, XSalsa20 and XOR; a seed for repeatable ML-KEM keys.
- `mlkem` runs one step on its own (`mode`: `keygen`, `encaps`, `decaps`), reading the parameter set from the key or ciphertext size, and accepts the 64-byte seed in place of a decapsulation key. The exchange returns the seed and the decapsulation key, seals a `message` with XChaCha20-Poly1305 under the shared secret, and with `tamper` flips a ciphertext bit to show implicit rejection. Checked against NIST ACVP keygen and decapsulation vectors.
- New `options` operation: every hash, MAC, AEAD, block cipher and mode, padding, stream cipher, format, Argon2 preset, generator, UUID version and ML-KEM parameter set, with display names. bitanon.dev builds its menus from it.
- The JavaScript checks cover XXH32, XXH64, XXH3 and XXH128 and fail if any hash gives no value on the web; the old "not available in the browser" path is gone (hashlib 4 runs every hash there).
- `tool/check_snippets.dart` writes, analyzes and runs every `dart` program and checks that it prints the engine's answer; CI runs it.
- The command and MCP server moved to `lib/src/frontend/`; the leftover npm build is removed.

# 0.1.0

- Add the `bitanon` command and `bitanon mcp`, an MCP server on stdio, over the same engine. They ship as native binaries for Linux, macOS and Windows.
- Initial engine for the Bitanon Toolbox: hashing, HMAC, encodings, password hashing, key derivation, authenticated encryption, ML-KEM, UUIDs, secure random and TOTP over convertlib, hashlib and cipherlib.
- Add URL (percent) encoding, Punycode, AES in ECB, CBC, CTR, CFB, OFB, CCM, PCBC, IGE and XTS modes with a padding choice, keyed BLAKE2, HOTP, SHAKE at any output length, and MD2, Keccak-224/384, BLAKE2b-160/384, BLAKE2s-128/160/224 and RIPEMD-128/256/320.

# bitanon

Hash, encode, encrypt and generate on your machine, from the command line or
from an AI agent over MCP. It is the [Bitanon Toolbox](https://bitanon.dev/toolbox/)
engine, built on the [convertlib](https://bitanon.dev/convertlib/),
[hashlib](https://bitanon.dev/hashlib/) and [cipherlib](https://bitanon.dev/cipherlib/)
Dart libraries, which are tested against the official test vectors of each
specification. Nothing leaves your machine.

```sh
npx bitanon hash abc
# ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad

npx bitanon convert "hello" --to base64
npx bitanon hash --file archive.zip --algorithm sha256,blake2b256
npx bitanon uuid --version 7
npx bitanon help
```

## MCP server

`bitanon mcp` serves every tool over stdio. For example, in Claude Desktop's
`claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "bitanon": { "command": "npx", "args": ["-y", "bitanon", "mcp"] }
  }
}
```

or with Claude Code: `claude mcp add bitanon -- npx -y bitanon mcp`.

## Native binaries

This package is the engine compiled to JavaScript. Native binaries for Linux,
macOS and Windows, which run password hashing much faster, are on the
[GitHub releases](https://github.com/bitanon/toolbox/releases) page.

Docs: [bitanon.dev/toolbox/cli](https://bitanon.dev/toolbox/cli/).
License: BSD-3-Clause.

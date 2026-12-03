// Copyright (c) 2026, Sudipto Chandra
// All rights reserved. Check LICENSE file for details.

/// The `bitanon` command line and MCP server, over the same engine as
/// bitanon.dev/toolbox. Platform code implements [Host]; everything else is
/// shared by the native and the Node.js builds.
library;

export 'src/call.dart' show callTool, checkArguments;
export 'src/catalog.dart' show Param, Tool, findTool, formats, tools;
export 'src/cli.dart' show overview, render, runCli, toolHelp;
export 'src/host.dart' show Host, HostError;
export 'src/mcp.dart' show McpServer, mcpProtocolVersions, serveMcp;
export 'src/version.dart' show toolboxVersion;

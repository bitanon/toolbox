// Copyright (c) 2026, Sudipto Chandra
// All rights reserved. Check LICENSE file for details.

/// The `bitanon` command line and MCP server, over the same engine as
/// bitanon.dev/toolbox. Platform code implements [Host]; everything else is
/// platform-free.
library;

export 'src/frontend/call.dart' show callTool, checkArguments;
export 'src/frontend/tools.dart'
    show Param, Tool, findTool, formats, groupOf, toolGroups, tools;
export 'src/frontend/cli.dart' show overview, render, runCli, toolHelp;
export 'src/frontend/host.dart' show Host, HostError;
export 'src/frontend/mcp.dart' show McpServer, mcpProtocolVersions, serveMcp;
export 'src/frontend/version.dart' show toolboxVersion;

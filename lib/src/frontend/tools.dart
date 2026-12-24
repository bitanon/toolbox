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

/// Every tool, in the order `bitanon help` lists them.
final List<Tool> tools = [
  ...convertlibTools,
  ...hashlibTools,
  ...cipherlibTools,
];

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

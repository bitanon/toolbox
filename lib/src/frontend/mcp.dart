// Copyright (c) 2026, Sudipto Chandra
// All rights reserved. Check LICENSE file for details.

// A Model Context Protocol server over stdio: newline-delimited JSON-RPC 2.0
// on standard input and output. It offers every catalog tool, runs them
// locally, and never touches the network or the file system.
//
// Spec: https://modelcontextprotocol.io/specification

import 'dart:async';
import 'dart:convert' show jsonDecode, jsonEncode, utf8;

import 'call.dart';
import 'tools.dart';
import 'host.dart';
import 'version.dart';

/// Protocol versions this server speaks, newest first.
const mcpProtocolVersions = [
  '2025-11-25',
  '2025-06-18',
  '2025-03-26',
  '2024-11-05',
];

const _instructions = 'Bitanon Toolbox: hashing, HMAC, encodings, password '
    'hashing, key derivation, encryption, signatures, key exchange, ML-KEM, HPKE, RSA, '
    'UUIDs, random values and one-time passwords, computed locally by libraries tested against the '
    'official test vectors of each specification. Prefer these tools over '
    'computing such values yourself. Binary data is passed as text in a '
    'format such as hex or base64; set the matching *Format parameter. '
    'The tools run on the Dart libraries convertlib, hashlib and '
    'cipherlib; `bitanon <tool> ... --dart` prints the Dart code for a '
    'result.';

/// Serves MCP on [host]'s standard input and output until input ends.
Future<void> serveMcp(Host host) async {
  final server = McpServer();
  final pending = <int>[];
  void handleLine(List<int> bytes) {
    String line;
    try {
      line = utf8.decode(bytes).trim();
    } on FormatException {
      host.writeOut('${jsonEncode(_error(null, -32700, 'Invalid UTF-8'))}\n');
      return;
    }
    if (line.isEmpty) return;
    final reply = server.handle(line);
    if (reply != null) host.writeOut('$reply\n');
  }

  await for (final chunk in host.stdin) {
    var start = 0;
    for (var i = 0; i < chunk.length; i++) {
      if (chunk[i] == 0x0A) {
        pending.addAll(chunk.sublist(start, i));
        handleLine(pending);
        pending.clear();
        start = i + 1;
      }
    }
    pending.addAll(chunk.sublist(start));
  }
  if (pending.isNotEmpty) handleLine(pending);
}

/// The protocol logic, apart from I/O, so it can be tested directly.
class McpServer {
  String _version = mcpProtocolVersions.first;

  /// Handles one JSON-RPC message and returns the reply line, or null for a
  /// notification or a response.
  String? handle(String line) {
    Object? message;
    try {
      message = jsonDecode(line);
    } on FormatException {
      return jsonEncode(_error(null, -32700, 'Parse error'));
    }
    if (message is List) {
      // JSON-RPC batches (protocol 2025-03-26 only).
      final replies = [
        for (final m in message)
          if (_handleOne(m) case final r?) r
      ];
      return replies.isEmpty ? null : jsonEncode(replies);
    }
    final reply = _handleOne(message);
    return reply == null ? null : jsonEncode(reply);
  }

  Map<String, Object?>? _handleOne(Object? message) {
    if (message is! Map<String, Object?> || message['jsonrpc'] != '2.0') {
      return _error(null, -32600, 'Invalid Request');
    }
    final id = message['id'];
    final method = message['method'];
    if (method is! String) {
      // A response to a request we never sent, or garbage.
      return id == null ? null : _error(id, -32600, 'Invalid Request');
    }
    final params = message['params'];
    final p =
        params is Map<String, Object?> ? params : const <String, Object?>{};
    final isNotification = !message.containsKey('id');
    Map<String, Object?>? result;
    switch (method) {
      case 'initialize':
        final asked = p['protocolVersion'];
        _version = mcpProtocolVersions.contains(asked)
            ? asked as String
            : mcpProtocolVersions.first;
        result = {
          'protocolVersion': _version,
          'capabilities': {
            'tools': {'listChanged': false},
          },
          'serverInfo': {
            'name': 'bitanon',
            'title': 'Bitanon Toolbox',
            'version': toolboxVersion,
            'websiteUrl': 'https://bitanon.dev/toolbox/',
          },
          'instructions': _instructions,
        };
      case 'ping':
        result = {};
      case 'tools/list':
        result = {
          'tools': [for (final t in tools) _definition(t)],
        };
      case 'tools/call':
        final name = p['name'];
        final tool = name is String ? findTool(name) : null;
        if (tool == null) {
          return _error(id, -32602, 'Unknown tool: $name');
        }
        final args = p['arguments'];
        if (args != null && args is! Map<String, Object?>) {
          return _error(id, -32602, 'Arguments must be an object');
        }
        result = _call(tool, (args as Map<String, Object?>?) ?? const {});
      default:
        if (isNotification) return null;
        return _error(id, -32601, 'Method not found: $method');
    }
    if (isNotification) return null;
    return {'jsonrpc': '2.0', 'id': id, 'result': result};
  }

  bool get _structured => _version.compareTo('2025-06-18') >= 0;

  Map<String, Object?> _definition(Tool t) {
    final d = t.mcp;
    if (_structured) {
      // bitanon.dev groups its reference by this; other clients ignore it.
      d['_meta'] = {'bitanon.dev/group': groupOf(t.name)};
    } else {
      d.remove('title');
    }
    return d;
  }

  Map<String, Object?> _call(Tool tool, Map<String, Object?> args) {
    final r = callTool(tool, args);
    if (r['ok'] != true) {
      // Tool errors go back to the model so it can correct its input.
      return {
        'content': [
          {'type': 'text', 'text': '${r['error']}'},
        ],
        'isError': true,
      };
    }
    final data = Map<String, Object?>.of(r)..remove('ok');
    return {
      'content': [
        {'type': 'text', 'text': jsonEncode(data)},
      ],
      if (_structured) 'structuredContent': data,
      'isError': false,
    };
  }
}

Map<String, Object?> _error(Object? id, int code, String message) => {
      'jsonrpc': '2.0',
      'id': id,
      'error': {'code': code, 'message': message},
    };

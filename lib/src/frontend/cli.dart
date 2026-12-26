// Copyright (c) 2026, Sudipto Chandra
// All rights reserved. Check LICENSE file for details.

// The `bitanon` command. Every tool's flags come from its entry in the
// catalog, so the command line and the MCP server can't drift apart.

import 'dart:convert' show jsonEncode, utf8;
import 'dart:typed_data';

import 'package:convertlib/convertlib.dart' show toHex;

import 'call.dart';
import 'tools.dart';
import 'host.dart';
import 'mcp.dart';
import 'version.dart';

/// Runs the `bitanon` command and returns its exit code: 0 on success, 1
/// when a tool fails or a password does not match, 2 for a usage mistake.
Future<int> runCli(Host host) async {
  final args = host.arguments;
  if (args.isEmpty || const ['-h', '--help', 'help'].contains(args.first)) {
    if (args.length > 1) {
      final tool = findTool(args[1]);
      if (tool == null) return _usageError(host, 'Unknown tool "${args[1]}".');
      host.writeOut(toolHelp(tool));
      return 0;
    }
    host.writeOut(overview());
    return 0;
  }
  final command = args.first;
  if (command == '--version' || command == '-v' || command == 'version') {
    host.writeOut('bitanon $toolboxVersion\n');
    return 0;
  }
  if (command == 'list') {
    for (final t in tools) {
      host.writeOut('${t.name}\n');
    }
    return 0;
  }
  if (command == 'mcp') {
    if (args.length > 1) {
      return _usageError(host, '"bitanon mcp" takes no arguments.');
    }
    await serveMcp(host);
    return 0;
  }
  final tool = findTool(command);
  if (tool == null) {
    return _usageError(
        host,
        'Unknown tool "$command". '
        'Run "bitanon help" to see the tools.');
  }

  final _Parsed parsed;
  try {
    parsed = _parse(tool, args.sublist(1));
  } on _UsageError catch (e) {
    return _usageError(host, e.message, tool);
  }
  if (parsed.help) {
    host.writeOut(toolHelp(tool));
    return 0;
  }

  final values = parsed.values;
  final data = tool.data;
  if (data != null && !values.containsKey(data)) {
    Uint8List? bytes;
    if (parsed.file != null) {
      try {
        bytes = host.readFile(parsed.file!);
      } on HostError catch (e) {
        host.writeErr('bitanon: ${e.message}\n');
        return 1;
      }
    } else if (!host.stdinIsTerminal && tool.readsStdin(values)) {
      final builder = BytesBuilder(copy: false);
      await for (final chunk in host.stdin) {
        builder.add(chunk);
      }
      bytes = builder.takeBytes();
    }
    if (bytes != null) {
      final format = tool.dataFormat;
      if (format != null && tool.takesRawBytes(values)) {
        // Raw bytes go in as hex, so binary files work.
        values[data] = toHex(bytes);
        values[format] = 'hex';
      } else {
        String text;
        try {
          text = utf8.decode(bytes);
        } on FormatException {
          host.writeErr('bitanon: The input is not valid UTF-8 text.\n');
          return 1;
        }
        // A single trailing newline comes from `echo` or an editor, not
        // from the user; keep it when the bytes are passed as text with an
        // explicit format, where it may matter.
        if (format == null || !values.containsKey(format)) {
          text = _chompNewline(text);
        }
        values[data] = text;
      }
    }
  } else if (parsed.file != null) {
    return _usageError(
        host,
        data == null
            ? '"${tool.name}" does not read files.'
            : 'Give the ${tool.param(data)!.name} as an argument or with '
                '--file, not both.',
        tool);
  }

  for (final p in tool.params) {
    if (p.required && !values.containsKey(p.name)) {
      final how = p.name == data
          ? ' Pass it as an argument, with --file, or on standard input.'
          : ' Pass ${p.flag} <value>.';
      return _usageError(host, '"${tool.name}" needs the ${p.name}.$how', tool);
    }
  }

  final result = callTool(tool, values, withDart: parsed.dart);
  if (parsed.dart && !parsed.json) {
    if (result['ok'] != true) {
      host.writeErr('bitanon: ${result['error']}\n');
      return 1;
    }
    host.writeOut('${result['dart']}\n');
    return 0;
  }
  if (parsed.json) {
    host.writeOut('${jsonEncode(result)}\n');
    return result['ok'] == true && result['match'] != false ? 0 : 1;
  }
  if (result['ok'] != true) {
    host.writeErr('bitanon: ${result['error']}\n');
    return 1;
  }
  host.writeOut(render(tool, result, values));
  return result['match'] == false ? 1 : 0;
}

int _usageError(Host host, String message, [Tool? tool]) {
  host.writeErr('bitanon: $message\n');
  host.writeErr(tool == null
      ? 'Run "bitanon help" for usage.\n'
      : 'Run "bitanon ${tool.name} --help" for usage.\n');
  return 2;
}

String _chompNewline(String s) {
  if (s.endsWith('\r\n')) return s.substring(0, s.length - 2);
  if (s.endsWith('\n')) return s.substring(0, s.length - 1);
  return s;
}

// ---------------------------------------------------------------- parsing

class _UsageError implements Exception {
  final String message;
  const _UsageError(this.message);
}

class _Parsed {
  final values = <String, Object?>{};
  String? file;
  bool json = false;
  bool dart = false;
  bool help = false;
}

_Parsed _parse(Tool tool, List<String> args) {
  final out = _Parsed();
  var positional = false;
  for (var i = 0; i < args.length; i++) {
    final arg = args[i];
    if (positional || !arg.startsWith('--') || arg == '--') {
      if (arg == '--' && !positional) {
        positional = true;
        continue;
      }
      if (arg == '-h' && !positional) {
        out.help = true;
        continue;
      }
      final data = tool.data;
      if (data == null) {
        throw _UsageError('"${tool.name}" takes no arguments, only flags.');
      }
      if (out.values.containsKey(data)) {
        throw const _UsageError('Too many arguments. Quote text that has '
            'spaces.');
      }
      out.values[data] = arg;
      continue;
    }
    var name = arg.substring(2);
    String? inline;
    final eq = name.indexOf('=');
    if (eq >= 0) {
      inline = name.substring(eq + 1);
      name = name.substring(0, eq);
    }
    String takeValue() {
      if (inline != null) return inline;
      if (i + 1 >= args.length) throw _UsageError('--$name needs a value.');
      return args[++i];
    }

    switch (name) {
      case 'help':
        out.help = true;
        continue;
      case 'json':
        out.json = true;
        continue;
      case 'dart':
        out.dart = true;
        continue;
      case 'file':
        if (tool.data == null) {
          throw _UsageError('"${tool.name}" does not read files.');
        }
        out.file = takeValue();
        continue;
    }

    var negate = false;
    var p = _paramForFlag(tool, name);
    if (p == null && name.startsWith('no-')) {
      p = _paramForFlag(tool, name.substring(3));
      negate = p != null && p.type == 'boolean';
      if (!negate) p = null;
    }
    if (p == null) throw _UsageError('Unknown option --$name.');

    switch (p.type) {
      case 'boolean':
        if (negate) {
          if (inline != null) throw _UsageError('--$name takes no value.');
          out.values[p.name] = false;
        } else if (inline != null) {
          if (inline != 'true' && inline != 'false') {
            throw _UsageError('--$name must be true or false.');
          }
          out.values[p.name] = inline == 'true';
        } else {
          out.values[p.name] = true;
        }
      case 'integer':
        final text = takeValue();
        final n = int.tryParse(text.trim());
        if (n == null) throw _UsageError('--$name must be a whole number.');
        out.values[p.name] = n;
      case 'array':
        final list = (out.values[p.name] as List<String>?) ?? <String>[];
        list.addAll(takeValue()
            .split(',')
            .map((s) => s.trim())
            .where((s) => s.isNotEmpty));
        out.values[p.name] = list;
      default:
        out.values[p.name] = takeValue();
    }
  }
  return out;
}

/// The parameter for `--name`. A list parameter also answers to its
/// singular (`--algorithm` for `--algorithms`).
Param? _paramForFlag(Tool tool, String name) {
  for (final p in tool.params) {
    final flag = p.flag.substring(2);
    if (flag == name) return p;
    if (p.type == 'array' && flag == '${name}s') return p;
  }
  return null;
}

// ---------------------------------------------------------------- output

/// The result in plain text: the value alone when there is one, otherwise
/// one `name: value` line per field.
String render(
    Tool tool, Map<String, Object?> result, Map<String, Object?> args) {
  final r = Map<String, Object?>.of(result)..remove('ok');
  final b = StringBuffer();
  void lines(Map<String, Object?> fields) {
    final width =
        fields.keys.fold<int>(0, (w, k) => k.length > w ? k.length : w);
    fields.forEach((k, v) {
      if (v != null) b.writeln('${'$k:'.padRight(width + 1)} $v');
    });
  }

  switch (tool.op) {
    case 'hash':
      final results = (r['results'] as List).cast<Map<String, Object?>>();
      if (results.length == 1) {
        final one = results.single;
        b.writeln(one['value'] ?? one['note']);
      } else {
        lines({
          for (final x in results) x['name'] as String: x['value'] ?? x['note']
        });
      }
    case 'hmac':
    case 'mac':
    case 'convert':
    case 'punycode':
    case 'transcode':
    case 'random':
    case 'keyWrap':
    case 'ff1':
      b.writeln(r['value']);
    case 'argon2Hash':
    case 'bcryptHash':
      b.writeln(r['encoded']);
    case 'argon2Verify':
    case 'bcryptVerify':
      b.writeln(r['match'] == true ? 'match' : 'no match');
    case 'scrypt':
    case 'pbkdf2':
    case 'hkdf':
      b.writeln(r['hex']);
    case 'aeadEncrypt':
      lines({
        'sealed': r['sealed'],
        'ciphertext': r['ciphertext'],
        'tag': r['tag'],
        'nonce': r['nonce'],
      });
    case 'aeadDecrypt':
    case 'rsaDecrypt':
      b.writeln(r['text'] ?? r['hex']);
    case 'blockCipher':
    case 'streamCipher':
      final decrypt = args['direction'] == 'decrypt';
      final iv = r['iv'] ?? r['nonce'];
      if (decrypt) {
        final text = args['outputFormat'] == null ? r['text'] : null;
        b.writeln(text ?? r['value']);
      } else if (iv == null) {
        b.writeln(r['value']);
      } else {
        lines({'value': r['value'], r['iv'] != null ? 'iv' : 'nonce': iv});
      }
    case 'uuid':
      for (final v in r['values'] as List) {
        b.writeln(v);
      }
    case 'totp':
      b.writeln(r['code']);
    case 'hotp':
      for (final c in (r['codes'] as List).cast<Map<String, Object?>>()) {
        b.writeln('${c['counter']} ${c['code']}');
      }
    case 'unicode':
      lines({
        'code points': r['codePoints'],
        'UTF-8 bytes': r['utf8Bytes'],
        'UTF-16 units': r['utf16Units'],
        'UTF-32 bytes': r['utf32Bytes'],
        'NFC': r['isNfc'] == true ? 'yes' : 'no, NFC is ${r['nfc']}',
      });
      for (final c in (r['characters'] as List).cast<Map<String, Object?>>()) {
        b.writeln('${c['codePoint']}  ${c['char']}  UTF-8 ${c['utf8']}  '
            'UTF-16 ${c['utf16']}');
      }
    case 'bech32':
    case 'segwit':
      if (r['value'] != null) {
        b.writeln(r['value']);
      } else {
        lines(r);
      }
    case 'multibase':
      final results = r['results'];
      if (results is List) {
        final rows = results.cast<Map<String, Object?>>();
        if (rows.length == 1) {
          b.writeln(rows.single['value']);
        } else {
          lines({for (final x in rows) x['base'] as String: x['value']});
        }
      } else {
        lines({'base': r['base'], 'value': r['value'], 'text': r['text']});
      }
    case 'crypt':
      final params = r.remove('params') as Map? ?? const {};
      lines({
        'id': r['id'],
        'version': r['version'],
        for (final e in params.entries) '${e.key}': e.value,
        'salt': r['salt'],
        'hash': r['hash'],
      });
    case 'pem':
      final blocks = r['blocks'] as List?;
      if (blocks == null) {
        b.write(r['value']);
      } else {
        for (final x in blocks.cast<Map<String, Object?>>()) {
          lines(
              {'label': x['label'], 'bytes': x['bytes'], 'value': x['value']});
        }
      }
    case 'signKeygen':
      lines({
        'name': r['name'],
        'seed': r['seed'],
        'privateKey': r['privateKey'],
        'publicKey': r['publicKey'],
      });
    case 'sign':
      lines({'signature': r['signature'], 'publicKey': r['publicKey']});
    case 'verify':
    case 'rsaVerify':
      b.writeln(r['match'] == true ? 'valid' : 'not valid');
      if (r['note'] != null) b.writeln(r['note']);
    case 'rsaKeygen':
      b
        ..write(r['privateKey'])
        ..write(r['publicKey']);
    case 'rsaSign':
      b.writeln(r['signature']);
    case 'rsaEncrypt':
      b.writeln(r['ciphertext']);
    case 'keyPem':
      if (r['value'] case final String pem) {
        b.write(pem);
      } else {
        lines(r);
      }
    case 'hpke':
      if (args['mode'] == 'open') {
        b.writeln(r['text'] ?? r['hex']);
      } else {
        lines(r);
      }
    case 'vrf':
      final match = r.remove('match');
      if (match != null) {
        b.writeln(match == true ? 'valid' : 'not valid');
        r.remove('name');
      }
      lines(r);
    case 'keyAgreement':
      final message = r.remove('message') as Map?;
      lines({
        ...r,
        if (message != null) 'sealed': message['sealed'],
        if (message != null) 'opened': message['opened'],
      });
    case 'mlkem':
      final message = r['message'] as Map?;
      lines({
        'name': r['name'],
        'seed': r['seed'],
        'encapsulationKey': r['encapsulationKey'],
        'decapsulationKey': r['decapsulationKey'],
        'ciphertext': r['ciphertext'],
        'sharedSecret': r['sharedSecret'],
        'bobSecret': r['bobSecret'],
        'aliceSecret': r['aliceSecret'],
        'match': r['match'],
        if (message != null) 'sealed': message['sealed'],
        if (message != null) 'opened': message['opened'] ?? '(refused)',
      });
    default:
      lines(r);
  }
  return b.toString();
}

// ---------------------------------------------------------------- help

/// `bitanon help`.
String overview() {
  final b = StringBuffer()
    ..writeln('bitanon $toolboxVersion: hash, encode, encrypt and generate on '
        'your machine.')
    ..writeln()
    ..writeln('Usage: bitanon <tool> [data] [options]')
    ..writeln('       bitanon mcp          Run as an MCP server on stdio')
    ..writeln('       bitanon help <tool>  Show a tool\'s options');
  final width =
      tools.fold<int>(0, (w, t) => t.name.length > w ? t.name.length : w);
  String? group;
  for (final t in tools) {
    if (groupOf(t.name) case final g when g != group) {
      group = g;
      b
        ..writeln()
        ..writeln('${g ?? 'More'}:');
    }
    b.writeln('  ${t.name.padRight(width)}  ${t.summary}');
  }
  b
    ..writeln()
    ..writeln('Data comes from the argument, --file <path>, or standard '
        'input.')
    ..writeln('Add --json to any tool for machine-readable output, or --dart '
        'to see')
    ..writeln('the Dart code that gives the same result with the library.')
    ..writeln()
    ..writeln('Docs: https://bitanon.dev/toolbox/cli/');
  return b.toString();
}

/// `bitanon <tool> --help`.
String toolHelp(Tool tool) {
  final b = StringBuffer()
    ..writeln(tool.description)
    ..writeln()
    ..writeln('Runs on ${tool.library}: ${tool.learnMore}')
    ..writeln();
  final data = tool.data == null ? null : tool.param(tool.data!);
  b.writeln(data == null
      ? 'Usage: bitanon ${tool.name} [options]'
      : 'Usage: bitanon ${tool.name} [${data.name}] [options]');
  if (data != null) {
    b
      ..writeln()
      ..writeln('The ${data.name} comes from the argument, --file <path>, or '
          'standard input'
          '${tool.dataModes == null ? '' : ' (in ${tool.dataModes!.join(' and ')} mode)'}.');
    if (tool.dataFormat != null) {
      b.writeln('File and standard input bytes are read as is, unless you '
          'set ${tool.param(tool.dataFormat!)!.flag}'
          '${tool.textDirection == null ? '' : ' or ${tool.textDirection}'}.');
    }
  }
  b
    ..writeln()
    ..writeln('Options:');
  final rows = <List<String>>[];
  for (final p in tool.params) {
    if (p.name == tool.data) continue;
    final flag = switch (p.type) {
      'boolean' => '${p.flag}, --no-${p.flag.substring(2)}',
      'integer' => '${p.flag} <n>',
      'array' => '${p.flag} <a,b,...>',
      _ => '${p.flag} <value>',
    };
    final def = tool.defaults[p.name] ?? p.defaultValue;
    final defText =
        def == null ? '' : ' Default: ${def is List ? def.join(',') : def}.';
    rows.add(
        [flag, '${p.description}$defText${p.required ? ' Required.' : ''}']);
    final choices = p.choices;
    if (choices != null && choices.length <= 12) {
      rows.add(['', 'One of: ${choices.join(', ')}.']);
    }
  }
  if (data != null) {
    rows.add(['--file <path>', 'Read the ${data.name} from a file.']);
  }
  rows
    ..add(['--json', 'Print the full result as JSON.'])
    ..add(['--dart', 'Print the Dart code that gives the same result.'])
    ..add(['-h, --help', 'Show this help.']);
  final width = rows.fold<int>(0, (w, r) => r[0].length > w ? r[0].length : w);
  for (final r in rows) {
    b.writeln('  ${r[0].padRight(width)}  ${r[1]}');
  }
  if (tool.params.any((p) => p.choices == formats)) {
    b
      ..writeln()
      ..writeln('Formats: ${formats.join(', ')}.');
  }
  final algos = tool.params.where((p) =>
      p.choices != null && p.choices!.length > 12 && p.choices != formats);
  for (final p in algos) {
    b
      ..writeln()
      ..writeln('${p.flag.substring(2)}: ${p.choices!.join(', ')}.');
  }
  return b.toString();
}

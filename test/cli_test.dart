// Copyright (c) 2026, Sudipto Chandra
// All rights reserved. Check LICENSE file for details.

// Tests for the `bitanon` command and the MCP server, run through a fake
// host. Expected digests come from the same published vectors as
// engine_test.dart: FIPS 180-4 (SHA-256 of "abc"), RFC 1321 (MD5),
// RFC 4231 test case 2 (HMAC-SHA-256), RFC 4648 (Base64) and RFC 4226
// appendix D (HOTP).

import 'dart:async';
import 'dart:convert';
import 'dart:io' show File;
import 'dart:typed_data';

import 'package:bitanon_toolbox/cli.dart';
import 'package:test/test.dart';

const sha256Abc =
    'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad';

class FakeHost implements Host {
  @override
  final List<String> arguments;
  final List<int>? input;
  final Map<String, List<int>> files;
  final out = StringBuffer();
  final err = StringBuffer();

  FakeHost(this.arguments, {this.input, this.files = const {}});

  @override
  bool get stdinIsTerminal => input == null;

  @override
  Stream<List<int>> get stdin =>
      input == null ? const Stream.empty() : Stream.value(input!);

  @override
  void writeOut(String text) => out.write(text);

  @override
  void writeErr(String text) => err.write(text);

  @override
  Uint8List readFile(String path) {
    final f = files[path];
    if (f == null) throw HostError('Cannot read "$path": no such file');
    return Uint8List.fromList(f);
  }
}

Future<(int, String, String)> cli(List<String> args,
    {String? stdin,
    List<int>? stdinBytes,
    Map<String, List<int>>? files}) async {
  final host = FakeHost(
    args,
    input: stdinBytes ?? (stdin == null ? null : utf8.encode(stdin)),
    files: files ?? const {},
  );
  final code = await runCli(host);
  return (code, host.out.toString(), host.err.toString());
}

void main() {
  group('cli', () {
    test('hash an argument with SHA-256 by default', () async {
      final (code, out, _) = await cli(['hash', 'abc']);
      expect(code, 0);
      expect(out, '$sha256Abc\n');
    });

    test('several algorithms print one line each', () async {
      final (_, out, _) =
          await cli(['hash', 'abc', '--algorithm', 'md5,sha256']);
      expect(out, contains('MD5:     900150983cd24fb0d6963f7d28e17f72'));
      expect(out, contains('SHA-256: $sha256Abc'));
    });

    test('standard input is hashed byte for byte, newline included', () async {
      // printf 'abc\n' | sha256sum
      final (_, out, _) = await cli(['hash'], stdin: 'abc\n');
      expect(out.trim(),
          'edeaaff3f1774ad2888673770c6d64097e391bc362d7d6fb34982ddf0efd18cb');
    });

    test('standard input is the message only in the modes that take one',
        () async {
      final (_, sealed, _) = await cli(['hpke', '--json'], stdin: 'hi');
      // Read as raw bytes, so shown in hex.
      expect((jsonDecode(sealed) as Map)['opened'], '6869');
      final (code, keys, _) =
          await cli(['hpke', '--mode', 'keygen', '--json'], stdin: 'hi');
      expect(code, 0);
      expect(jsonDecode(keys), contains('publicKey'));
    });

    test('binary files are read as bytes', () async {
      final (_, out, _) = await cli([
        'hash',
        '--file',
        'f.bin'
      ], files: {
        'f.bin': [0x61, 0x62, 0x63],
      });
      expect(out.trim(), sha256Abc);
      final (_, out2, _) = await cli([
        'convert',
        '--file',
        'f.bin'
      ], files: {
        'f.bin': [0, 255, 128],
      });
      expect(out2.trim(), '00ff80');
    });

    test('an explicit format reads standard input as text', () async {
      final (_, out, _) = await cli(
          ['convert', '--from', 'base64', '--to', 'text'],
          stdin: 'Zm9vYmFy\n');
      expect(out, 'foobar\n');
    });

    test('formatless data drops one trailing newline', () async {
      final (_, out, _) = await cli(['punycode'], stdin: 'bücher\n');
      expect(out, 'bcher-kva\n');
    });

    test('text to decode is read as text, bytes to encode as bytes', () async {
      const address = 'npub1qrlsx8f9n9';
      final files = {
        'a.bin': [0, 0xff],
      };
      final (_, out, _) =
          await cli(['bech32', '--file', 'a.bin'], files: files);
      expect(out, '$address\n');
      final (code, back, _) =
          await cli(['bech32', '--direction', 'decode'], stdin: '$address\n');
      expect(code, 0);
      expect(back, contains('00ff'));
      final (_, pem, _) = await cli(
          ['pem', '--direction', 'encode', '--label', 'X', '--file', 'a.bin'],
          files: files);
      expect(pem, '-----BEGIN X-----\nAP8=\n-----END X-----\n');
      final (_, block, _) = await cli(['pem'], stdin: '$pem$pem');
      expect(block, 'label: X\nbytes: 2\nvalue: 00ff\n' * 2);
    });

    test('sign and verify, with the exit code for the answer', () async {
      const public =
          'd75a980182b10ab7d54bfed3c964073a0ee172f3daa62325af021a68f707511a';
      final (_, signed, _) = await cli([
        'sign', 'hi', '--private-key', //
        '9d61b19deffd5a60ba844af492ec2cc44449c5697b326919703bac031cae7f60',
      ]);
      expect(signed, contains('publicKey: $public'));
      final signature = signed.split('\n').first.split(' ').last;
      final check = [
        'verify', '--public-key', public, '--signature', signature, //
      ];
      final (code, out, _) = await cli([...check, 'hi']);
      expect((code, out), (0, 'valid\n'));
      final (code2, out2, _) = await cli([...check, 'ho']);
      expect((code2, out2), (1, 'not valid\n'));
    });

    test('HMAC with flags', () async {
      final (_, out, _) = await cli([
        'hmac', 'what do ya want for nothing?', '--key', 'Jefe', //
      ]);
      expect(out.trim(),
          '5bdcc146bf60754e6a042426089575c75a003f089d2739839dec58b964ec3843');
    });

    test('--flag=value, integers and lists', () async {
      final (_, out, _) = await cli([
        'hotp', '--secret=GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ', '--count=3', //
      ]);
      expect(out, '0 755224\n1 287082\n2 359152\n');
    });

    test('booleans and --no- flags', () async {
      final (_, out, _) = await cli([
        'random', '--kind', 'string', '--length', '40', '--no-upper',
        '--no-numeric', //
      ]);
      expect(out.trim(), matches(RegExp(r'^[a-z]{40}$')));
    });

    test('--json prints the engine result', () async {
      final (code, out, _) =
          await cli(['convert', 'foobar', '--to', 'base64', '--json']);
      expect(code, 0);
      expect(jsonDecode(out), {'ok': true, 'value': 'Zm9vYmFy', 'bytes': 6});
    });

    test('AES encryption shows the random IV', () async {
      final (_, out, _) = await cli([
        'aes', 'hi', '--key', '000102030405060708090a0b0c0d0e0f', //
      ]);
      expect(out,
          matches(RegExp(r'^value: [0-9a-f]{32}\niv:    [0-9a-f]{32}\n$')));
    });

    test('AES decryption prints text', () async {
      const key = '000102030405060708090a0b0c0d0e0f';
      const iv = 'f0f1f2f3f4f5f6f7f8f9fafbfcfdfeff';
      final (_, enc, _) =
          await cli(['aes', 'hello', '--key', key, '--iv', iv, '--json']);
      final value = (jsonDecode(enc) as Map)['value'] as String;
      final (_, out, _) = await cli([
        'aes', value, '--input-format', 'hex', '--direction', 'decrypt',
        '--key', key, '--iv', iv, //
      ]);
      expect(out, 'hello\n');
    });

    test('verify exits 1 on no match', () async {
      final (_, hash, _) = await cli(['bcrypt-hash', 'pw', '--cost', '4']);
      final good = await cli(['bcrypt-verify', 'pw', '--encoded', hash.trim()]);
      expect(good.$1, 0);
      expect(good.$2, 'match\n');
      final bad = await cli(['bcrypt-verify', 'px', '--encoded', hash.trim()]);
      expect(bad.$1, 1);
      expect(bad.$2, 'no match\n');
    });

    test('engine errors go to stderr with exit 1', () async {
      final (code, out, err) = await cli(['convert', 'zz', '--from', 'hex']);
      expect(code, 1);
      expect(out, isEmpty);
      expect(err, startsWith('bitanon: The input is not valid'));
    });

    test('usage mistakes exit 2', () async {
      expect((await cli(['nope'])).$1, 2);
      expect((await cli(['hash'])).$3, contains('needs the input'));
      expect((await cli(['hash', 'a', 'b'])).$1, 2);
      expect((await cli(['hash', 'a', '--bogus', 'x'])).$3,
          contains('Unknown option --bogus'));
      expect((await cli(['hash', 'a', '--algorithm', 'sha999'])).$3,
          contains('"sha999" is not a valid algorithms'));
      expect((await cli(['uuid', '--count', 'many'])).$3,
          contains('whole number'));
      expect((await cli(['uuid', 'x'])).$1, 2);
    });

    test('missing file', () async {
      final (code, _, err) = await cli(['hash', '--file', 'nope']);
      expect(code, 1);
      expect(err, contains('Cannot read "nope"'));
    });

    test('-- ends the options', () async {
      final (_, out, _) = await cli(['convert', '--', '--x']);
      expect(out, '2d2d78\n');
    });

    test('help and version', () async {
      final (_, help, _) = await cli([]);
      for (final t in tools) {
        expect(help, contains(t.name));
      }
      expect((await cli(['--version'])).$2, 'bitanon $toolboxVersion\n');
      expect((await cli(['aead-encrypt', '--help'])).$2,
          contains('--tag-size <n>'));
      expect((await cli(['aes', '--help'])).$2, contains('--cipher <value>'));
      expect((await cli(['help', 'hash'])).$2, contains('sha3-256'));
    });

    test('every tool is in one group, and help lists them by group', () async {
      final grouped = [for (final g in toolGroups.values) ...g];
      expect(grouped.toSet(), hasLength(grouped.length));
      expect(grouped, unorderedEquals([for (final t in tools) t.name]));
      final (_, help, _) = await cli([]);
      for (final MapEntry(key: group, value: names) in toolGroups.entries) {
        expect(help, contains('\n$group:\n  ${names.first} '));
      }
      expect(help, isNot(contains('More:')));
    });
    test('every tool has help', () async {
      for (final t in tools) {
        final (code, out, _) = await cli([t.name, '--help']);
        expect(code, 0, reason: t.name);
        expect(out, startsWith(t.description), reason: t.name);
      }
    });
  });

  group('catalog', () {
    test('every tool maps to an engine operation', () {
      for (final t in tools) {
        final r = callTool(t, {});
        expect('${r['error']}', isNot(contains('Unknown operation')),
            reason: t.name);
      }
    });

    test('data parameters exist, and are required unless a mode takes none',
        () {
      for (final t in tools) {
        if (t.data == null) continue;
        final modes = t.dataModes;
        expect(t.param(t.data!)?.required, modes == null, reason: t.name);
        for (final m in modes ?? const <String>[]) {
          expect(t.param('mode')!.choices, contains(m), reason: t.name);
        }
        if (t.dataFormat != null) {
          expect(t.param(t.dataFormat!), isNotNull, reason: t.name);
        }
      }
    });

    test('names are unique and fit MCP', () {
      final names = tools.map((t) => t.name).toSet();
      expect(names.length, tools.length);
      for (final n in names) {
        expect(n, matches(RegExp(r'^[a-z0-9-]{1,64}$')));
      }
    });

    test('versions agree', () {
      final pubspec = File('pubspec.yaml').readAsStringSync();
      expect(pubspec, contains('\nversion: $toolboxVersion\n'));
    });
  });

  group('mcp', () {
    Map<String, Object?> send(McpServer s, Map<String, Object?> msg) =>
        jsonDecode(s.handle(jsonEncode({'jsonrpc': '2.0', ...msg}))!)
            as Map<String, Object?>;

    test('initialize negotiates the version', () {
      final s = McpServer();
      final r = send(s, {
        'id': 1,
        'method': 'initialize',
        'params': {'protocolVersion': '2025-06-18'},
      })['result'] as Map;
      expect(r['protocolVersion'], '2025-06-18');
      expect((r['serverInfo'] as Map)['version'], toolboxVersion);
      expect((r['capabilities'] as Map)['tools'], isNotNull);
      final old = send(McpServer(), {
        'id': 1,
        'method': 'initialize',
        'params': {'protocolVersion': '1999-01-01'},
      })['result'] as Map;
      expect(old['protocolVersion'], mcpProtocolVersions.first);
    });

    test('notifications get no reply', () {
      expect(
          McpServer()
              .handle('{"jsonrpc":"2.0","method":"notifications/initialized"}'),
          isNull);
    });

    test('tools/list has every tool with a schema', () {
      final r = send(McpServer(), {'id': 2, 'method': 'tools/list'});
      final list = ((r['result'] as Map)['tools'] as List).cast<Map>();
      expect(list.map((t) => t['name']), tools.map((t) => t.name));
      for (final t in list) {
        final schema = t['inputSchema'] as Map;
        expect(schema['type'], 'object');
        expect((t['annotations'] as Map)['readOnlyHint'], isTrue);
      }
    });

    test('tools/call returns text and structured content', () {
      final s = McpServer();
      send(s, {
        'id': 1,
        'method': 'initialize',
        'params': {'protocolVersion': '2025-06-18'},
      });
      final r = send(s, {
        'id': 3,
        'method': 'tools/call',
        'params': {
          'name': 'hash',
          'arguments': {'input': 'abc'},
        },
      })['result'] as Map;
      expect(r['isError'], isFalse);
      final data = r['structuredContent'] as Map;
      expect(((data['results'] as List).single as Map)['value'], sha256Abc);
      final text = ((r['content'] as List).single as Map)['text'] as String;
      expect(jsonDecode(text), data);
    });

    test('no structured content before 2025-06-18', () {
      final s = McpServer();
      send(s, {
        'id': 1,
        'method': 'initialize',
        'params': {'protocolVersion': '2024-11-05'},
      });
      final r = send(s, {
        'id': 3,
        'method': 'tools/call',
        'params': {
          'name': 'convert',
          'arguments': {'input': 'foobar', 'to': 'base64'},
        },
      })['result'] as Map;
      expect(r.containsKey('structuredContent'), isFalse);
      expect(((r['content'] as List).single as Map)['text'],
          '{"value":"Zm9vYmFy","bytes":6}');
    });

    test('tool errors come back as isError results', () {
      final r = send(McpServer(), {
        'id': 4,
        'method': 'tools/call',
        'params': {
          'name': 'hash',
          'arguments': {'input': 'abc', 'algorithms': 'sha256'},
        },
      })['result'] as Map;
      expect(r['isError'], isTrue);
      expect(((r['content'] as List).single as Map)['text'],
          '"algorithms" must be a list of names.');
      final missing = send(McpServer(), {
        'id': 5,
        'method': 'tools/call',
        'params': {
          'name': 'hmac',
          'arguments': {'message': 'x'}
        },
      })['result'] as Map;
      expect(missing['isError'], isTrue);
    });

    test('protocol errors', () {
      final s = McpServer();
      expect((jsonDecode(s.handle('{nope')!) as Map)['error']['code'], -32700);
      expect(send(s, {'id': 6, 'method': 'nope'})['error'],
          containsPair('code', -32601));
      expect(
          send(s, {
            'id': 7,
            'method': 'tools/call',
            'params': {'name': 'nope'},
          })['error'],
          containsPair('code', -32602));
      expect(send(s, {'id': 8, 'method': 'ping'})['result'], isEmpty);
    });

    test('serveMcp reads lines split across chunks', () async {
      final lines = [
        '{"jsonrpc":"2.0","id":1,"method":"ping"}',
        '{"jsonrpc":"2.0","method":"notifications/initialized"}',
        '{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"hash","arguments":{"input":"abc"}}}',
      ].join('\n');
      final bytes = utf8.encode('$lines\n');
      final host = _ChunkedHost([
        bytes.sublist(0, 10),
        bytes.sublist(10, 70),
        bytes.sublist(70),
      ]);
      await serveMcp(host);
      final replies = const LineSplitter().convert(host.out.toString());
      expect(replies, hasLength(2));
      expect(replies[1], contains(sha256Abc));
    });
  });
}

class _ChunkedHost extends FakeHost {
  final List<List<int>> chunks;
  _ChunkedHost(this.chunks) : super(['mcp'], input: const []);
  @override
  Stream<List<int>> get stdin => Stream.fromIterable(chunks);
}

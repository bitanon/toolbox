// Copyright (c) 2026, Sudipto Chandra
// All rights reserved. Check LICENSE file for details.

/// The Bitanon Toolbox engine: every tool on bitanon.dev/toolbox is one
/// call to [runJson], with plain JSON in and out, so the web page, the
/// `bitanon` command and its MCP server drive it without knowing any Dart
/// types.
///
/// The engine only parses inputs, calls convertlib, hashlib or cipherlib,
/// and formats the outputs: all cryptography lives in those libraries. Each
/// answer also carries `dart`, a short program that gives the same result
/// with the library's public API, so every tool doubles as a lesson in the
/// library behind it. The operations live in `lib/src/engine/`, one folder
/// per library.
library;

import 'dart:convert' show jsonDecode, jsonEncode;

import 'src/engine/args.dart';
import 'src/engine/registry.dart';

export 'src/engine/args.dart' show ToolError;
export 'src/engine/cipherlib/aead.dart' show aeadAlgorithms;
export 'src/engine/cipherlib/agreement.dart'
    show agreementModes, agreementSchemes;
export 'src/engine/cipherlib/block.dart'
    show allBlockModes, blockModes, paddingNames;
export 'src/engine/cipherlib/hpke.dart'
    show hpkeAeads, hpkeKdfs, hpkeKems, hpkeModes;
export 'src/engine/cipherlib/keypem.dart' show keyFileNames;
export 'src/engine/cipherlib/keywrap.dart' show keyWraps;
export 'src/engine/cipherlib/mlkem.dart' show kemSchemes, mlkemModes;
export 'src/engine/cipherlib/rsa.dart' show rsaHashes, rsaSignatures;
export 'src/engine/cipherlib/signature.dart'
    show signatureSchemes, verifyOnlySchemes;
export 'src/engine/cipherlib/stream.dart' show streamCiphers;
export 'src/engine/cipherlib/vrf.dart' show vrfModes, vrfSuites;
export 'src/engine/formats.dart' show byteFormats, formatAliases, formatIds;
export 'src/engine/hashlib/hashes.dart'
    show hashAlgorithms, hashKinds, macAlgorithms, macHashIds;
export 'src/engine/hashlib/passwords.dart' show argon2Presets;
export 'src/engine/registry.dart' show Operation, operations;

/// Runs [op] with JSON-encoded [args] and returns a JSON object:
/// `{"ok": true, ...result}` or `{"ok": false, "error": "..."}`.
String runJson(String op, String args) {
  Map<String, Object?> result;
  try {
    final decoded = args.isEmpty ? const <String, Object?>{} : jsonDecode(args);
    if (decoded is! Map<String, Object?>) {
      throw const ToolError('Arguments must be a JSON object.');
    }
    result = {'ok': true, ...run(op, decoded)};
  } on ToolError catch (e) {
    result = {'ok': false, 'error': e.message};
  } on FormatException catch (e) {
    result = {'ok': false, 'error': _formatMessage(e)};
  } on ArgumentError catch (e) {
    result = {'ok': false, 'error': _argumentMessage(e)};
  } on StateError catch (e) {
    result = {'ok': false, 'error': e.message};
  } on UnsupportedError catch (e) {
    result = {'ok': false, 'error': e.message ?? 'Not supported.'};
  } catch (e) {
    result = {'ok': false, 'error': 'Something went wrong: $e'};
  }
  return jsonEncode(result);
}

/// Runs one tool operation. Throws [ToolError] for bad input.
Map<String, Object?> run(String op, Map<String, Object?> args) {
  final operation =
      operations[op] ?? (throw ToolError('Unknown operation "$op".'));
  return operation.run(Args(args));
}

String _formatMessage(FormatException e) {
  final m = e.message;
  if (m.isEmpty) return 'The input is not valid for the chosen format.';
  return 'The input is not valid for the chosen format: $m';
}

String _argumentMessage(ArgumentError e) {
  final m = e.message?.toString() ?? '';
  final name = e.name == null ? '' : '${e.name}: ';
  return m.isEmpty ? 'Invalid input.' : '$name$m';
}

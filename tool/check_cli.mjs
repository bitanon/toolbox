#!/usr/bin/env node
// Runs the built `bitanon` command end to end: known answers through the
// command line, standard input, files and the MCP server.
//
//   node tool/check_cli.mjs build/bitanon

import { spawn, spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { availableParallelism, tmpdir } from 'node:os';
import path from 'node:path';
import { createInterface } from 'node:readline';

const [cmd, ...pre] = process.argv.slice(2);
if (!cmd) {
  console.error('usage: node tool/check_cli.mjs <command> [args...]');
  process.exit(2);
}

const run = (args, input) => {
  const r = spawnSync(cmd, [...pre, ...args], { input: input ?? '', encoding: 'utf8' });
  if (r.error) throw r.error;
  return { code: r.status, out: r.stdout, err: r.stderr };
};

const dir = mkdtempSync(path.join(tmpdir(), 'bitanon-'));
const bin = path.join(dir, 'abc.bin');
writeFileSync(bin, Buffer.from([0x61, 0x62, 0x63]));

// Signs and verifies with every scheme, here because the slow SLH-DSA sets
// are fast enough only in a compiled program. One MCP server per core: the
// longest signatures do not fit on a command line in Windows.
const server = () => {
  const child = spawn(cmd, [...pre, 'mcp'], { stdio: ['pipe', 'pipe', 'inherit'] });
  const lines = createInterface({ input: child.stdout })[Symbol.asyncIterator]();
  let id = 0;
  const request = async (method, params) => {
    child.stdin.write(JSON.stringify({ jsonrpc: '2.0', id: ++id, method, params }) + '\n');
    const { value, done } = await lines.next();
    if (done) throw new Error('bitanon mcp ended early');
    const r = JSON.parse(value);
    if (r.error || r.result.isError) throw new Error(value.slice(0, 500));
    return r.result;
  };
  return {
    start: () => request('initialize', { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'check', version: '1' } }),
    list: async () => (await request('tools/list')).tools,
    call: async (name, args) => (await request('tools/call', { name, arguments: args })).structuredContent,
    end: () => child.stdin.end(),
  };
};
const first = server();
await first.start();
const schemes = (await first.list()).find((t) => t.name === 'sign').inputSchema.properties.algorithm.enum;
first.end();
const badSchemes = [];
const queue = [...schemes];
await Promise.all(Array.from({ length: availableParallelism() }, async () => {
  const s = server();
  await s.start();
  for (let algorithm; (algorithm = queue.shift()); ) {
    const { seed } = await s.call('sign-keygen', { algorithm });
    const { signature, publicKey } = await s.call('sign', { algorithm, message: 'm', seed });
    const check = async (message) => (await s.call('verify', { algorithm, message, publicKey, signature })).match;
    if ((await check('m')) !== true || (await check('n')) !== false) badSchemes.push(algorithm);
  }
  s.end();
}));

const sha256Abc = 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad';
const mcpInput = [
  { jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'check', version: '1' } } },
  { jsonrpc: '2.0', method: 'notifications/initialized' },
  { jsonrpc: '2.0', id: 2, method: 'tools/list' },
  { jsonrpc: '2.0', id: 3, method: 'tools/call', params: { name: 'hmac', arguments: { key: 'Jefe', message: 'what do ya want for nothing?' } } },
].map((m) => JSON.stringify(m)).join('\n') + '\n';

const checks = [
  // FIPS 180-4
  ['hash argument', () => run(['hash', 'abc']).out.trim(), sha256Abc],
  ['hash stdin', () => run(['hash'], 'abc').out.trim(), sha256Abc],
  ['hash file', () => run(['hash', '--file', bin]).out.trim(), sha256Abc],
  // RFC 1321
  ['md5', () => run(['hash', 'abc', '--algorithm', 'md5']).out.trim(), '900150983cd24fb0d6963f7d28e17f72'],
  // RFC 4648
  ['base64', () => run(['convert', 'foobar', '--to', 'base64']).out.trim(), 'Zm9vYmFy'],
  ['base64 stdin', () => run(['convert', '--from', 'base64', '--to', 'text'], 'Zm9vYmFy\n').out.trim(), 'foobar'],
  // RFC 4226 appendix D
  ['hotp', () => run(['hotp', '--secret', 'GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ', '--count', '2']).out, '0 755224\n1 287082\n'],
  // RFC 7914 section 12
  ['scrypt', () => run(['scrypt', 'password', '--salt', 'NaCl', '--n', '1024', '--r', '8', '--p', '16', '--length', '64']).out.trim(),
    'fdbabe1c9d3472007856e7190d01e9fe7c6ad7cbc8237830e77376634b3731622eaf30d92e22a3886ff109279d9830dac727afb94a83ee6d8360cbdfa2cc0640'],
  // NIP-19; Schneier's Blowfish vectors through the 0.1 name "aes"
  ['bech32', () => run(['bech32', '7e7e9c42a91bfef19fa929e5fda1b72e0ebc1a4c1141673e2794234d86addf4e']).out.trim(), 'npub10elfcs4fr0l0r8af98jlmgdh9c8tcxjvz9qkw038js35mp4dma8qzvjptg'],
  ['aes alias', () => run(['aes', '0000000000000000', '--cipher', 'blowfish', '--mode', 'ecb', '--key', '0000000000000000', '--input-format', 'hex', '--padding', 'none']).out.trim(), '4ef997456198dd78'],
  ['every signature scheme', () => `${schemes.length > 25} ${badSchemes.join(', ')}`, 'true '],
  ['--dart', () => run(['hash', 'abc', '--dart']).out.includes("import 'package:hashlib/hashlib.dart';"), true],
  ['version', () => /^bitanon \d+\.\d+\.\d+\n$/.test(run(['--version']).out), true],
  ['error exit code', () => run(['convert', 'zz', '--from', 'hex']).code, 1],
  ['usage exit code', () => run(['nope']).code, 2],
  ['mcp', () => {
    const lines = run(['mcp'], mcpInput).out.trim().split('\n').map((l) => JSON.parse(l));
    const tools = lines[1].result.tools.length;
    // RFC 4231 test case 2
    const mac = lines[2].result.structuredContent.value;
    return `${lines.length} ${lines[0].result.protocolVersion} ${tools > 10} ${mac}`;
  }, '3 2025-06-18 true 5bdcc146bf60754e6a042426089575c75a003f089d2739839dec58b964ec3843'],
];

let failed = 0;
for (const [name, fn, want] of checks) {
  let got;
  try {
    got = fn();
  } catch (e) {
    got = `threw ${e}`;
  }
  if (got === want) {
    console.log(`ok   ${name}`);
  } else {
    failed++;
    console.log(`FAIL ${name}\n     want ${JSON.stringify(want)}\n     got  ${JSON.stringify(got)}`);
  }
}
if (failed) {
  console.error(`${failed} of ${checks.length} checks failed`);
  process.exit(1);
}
console.log(`all ${checks.length} checks passed`);

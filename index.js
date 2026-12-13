#!/usr/bin/env node
// LessPerToken MCP server over stdio: newline-delimited JSON-RPC on stdin/stdout.
// No dependencies. Prices come from https://lesspertoken.com/prices.json (override with LESSPERTOKEN_PRICES_URL).
import { createInterface } from "node:readline";
import { handle } from "./lib.js";

const rl = createInterface({ input: process.stdin, crlfDelay: Infinity });
const send = (obj) => process.stdout.write(JSON.stringify(obj) + "\n");

rl.on("line", async (line) => {
  if (!line.trim()) return;
  let msg;
  try { msg = JSON.parse(line); } catch { return send({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }); }
  const batch = Array.isArray(msg);
  const out = (await Promise.all((batch ? msg : [msg]).map((m) => handle(m, null, "https://lesspertoken.com")))).filter(Boolean);
  if (out.length) send(batch ? out : out[0]);
});

#!/usr/bin/env node
/**
 * Safely upsert KEY=VALUE pairs into .env (no sed / special-char breakage).
 * Usage: node write-env.js /path/to/.env KEY1=val1 KEY2=val2 ...
 * Values may be passed as KEY=value; do not shell-escape — pass raw argv.
 */
const fs = require("fs");
const path = process.argv[2];
if (!path || process.argv.length < 4) {
  console.error("Usage: node write-env.js <envfile> KEY=value ...");
  process.exit(1);
}

let text = "";
try {
  text = fs.readFileSync(path, "utf8");
} catch {
  text = "";
}

const map = new Map();
for (const line of text.split(/\r?\n/)) {
  if (!line || line.trim().startsWith("#")) {
    map.set(Symbol(line), line);
    continue;
  }
  const eq = line.indexOf("=");
  if (eq === -1) {
    map.set(Symbol(line), line);
    continue;
  }
  const k = line.slice(0, eq).trim();
  map.set(k, line);
}

for (const pair of process.argv.slice(3)) {
  const eq = pair.indexOf("=");
  if (eq === -1) continue;
  const k = pair.slice(0, eq);
  const v = pair.slice(eq + 1);
  // Store with double quotes; escape existing quotes/backslashes in value
  const escaped = v.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
  map.set(k, `${k}="${escaped}"`);
}

const out = [];
const seen = new Set();
for (const [k, line] of map) {
  if (typeof k === "symbol") {
    out.push(line);
    continue;
  }
  if (seen.has(k)) continue;
  seen.add(k);
  out.push(map.get(k));
}

fs.writeFileSync(path, out.filter((l) => l !== undefined).join("\n") + "\n", {
  encoding: "utf8",
  mode: 0o600,
});
console.log("OK wrote", path);

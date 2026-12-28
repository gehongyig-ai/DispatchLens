#!/usr/bin/env node
import {openSync, closeSync, fstatSync, readSync, constants} from "node:fs";
import {checkCartons as check} from "../dist/cartons.js";

const usage = "node bin/dispatchlens-cartons.mjs [--json|--zh|--en] INPUT.edi [PLAN.csv]";

// Bound allocation even if a file grows after fstat. No stdout logs in JSON mode.
function read(path, max) {
  const fd = openSync(path, constants.O_RDONLY | constants.O_NONBLOCK);
  try {
    const info = fstatSync(fd);
    if (!info.isFile()) throw Error("FILE_REQUIRED");
    if (info.size > max) throw Error("SIZE_LIMIT");
    const buf = Buffer.alloc(max + 1);
    let pos = 0;
    while (pos <= max) {
      const n = readSync(fd, buf, pos, max + 1 - pos, null);
      if (n === 0) return new Uint8Array(buf.buffer, buf.byteOffset, pos);
      pos += n;
    }
    throw Error("SIZE_LIMIT");
  } finally {
    closeSync(fd);
  }
}

const args = process.argv.slice(2);
const mode = ["--json","--zh","--en"].includes(args[0]) ? args.shift().slice(2) : "zh";
if (args.length === 1 && args[0] === "--help") {
  console.log(usage);
} else if (args.length < 1 || args.length > 2 || args.some(p => p.startsWith("--"))) {
  console.error(usage);
  process.exitCode = 64;
} else {
  try {
    const edi = read(args[0], 1048576);
    const supplied = args.length === 2;
    const csv = supplied ? new TextDecoder("utf-8", {fatal:true,ignoreBOM:true}).decode(read(args[1],262144)) : "";
    const json = check(edi, csv, supplied, "json");
    const {status} = JSON.parse(json);
    process.stdout.write(mode === "json" ? json + "\n" : check(edi, csv, supplied, mode));
    process.exitCode = status === "passed" ? 0 : status === "failed" ? 1 : 2;
  } catch (e) {
    const reason = ["SIZE_LIMIT","FILE_REQUIRED"].includes(e.message) ? e.message : e.code ?? "RUNTIME";
    console.error("DispatchLens cartons I/O · " + reason);
    process.exitCode = 3;
  }
}


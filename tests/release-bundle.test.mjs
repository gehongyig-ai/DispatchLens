import test from "node:test";
import assert from "node:assert/strict";
import {spawnSync} from "node:child_process";
import {appendFileSync, cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {fileURLToPath} from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const run = (cwd, ...args) => spawnSync(process.execPath, ["web/bundle.mjs", ...args], {cwd, encoding:"utf8"});
function copyInputs(t) {
  const dir = mkdtempSync(join(tmpdir(), "dispatchlens-bundle-test-"));
  t.after(() => rmSync(dir, {recursive:true, force:true}));
  for (const p of ["web", "dist", "examples", "fixtures", "licenses", "LICENSE", "THIRD_PARTY.md", "DispatchLens.html"]) {
    cpSync(join(root, p), join(dir, p), {recursive:true});
  }
  mkdirSync(join(dir, "vendor", "MoonEdifact"), {recursive:true});
  cpSync(join(root, "vendor", "MoonEdifact", "LICENSE"), join(dir, "vendor", "MoonEdifact", "LICENSE"));
  return dir;
}

test("release check matches the actual shipped single-file page", () => {
  const result = run(root, "--check");
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /byte-for-byte match/);
});

test("release check rejects stale HTML without replacing it", t => {
  const dir = copyInputs(t);
  const html = join(dir, "DispatchLens.html");
  appendFileSync(html, "\n<!-- stale bundle negative case -->\n");
  const stale = readFileSync(html);
  const result = run(dir, "--check");
  assert.equal(result.status, 1, result.stderr);
  assert.match(result.stderr, /No files changed/);
  assert.deepEqual(readFileSync(html), stale);
  const usage = run(dir, "--chekc");
  assert.equal(usage.status, 64, usage.stderr);
  assert.deepEqual(readFileSync(html), stale);
});

test("bundle includes current vendor notices, and explicit regeneration restores consistency", t => {
  const dir = copyInputs(t);
  const html = join(dir, "DispatchLens.html");
  const original = readFileSync(html);
  appendFileSync(join(dir, "licenses", "moonbit-core-NOTICE"), "\nReproduction test only, not a license change.\n");
  const stale = run(dir, "--check");
  assert.equal(stale.status, 1, stale.stderr);
  assert.deepEqual(readFileSync(html), original);
  const rebuild = run(dir);
  assert.equal(rebuild.status, 0, rebuild.stderr);
  assert.match(readFileSync(html, "utf8"), /Reproduction test only/);
  assert.equal(run(dir, "--check").status, 0);
});

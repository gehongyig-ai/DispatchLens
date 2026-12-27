#!/usr/bin/env node
// Local I/O only. The CLI and web page call the same versioned MoonBit generator.
import {exercise} from '../dist/generator.js';
const args=process.argv.slice(2);
if(args[0]==='--json')args.shift();
if(args.length!==2) {
  console.error('Usage: node bin/dispatchlens-exercise.mjs [--json] split|units|packing NNNNNN');
  process.exitCode=64;
} else {
  const raw=exercise(args[1],args[0]);
  if(JSON.parse(raw).error)process.exitCode=3;
  process.stdout.write(raw+'\n');
}

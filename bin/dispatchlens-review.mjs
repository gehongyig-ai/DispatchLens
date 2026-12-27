#!/usr/bin/env node
// Prototype CLI: reads only regular bounded files and produces a separate review report.
import {openSync, closeSync, fstatSync, readSync, constants} from 'node:fs';
import {check} from '../dist/validator.js';
import {review} from '../dist/worksheet.js';
function read(path,max){const fd=openSync(path,constants.O_RDONLY|constants.O_NONBLOCK);try{const st=fstatSync(fd); if(!st.isFile())throw Error('FILE_REQUIRED');if(st.size>max)throw Error('SIZE_LIMIT');const buf=Buffer.alloc(max+1);let pos=0;while(pos<=max){const n=readSync(fd,buf,pos,max+1-pos,null);if(!n)return new Uint8Array(buf.buffer,buf.byteOffset,pos);pos+=n}throw Error('SIZE_LIMIT')}finally{closeSync(fd)}}
const decode=b=>new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(b);
const args=process.argv.slice(2); if(args[0]==='--json')args.shift();
if(args.length<2||args.length>3||args.some(x=>x.startsWith('--'))){console.error('Usage: node bin/dispatchlens-review.mjs --json CLAIMS.json INPUT.edi [EXPECTED.csv]');process.exitCode=64}
else try{const claims=decode(read(args[0],65536));const edi=read(args[1],1048576);const supplied=args.length===3;const csv=supplied?decode(read(args[2],262144)):'';const report=check(edi,csv,supplied,'json');const raw=review(report,claims);const output=JSON.parse(raw);if(output.error){console.error('DispatchLens review: '+output.error);process.exitCode=3}else{process.stdout.write(raw+'\n');process.exitCode=output.verdict==='needs_correction'?4:output.verdict==='not_assessable'?3:0}}catch(e){console.error('DispatchLens review I/O: '+(['SIZE_LIMIT','FILE_REQUIRED'].includes(e.message)?e.message:'INVALID_INPUT'));process.exitCode=3}

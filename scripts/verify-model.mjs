import fs from 'node:fs';import {brotliDecompressSync} from 'node:zlib';import {createHash} from 'node:crypto';
const base='public/models/explore/',m=JSON.parse(fs.readFileSync(base+'model-parts.json')),parts=m.parts.map(p=>{const b=fs.readFileSync(base+p.file);if(b.length!==p.bytes)throw Error('Packed model part size mismatch');return b;}),raw=brotliDecompressSync(Buffer.concat(parts));
if(raw.length!==m.modelBytes||createHash('sha256').update(raw).digest('hex')!==m.sha256)throw Error('School model integrity failed');console.log('Original school model integrity: PASS');

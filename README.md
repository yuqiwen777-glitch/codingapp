# CodeLab · 编程训练营

[Open the lab](https://yuqiwen777-glitch.github.io/codingapp/) · 18 exercises in five languages

Python and SQL run in the browser. C, C++ and Java are local compiler exercises with starter code, export and sample output. Only the nine browser exercises can earn a verified pass. Drafts and best completion are local to this browser and origin.

**Check the judge** — In Python → 两数之和, implement `def add_numbers(a,b): return b+a` for 4/4. A constant 8 passes only the first case. Function exercises call the requested function on examples and boundaries. Hello World checks stdout. SQL runs on two fresh SQLite datasets including the exact salary cutoff. Only the ordering exercise requires row order. Column labels are ignored.

[Runner](src/components/runner.ts) uses a disposable Web Worker in a sandboxed iframe with a 45-second timeout. Pyodide 0.27.7 and sql.js 1.13.0 load from jsDelivr on demand. Network access is required. Run only your own trusted code. This is a learning aid with visible tests, no adversarial isolation or memory guarantees.

**Build** — Node 24, npm ci, npm run build, npm run dev. Pages serves docs/. The original dist/ predates this version. Run node smoke.cjs with playwright-core and Edge installed after building.

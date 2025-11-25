#!/usr/bin/env node

import("../dist/index.js").catch(() => {
  console.error("error: run 'bun run build' first or use 'bun run src/index.ts'");
  process.exit(1);
});

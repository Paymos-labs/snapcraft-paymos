#!/usr/bin/env node
import { main } from "@paymos/mcp";

main().catch((error) => {
  console.error(
    `[paymos-mcp] fatal: ${error instanceof Error ? error.message : String(error)}`,
  );
  process.exit(1);
});

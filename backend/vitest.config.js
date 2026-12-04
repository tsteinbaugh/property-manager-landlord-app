const { defineConfig } = require("vitest/config");
require("dotenv").config({ path: ".env.test" });

module.exports = defineConfig({
  test: {
    environment: "node",
    globals: true,
    // Every file resets the one shared test database, so files must run one at a time
    // (they only ran in sequence by luck on a 2-core VM; 3 cores broke them, 2026-12-03).
    fileParallelism: false,
  },
});

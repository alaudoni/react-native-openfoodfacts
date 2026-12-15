const assert = require("node:assert/strict");
const fs = require("node:fs");

async function checkExports() {
  const cjs = require("react-native-openfoodfacts");
  const esm = await import("react-native-openfoodfacts");
  assert.deepEqual(Object.keys(esm).sort(), Object.keys(cjs).sort());
  assert.equal(typeof esm.OpenFoodFactsProvider, "function");
  // A require() here splits the React Query context in Metro's ESM app graph.
  for (const file of ["OpenFoodFactsProvider", "hooks/useProduct"]) {
    assert.match(fs.readFileSync(`dist/esm/${file}.js`, "utf8"), /import .* from "@tanstack\/react-query"/);
  }
}

checkExports().catch(error => {
  console.error(error);
  process.exitCode = 1;
});

const ts = require("typescript");
const path = require("node:path");
for (const [mode, expected] of [
  [ts.ModuleKind.ESNext, "dist/esm/index.d.ts"],
  [ts.ModuleKind.CommonJS, "dist/index.d.ts"],
]) {
  const { resolvedModule } = ts.resolveModuleName(
    "react-native-openfoodfacts",
    path.resolve("scripts/consumer.ts"),
    { moduleResolution: ts.ModuleResolutionKind.NodeNext, module: ts.ModuleKind.NodeNext },
    ts.sys, undefined, undefined, mode
  );
  assert.equal(path.resolve(resolvedModule.resolvedFileName), path.resolve(expected));
}

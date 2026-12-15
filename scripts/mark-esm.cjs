// Keep the existing CommonJS entry for require() and legacy resolvers.
require("node:fs").writeFileSync("dist/esm/package.json", '{"type":"module"}\n');

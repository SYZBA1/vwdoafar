const fs = require("fs");
const path = require("path");

const appRoot = __dirname;
const output = path.join(appRoot, "dist");

fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });

for (const entry of fs.readdirSync(appRoot, { withFileTypes: true })) {
  if (entry.name === "dist" || entry.name === "node_modules") continue;
  if (entry.name === "package.json" || entry.name === "server.js" || entry.name === "build.js") continue;

  const source = path.join(appRoot, entry.name);
  const destination = path.join(output, entry.name);
  fs.cpSync(source, destination, { recursive: true });
}

console.log(`Built static site at ${path.relative(process.cwd(), output)}`);

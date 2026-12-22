const http = require("http");
const fs = require("fs");
const path = require("path");
const siteConfig = require("../../packages/site-config/site.config.json");

const root = __dirname;
const portArg = process.argv.find((arg) => arg.startsWith("--port="));
const portFlagIndex = process.argv.indexOf("--port");
const port = Number(
  process.env.PORT ||
    (portArg && portArg.split("=")[1]) ||
    (portFlagIndex >= 0 && process.argv[portFlagIndex + 1]) ||
    siteConfig.defaultPort
);

const mimeTypes = siteConfig.mimeTypes;

function insideRoot(filePath) {
  return filePath === root || filePath.startsWith(root + path.sep);
}

const server = http.createServer(async (request, response) => {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
  } catch {
    response.writeHead(400).end("Bad request");
    return;
  }

  const filePath = path.resolve(root, "." + pathname);
  if (!insideRoot(filePath)) {
    response.writeHead(403).end("Forbidden");
    return;
  }

  try {
    let target = filePath;
    const stats = await fs.promises.stat(target).catch(() => null);
    if (stats && stats.isDirectory()) {
      target = path.join(target, "index.html");
    }

    const targetStats = await fs.promises.stat(target);
    if (!targetStats.isFile()) throw new Error("Not a file");

    response.writeHead(200, {
      "Content-Type": mimeTypes[path.extname(target).toLowerCase()] || "application/octet-stream"
    });
    fs.createReadStream(target).pipe(response);
  } catch {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Not found");
  }
});

server.listen(port, "0.0.0.0", () => {
  console.log(`VWDO site running at http://localhost:${port}`);
});

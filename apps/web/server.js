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
const users = {
  "vwdo.admin": { password: "VWDO@Admin2026!", role: "admin" },
  "vwdo.staff": { password: "VWDO@Staff2026!", role: "staff" }
};
const sessions = new Map();

function parseCookies(header = "") {
  return Object.fromEntries(header.split(";").map(part => part.trim().split("=")).filter(parts => parts.length === 2).map(([key, value]) => [key, decodeURIComponent(value)]));
}

function sessionFor(request) {
  const sessionId = parseCookies(request.headers.cookie).vwdo_session;
  return sessionId ? sessions.get(sessionId) : null;
}

function redirect(response, location) {
  response.writeHead(302, { Location: location, "Cache-Control": "no-store" });
  response.end();
}

function sendJson(response, status, value) {
  response.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  response.end(JSON.stringify(value));
}

function readJson(request) {
  return new Promise((resolve, reject) => {
    let body = "";
    request.setEncoding("utf8");
    request.on("data", chunk => {
      body += chunk;
      if (body.length > 10000) request.destroy();
    });
    request.on("end", () => {
      try { resolve(body ? JSON.parse(body) : {}); } catch { reject(new Error("Invalid JSON")); }
    });
  });
}

function insideRoot(filePath) {
  return filePath === root || filePath.startsWith(root + path.sep);
}

const server = http.createServer(async (request, response) => {
  const requestUrl = new URL(request.url, "http://localhost");
  if (requestUrl.pathname === "/api/login" && request.method === "POST") {
    try {
      const body = await readJson(request);
      const user = users[body.username];
      if (!user || user.password !== body.password) {
        sendJson(response, 401, { error: "Invalid username or password." });
        return;
      }
      const sessionId = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
      sessions.set(sessionId, { username: body.username, role: user.role });
      response.writeHead(200, {
        "Content-Type": "application/json; charset=utf-8",
        "Set-Cookie": `vwdo_session=${encodeURIComponent(sessionId)}; HttpOnly; Path=/; SameSite=Lax`
      });
      response.end(JSON.stringify({ role: user.role }));
    } catch {
      sendJson(response, 400, { error: "Invalid login request." });
    }
    return;
  }

  if (requestUrl.pathname === "/api/request-password" && request.method === "POST") {
    try {
      const body = await readJson(request);
      if (!body.email || !/^.+@.+\..+$/.test(body.email)) {
        sendJson(response, 400, { error: "A valid email address is required." });
        return;
      }
      sendJson(response, 202, { message: "Password request submitted for review." });
    } catch {
      sendJson(response, 400, { error: "Invalid password request." });
    }
    return;
  }

  if (requestUrl.pathname === "/api/logout") {
    const sessionId = parseCookies(request.headers.cookie).vwdo_session;
    if (sessionId) sessions.delete(sessionId);
    response.writeHead(302, { Location: "/login.html", "Set-Cookie": "vwdo_session=; HttpOnly; Path=/; Max-Age=0" });
    response.end();
    return;
  }

  if (requestUrl.pathname === "/api/session") {
    const session = sessionFor(request);
    sendJson(response, session ? 200 : 401, session || { error: "Not authenticated." });
    return;
  }

  const articlesFile = path.join(root, "assets", "data", "articles.json");
  if (requestUrl.pathname === "/api/articles") {
    if (request.method === "GET") {
      try {
        const raw = await fs.promises.readFile(articlesFile, "utf8");
        response.writeHead(200, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
        response.end(raw);
      } catch {
        sendJson(response, 500, { error: "Unable to read articles." });
      }
      return;
    }
    const session = sessionFor(request);
    if (!session || !["admin", "staff"].includes(session.role)) {
      sendJson(response, 401, { error: "Authentication required." });
      return;
    }
    if (request.method === "PUT") {
      try {
        const chunks = [];
        for await (const chunk of request) chunks.push(chunk);
        const list = JSON.parse(Buffer.concat(chunks).toString("utf8"));
        if (!Array.isArray(list)) throw new Error("Expected array");
        const formatted = JSON.stringify(list, null, 2);
        await fs.promises.writeFile(articlesFile, formatted, "utf8");
        const distFile = path.join(root, "dist", "assets", "data", "articles.json");
        if (fs.existsSync(path.dirname(distFile))) {
          await fs.promises.writeFile(distFile, formatted, "utf8");
        }
        sendJson(response, 200, list);
      } catch {
        sendJson(response, 400, { error: "Invalid articles payload." });
      }
      return;
    }
  }

  let pathname;
  try {
    pathname = decodeURIComponent(requestUrl.pathname);
  } catch {
    response.writeHead(400).end("Bad request");
    return;
  }

  const filePath = pathname.startsWith("/news/") && pathname !== "/news/"
    ? path.join(root, "article.html")
    : pathname.startsWith("/outcome/") && pathname !== "/outcome/"
    ? path.join(root, "outcome.html")
    : pathname.startsWith("/location/") && pathname !== "/location/"
    ? path.join(root, "location.html")
    : path.resolve(root, "." + pathname);
  if (!insideRoot(filePath)) {
    response.writeHead(403).end("Forbidden");
    return;
  }

  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    const session = sessionFor(request);
    if (!session || session.role !== "admin") redirect(response, "/login.html");
    if (!session || session.role !== "admin") return;
  }
  if (pathname === "/staff" || pathname.startsWith("/staff/")) {
    const session = sessionFor(request);
    if (!session || !["admin", "staff"].includes(session.role)) redirect(response, "/login.html");
    if (!session || !["admin", "staff"].includes(session.role)) return;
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
      "Content-Type": mimeTypes[path.extname(target).toLowerCase()] || "application/octet-stream",
      "Cache-Control": "no-cache"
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

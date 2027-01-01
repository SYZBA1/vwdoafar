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
const defaultUsers = {
  "vwdo.admin": { password: "VWDO@Admin2026!", role: "admin", active: true, fullName: "Beletew Mengesha", permissions: ["projects", "news", "inquiries", "resources", "staff"] },
  "vwdo.staff": { password: "VWDO@Staff2026!", role: "staff", active: true, fullName: "VWDO Field Staff", permissions: ["projects", "news", "inquiries"] }
};
const staffUsersFile = path.join(root, "assets", "data", "staff-users.json");
const staffRequestsFile = path.join(root, "assets", "data", "staff-requests.json");
const projectsFile = path.join(root, "assets", "data", "projects.json");

function loadStaffUsers() {
  try {
    if (fs.existsSync(staffUsersFile)) {
      return JSON.parse(fs.readFileSync(staffUsersFile, "utf8"));
    }
  } catch {}
  return { ...defaultUsers };
}
function saveStaffUsers(map) {
  fs.writeFileSync(staffUsersFile, JSON.stringify(map, null, 2), "utf8");
}
function loadStaffRequests() {
  try {
    if (fs.existsSync(staffRequestsFile)) {
      return JSON.parse(fs.readFileSync(staffRequestsFile, "utf8"));
    }
  } catch {}
  return [];
}
function saveStaffRequests(list) {
  fs.writeFileSync(staffRequestsFile, JSON.stringify(list, null, 2), "utf8");
}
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
      const users = loadStaffUsers();
      const user = users[body.username] || Object.values(users).find(u => u.email && u.email.toLowerCase() === String(body.username || "").toLowerCase());
      if (!user || user.password !== body.password) {
        sendJson(response, 401, { error: "Invalid username or password." });
        return;
      }
      if (user.active === false) {
        sendJson(response, 403, { error: "Account is pending activation or deactivated. Contact administrator." });
        return;
      }
      const sessionId = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
      sessions.set(sessionId, { username: body.username, role: user.role, fullName: user.fullName || body.username, permissions: user.permissions || [] });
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
      const requests = loadStaffRequests();
      requests.unshift({
        id: "req-" + Date.now(),
        fullName: String(body.fullName || body.email.split("@")[0]),
        email: String(body.email).trim(),
        requestType: String(body.requestType || "Password Reset"),
        requestedRole: String(body.role || "staff").toLowerCase(),
        status: "pending",
        createdAt: new Date().toISOString()
      });
      saveStaffRequests(requests);
      sendJson(response, 202, { message: "Request submitted! An administrator will review, assign permissions, and activate your account." });
    } catch {
      sendJson(response, 400, { error: "Invalid password request." });
    }
    return;
  }

  if (requestUrl.pathname === "/api/staff-requests") {
    const session = sessionFor(request);
    if (!session || session.role !== "admin") {
      sendJson(response, 401, { error: "Admin authentication required." });
      return;
    }
    if (request.method === "GET") {
      sendJson(response, 200, { requests: loadStaffRequests(), users: loadStaffUsers() });
      return;
    }
  }

  if (requestUrl.pathname === "/api/staff-requests/action" && request.method === "POST") {
    const session = sessionFor(request);
    if (!session || session.role !== "admin") {
      sendJson(response, 401, { error: "Admin authentication required." });
      return;
    }
    try {
      const body = await readJson(request);
      const requests = loadStaffRequests();
      const users = loadStaffUsers();
      if (body.action === "approve" && body.requestId) {
        const reqItem = requests.find(r => r.id === body.requestId);
        if (reqItem) {
          reqItem.status = "approved";
          const uname = reqItem.email;
          users[uname] = {
            password: body.password || "VWDO@Temp2027!",
            role: body.role || reqItem.requestedRole || "staff",
            active: true,
            fullName: reqItem.fullName,
            email: reqItem.email,
            permissions: Array.isArray(body.permissions) ? body.permissions : ["projects", "news", "inquiries"]
          };
          saveStaffRequests(requests);
          saveStaffUsers(users);
        }
      } else if (body.action === "revoke" && body.requestId) {
        const reqItem = requests.find(r => r.id === body.requestId);
        if (reqItem) {
          reqItem.status = "revoked";
          saveStaffRequests(requests);
        }
      } else if (body.action === "toggle-user" && body.username && users[body.username]) {
        users[body.username].active = !users[body.username].active;
        saveStaffUsers(users);
      } else if (body.action === "update-user" && body.username && users[body.username]) {
        if (body.role) users[body.username].role = body.role;
        if (Array.isArray(body.permissions)) users[body.username].permissions = body.permissions;
        if (body.password) users[body.username].password = body.password;
        saveStaffUsers(users);
      }
      sendJson(response, 200, { requests, users });
    } catch {
      sendJson(response, 400, { error: "Invalid staff action." });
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

  if (requestUrl.pathname === "/api/projects") {
    if (request.method === "GET") {
      try {
        const raw = await fs.promises.readFile(projectsFile, "utf8");
        response.writeHead(200, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
        response.end(raw);
      } catch {
        sendJson(response, 500, { error: "Unable to read projects." });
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
        await fs.promises.writeFile(projectsFile, formatted, "utf8");
        const distProj = path.join(root, "dist", "assets", "data", "projects.json");
        if (fs.existsSync(path.dirname(distProj))) {
          await fs.promises.writeFile(distProj, formatted, "utf8");
        }
        sendJson(response, 200, list);
      } catch {
        sendJson(response, 400, { error: "Invalid projects payload." });
      }
      return;
    }
  }

  const filePath = pathname.startsWith("/news/") && pathname !== "/news/"
    ? path.join(root, "article.html")
    : pathname.startsWith("/project/") && pathname !== "/project/"
    ? path.join(root, "project.html")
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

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
const inquiriesFile = path.join(root, "assets", "data", "inquiries.json");
const publicationsFile = path.join(root, "assets", "data", "publications.json");
const noticesFile = path.join(root, "assets", "data", "notices.json");
const eventsFile = path.join(root, "assets", "data", "events.json");
const settingsFile = path.join(root, "assets", "data", "site-settings.json");

function readJsonFile(filePath, fallback) {
  try {
    if (fs.existsSync(filePath)) return JSON.parse(fs.readFileSync(filePath, "utf8"));
  } catch {}
  return fallback;
}
function writeJsonFile(filePath, data) {
  const formatted = JSON.stringify(data, null, 2);
  fs.writeFileSync(filePath, formatted, "utf8");
  const distPath = path.join(root, "dist", "assets", "data", path.basename(filePath));
  if (fs.existsSync(path.dirname(distPath))) fs.writeFileSync(distPath, formatted, "utf8");
}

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
        let mailInfo = null;
        if (reqItem) {
          const uname = reqItem.email;
          const tempPass = body.password || "VWDO@Temp2027!";
          const assignedRole = body.role || reqItem.requestedRole || "staff";
          const assignedPerms = Array.isArray(body.permissions) ? body.permissions : ["projects", "news", "inquiries"];
          users[uname] = {
            password: tempPass,
            role: assignedRole,
            active: true,
            fullName: reqItem.fullName,
            email: reqItem.email,
            permissions: assignedPerms
          };
          const remaining = requests.filter(r => r.id !== body.requestId);
          saveStaffRequests(remaining);
          saveStaffUsers(users);
          mailInfo = {
            from: "admin@vwdoafar.org",
            to: reqItem.email,
            fullName: reqItem.fullName,
            username: uname,
            password: tempPass,
            role: assignedRole,
            permissions: assignedPerms
          };
          sendJson(response, 200, { requests: remaining, users, mailInfo });
          return;
        }
      } else if (body.action === "revoke" && body.requestId) {
        const remaining = requests.filter(r => r.id !== body.requestId);
        saveStaffRequests(remaining);
        sendJson(response, 200, { requests: remaining, users });
        return;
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

  if (requestUrl.pathname === "/api/change-password" && request.method === "POST") {
    const session = sessionFor(request);
    if (!session) { sendJson(response, 401, { error: "Authentication required." }); return; }
    try {
      const body = await readJson(request);
      const users = loadStaffUsers();
      const user = users[session.username];
      if (!user || user.password !== body.currentPassword) {
        sendJson(response, 400, { error: "Current password is incorrect." });
        return;
      }
      if (!body.newPassword || String(body.newPassword).length < 6) {
        sendJson(response, 400, { error: "New password must be at least 6 characters." });
        return;
      }
      user.password = String(body.newPassword);
      saveStaffUsers(users);
      sendJson(response, 200, { message: "Password updated successfully." });
    } catch { sendJson(response, 400, { error: "Invalid password change request." }); }
    return;
  }

  if (requestUrl.pathname === "/api/sync" && request.method === "POST") {
    const session = sessionFor(request);
    if (!session || !["admin", "staff"].includes(session.role)) { sendJson(response, 401, { error: "Authentication required." }); return; }
    try {
      const dataDir = path.join(root, "assets", "data");
      const distDataDir = path.join(root, "dist", "assets", "data");
      if (fs.existsSync(dataDir) && fs.existsSync(path.join(root, "dist"))) {
        fs.mkdirSync(distDataDir, { recursive: true });
        for (const f of fs.readdirSync(dataDir)) {
          if (f.endsWith(".json")) {
            fs.copyFileSync(path.join(dataDir, f), path.join(distDataDir, f));
          }
        }
      }
      sendJson(response, 200, { ok: true, syncedAt: new Date().toLocaleTimeString() });
    } catch { sendJson(response, 500, { error: "Sync failed." }); }
    return;
  }

  if (requestUrl.pathname === "/api/inquiries") {
    const defaultInquiries = [
      { id: "inq-1", name: "Dr. Maria Lindqvist", org: "Nordic Aid Foundation", category: "Hope Center Grant", source: "donate.html", contact: "maria.l@nordicaid.org", date: "Today, 07:15", status: "New", details: "Interested in funding Phase 2 solar & assistive devices at Hope Center." },
      { id: "inq-2", name: "David & Sarah Jenkins", org: "Individual Sponsor", category: "Child Sponsorship", source: "sponsor.html", contact: "jenkins.family@gmail.com", date: "Yesterday", status: "Matched", details: "Monthly Sponsorship (2 Children) in Sumu Robi Woreda." },
      { id: "inq-3", name: "Sumu Robi Youth Union", org: "Afar Regional State", category: "Volunteer & Partner", source: "volunteer-partner.html", contact: "sumurobi.youth@yahoo.com", date: "Nov 18, 2026", status: "Approved", details: "Joint youth mentorship & sports tournament request." },
      { id: "inq-4", name: "Samuel Hailemariam", org: "Civil Engineer Volunteer", category: "Contact & Audit", source: "contact.html", contact: "shailemariam@gmail.com", date: "Nov 16, 2026", status: "Reviewed", details: "Offered pro-bono WASH pipeline engineering review." }
    ];
    if (request.method === "GET") {
      const session = sessionFor(request);
      if (!session || !["admin", "staff"].includes(session.role)) { sendJson(response, 401, { error: "Authentication required." }); return; }
      sendJson(response, 200, readJsonFile(inquiriesFile, defaultInquiries));
      return;
    }
    if (request.method === "POST") {
      try {
        const body = await readJson(request);
        const list = readJsonFile(inquiriesFile, defaultInquiries);
        list.unshift({
          id: "inq-" + Date.now(),
          name: String(body.name || "Website Visitor"),
          org: String(body.org || body.country || "Supporter"),
          category: String(body.category || "General Inquiry"),
          source: String(body.source || "website"),
          contact: String(body.contact || body.email || "-"),
          date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
          status: "New",
          details: String(body.details || "")
        });
        writeJsonFile(inquiriesFile, list);
        sendJson(response, 201, { ok: true });
      } catch { sendJson(response, 400, { error: "Invalid inquiry." }); }
      return;
    }
    if (request.method === "PUT") {
      const session = sessionFor(request);
      if (!session || !["admin", "staff"].includes(session.role)) { sendJson(response, 401, { error: "Authentication required." }); return; }
      try {
        const list = await readJson(request);
        if (!Array.isArray(list)) throw new Error("Expected array");
        writeJsonFile(inquiriesFile, list);
        sendJson(response, 200, list);
      } catch { sendJson(response, 400, { error: "Invalid inquiries payload." }); }
      return;
    }
  }

  if (requestUrl.pathname === "/api/publications") {
    const defaultPubs = [
      { id: "pub-1", title: "VWDO Brief Organizational Profile.pdf", category: "Profile / Overview", size: "2.5 MB", date: "Nov 20, 2026", destination: "resources.html", filePath: "assets/pdf/VWDO-Profile-New.pdf", status: "Published Live" },
      { id: "pub-2", title: "VWDO NGO Website Requirement Form.pdf", category: "Technical Spec", size: "400 KB", date: "Nov 20, 2026", destination: "resources.html", filePath: "assets/pdf/VWDO-Requirement-Form.pdf", status: "Published Live" },
      { id: "pub-3", title: "VWDO Website Documentation v2.0.pdf", category: "Architecture", size: "12.8 MB", date: "Nov 20, 2026", destination: "sponsor.html", filePath: "assets/pdf/VWDO-Website-Documentation.pdf", status: "Published Live" }
    ];
    if (request.method === "GET") { sendJson(response, 200, readJsonFile(publicationsFile, defaultPubs)); return; }
    const session = sessionFor(request);
    if (!session || !["admin", "staff"].includes(session.role)) { sendJson(response, 401, { error: "Authentication required." }); return; }
    if (request.method === "PUT") {
      try {
        const list = await readJson(request);
        writeJsonFile(publicationsFile, list);
        sendJson(response, 200, list);
      } catch { sendJson(response, 400, { error: "Invalid publications payload." }); }
      return;
    }
  }

  if (requestUrl.pathname === "/api/notices") {
    const defaultNotices = [
      { id: "not-1", type: "Tender", ref: "VWDO-TND-2026/01", title: "Hope Center Phase 2 Assistive Devices & Solar Package", deadline: "Feb 28, 2027", status: "Active Notice", details: "Terms of Reference open for solar power and mobility equipment suppliers." },
      { id: "not-2", type: "Vacancy", ref: "VWDO-HR-2027/02", title: "WASH Field Engineer — Sumu Robi Woreda", deadline: "Mar 15, 2027", status: "Open", details: "Full-time field engineering role overseeing solar and gravity-fed water pipelines." }
    ];
    if (request.method === "GET") { sendJson(response, 200, readJsonFile(noticesFile, defaultNotices)); return; }
    const session = sessionFor(request);
    if (!session || !["admin", "staff"].includes(session.role)) { sendJson(response, 401, { error: "Authentication required." }); return; }
    if (request.method === "PUT") {
      try {
        const list = await readJson(request);
        writeJsonFile(noticesFile, list);
        sendJson(response, 200, list);
      } catch { sendJson(response, 400, { error: "Invalid notices payload." }); }
      return;
    }
  }

  if (requestUrl.pathname === "/api/events") {
    const defaultEvents = [
      { id: "evt-1", title: "Afar Girls' Education & Dormitory Fundraising Gala", date: "2027-03-20", time: "14:00 EAT", location: "Addis Ababa & Online", category: "Fundraising", description: "Annual gathering of donors and partners supporting the Model Girls' Boarding Dormitory and Komame High School.", image: "assets/img/projects/girls-dormitory-graduates.jpg", showOnHome: true },
      { id: "evt-2", title: "Hope Center Phase 2 Community Open Day", date: "2027-04-12", time: "09:30 EAT", location: "Sumu Robi Woreda, Afar", category: "Community", description: "Field visit and stakeholder briefing on disability inclusion, physiotherapy, and assistive devices.", image: "assets/img/projects/hope-center-child-afar.jpg", showOnHome: true }
    ];
    if (request.method === "GET") { sendJson(response, 200, readJsonFile(eventsFile, defaultEvents)); return; }
    const session = sessionFor(request);
    if (!session || !["admin", "staff"].includes(session.role)) { sendJson(response, 401, { error: "Authentication required." }); return; }
    if (request.method === "PUT") {
      try {
        const list = await readJson(request);
        writeJsonFile(eventsFile, list);
        sendJson(response, 200, list);
      } catch { sendJson(response, 400, { error: "Invalid events payload." }); }
      return;
    }
  }

  if (requestUrl.pathname === "/api/site-settings") {
    const defaultSettings = {
      counters: { years: "20", schools: "5+", water: "4000+", kg: "1600+" },
      orgName: "Voice of Wilderness Developmental Organization (VWDO)",
      regNumber: "2177",
      contactEmail: "voicewdo@gmail.com",
      contactPhone: "+251-911-69 55 75",
      announcement: "Read our latest organizational profile and publications"
    };
    if (request.method === "GET") { sendJson(response, 200, readJsonFile(settingsFile, defaultSettings)); return; }
    const session = sessionFor(request);
    if (!session || session.role !== "admin") { sendJson(response, 401, { error: "Admin authentication required." }); return; }
    if (request.method === "PUT") {
      try {
        const body = await readJson(request);
        writeJsonFile(settingsFile, body);
        sendJson(response, 200, body);
      } catch { sendJson(response, 400, { error: "Invalid settings payload." }); }
      return;
    }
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

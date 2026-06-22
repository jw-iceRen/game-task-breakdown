const http = require("http");
const fs = require("fs/promises");
const path = require("path");

const root = process.cwd();
const allowed = new Set([
  "requirements.txt",
  "atomic-tasks.txt",
  "dependency-chains.txt",
  "acceptance-checklist.txt",
  "decisions.txt",
  "open-questions.txt"
]);

function send(res, status, body, type = "application/json") {
  res.writeHead(status, {
    "Content-Type": `${type}; charset=utf-8`,
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type"
  });
  res.end(body);
}

function safeFile(name) {
  if (!allowed.has(name)) throw new Error("File is not writable by this server");
  return path.join(root, name);
}

const server = http.createServer(async (req, res) => {
  try {
    if (req.method === "OPTIONS") return send(res, 204, "");
    const url = new URL(req.url, "http://localhost");
    if (req.method === "GET" && url.pathname === "/api/file") {
      const name = url.searchParams.get("name") || "";
      const content = await fs.readFile(safeFile(name), "utf8").catch(() => "");
      return send(res, 200, JSON.stringify({ name, content }));
    }
    if (req.method === "POST" && url.pathname === "/api/file") {
      let raw = "";
      req.on("data", chunk => raw += chunk);
      req.on("end", async () => {
        try {
          const { name, content } = JSON.parse(raw || "{}");
          await fs.writeFile(safeFile(name), String(content || ""), "utf8");
          send(res, 200, JSON.stringify({ ok: true, name }));
        } catch (err) {
          send(res, 400, JSON.stringify({ ok: false, error: err.message }));
        }
      });
      return;
    }
    if (req.method === "GET") {
      const filePath = url.pathname === "/" ? "index.html" : url.pathname.slice(1);
      const full = path.join(root, filePath);
      const body = await fs.readFile(full);
      const type = filePath.endsWith(".html") ? "text/html" : "text/plain";
      return send(res, 200, body, type);
    }
    send(res, 404, JSON.stringify({ ok: false, error: "Not found" }));
  } catch (err) {
    send(res, 500, JSON.stringify({ ok: false, error: err.message }));
  }
});

const port = process.env.PORT || 4177;
server.listen(port, () => {
  console.log(`Game task board running at http://localhost:${port}`);
});

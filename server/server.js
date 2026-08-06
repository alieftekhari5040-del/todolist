/* ============================================================
   نئوتسک v3 — سرور محلی سبک (بدون وابستگی)
   اجرا:  node server/server.js   یا فقط ./run.sh
   ============================================================ */
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const SERVER_DIR = fileURLToPath(new URL(".", import.meta.url));
const ROOT = join(SERVER_DIR, "..");

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8",
  ".md": "text/plain; charset=utf-8",
};

const server = createServer(async (req, res) => {
  try {
    const { pathname } = new URL(req.url, "http://localhost");
    let p = decodeURIComponent(pathname);
    if (p.endsWith("/")) p += "index.html";

    const filePath = normalize(join(ROOT, p));
    if (!filePath.startsWith(ROOT)) {
      res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("دسترسی غیرمجاز");
      return;
    }

    const data = await readFile(filePath);
    res.writeHead(200, {
      "Content-Type": MIME[extname(filePath).toLowerCase()] || "application/octet-stream",
    });
    res.end(data);
  } catch {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("404 — پیدا نشد");
  }
});

const PORT = Number(process.env.PORT || 8000);
server.on("error", (err) => {
  if (err.code === "EADDRINUSE") {
    console.error(`❗ پورت ${PORT} اشغال است. با PORT=xxxx پورت دیگری بدهید.`);
  } else {
    console.error(err);
  }
  process.exit(1);
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`🚀 نئوتسک آماده است:  http://127.0.0.1:${PORT}`);
});

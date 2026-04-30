const http = require("http");
const path = require("path");
const fs = require("fs/promises");
const { createReadStream } = require("fs");
const { URL } = require("url");
const crypto = require("crypto");

const PORT = Number(process.env.PORT || 4173);
const ROOT_DIR = __dirname;
const DATA_DIR = path.join(ROOT_DIR, "data");
const DATA_FILE = path.join(DATA_DIR, "submissions.json");
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "";
const TIME_ZONE = process.env.TZ || "Asia/Seoul";
const MAX_BODY_SIZE = 1024 * 1024;

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".json": "application/json; charset=utf-8",
};

let writeQueue = Promise.resolve();

function createId(prefix) {
  if (typeof crypto.randomUUID === "function") {
    return `${prefix}-${crypto.randomUUID()}`;
  }

  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function dateKey(value) {
  return new Intl.DateTimeFormat("sv-SE", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date(value));
}

async function ensureStore() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(DATA_FILE);
  } catch (error) {
    await fs.writeFile(DATA_FILE, "[]\n", "utf8");
  }
}

async function readSubmissions() {
  await ensureStore();
  const raw = await fs.readFile(DATA_FILE, "utf8");

  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    return [];
  }
}

async function writeSubmissions(submissions) {
  await fs.writeFile(DATA_FILE, `${JSON.stringify(submissions, null, 2)}\n`, "utf8");
}

function queueWrite(task) {
  const run = writeQueue.then(task, task);
  writeQueue = run.catch(() => {});
  return run;
}

function json(res, statusCode, payload) {
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  });
  res.end(`${JSON.stringify(payload)}\n`);
}

function notFound(res) {
  json(res, 404, { ok: false, error: "요청한 경로를 찾지 못했습니다." });
}

function unauthorized(res) {
  json(res, 401, { ok: false, error: "관리자 비밀번호가 올바르지 않습니다." });
}

function sanitizeText(value, maxLength = 8000) {
  if (typeof value !== "string") {
    return "";
  }

  return value.trim().slice(0, maxLength);
}

function sanitizeResponses(input) {
  const next = {};

  Object.entries(input || {}).forEach(([key, value]) => {
    if (typeof value === "boolean") {
      next[key] = value;
      return;
    }

    if (typeof value === "string") {
      next[key] = value.slice(0, 8000);
    }
  });

  return next;
}

function sanitizeDerived(input) {
  const derived = input || {};
  const score =
    typeof derived.connectionScore === "number" && Number.isFinite(derived.connectionScore)
      ? Number(derived.connectionScore)
      : null;

  return {
    connectionScore: score,
    totalGroups:
      typeof derived.totalGroups === "number" && Number.isFinite(derived.totalGroups)
        ? derived.totalGroups
        : 0,
    answeredGroups:
      typeof derived.answeredGroups === "number" && Number.isFinite(derived.answeredGroups)
        ? derived.answeredGroups
        : 0,
    completedActivities:
      typeof derived.completedActivities === "number" && Number.isFinite(derived.completedActivities)
        ? derived.completedActivities
        : 0,
    activityStatuses: Array.isArray(derived.activityStatuses) ? derived.activityStatuses : [],
  };
}

async function parseBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    let raw = "";

    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY_SIZE) {
        reject(new Error("본문 크기가 너무 큽니다."));
        req.destroy();
        return;
      }

      raw += chunk;
    });

    req.on("end", () => {
      if (!raw) {
        resolve({});
        return;
      }

      try {
        resolve(JSON.parse(raw));
      } catch (error) {
        reject(new Error("JSON 본문을 해석하지 못했습니다."));
      }
    });

    req.on("error", reject);
  });
}

function buildSummary(submissions) {
  const scores = submissions
    .map((submission) => submission.derived?.connectionScore)
    .filter((score) => typeof score === "number" && Number.isFinite(score));
  const today = dateKey(new Date());

  return {
    totalSubmissions: submissions.length,
    averageConnectionScore: scores.length
      ? scores.reduce((sum, score) => sum + score, 0) / scores.length
      : null,
    blessingCount: submissions.filter((submission) => submission.responses?.["a5-blessing"]).length,
    submittedToday: submissions.filter((submission) => dateKey(submission.submittedAt) === today)
      .length,
  };
}

function isAdminAuthorized(req) {
  if (!ADMIN_PASSWORD) {
    return true;
  }

  return req.headers["x-admin-password"] === ADMIN_PASSWORD;
}

async function upsertSubmission(body) {
  const participantName = sanitizeText(body.participantName, 120);
  const groupName = sanitizeText(body.groupName, 120);

  if (!participantName) {
    throw new Error("부부 이름 또는 닉네임은 필수입니다.");
  }

  const responses = sanitizeResponses(body.responses);
  const draftId = sanitizeText(body.draftId, 160) || createId("draft");
  const derived = sanitizeDerived(body.derived);
  const submittedAt = new Date().toISOString();

  return queueWrite(async () => {
    const submissions = await readSubmissions();
    let existing = submissions.find((submission) => submission.draftId === draftId);

    if (!existing) {
      existing = {
        id: createId("submission"),
        draftId,
        createdAt: submittedAt,
      };
      submissions.push(existing);
    }

    existing.participant = {
      name: participantName,
      groupName,
    };
    existing.responses = responses;
    existing.derived = derived;
    existing.submittedAt = submittedAt;
    existing.updatedAt = submittedAt;

    submissions.sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt));
    await writeSubmissions(submissions);

    return existing;
  });
}

async function deleteSubmission(id) {
  return queueWrite(async () => {
    const submissions = await readSubmissions();
    const next = submissions.filter((submission) => submission.id !== id);

    if (next.length === submissions.length) {
      throw new Error("삭제할 제출본을 찾지 못했습니다.");
    }

    await writeSubmissions(next);
  });
}

async function handleApi(req, res, pathname) {
  if (req.method === "GET" && pathname === "/api/meta") {
    json(res, 200, {
      ok: true,
      adminPasswordRequired: Boolean(ADMIN_PASSWORD),
      storage: "local-json-file",
    });
    return;
  }

  if (req.method === "POST" && pathname === "/api/submissions") {
    try {
      const body = await parseBody(req);
      const submission = await upsertSubmission(body);
      json(res, 200, { ok: true, submission });
    } catch (error) {
      json(res, 400, { ok: false, error: error.message });
    }
    return;
  }

  if (pathname.startsWith("/api/admin/")) {
    if (!isAdminAuthorized(req)) {
      unauthorized(res);
      return;
    }

    if (req.method === "GET" && pathname === "/api/admin/submissions") {
      const submissions = await readSubmissions();
      json(res, 200, {
        ok: true,
        summary: buildSummary(submissions),
        submissions,
      });
      return;
    }

    if (req.method === "DELETE" && pathname.startsWith("/api/admin/submissions/")) {
      try {
        const id = decodeURIComponent(pathname.split("/").pop() || "");
        await deleteSubmission(id);
        json(res, 200, { ok: true });
      } catch (error) {
        json(res, 404, { ok: false, error: error.message });
      }
      return;
    }
  }

  notFound(res);
}

async function serveStatic(req, res, pathname) {
  const routeMap = {
    "/": "index.html",
    "/admin": "admin.html",
    "/activity1": "activity1.html",
    "/activity2": "activity2.html",
    "/activity3": "activity3.html",
    "/activity4": "activity4.html",
    "/activity5": "activity5.html",
    "/disc": "disc.html",
    "/summary": "summary.html",
  };

  const requested = routeMap[pathname] || pathname.slice(1);
  const filePath = path.resolve(ROOT_DIR, requested);

  if (!filePath.startsWith(ROOT_DIR) || filePath.startsWith(DATA_DIR)) {
    notFound(res);
    return;
  }

  try {
    const stat = await fs.stat(filePath);
    if (!stat.isFile()) {
      notFound(res);
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const mimeType = MIME_TYPES[ext] || "application/octet-stream";

    res.writeHead(200, {
      "Content-Type": mimeType,
      "Cache-Control": "no-store",
    });

    createReadStream(filePath).pipe(res);
  } catch (error) {
    notFound(res);
  }
}

const server = http.createServer(async (req, res) => {
  try {
    const requestUrl = new URL(req.url, `http://${req.headers.host || "127.0.0.1"}`);
    const pathname = decodeURIComponent(requestUrl.pathname);

    if (pathname.startsWith("/api/")) {
      await handleApi(req, res, pathname);
      return;
    }

    await serveStatic(req, res, pathname);
  } catch (error) {
    json(res, 500, { ok: false, error: "서버 처리 중 오류가 발생했습니다." });
  }
});

server.listen(PORT, () => {
  console.log(`Couple Academy server running at http://127.0.0.1:${PORT}`);
});

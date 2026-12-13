import { randomUUID } from "crypto";

const BASE = "https://mullerai.id/api/open/v1";
const MODELS = {
  "nano-banana-3-v7": {},
  "nano-banana-3": {},
  "muse": { mode: "default" },
};

async function muller(path, options = {}) {
  const res = await fetch(BASE + path, {
    ...options,
    cache: "no-store",
    headers: {
      Authorization: "Bearer " + process.env.MULLER_KEY,
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  });
  return { status: res.status, data: await res.json().catch(() => ({})) };
}

export async function POST(req) {
  const sandi = process.env.APP_PASSWORD;
  if (!sandi || req.headers.get("x-app-password") !== sandi)
    return Response.json({ error: { message: "Sandi salah." } }, { status: 401 });

  const b = await req.json();
  let r;
  if (b.action === "balance") {
    r = await muller("/balance");
  } else if (b.action === "status" && /^[A-Za-z0-9-]+$/.test(b.id || "")) {
    r = await muller("/tasks/" + b.id);
  } else if (b.action === "create" && MODELS[b.model] && b.prompt && b.prompt.length <= 2000) {
    const body = {
      model: b.model,
      prompt: b.prompt,
      resolution: b.resolution,
      aspect_ratio: b.aspect_ratio,
      ...MODELS[b.model],
    };
    r = await muller("/tasks", {
      method: "POST",
      headers: { "Idempotency-Key": randomUUID() },
      body: JSON.stringify(body),
    });
  } else {
    return Response.json({ error: { message: "Isian tidak valid." } }, { status: 400 });
  }
  return Response.json(r.data, { status: r.status });
}

import express from "express";
import { createServer } from "node:http";
import { httpServerHandler } from "cloudflare:node";
import { env } from "cloudflare:workers";

const app = express();
app.use(express.json());
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") {
    res.status(204).end();
    return;
  }
  next();
});

let tablesReady = false;

async function ensureTables() {
  if (tablesReady) return;
  await env.DB.prepare(
    "CREATE TABLE IF NOT EXISTS plans (" +
      "id INTEGER PRIMARY KEY AUTOINCREMENT," +
      "title TEXT NOT NULL," +
      "owner TEXT NOT NULL," +
      "budget INTEGER NOT NULL DEFAULT 0," +
      "trip_names TEXT NOT NULL DEFAULT '[]'," +
      "notes TEXT NOT NULL DEFAULT ''," +
      "created_at TEXT NOT NULL DEFAULT (datetime('now'))" +
      ")"
  ).run();
  await env.DB.prepare(
    "CREATE TABLE IF NOT EXISTS expenses (" +
      "id INTEGER PRIMARY KEY AUTOINCREMENT," +
      "plan_id INTEGER NOT NULL," +
      "description TEXT NOT NULL," +
      "amount INTEGER NOT NULL," +
      "category TEXT NOT NULL DEFAULT 'อื่น ๆ'," +
      "created_at TEXT NOT NULL DEFAULT (datetime('now'))" +
      ")"
  ).run();
  await env.DB.prepare(
    "CREATE TABLE IF NOT EXISTS trips (" +
      "id INTEGER PRIMARY KEY AUTOINCREMENT," +
      "origin TEXT NOT NULL DEFAULT ''," +
      "dest TEXT NOT NULL DEFAULT ''," +
      "travelers INTEGER," +
      "days INTEGER," +
      "month INTEGER," +
      "mode TEXT NOT NULL DEFAULT 'bus'," +
      "budget INTEGER," +
      "selected TEXT NOT NULL DEFAULT '[]'," +
      "stay TEXT NOT NULL DEFAULT 'standard'," +
      "nearby_for TEXT," +
      "auto_log TEXT NOT NULL DEFAULT '[]'," +
      "no_auto INTEGER NOT NULL DEFAULT 0," +
      "generated INTEGER NOT NULL DEFAULT 0" +
      ")"
  ).run();
  await env.DB.prepare(
    "CREATE TABLE IF NOT EXISTS reviews (" +
      "id INTEGER PRIMARY KEY AUTOINCREMENT," +
      "place_id TEXT NOT NULL," +
      "author TEXT NOT NULL," +
      "rating INTEGER NOT NULL," +
      "comment TEXT NOT NULL DEFAULT ''," +
      "created_at TEXT NOT NULL DEFAULT (datetime('now'))" +
      ")"
  ).run();
  tablesReady = true;
}

function toPlanJson(row) {
  let tripNames = [];
  try {
    tripNames = JSON.parse(row.trip_names);
  } catch (error) {
    tripNames = [];
  }
  return {
    id: row.id,
    title: row.title,
    owner: row.owner,
    budget: row.budget,
    tripNames: tripNames,
    notes: row.notes || "",
    createdAt: row.created_at
  };
}

function toExpenseJson(row) {
  return {
    id: row.id,
    planId: row.plan_id,
    description: row.description,
    amount: row.amount,
    category: row.category,
    createdAt: row.created_at
  };
}

app.get("/api/plans", async (req, res) => {
  await ensureTables();
  const result = await env.DB.prepare("SELECT * FROM plans ORDER BY id DESC").all();
  res.json(result.results.map(toPlanJson));
});

app.post("/api/plans", async (req, res) => {
  await ensureTables();
  const title = (req.body.title || "").trim();
  const owner = (req.body.owner || "").trim();
  const budget = Number(req.body.budget) || 0;
  const tripNames = Array.isArray(req.body.tripNames) ? req.body.tripNames.filter((name) => typeof name === "string") : [];
  const notes = (req.body.notes || "").trim();

  if (!title || !owner) {
    res.status(400).json({ error: "กรุณาใส่ชื่อทริปและชื่อผู้สร้าง" });
    return;
  }
  if (tripNames.length === 0) {
    res.status(400).json({ error: "กรุณาเลือกสถานที่อย่างน้อย 1 แห่ง" });
    return;
  }

  const result = await env.DB.prepare(
    "INSERT INTO plans (title, owner, budget, trip_names, notes) VALUES (?, ?, ?, ?, ?) RETURNING *"
  ).bind(title, owner, budget, JSON.stringify(tripNames), notes).first();

  res.status(201).json(toPlanJson(result));
});

app.get("/api/plans/:id", async (req, res) => {
  await ensureTables();
  const row = await env.DB.prepare("SELECT * FROM plans WHERE id = ?").bind(req.params.id).first();
  if (!row) {
    res.status(404).json({ error: "ไม่พบแผนนี้" });
    return;
  }
  res.json(toPlanJson(row));
});

app.put("/api/plans/:id", async (req, res) => {
  await ensureTables();
  const existing = await env.DB.prepare("SELECT * FROM plans WHERE id = ?").bind(req.params.id).first();
  if (!existing) {
    res.status(404).json({ error: "ไม่พบแผนนี้" });
    return;
  }

  const title = req.body.title !== undefined ? String(req.body.title).trim() : existing.title;
  const owner = req.body.owner !== undefined ? String(req.body.owner).trim() : existing.owner;
  const budget = req.body.budget !== undefined ? Number(req.body.budget) || 0 : existing.budget;
  const tripNames = Array.isArray(req.body.tripNames)
    ? req.body.tripNames.filter((name) => typeof name === "string")
    : JSON.parse(existing.trip_names);
  const notes = req.body.notes !== undefined ? String(req.body.notes).trim() : existing.notes;

  if (!title || !owner) {
    res.status(400).json({ error: "ชื่อทริปและชื่อผู้สร้างห้ามว่าง" });
    return;
  }
  if (tripNames.length === 0) {
    res.status(400).json({ error: "ต้องมีสถานที่อย่างน้อย 1 แห่ง" });
    return;
  }

  const row = await env.DB.prepare(
    "UPDATE plans SET title = ?, owner = ?, budget = ?, trip_names = ?, notes = ? WHERE id = ? RETURNING *"
  ).bind(title, owner, budget, JSON.stringify(tripNames), notes, req.params.id).first();

  res.json(toPlanJson(row));
});

app.delete("/api/plans/:id", async (req, res) => {
  await ensureTables();
  const row = await env.DB.prepare("DELETE FROM plans WHERE id = ? RETURNING *").bind(req.params.id).first();
  if (!row) {
    res.status(404).json({ error: "ไม่พบแผนนี้" });
    return;
  }
  await env.DB.prepare("DELETE FROM expenses WHERE plan_id = ?").bind(req.params.id).run();
  res.status(204).end();
});

app.get("/api/plans/:id/expenses", async (req, res) => {
  await ensureTables();
  const plan = await env.DB.prepare("SELECT id FROM plans WHERE id = ?").bind(req.params.id).first();
  if (!plan) {
    res.status(404).json({ error: "ไม่พบแผนนี้" });
    return;
  }
  const result = await env.DB.prepare(
    "SELECT * FROM expenses WHERE plan_id = ? ORDER BY id DESC"
  ).bind(req.params.id).all();
  res.json(result.results.map(toExpenseJson));
});

app.post("/api/plans/:id/expenses", async (req, res) => {
  await ensureTables();
  const plan = await env.DB.prepare("SELECT id FROM plans WHERE id = ?").bind(req.params.id).first();
  if (!plan) {
    res.status(404).json({ error: "ไม่พบแผนนี้" });
    return;
  }

  const description = (req.body.description || "").trim();
  const amount = Number(req.body.amount);
  const category = (req.body.category || "อื่น ๆ").trim() || "อื่น ๆ";

  if (!description || isNaN(amount) || amount <= 0) {
    res.status(400).json({ error: "กรุณาใส่รายการและจำนวนเงิน" });
    return;
  }

  const row = await env.DB.prepare(
    "INSERT INTO expenses (plan_id, description, amount, category) VALUES (?, ?, ?, ?) RETURNING *"
  ).bind(req.params.id, description, Math.round(amount), category).first();

  res.status(201).json(toExpenseJson(row));
});

app.delete("/api/expenses/:id", async (req, res) => {
  await ensureTables();
  const row = await env.DB.prepare("DELETE FROM expenses WHERE id = ? RETURNING *").bind(req.params.id).first();
  if (!row) {
    res.status(404).json({ error: "ไม่พบรายการนี้" });
    return;
  }
  res.status(204).end();
});

function parseJsonList(text) {
  try {
    const parsed = JSON.parse(text || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    return [];
  }
}

function toTripJson(row) {
  return {
    id: row.id,
    origin: row.origin || "",
    dest: row.dest || "",
    travelers: row.travelers === null || row.travelers === undefined ? null : row.travelers,
    days: row.days === null || row.days === undefined ? null : row.days,
    month: row.month === null || row.month === undefined ? null : row.month,
    mode: row.mode || "bus",
    budget: row.budget === null || row.budget === undefined ? null : row.budget,
    selected: parseJsonList(row.selected),
    stay: row.stay || "standard",
    nearbyFor: row.nearby_for || null,
    autoLog: parseJsonList(row.auto_log),
    noAuto: Boolean(row.no_auto),
    generated: Boolean(row.generated)
  };
}

function cleanTrip(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) return null;
  const text = (value) => (typeof value === "string" ? value : "");
  const num = (value) => {
    if (value === "" || value === null || value === undefined) return null;
    const n = Number(value);
    return Number.isFinite(n) ? n : null;
  };
  const modes = ["car", "bus", "train", "plane"];
  const stays = ["economy", "standard", "comfort"];
  return {
    origin: text(body.origin),
    dest: text(body.dest),
    travelers: num(body.travelers),
    days: num(body.days),
    month: num(body.month),
    mode: modes.includes(body.mode) ? body.mode : "bus",
    budget: num(body.budget),
    selected: Array.isArray(body.selected) ? body.selected.filter((id) => typeof id === "string") : [],
    stay: stays.includes(body.stay) ? body.stay : "standard",
    nearbyFor: typeof body.nearbyFor === "string" && body.nearbyFor ? body.nearbyFor : null,
    autoLog: Array.isArray(body.autoLog) ? body.autoLog.filter((line) => typeof line === "string") : [],
    noAuto: Boolean(body.noAuto),
    generated: Boolean(body.generated)
  };
}

app.get("/api/trips", async (req, res) => {
  await ensureTables();
  const result = await env.DB.prepare("SELECT * FROM trips ORDER BY id ASC").all();
  res.json(result.results.map(toTripJson));
});

app.post("/api/trips", async (req, res) => {
  await ensureTables();
  const trip = cleanTrip(req.body);
  if (!trip) {
    res.status(400).json({ error: "ข้อมูลทริปไม่ถูกต้อง" });
    return;
  }
  const row = await env.DB.prepare(
    "INSERT INTO trips (origin, dest, travelers, days, month, mode, budget, selected, stay, nearby_for, auto_log, no_auto, generated) " +
      "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) RETURNING *"
  ).bind(
    trip.origin,
    trip.dest,
    trip.travelers,
    trip.days,
    trip.month,
    trip.mode,
    trip.budget,
    JSON.stringify(trip.selected),
    trip.stay,
    trip.nearbyFor,
    JSON.stringify(trip.autoLog),
    trip.noAuto ? 1 : 0,
    trip.generated ? 1 : 0
  ).first();
  res.status(201).json(toTripJson(row));
});

app.put("/api/trips/:id", async (req, res) => {
  await ensureTables();
  const existing = await env.DB.prepare("SELECT * FROM trips WHERE id = ?").bind(req.params.id).first();
  if (!existing) {
    res.status(404).json({ error: "ไม่พบข้อมูลทริป" });
    return;
  }
  const trip = cleanTrip(req.body);
  if (!trip) {
    res.status(400).json({ error: "ข้อมูลทริปไม่ถูกต้อง" });
    return;
  }
  const row = await env.DB.prepare(
    "UPDATE trips SET origin = ?, dest = ?, travelers = ?, days = ?, month = ?, mode = ?, budget = ?, selected = ?, stay = ?, nearby_for = ?, auto_log = ?, no_auto = ?, generated = ? " +
      "WHERE id = ? RETURNING *"
  ).bind(
    trip.origin,
    trip.dest,
    trip.travelers,
    trip.days,
    trip.month,
    trip.mode,
    trip.budget,
    JSON.stringify(trip.selected),
    trip.stay,
    trip.nearbyFor,
    JSON.stringify(trip.autoLog),
    trip.noAuto ? 1 : 0,
    trip.generated ? 1 : 0,
    req.params.id
  ).first();
  res.json(toTripJson(row));
});

app.delete("/api/trips/:id", async (req, res) => {
  await ensureTables();
  const row = await env.DB.prepare("DELETE FROM trips WHERE id = ? RETURNING *").bind(req.params.id).first();
  if (!row) {
    res.status(404).json({ error: "ไม่พบข้อมูลทริป" });
    return;
  }
  res.status(204).end();
});

function toReviewJson(row) {
  return {
    id: row.id,
    placeId: row.place_id,
    author: row.author,
    rating: row.rating,
    comment: row.comment || "",
    createdAt: row.created_at
  };
}

function cleanReview(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) return null;
  const placeId = typeof body.placeId === "string" ? body.placeId.trim() : "";
  const author = typeof body.author === "string" ? body.author.trim().slice(0, 60) : "";
  const comment = typeof body.comment === "string" ? body.comment.trim().slice(0, 1000) : "";
  const rating = Number(body.rating);
  if (!placeId || !author || !Number.isInteger(rating) || rating < 1 || rating > 5) return null;
  return { placeId: placeId, author: author, rating: rating, comment: comment };
}

app.get("/api/reviews", async (req, res) => {
  await ensureTables();
  const placeId = typeof req.query.placeId === "string" ? req.query.placeId.trim() : "";
  const result = placeId
    ? await env.DB.prepare("SELECT * FROM reviews WHERE place_id = ? ORDER BY id DESC").bind(placeId).all()
    : await env.DB.prepare("SELECT * FROM reviews ORDER BY id DESC").all();
  res.json(result.results.map(toReviewJson));
});

app.post("/api/reviews", async (req, res) => {
  await ensureTables();
  const review = cleanReview(req.body);
  if (!review) {
    res.status(400).json({ error: "กรุณาใส่สถานที่ ชื่อผู้รีวิว และคะแนน 1-5" });
    return;
  }
  const row = await env.DB.prepare(
    "INSERT INTO reviews (place_id, author, rating, comment) VALUES (?, ?, ?, ?) RETURNING *"
  ).bind(review.placeId, review.author, review.rating, review.comment).first();
  res.status(201).json(toReviewJson(row));
});

app.put("/api/reviews/:id", async (req, res) => {
  await ensureTables();
  const existing = await env.DB.prepare("SELECT * FROM reviews WHERE id = ?").bind(req.params.id).first();
  if (!existing) {
    res.status(404).json({ error: "ไม่พบรีวิวนี้" });
    return;
  }
  const review = cleanReview({
    placeId: req.body.placeId !== undefined ? req.body.placeId : existing.place_id,
    author: req.body.author !== undefined ? req.body.author : existing.author,
    rating: req.body.rating !== undefined ? req.body.rating : existing.rating,
    comment: req.body.comment !== undefined ? req.body.comment : existing.comment
  });
  if (!review) {
    res.status(400).json({ error: "กรุณาใส่สถานที่ ชื่อผู้รีวิว และคะแนน 1-5" });
    return;
  }
  const row = await env.DB.prepare(
    "UPDATE reviews SET place_id = ?, author = ?, rating = ?, comment = ? WHERE id = ? RETURNING *"
  ).bind(review.placeId, review.author, review.rating, review.comment, req.params.id).first();
  res.json(toReviewJson(row));
});

app.delete("/api/reviews/:id", async (req, res) => {
  await ensureTables();
  const row = await env.DB.prepare("DELETE FROM reviews WHERE id = ? RETURNING *").bind(req.params.id).first();
  if (!row) {
    res.status(404).json({ error: "ไม่พบรีวิวนี้" });
    return;
  }
  res.status(204).end();
});

createServer(app).listen(8080);
export default httpServerHandler({ port: 8080 });

import express from "express";
import { createServer } from "node:http";
import { httpServerHandler } from "cloudflare:node";
import { env } from "cloudflare:workers";

const app = express();
app.use(express.json());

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

createServer(app).listen(8080);
export default httpServerHandler({ port: 8080 });

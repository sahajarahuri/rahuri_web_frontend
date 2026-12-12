import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { jwtVerify } from "jose";
import {
  SETTINGS_DEFAULTS as DEFAULTS,
  STRING_SETTING_KEYS,
  sanitizeContacts,
} from "@/lib/settings-defaults";

async function verifyToken(request) {
  const token = request.headers.get("Authorization")?.split(" ")[1];
  if (!token) return null;
  try {
    const secret = new TextEncoder().encode(process.env.JWT_SECRET);
    const { payload } = await jwtVerify(token, secret);
    return payload;
  } catch {
    return null;
  }
}

async function getSettings() {
  const client = await clientPromise;
  const db = client.db("sahaja_yoga");
  const doc = await db.collection("siteSettings").findOne({ _id: "main" });
  const merged = { ...DEFAULTS, ...(doc || {}) };
  // A cleared section-heading field falls back to its default text rather
  // than leaving the "Upcoming programmes" heading blank.
  for (const k of Object.keys(DEFAULTS)) {
    if (k.startsWith("upcoming") && !merged[k]) merged[k] = DEFAULTS[k];
  }
  if (!Array.isArray(merged.contacts)) merged.contacts = [];
  return merged;
}

export async function GET() {
  const s = await getSettings();
  // Never leak the _id back
  delete s._id;
  return NextResponse.json(s);
}

export async function PUT(request) {
  const user = await verifyToken(request);
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const data = await request.json();
  const clean = {};
  for (const k of STRING_SETTING_KEYS) {
    if (typeof data[k] === "string") clean[k] = data[k].trim();
  }
  if (Array.isArray(data.contacts)) clean.contacts = sanitizeContacts(data.contacts);
  clean.updatedAt = new Date().toISOString();

  const client = await clientPromise;
  const db = client.db("sahaja_yoga");
  await db.collection("siteSettings").updateOne(
    { _id: "main" },
    { $set: clean },
    { upsert: true }
  );
  return NextResponse.json({ success: true });
}

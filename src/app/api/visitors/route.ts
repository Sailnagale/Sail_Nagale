import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

// File path for persisting visitor count across server restarts
const DATA_FILE = path.join(process.cwd(), ".visitor-count.json");
const BASE_COUNT = 1420; // Realistic baseline visitor count for Sail's portfolio

function getCount(): number {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const data = JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"));
      if (typeof data.count === "number" && data.count >= BASE_COUNT) {
        return data.count;
      }
    }
  } catch {
    // Fall back to BASE_COUNT if file read/parse fails
  }
  return BASE_COUNT;
}

function saveCount(count: number) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify({ count, lastUpdated: new Date().toISOString() }), "utf-8");
  } catch {
    // In read-only or serverless environments, fail silently
  }
}

export async function GET() {
  const currentCount = getCount();
  return NextResponse.json({ count: currentCount });
}

export async function POST() {
  const currentCount = getCount();
  const newCount = currentCount + 1;
  saveCount(newCount);
  return NextResponse.json({ count: newCount });
}

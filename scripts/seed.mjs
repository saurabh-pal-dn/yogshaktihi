// Creates the reviews table and seeds the current testimonials (idempotent).
// Usage: node --env-file=.env.local scripts/seed.mjs
import { createClient } from "@libsql/client";

const url = process.env.TURSO_DATABASE_URL;
const authToken = process.env.TURSO_AUTH_TOKEN;

if (!url || url.includes("your-db-name")) {
  console.error(
    "Set TURSO_DATABASE_URL and TURSO_AUTH_TOKEN (see .env.local).",
  );
  process.exit(1);
}

const db = createClient({ url, authToken });

await db.execute(`CREATE TABLE IF NOT EXISTS reviews (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  name       TEXT    NOT NULL,
  rating     INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
  text       TEXT    NOT NULL,
  email      TEXT,
  phone      TEXT,
  created_at TEXT    NOT NULL DEFAULT (datetime('now'))
)`);

await db.execute(
  `CREATE INDEX IF NOT EXISTS idx_reviews_created_at ON reviews (created_at DESC)`,
);

const seed = [
  {
    id: 1,
    name: "Shristi Anand",
    rating: 5,
    daysAgo: 1,
    text: "Priya has made me a Yoga girly now. What a serene experience!\nYoga se hi hoga. ☺️",
  },
  {
    id: 2,
    name: "Aaditya Bhawsar",
    rating: 5,
    daysAgo: 2,
    text: "An amazing energy! Thank you for your guidance & motivation!♥️",
  },
  {
    id: 3,
    name: "Sashi Kalan",
    rating: 5,
    daysAgo: 3,
    text: "Thank you for the lovely, lively & mindful session. More love to you♥️♥️",
  },
  {
    id: 4,
    name: "Utkarsh Sahu",
    rating: 5,
    daysAgo: 4,
    text: "It's my first time & I so relaxed now.\nGreat work team!",
  },
  {
    id: 5,
    name: "Divya Singh",
    rating: 5,
    daysAgo: 5,
    text: "Mind if full of positive energy!\nYogShaktihi has my heart!♥️♥️",
  },
  {
    id: 6,
    name: "Kishika Mittal",
    rating: 5,
    daysAgo: 6,
    text: "Amazing vibes, loved the energy.\nHappy Yoga Day!",
  },
  {
    id: 7,
    name: "Fuzail Azaad",
    rating: 5,
    daysAgo: 7,
    text: "Such a beautiful experience!\nPretty morning,\nBeautiful experience!\nCouldn't have asked for more.♥️",
  },
  {
    id: 8,
    name: "Beatriz Freitas",
    rating: 5,
    daysAgo: 8,
    text: "Such a wholesome experience ♥️\nLOVED IT!\nWill be practicing Yoga everyday Now! ♥️",
  },
  {
    id: 9,
    name: "Mehak Singh",
    rating: 5,
    daysAgo: 9,
    text: "Hi, it was so amazing & relaxing at the same time. Thank you so much! 😊",
  },
];

for (const review of seed) {
  await db.execute({
    sql: `INSERT OR IGNORE INTO reviews (id, name, rating, text, created_at)
          VALUES (?, ?, ?, ?, datetime('now', ?))`,
    args: [
      review.id,
      review.name,
      review.rating,
      review.text,
      `-${review.daysAgo} days`,
    ],
  });
}

const { rows } = await db.execute("SELECT COUNT(*) AS n FROM reviews");
console.log(`Seed complete. reviews count = ${rows[0].n}`);

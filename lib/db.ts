import { createClient, type Client } from "@libsql/client";

// Server-only module. Never import this from a "use client" component.
let client: Client | undefined;

function db(): Client {
  if (!client) {
    const url = process.env.TURSO_DATABASE_URL;
    const authToken = process.env.TURSO_AUTH_TOKEN;
    if (!url) {
      throw new Error("TURSO_DATABASE_URL is not set");
    }
    client = createClient({ url, authToken });
  }
  return client;
}

export type Review = {
  id: number;
  name: string;
  rating: number;
  text: string;
  created_at: string;
};

export type NewReview = {
  name: string;
  rating: number;
  text: string;
  email?: string | null;
  phone?: string | null;
};

export async function getRecentReviews(limit = 9): Promise<Review[]> {
  const result = await db().execute({
    sql: `SELECT id, name, rating, text, created_at
          FROM reviews
          ORDER BY created_at DESC, id DESC
          LIMIT ?`,
    args: [limit],
  });
  return result.rows as unknown as Review[];
}

export async function insertReview(review: NewReview): Promise<void> {
  await db().execute({
    sql: `INSERT INTO reviews (name, rating, text, email, phone)
          VALUES (?, ?, ?, ?, ?)`,
    args: [
      review.name,
      review.rating,
      review.text,
      review.email ?? null,
      review.phone ?? null,
    ],
  });
}

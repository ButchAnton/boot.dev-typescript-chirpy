import { eq, asc, desc } from "drizzle-orm";
import { db } from "../index.js";
import { chirps, NewChirp } from "../schema.js";

export async function createChirp(chirp: NewChirp) {
  const [rows] = await db.insert(chirps).values(chirp).returning();
  return rows;
}

export async function getChirps(author?: string, sort: "asc" | "desc" = "asc") {
  if (author) {
    const results = await db
      .select()
      .from(chirps)
      .where(eq(chirps.userId, author))
      .orderBy(sort === "asc" ? asc(chirps.createdAt) : desc(chirps.createdAt));
    return results;
  } else {
    const results = await db
      .select()
      .from(chirps)
      .orderBy(sort === "asc" ? asc(chirps.createdAt) : desc(chirps.createdAt));
    return results;
  }
}

export async function getChirp(id: string) {
  const [result] = await db.select().from(chirps).where(eq(chirps.id, id));
  return result;
}

export async function deleteChirp(id: string) {
  const rows = await db.delete(chirps).where(eq(chirps.id, id)).returning();
  return rows.length > 0;
}

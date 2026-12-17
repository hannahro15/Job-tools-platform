"use server";

import { notes, noteCategoryEnum } from "@/lib/db/schema";
import { and, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { auth } from "@clerk/nextjs/server";
import { isValidId } from "@/lib/validation";

export async function addNote(formData: FormData) {
  const { userId } = await auth();
  if (!userId) throw new Error("User not authenticated");

  const title = formData.get("title") as string;
  const category = formData.get(
    "category",
  ) as (typeof noteCategoryEnum.enumValues)[number];
  const content = formData.get("content") as string;

  await db.insert(notes).values({
    user_id: userId,
    title,
    category: category || "general",
    content,
  });

  revalidatePath("/notes");
}

export async function deleteNote(formData: FormData) {
  const { userId } = await auth();
  if (!userId) throw new Error("User not authenticated");

  const noteId = Number(formData.get("id"));
  if (!isValidId(formData.get("id") as string)) {
    throw new Error("Invalid note ID");
  }
  const deletedNote = await db
    .delete(notes)
    .where(and(eq(notes.id, noteId), eq(notes.user_id, userId)))
    .returning();

  if (deletedNote.length === 0) {
    throw new Error("Note not found or not authorized");
  }
  revalidatePath("/notes");
}

export async function editNote(formData: FormData) {
  const { userId } = await auth();
  if (!userId) throw new Error("User not authenticated");

  const noteId = Number(formData.get("id"));
  if (!isValidId(formData.get("id") as string)) {
    throw new Error("Invalid note ID");
  }
  const title = formData.get("title") as string;
  const category = formData.get(
    "category",
  ) as (typeof noteCategoryEnum.enumValues)[number];
  const content = formData.get("content") as string;

  const updatedNote = await db
    .update(notes)
    .set({
      title,
      category: category || "general",
      content,
    })
    .where(and(eq(notes.id, noteId), eq(notes.user_id, userId)))
    .returning();

  if (updatedNote.length === 0) {
    throw new Error("Note not found or not authorized");
  }
  revalidatePath("/notes");
}

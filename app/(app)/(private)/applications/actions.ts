"use server";

import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/db";
import { applications, applicationStatusEnum } from "@/lib/db/schema";
import { revalidatePath } from "next/cache";
import { eq, and } from "drizzle-orm";
import { validateApplication, isValidId } from "@/lib/validation";

export async function addApplication(formData: FormData) {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("User not authenticated");
  }

  const company = formData.get("company") as string;
  const role = formData.get("role") as string;
  const dateApplied = new Date(formData.get("date_applied") as string);
  const location = formData.get("location") as string;
  const status = formData.get(
    "status",
  ) as (typeof applicationStatusEnum.enumValues)[number];

  // Check the form data on the server, since the browser's required can be bypassed
  const validationError = validateApplication({
    company,
    role,
    location,
    date_applied: formData.get("date_applied") as string,
    status,
  });
  if (validationError) {
    return { error: validationError };
  }

  await db.insert(applications).values({
    user_id: userId,
    company: company,
    role: role,
    date_applied: dateApplied,
    location: location,
    status: status,
  });
  revalidatePath("/applications");
}

export async function deleteApplication(formData: FormData) {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("User not authenticated");
  }

  const applicationId = Number(formData.get("id"));
  if (!isValidId(formData.get("id") as string)) {
    throw new Error("Invalid application ID");
  }
  const deletedApplication = await db
    .delete(applications)
    .where(
      and(eq(applications.id, applicationId), eq(applications.user_id, userId)),
    )
    .returning();
  if (deletedApplication.length === 0) {
    throw new Error("Application not found or not authorized");
  }
  revalidatePath("/applications");
}

export async function editApplication(formData: FormData) {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("User not authenticated");
  }

  const applicationId = Number(formData.get("id"));
  if (!isValidId(formData.get("id") as string)) {
    throw new Error("Invalid application ID");
  }
  const company = formData.get("company") as string;
  const role = formData.get("role") as string;
  const dateApplied = new Date(formData.get("date_applied") as string);
  const location = formData.get("location") as string;
  const status = formData.get(
    "status",
  ) as (typeof applicationStatusEnum.enumValues)[number];

  // Check the form data on the server, since the browser's required can be bypassed
  const validationError = validateApplication({
    company,
    role,
    location,
    date_applied: formData.get("date_applied") as string,
    status,
  });
  if (validationError) {
    return { error: validationError };
  }

  const updatedApplication = await db
    .update(applications)
    .set({
      company: company,
      role: role,
      date_applied: dateApplied,
      location: location,
      status: status,
    })
    .where(
      and(eq(applications.id, applicationId), eq(applications.user_id, userId)),
    )
    .returning();
  if (updatedApplication.length === 0) {
    throw new Error("Application not found or not authorized");
  }
  revalidatePath("/applications");
}

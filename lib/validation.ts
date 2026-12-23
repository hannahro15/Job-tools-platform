import { applicationStatusEnum, noteCategoryEnum } from "@/lib/db/schema";

// Validate application data on server
export function validateApplication({
  company,
  role,
  location,
  date_applied,
  status,
}: {
  company: string;
  role: string;
  location: string;
  date_applied: string;
  status: string;
}): string | undefined {
  if (
    !company ||
    typeof company !== "string" ||
    company.trim() === "" ||
    company.length > 255
  )
    return "Please enter a company name. Make sure it is 255 characters or fewer";
  if (
    !role ||
    typeof role !== "string" ||
    role.trim() === "" ||
    role.length > 255
  )
    return "Please enter a role. Make sure it is 255 characters or fewer";
  if (
    !location ||
    typeof location !== "string" ||
    location.trim() === "" ||
    location.length > 255
  )
    return "Please enter a location. Make sure it is 255 characters or fewer";
  if (!date_applied || isNaN(Date.parse(date_applied)))
    return "Please enter a valid date";
  // server runs in UTC, so the user's today can be the server's tomorrow; allow one day
  if (Date.parse(date_applied) > Date.now() + 24 * 60 * 60 * 1000)
    return "The date applied cannot be in the future";
  if (
    !applicationStatusEnum.enumValues.includes(
      status as (typeof applicationStatusEnum.enumValues)[number],
    )
  )
    return "Please choose a status from the dropdown";
  return undefined;
}

// Validate if the given ID is a positive integer.
// An empty id becomes 0 and a non-numeric one becomes NaN, which Postgres rejects.
export function isValidId(id: string): boolean {
  return Number.isInteger(Number(id)) && Number(id) > 0;
}

//Validate note data on the server
export function validateNote(
  title: string,
  content: string,
  category: string,
): string | undefined {
  if (
    !title ||
    typeof title !== "string" ||
    title.trim() === "" ||
    title.length > 255
  )
    return "Please enter a title. Make sure it is 255 characters or fewer";
  if (!content || typeof content !== "string" || content.trim() === "")
    return "Please enter content.";
  if (
    !noteCategoryEnum.enumValues.includes(
      category as (typeof noteCategoryEnum.enumValues)[number],
    )
  )
    return "Please choose a category from the dropdown";
  return undefined;
}

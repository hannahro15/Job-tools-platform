import { describe, it, expect } from "vitest";
import { validateNote } from "@/lib/validation";
import { noteCategoryEnum } from "@/lib/db/schema";

describe("Validate notes", () => {
  it("should return a valid note with no error", () => {
    const error = validateNote("Some title", "Some content", "general");
    expect(error).toBeUndefined();
  });

  it("should return an error if title is empty", () => {
    const error = validateNote("", "Some content", "general");
    expect(error).toBe(
      "Please enter a title. Make sure it is 255 characters or fewer",
    );
  });

  it("should return an error if title only has spaces", () => {
    const error = validateNote("   ", "Some content", "general");
    expect(error).toBe(
      "Please enter a title. Make sure it is 255 characters or fewer",
    );
  });

  it("should return an error if content is empty", () => {
    const error = validateNote("Some title", "", "general");
    expect(error).toBe("Please enter content.");
  });

  it("should return an error if content only has spaces", () => {
    const error = validateNote("Some title", "   ", "general");
    expect(error).toBe("Please enter content.");
  });

  it("should return an error if category is invalid", () => {
    const error = validateNote(
      "Some title",
      "Some content",
      "invalid-category",
    );
    expect(error).toBe("Please choose a category from the dropdown");
  });

  it("should return an error if category is empty", () => {
    const error = validateNote("Some title", "Some content", "");
    expect(error).toBe("Please choose a category from the dropdown");
  });

  it("should pass if content has no length limit", () => {
    const longContent = "a".repeat(10000); // 10,000 characters
    const error = validateNote("Some title", longContent, "general");
    expect(error).toBeUndefined();
  });

  it("should pass if title is 255 characters or less", () => {
    const longTitle = "a".repeat(255); // 255 characters
    const error = validateNote(longTitle, "Some content", "general");
    expect(error).toBeUndefined();
  });

  it("should fail if title characters is 256 characters or more", () => {
    const longTitle = "a".repeat(256); // 256 characters
    const error = validateNote(longTitle, "Some content", "general");
    expect(error).toBe(
      "Please enter a title. Make sure it is 255 characters or fewer",
    );
  });

  it("should fail if title is empty and content is empty", () => {
    const error = validateNote("", "", "general");
    expect(error).toBe(
      "Please enter a title. Make sure it is 255 characters or fewer",
    );
  });

  it("should pass for every valid category", () => {
    for (const category of noteCategoryEnum.enumValues) {
      const error = validateNote("Some title", "Some content", category);
      expect(error).toBeUndefined();
    }
  });
});

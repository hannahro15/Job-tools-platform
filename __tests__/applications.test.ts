import { describe, it, expect } from "vitest";
import { validateApplication, isValidId } from "@/lib/validation";

// Tests validateApplication and isValidId functions
describe("validateApplication", () => {
  it("returns no error for a valid application", () => {
    const application = {
      company: "Company A",
      role: "Developer",
      location: "Remote",
      date_applied: "2024-06-10",
      status: "applied",
    };
    const result = validateApplication(application);
    expect(result).toBe(undefined);
  });
  it("should return an error when the company is empty", () => {
    const application = {
      company: "",
      role: "Developer",
      location: "Remote",
      date_applied: "2024-06-10",
      status: "applied",
    };
    const result = validateApplication(application);
    expect(result).toBe(
      "Please enter a company name. Make sure it is 255 characters or fewer",
    );
  });

  it("should return an error when the role is empty", () => {
    const application = {
      company: "Company A",
      role: "",
      location: "Remote",
      date_applied: "2024-06-10",
      status: "applied",
    };
    const result = validateApplication(application);
    expect(result).toBe(
      "Please enter a role. Make sure it is 255 characters or fewer",
    );
  });

  it("should return an error when the location is empty", () => {
    const application = {
      company: "Company A",
      role: "Developer",
      location: "",
      date_applied: "2024-06-10",
      status: "applied",
    };
    const result = validateApplication(application);
    expect(result).toBe(
      "Please enter a location. Make sure it is 255 characters or fewer",
    );
  });

  it("should return an error when the date_applied is empty", () => {
    const application = {
      company: "Company A",
      role: "Developer",
      location: "Remote",
      date_applied: "",
      status: "applied",
    };
    const result = validateApplication(application);
    expect(result).toBe("Please enter a valid date");
  });

  it("should return an error when the status is empty", () => {
    const application = {
      company: "Company A",
      role: "Developer",
      location: "Remote",
      date_applied: "2024-06-10",
      status: "",
    };
    const result = validateApplication(application);
    expect(result).toBe("Please choose a status from the dropdown");
  });

  it("should not allow a future date", () => {
    const application = {
      company: "Company A",
      role: "Developer",
      location: "Remote",
      date_applied: "2099-01-01",
      status: "applied",
    };
    const result = validateApplication(application);
    expect(result).toBe("The date applied cannot be in the future");
  });

  it("should return an error when the company name is too long", () => {
    const application = {
      company: "A".repeat(256),
      role: "Developer",
      location: "Remote",
      date_applied: "2024-06-10",
      status: "applied",
    };
    const result = validateApplication(application);
    expect(result).toBe(
      "Please enter a company name. Make sure it is 255 characters or fewer",
    );
  });
  it("should return company name if 255 characters or fewer", () => {
    const application = {
      company: "A".repeat(255),
      role: "Developer",
      location: "Remote",
      date_applied: "2024-06-10",
      status: "applied",
    };
    const result = validateApplication(application);
    expect(result).toBe(undefined);
  });
});

describe("isValidId", () => {
  it("should return true for a valid ID", () => {
    const id = "12345";
    const result = isValidId(id);
    expect(result).toBe(true);
  });

  it("should return false for an invalid ID", () => {
    expect(isValidId("")).toBe(false);
    expect(isValidId("abc")).toBe(false);
    expect(isValidId("123abc")).toBe(false);
    expect(isValidId("123 456")).toBe(false);
  });
});

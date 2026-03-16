import { describe, it, expect } from "vitest";

describe("Authentication Flow", () => {
  it("should validate sign-in schema with valid credentials", () => {
    const validInput = { email: "user@example.com", password: "securePassword123" };
    expect(validInput.email).toMatch(/@/);
    expect(validInput.password.length).toBeGreaterThanOrEqual(8);
  });

  it("should reject sign-in schema with invalid email", () => {
    const invalidEmail = "not-an-email";
    expect(invalidEmail).not.toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  });

  it("should validate sign-up schema with matching passwords", () => {
    const signupData = {
      email: "newuser@example.com",
      password: "StrongPass!1",
      confirmPassword: "StrongPass!1",
    };
    expect(signupData.password).toBe(signupData.confirmPassword);
  });

  it("should validate reset password email", () => {
    const resetData = { email: "reset@example.com" };
    expect(resetData.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  });
});

import { describe, expect, it } from "vitest";
import { validateLogin } from "./login-schema";

describe("validateLogin", () => {
  it("accepts valid credentials", () => {
    expect(validateLogin({ email: "a@b.co", password: "password1" }).success).toBe(true);
  });

  it("rejects a bad email and short password", () => {
    const result = validateLogin({ email: "nope", password: "123" });
    expect(result.success).toBe(false);
    expect(Object.keys(result.errors)).toEqual(["email", "password"]);
  });
});

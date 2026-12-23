import { describe, expect, it } from "vitest";
import { cn, formatCurrency } from "./utils";

describe("cn", () => {
  it("joins class names in order", () => {
    expect(cn("px-2", ["py-1", { "text-sm": true, hidden: false }])).toBe("px-2 py-1 text-sm");
  });

  it("drops falsy values", () => {
    expect(cn("a", false && "b", undefined, "c")).toBe("a c");
  });
});

describe("formatCurrency", () => {
  it("formats USD", () => {
    expect(formatCurrency(1234.5)).toBe("$1,234.50");
  });
});

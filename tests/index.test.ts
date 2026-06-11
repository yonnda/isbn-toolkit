import { describe, expect, it } from "vitest";

import { isIsbn13, isbn13To10 } from "../src/index.js";

describe("isIsbn13", () => {
  it("returns true for a 13-digit numeric string", () => {
    expect(isIsbn13("9780306406157")).toBe(true);
  });

  it("returns false for non-numeric input", () => {
    expect(isIsbn13("978030640615X")).toBe(false);
  });

  it("returns false when the length is not 13 digits", () => {
    expect(isIsbn13("978030640615")).toBe(false);
  });
});

describe("isbn13To10", () => {
  it("converts a known ISBN-13 into ISBN-10", () => {
    expect(isbn13To10("9780306406157")).toBe("0306406152");
  });
});

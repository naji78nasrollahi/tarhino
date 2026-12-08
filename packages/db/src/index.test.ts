import { describe, expect, it } from "bun:test";

import { createPrismaClient } from "./index";

describe("createPrismaClient", () => {
  it("throws when DATABASE_URL is missing and no connectionString is passed", () => {
    const previousUrl = process.env.DATABASE_URL;
    delete process.env.DATABASE_URL;

    try {
      expect(() => createPrismaClient()).toThrow(
        "DATABASE_URL is required to initialize PrismaClient.",
      );
    } finally {
      if (previousUrl !== undefined) {
        process.env.DATABASE_URL = previousUrl;
      }
    }
  });
});

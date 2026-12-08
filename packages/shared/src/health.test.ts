import { describe, expect, it } from "bun:test";

import { createHealthResponse } from "./health";

describe("createHealthResponse", () => {
  it("builds a valid ISO timestamped health payload", () => {
    const payload = createHealthResponse({
      status: "ok",
      service: "tarhino-api",
      version: "0.1.0",
      uptimeSeconds: 12,
      database: { status: "connected" },
    });

    expect(payload.status).toBe("ok");
    expect(payload.service).toBe("tarhino-api");
    expect(payload.database.status).toBe("connected");
    expect(Number.isNaN(Date.parse(payload.timestamp))).toBe(false);
  });
});

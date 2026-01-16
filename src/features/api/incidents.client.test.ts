import { describe, expect, it, vi } from "vitest";
import { incidentApi } from "./incidents.client";

describe("incidentApi", () => {
  it("throws error message from response body when response not ok", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => {
        return new Response(JSON.stringify({ error: "Boom" }), {
          status: 400,
          statusText: "Bad Request",
          headers: { "Content-Type": "application/json" },
        });
      }),
    );

    await expect(incidentApi.listIncidents()).rejects.toThrow("Boom");
  });

  it("falls back to status text when response body is not json", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => {
        return new Response("not json", {
          status: 500,
          statusText: "Server Error",
        });
      }),
    );

    await expect(incidentApi.listIncidents()).rejects.toThrow(
      "Request failed: 500 Server Error",
    );
  });
});

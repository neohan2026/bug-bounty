import { describe, it } from "node:test";
import assert from "node:assert";

describe("@freelanceflow/ui entrypoint", () => {
  it("should export Button and Card", async () => {
    const mod = await import("../index");
    assert.ok(typeof mod.Button === "function", "Button should be exported");
    assert.ok(typeof mod.Card === "function", "Card should be exported");
  });
});

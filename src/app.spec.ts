import { describe, expect, it } from "vitest";
import { createGreeting } from "./app";

describe("createGreeting", () => {
  it("includes product name in status text", () => {
    expect(createGreeting({ productName: "Pipeline MVP" })).toBe("Ready to ship Pipeline MVP.");
  });
});

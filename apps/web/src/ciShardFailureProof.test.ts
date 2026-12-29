import { expect, it } from "vite-plus/test";

it("intentionally fails to verify the web shard gate", () => {
  expect("intentional failure").toBe("success");
});

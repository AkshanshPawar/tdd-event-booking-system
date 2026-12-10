import assert from "node:assert/strict";
import { after, test } from "node:test";
import { app } from "../src/app.js";

const server = app.listen(0);

after(async () => {
  await new Promise<void>((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });
});

test("GET /health returns an OK status and an ISO timestamp", async () => {
  const address = server.address();
  assert.ok(address && typeof address !== "string");

  const response = await fetch(`http://127.0.0.1:${address.port}/health`);
  assert.equal(response.status, 200);

  const body: unknown = await response.json();
  assert.ok(body && typeof body === "object");
  assert.equal("status" in body ? body.status : undefined, "ok!");

  const timestamp = "timestamp" in body ? body.timestamp : undefined;
  assert.equal(typeof timestamp, "string");
  assert.ok(Number.isFinite(Date.parse(timestamp as string)));
});

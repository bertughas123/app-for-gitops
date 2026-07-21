import assert from "node:assert/strict";
import http from "node:http";
import { after, before, describe, it } from "node:test";
import { handleRequest } from "../src/app.js";

let server;
let baseUrl;

function request(path) {
  return new Promise((resolve, reject) => {
    const req = http.get(`${baseUrl}${path}`, (res) => {
      let body = "";

      res.setEncoding("utf8");
      res.on("data", (chunk) => {
        body += chunk;
      });
      res.on("end", () => {
        resolve({
          statusCode: res.statusCode,
          headers: res.headers,
          body: JSON.parse(body)
        });
      });
    });

    req.on("error", reject);
  });
}

describe("app-for-gitops http handler", () => {
  before(async () => {
    process.env.APP_VERSION = "git-test";

    server = http.createServer(handleRequest);
    await new Promise((resolve) => {
      server.listen(0, "127.0.0.1", resolve);
    });

    const address = server.address();
    baseUrl = `http://127.0.0.1:${address.port}`;
  });

  after(async () => {
    await new Promise((resolve, reject) => {
      server.close((error) => {
        if (error) {
          reject(error);
          return;
        }

        resolve();
      });
    });

    delete process.env.APP_VERSION;
  });

  it("returns live health", async () => {
    const response = await request("/health/live");

    assert.equal(response.statusCode, 200);
    assert.equal(response.headers["content-type"], "application/json");
    assert.deepEqual(response.body, { status: "ok" });
  });

  it("returns ready health", async () => {
    const response = await request("/health/ready");

    assert.equal(response.statusCode, 200);
    assert.equal(response.headers["content-type"], "application/json");
    assert.deepEqual(response.body, { status: "ready" });
  });

  it("returns the application version", async () => {
    const response = await request("/api/version");

    assert.equal(response.statusCode, 200);
    assert.equal(response.headers["content-type"], "application/json");
    assert.deepEqual(response.body, { version: "git-test" });
  });

  it("returns unknown when APP_VERSION is not set", async () => {
    delete process.env.APP_VERSION;

    const response = await request("/api/version");

    assert.equal(response.statusCode, 200);
    assert.deepEqual(response.body, { version: "unknown" });

    process.env.APP_VERSION = "git-test";
  });

  it("returns json 404 for unknown paths", async () => {
    const response = await request("/missing");

    assert.equal(response.statusCode, 404);
    assert.equal(response.headers["content-type"], "application/json");
    assert.deepEqual(response.body, { error: "not_found" });
  });
});

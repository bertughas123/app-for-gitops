function sendJson(res, statusCode, body) {
  const payload = JSON.stringify(body);

  res.writeHead(statusCode, {
    "content-type": "application/json",
    "content-length": Buffer.byteLength(payload)
  });
  res.end(payload);
}

export function handleRequest(req, res) {
  const url = new URL(req.url, "http://localhost");

  if (req.method !== "GET") {
    sendJson(res, 404, { error: "not_found" });
    return;
  }

  if (url.pathname === "/health/live") {
    sendJson(res, 200, { status: "ok" });
    return;
  }

  if (url.pathname === "/health/ready") {
    sendJson(res, 200, { status: "ready" });
    return;
  }

  if (url.pathname === "/api/version") {
    sendJson(res, 200, { version: process.env.APP_VERSION || "unknown" });
    return;
  }

  sendJson(res, 404, { error: "not_found" });
}

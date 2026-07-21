import http from "node:http";
import { handleRequest } from "./app.js";

const host = process.env.HOST || "0.0.0.0";
const port = Number.parseInt(process.env.PORT || "3000", 10);

const server = http.createServer(handleRequest);

server.listen(port, host, () => {
  console.log(`app-for-gitops listening on ${host}:${port}`);
});

import { createServer } from "http";
import next from "next";

// ⚠️ Hardcoded to match the CWP Nginx reverse proxy config for love-agency.com.
// CWP injects a PORT value, but the Nginx vhost expects 3000.
const port = 50004;
const hostname = "127.0.0.1";

console.log("NODE_ENV:", process.env.NODE_ENV);
console.log("CWP PORT:", process.env.PORT);
console.log("Forced marketing site port:", port);

const app = next({
  dev: false,
  hostname,
  port,
});
const handle = app.getRequestHandler();

console.log("Preparing Next.js...");

app
  .prepare()
  .then(() => {
    console.log("Next.js prepared successfully");

    const server = createServer((request, response) => {
      handle(request, response);
    });

    server.once("error", (error) => {
      console.log("Marketing site startup error:", error);
      process.exit(1);
    });

    server.listen(port, hostname, () => {
      console.log(`Marketing site ready at http://${hostname}:${port}`);
    });
  })
  .catch((error) => {
    console.log("Next.js preparation failed:", error);
    process.exit(1);
  });

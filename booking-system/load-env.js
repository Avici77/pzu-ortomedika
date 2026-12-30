const fs = require("fs");
const path = require("path");

// Local use only: Render supplies these variables itself. .env is gitignored.
const envPath = path.join(__dirname, ".env");
if (fs.existsSync(envPath)) {
  process.loadEnvFile(envPath);
}

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

function loadEnv() {
  try {
    const envPath = resolve(process.cwd(), ".env");
    const content = readFileSync(envPath, "utf8");
    for (const line of content.split("\n")) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eq = trimmed.indexOf("=");
      if (eq === -1) continue;
      const key = trimmed.slice(0, eq).trim();
      let value = trimmed.slice(eq + 1).trim();
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1);
      }
      if (!process.env[key]) process.env[key] = value;
    }
  } catch {
    // .env may not exist in CI
  }
}

loadEnv();

const url = process.env.DATABASE_URL || "";

if (!url) {
  console.error("\n❌ DATABASE_URL is not set in .env\n");
  process.exit(1);
}

if (url.includes("railway.internal")) {
  console.error(`
❌ Cannot connect to Railway from your local PC using an internal URL.

Your DATABASE_URL uses: postgres.railway.internal
That hostname only works inside Railway's cloud network.

Fix:
  1. Open https://railway.app → your project → PostgreSQL service
  2. Click "Connect" or open "Variables"
  3. Copy DATABASE_PUBLIC_URL (or the Public Network connection string)
  4. Paste it into sports-survey/.env as DATABASE_URL=

Example public URL shape:
  postgresql://postgres:PASSWORD@xxxx.railway.app:12345/railway

Then run again:
  npm run db:push
  npm run db:seed
`);
  process.exit(1);
}

console.log("✓ DATABASE_URL looks reachable from local machine");

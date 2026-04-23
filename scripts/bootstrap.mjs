import { spawnSync } from "node:child_process";
import process from "node:process";

function run(command) {
  const result = spawnSync(command, {
    stdio: "inherit",
    shell: true
  });

  if (result.error) {
    console.error(result.error.message);
    process.exit(1);
  }

  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}

console.log("Installing dependencies...");
run("npm ci");

console.log("Syncing environment file...");
run(`"${process.execPath}" scripts/create-env.mjs`);

console.log("Running validation suite...");
run("npm run validate");

console.log("Bootstrap complete.");

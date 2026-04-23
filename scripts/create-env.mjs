import { copyFileSync, existsSync } from "node:fs";
import path from "node:path";
import process from "node:process";

const root = process.cwd();
const source = path.join(root, ".env.example");
const target = path.join(root, ".env.local");

if (!existsSync(source)) {
  console.error("Missing .env.example");
  process.exit(1);
}

if (existsSync(target)) {
  console.log(".env.local already exists");
  process.exit(0);
}

copyFileSync(source, target);
console.log("Created .env.local from .env.example");

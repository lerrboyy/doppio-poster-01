// Doppio poster entry — copies POST.json into the output directory.
//
// The grader runs this with MAKEFUN_BOT_DIR pointing at the repository
// root and MAKEFUN_OUTPUT_DIR pointing at the output directory. All it
// has to do is carry POST.json over, so the house can read the X post
// address from /output. Nothing here touches the network, the clock, or
// any file outside the repository.
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
} from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const source = join(botDir, "POST.json");

// The post file must exist and hold a JSON object with a url string.
if (!existsSync(source)) {
  throw new Error(`POST.json not found at ${source}`);
}
const parsed = JSON.parse(readFileSync(source, "utf8"));
if (typeof parsed !== "object" || parsed === null || typeof parsed.url !== "string") {
  throw new Error("POST.json must be a JSON object with a string url field");
}
// The url must be an X post address (or the placeholder the entry ships
// with before the post goes up): https://x.com/<handle>/status/<id>.
if (!/^https?:\/\//.test(parsed.url) || !/\/status\//.test(parsed.url)) {
  throw new Error(`POST.json url does not look like an X post address: ${parsed.url}`);
}

// Make sure the output directory exists, then clear only what is inside
// it. The directory itself is a mount point for the grader and must
// never be removed.
mkdirSync(outDir, { recursive: true });
for (const entry of readdirSync(outDir)) {
  rmSync(join(outDir, entry), { recursive: true, force: true });
}

copyFileSync(source, join(outDir, "POST.json"));

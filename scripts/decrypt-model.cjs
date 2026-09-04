/**
 * Decrypts public/models/character.enc -> public/models/character-plain.glb
 *
 * WHY THIS EXISTS
 * The app decrypts character.enc in the browser with window.crypto.subtle,
 * which only exists in a SECURE CONTEXT (https, or localhost). When the dev
 * server is opened from a phone at http://<lan-ip>:5173 that API is
 * undefined, so character.ts falls back to a plain .glb — and the repo's
 * character.glb is a 133-byte Git LFS pointer, so the fallback always failed
 * and the character simply never appeared.
 *
 * Node's crypto has no secure-context restriction, so we can produce the
 * plain model here. This leaks nothing: the password is already shipped in
 * the client bundle, so the "encryption" was never a protection boundary.
 *
 * Run: npm run model:decrypt
 */
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

const MODELS = path.join(__dirname, "..", "public", "models");
const INPUT = path.join(MODELS, "character.enc");
const OUTPUT = path.join(MODELS, "character-plain.glb");
const PASSWORD = "Character3D#@";

if (!fs.existsSync(INPUT)) {
  console.error("Missing", INPUT);
  process.exit(1);
}

const encrypted = fs.readFileSync(INPUT);
const iv = encrypted.subarray(0, 16);
const body = encrypted.subarray(16);

const key = crypto.createHash("sha256").update(PASSWORD).digest();
const decipher = crypto.createDecipheriv("aes-256-cbc", key, iv);
const glb = Buffer.concat([decipher.update(body), decipher.final()]);

// glTF binary files start with the ASCII magic "glTF"
const magic = glb.subarray(0, 4).toString("ascii");
if (magic !== "glTF") {
  console.error(`Decrypted output is not a GLB (magic was "${magic}")`);
  process.exit(1);
}

fs.writeFileSync(OUTPUT, glb);
console.log(
  `Wrote ${path.relative(process.cwd(), OUTPUT)} (${(glb.length / 1048576).toFixed(2)} MB, magic "${magic}")`
);

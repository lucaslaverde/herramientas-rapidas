// Genera códigos Pro para vender y sus hashes para shared/config.js
// Uso:  node tools/generar-codigos.mjs 50
// - Los CÓDIGOS (texto) se guardan en C:\Users\PC\micro-apps-CODIGOS-PRIVADOS.txt (fuera del sitio) -> uno por comprador.
// - Los HASHES se añaden automáticamente a shared/config.js (es seguro publicarlos).
import { createHash, randomBytes } from "node:crypto";
import { readFileSync, writeFileSync, appendFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const n = Math.max(1, parseInt(process.argv[2] || "20", 10));
const ALPHA = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const block = () => Array.from(randomBytes(4), b => ALPHA[b % ALPHA.length]).join("");

const codes = Array.from({ length: n }, () => `${block()}-${block()}-${block()}`);
const hashes = codes.map(c => createHash("sha256").update(c).digest("hex"));

const cfgPath = join(here, "..", "shared", "config.js");
let cfg = readFileSync(cfgPath, "utf8");
cfg = cfg.replace(/proCodeHashes:\s*\[/, m => m + "\n" + hashes.map(h => `    "${h}",`).join("\n"));
writeFileSync(cfgPath, cfg);

// Fuera de la carpeta del sitio para que nunca se publique por error
const privPath = join(here, "..", "..", "micro-apps-CODIGOS-PRIVADOS.txt");
appendFileSync(privPath, `# ${new Date().toISOString()}\n` + codes.join("\n") + "\n");
console.log(`✔ ${n} códigos creados.`);
console.log(`  Códigos para tus clientes: ${privPath} (privado, no lo subas)`);
console.log(`  Hashes añadidos a shared/config.js`);

import { spawn } from "node:child_process";
import { createWriteStream, appendFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const nodePath = process.execPath;
const nextBin = resolve(root, "node_modules", "next", "dist", "bin", "next");
const outPath = resolve(root, "dev-server.out.log");
const errPath = resolve(root, "dev-server.err.log");

const out = createWriteStream(outPath, { flags: "a" });
const err = createWriteStream(errPath, { flags: "a" });

const child = spawn(nodePath, [nextBin, "dev", "--hostname", "127.0.0.1", "--port", "3000"], {
  cwd: root,
  detached: false,
  env: {
    COMSPEC: process.env.COMSPEC ?? "C:\\Windows\\System32\\cmd.exe",
    LOCALAPPDATA: process.env.LOCALAPPDATA ?? "",
    NEXT_TELEMETRY_DISABLED: "1",
    Path: `${dirname(nodePath)};C:\\Windows\\System32;C:\\Windows`,
    SystemRoot: process.env.SystemRoot ?? "C:\\Windows",
    TEMP: process.env.TEMP ?? process.env.TMP ?? root,
    TMP: process.env.TMP ?? process.env.TEMP ?? root,
    USERPROFILE: process.env.USERPROFILE ?? ""
  },
  stdio: ["pipe", "pipe", "pipe"]
});

child.stdout.pipe(out);
child.stderr.pipe(err);
child.stdin.write("\n");

appendFileSync(outPath, `\n[dev-daemon] Started Next child ${child.pid}\n`);

child.on("exit", (code, signal) => {
  appendFileSync(outPath, `[dev-daemon] Next exited code=${code} signal=${signal}\n`);
  process.exit(code ?? 1);
});

process.on("SIGTERM", () => child.kill("SIGTERM"));
process.on("SIGINT", () => child.kill("SIGINT"));

setInterval(() => {
  child.stdin.write("\n");
}, 30000);

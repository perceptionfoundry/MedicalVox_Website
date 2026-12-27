// Builds, serves, and builds again whenever a file in src/ or public/ changes. Reload the browser yourself.
import { spawnSync } from "node:child_process";
import { watch } from "node:fs";
const build = () => spawnSync(process.execPath, ["scripts/build.mjs"], { stdio: "inherit" });
build();
const { server } = await import("../server/index.mjs");
server.listen(4320, "127.0.0.1", () => console.log("http://127.0.0.1:4320"));
let timer;
for (const dir of ["src", "public"]) watch(dir, { recursive: true }, () => { clearTimeout(timer); timer = setTimeout(build, 150); });

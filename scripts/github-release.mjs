// Stage a package-only Git tag. Never push from a build or change the source checkout.
import { execFileSync } from "node:child_process";
import { cpSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const pkg = JSON.parse(readFileSync("package.json", "utf8"));
const tag = "v" + pkg.version;
const dir = mkdtempSync(join(tmpdir(), "forma-release-"));
const git = (...args) =>
  execFileSync("git", args, { cwd: dir, encoding: "utf8" }).trim();

// Keep devDependencies and lifecycle hooks out of the consumer install.
const fields = [
  "name",
  "version",
  "private",
  "description",
  "repository",
  "homepage",
  "type",
  "main",
  "types",
  "exports",
  "files",
  "peerDependencies",
  "sideEffects",
];
const metadata = Object.fromEntries(fields.map((key) => [key, pkg[key]]));
writeFileSync(
  join(dir, "package.json"),
  JSON.stringify(metadata, null, 2) + "\n",
);
cpSync("lib", join(dir, "lib"), { recursive: true });
writeFileSync(
  join(dir, "README.md"),
  readFileSync("README.md", "utf8").split("## Run Studio")[0],
);
git("init", "-q");
git("add", "--", "package.json", "README.md", "lib");
git("commit", "-qm", "Forma " + tag + " compiled package");
git("tag", tag);
console.log("Staged", tag, "in", dir);
console.log(
  'Test from a React app with npm install "git+file://' + dir + "#" + tag + '"',
);

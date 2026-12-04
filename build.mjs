import fs from "node:fs/promises";
import path from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
const run = promisify(execFile);
const type = process.env.PROJECT_TYPE || "static";
if (!["static","php"].includes(type)) throw new Error("Unsupported project type.");
const input = path.resolve("project-upload.zip");
const work = path.resolve("work");
const dist = path.resolve("dist");
await fs.access(input);
await fs.rm(work,{recursive:true,force:true});
await fs.mkdir(work,{recursive:true});
await fs.mkdir(dist,{recursive:true});
const {stdout} = await run("unzip",["-Z1",input]);
const entries = stdout.split(/\\r?\\n/).filter(Boolean);
if (!entries.length) throw new Error("Empty project ZIP.");
for (const entry of entries) {
  const p = entry.replaceAll("\\\\","/");
  if (p.startsWith("/") || /^[A-Za-z]:/.test(p) || p.split("/").includes(".."))
    throw new Error(`Unsafe archive path: ${entry}`);
  if (p === ".git" || p.startsWith(".git/") || p === ".github" || p.startsWith(".github/"))
    throw new Error(`Disallowed metadata: ${entry}`);
}
await run("unzip",["-q",input,"-d",work]);
const walk = async d => {
  const a=[];
  for (const e of await fs.readdir(d,{withFileTypes:true})) {
    const f=path.join(d,e.name);
    if(e.isDirectory()) a.push(...await walk(f)); else a.push(f);
  }
  return a;
};
const all = await walk(work);
if (!all.length) throw new Error("No project files found.");
if (all.some(f=>path.basename(f).toLowerCase()===".env"))
  throw new Error("`.env` files are blocked; do not upload secrets.");
const rel=all.map(f=>path.relative(work,f).replaceAll("\\\\","/"));
if(type==="static" && !rel.some(p=>/^index\\.html$/i.test(p)))
  throw new Error("Static project must contain index.html in ZIP root.");
if(type==="php" && !rel.some(p=>/^index\\.php$/i.test(p)))
  throw new Error("PHP project must contain index.php in ZIP root.");
if(type==="php") for(const f of all.filter(f=>f.toLowerCase().endsWith(".php"))) await run("php",["-l",f]);
await run("zip",["-qr",path.join(dist,"project.zip"),"."],{cwd:work});
console.log(`Packaged ${all.length} files as ${type} project.`);

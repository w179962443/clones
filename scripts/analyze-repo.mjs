#!/usr/bin/env node
/**
 * analyze-repo.mjs
 * Analyze a Git repo and generate a project overview markdown file.
 *
 * Usage: node analyze-repo.mjs <repoPath> <repoUrl> <outputFile>
 */

import {
  readdirSync,
  readFileSync,
  statSync,
  writeFileSync,
  existsSync,
} from "fs";
import { join, basename } from "path";

const [, , repoPath, repoUrl, outputFile] = process.argv;
if (!repoPath || !repoUrl || !outputFile) {
  console.error(
    "Usage: node analyze-repo.mjs <repoPath> <repoUrl> <outputFile>",
  );
  process.exit(1);
}

const repoName = basename(repoPath);
const today = new Date().toISOString().split("T")[0];

// ── Helpers ────────────────────────────────────────────────────────

function readFile(path, maxLines = 150) {
  try {
    const content = readFileSync(path, "utf-8");
    return content.split("\n").slice(0, maxLines).join("\n");
  } catch {
    return null;
  }
}

function readJson(path) {
  try {
    return JSON.parse(readFileSync(path, "utf-8"));
  } catch {
    return null;
  }
}

function exists(p) {
  return existsSync(p);
}

function getProjectType(dir) {
  const types = [];
  const checks = [
    ["package.json", "Node.js/JavaScript/TypeScript"],
    ["tsconfig.json", "TypeScript"],
    ["Cargo.toml", "Rust"],
    ["go.mod", "Go"],
    ["requirements.txt", "Python"],
    ["pyproject.toml", "Python"],
    ["setup.py", "Python"],
    ["Pipfile", "Python"],
    ["pom.xml", "Java (Maven)"],
    ["build.gradle", "Java/Kotlin (Gradle)"],
    ["Gemfile", "Ruby"],
    ["composer.json", "PHP"],
    ["CMakeLists.txt", "C/C++ (CMake)"],
    ["Makefile", "C/C++/Make"],
    ["Dockerfile", "Docker"],
    ["docker-compose.yml", "Docker Compose"],
  ];
  for (const [file, type] of checks) {
    if (exists(join(dir, file))) types.push(type);
  }
  return [...new Set(types)].join(", ") || "Unknown";
}

function getPackageInfo(dir) {
  const pkg = readJson(join(dir, "package.json"));
  if (pkg) {
    const info = {};
    if (pkg.name) info.name = pkg.name;
    if (pkg.version) info.version = pkg.version;
    if (pkg.description) info.description = pkg.description;
    if (pkg.license) info.license = pkg.license;
    if (pkg.scripts) info.scripts = pkg.scripts;
    return info;
  }
  // pyproject.toml
  const py = readFile(join(dir, "pyproject.toml"), 20);
  if (py) {
    const info = {};
    const nameM = py.match(/name\s*=\s*"([^"]+)"/);
    const verM = py.match(/version\s*=\s*"([^"]+)"/);
    const descM = py.match(/description\s*=\s*"([^"]+)"/);
    if (nameM) info.name = nameM[1];
    if (verM) info.version = verM[1];
    if (descM) info.description = descM[1];
    if (Object.keys(info).length) return info;
  }
  // Cargo.toml
  const cargo = readFile(join(dir, "Cargo.toml"), 20);
  if (cargo) {
    const info = {};
    const nameM = cargo.match(/name\s*=\s*"([^"]+)"/);
    const verM = cargo.match(/version\s*=\s*"([^"]+)"/);
    const descM = cargo.match(/description\s*=\s*"([^"]+)"/);
    if (nameM) info.name = nameM[1];
    if (verM) info.version = verM[1];
    if (descM) info.description = descM[1];
    if (Object.keys(info).length) return info;
  }
  // go.mod
  const go = readFile(join(dir, "go.mod"), 5);
  if (go) {
    const info = {};
    const modM = go.match(/^module\s+(.+)/m);
    const goM = go.match(/^go\s+(.+)/m);
    if (modM) info.name = modM[1].trim();
    if (goM) info.go_version = goM[1].trim();
    if (Object.keys(info).length) return info;
  }
  return {};
}

const SKIP_DIRS = new Set([
  ".git",
  "node_modules",
  "__pycache__",
  ".venv",
  "venv",
  "env",
  "dist",
  "build",
  "out",
  ".next",
  ".nuxt",
  "target",
  ".idea",
  ".vscode",
  ".vs",
  "obj",
  "vendor",
  ".tox",
  ".mypy_cache",
  ".pytest_cache",
  "coverage",
  ".gradle",
  ".maven",
  "Pods",
  ".cargo",
]);

const SKIP_FILES = /\.(pyc|pyo|class|o|so|dll|exe|lock)$|DS_Store|Thumbs\.db/;

function buildTree(dir, prefix = "", maxDepth = 4, depth = 0, maxEntries = 60) {
  if (depth >= maxDepth) return [`${prefix}...`];
  let entries;
  try {
    entries = readdirSync(dir, { withFileTypes: true })
      .filter((e) => {
        if (e.isDirectory()) return !SKIP_DIRS.has(e.name);
        return !SKIP_FILES.test(e.name);
      })
      .sort((a, b) => {
        if (a.isDirectory() !== b.isDirectory())
          return a.isDirectory() ? -1 : 1;
        return a.name.localeCompare(b.name);
      });
  } catch {
    return [];
  }

  const lines = [];
  for (let i = 0; i < entries.length && i < maxEntries; i++) {
    const e = entries[i];
    const isLast = i === entries.length - 1 || i >= maxEntries - 1;
    const connector = isLast ? "+-- " : "|-- ";
    const childPrefix = isLast ? "    " : "|   ";
    if (e.isDirectory()) {
      lines.push(`${prefix}${connector}${e.name}/`);
      lines.push(
        ...buildTree(
          join(dir, e.name),
          `${prefix}${childPrefix}`,
          maxDepth,
          depth + 1,
          maxEntries,
        ),
      );
    } else {
      let sizeInfo = "";
      try {
        const stat = statSync(join(dir, e.name));
        if (stat.size > 1024 * 1024)
          sizeInfo = ` (${(stat.size / 1024 / 1024).toFixed(1)}MB)`;
      } catch {}
      lines.push(`${prefix}${connector}${e.name}${sizeInfo}`);
    }
  }
  if (entries.length > maxEntries) {
    lines.push(`${prefix}... (truncated, ${entries.length - maxEntries} more)`);
  }
  return lines;
}

function countFiles(dir) {
  let files = 0,
    dirs = 0;
  try {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      if (e.name === ".git" || e.name === "node_modules") continue;
      const full = join(dir, e.name);
      if (e.isDirectory()) {
        dirs++;
        const sub = countFiles(full);
        files += sub.files;
        dirs += sub.dirs;
      } else files++;
    }
  } catch {}
  return { files, dirs };
}

// ── Description maps ───────────────────────────────────────────────

const DIR_DESC = {
  src: "Source code",
  lib: "Library / utility functions",
  app: "Application main code",
  components: "UI components",
  pages: "Pages / routes",
  hooks: "Hooks / lifecycle functions",
  utils: "Utility functions",
  helpers: "Helper functions",
  services: "Service layer",
  api: "API endpoints",
  models: "Data models",
  controllers: "Controllers",
  middleware: "Middleware",
  routes: "Route definitions",
  config: "Configuration",
  public: "Public static assets",
  static: "Static assets",
  assets: "Assets (images, fonts)",
  images: "Image assets",
  styles: "Stylesheets",
  css: "CSS files",
  fonts: "Fonts",
  tests: "Test files",
  test: "Test files",
  spec: "Test specs",
  __tests__: "Jest tests",
  docs: "Documentation",
  doc: "Documentation",
  examples: "Examples",
  scripts: "Scripts / tooling",
  bin: "CLI entry points",
  cmd: "Go command entry",
  internal: "Go internal packages",
  pkg: "Go public packages",
  migrations: "DB migrations",
  seeds: "Seed data",
  fixtures: "Test fixtures",
  mocks: "Mocks",
  types: "Type definitions",
  interfaces: "Interfaces",
  constants: "Constants",
  store: "State management",
  context: "Context management",
  providers: "Providers / DI",
  plugins: "Plugins",
  extensions: "Extensions",
  modules: "Modules",
  packages: "Sub-packages / workspaces",
  tools: "Dev tools",
  ci: "CI config",
  ".github": "GitHub Actions / templates",
  docker: "Docker config",
  deploy: "Deployment config",
  infrastructure: "Infra config",
  terraform: "Terraform IaC",
  k8s: "Kubernetes config",
  helm: "Helm charts",
  benchmarks: "Benchmarks",
  contracts: "Smart contracts",
  protos: "Protobuf definitions",
  schemas: "Schema definitions",
  locales: "i18n / l10n",
  i18n: "Internationalization",
  guards: "Guards / auth",
  decorators: "Decorators",
  interceptors: "Interceptors",
  filters: "Filters",
  pipes: "Pipes",
  commands: "Command definitions",
  handlers: "Handlers",
  events: "Event definitions",
  jobs: "Background jobs",
  workers: "Worker processes",
  tasks: "Tasks",
  crons: "Cron jobs",
  queue: "Queue",
  cache: "Cache",
  storage: "Storage",
  uploads: "Uploads",
  logs: "Logs",
  tmp: "Temp files",
};

const FILE_DESC = {
  "README.md": "Project documentation",
  README: "Project documentation",
  LICENSE: "Open source license",
  "CHANGELOG.md": "Changelog",
  "CONTRIBUTING.md": "Contributing guide",
  "SECURITY.md": "Security policy",
  "package.json": "Node.js config & dependencies",
  "package-lock.json": "Dependency lockfile",
  "yarn.lock": "Yarn lockfile",
  "pnpm-lock.yaml": "pnpm lockfile",
  "tsconfig.json": "TypeScript config",
  "Cargo.toml": "Rust config & dependencies",
  "go.mod": "Go module definition",
  "go.sum": "Go dependency checksums",
  "requirements.txt": "Python dependencies",
  "pyproject.toml": "Python project config",
  "setup.py": "Python package setup",
  Makefile: "Build automation",
  Dockerfile: "Docker image build",
  "docker-compose.yml": "Docker Compose config",
  ".gitignore": "Git ignore rules",
  ".env.example": "Env variable template",
  "AGENTS.md": "AI agent instructions",
  "CLAUDE.md": "Claude AI instructions",
  Gemfile: "Ruby dependencies",
  "composer.json": "PHP dependencies",
  "CMakeLists.txt": "CMake build config",
  "pom.xml": "Maven build config",
  "build.gradle": "Gradle build config",
  ".editorconfig": "Editor config",
  Jenkinsfile: "Jenkins CI pipeline",
  Procfile: "Heroku process definition",
  "vercel.json": "Vercel deployment config",
  "netlify.toml": "Netlify config",
};

// ── Main ───────────────────────────────────────────────────────────

// Read README
let readmePath = null;
for (const name of [
  "README.md",
  "README.rst",
  "README.txt",
  "README",
  "readme.md",
]) {
  if (exists(join(repoPath, name))) {
    readmePath = join(repoPath, name);
    break;
  }
}
const readmeContent = readmePath ? readFile(readmePath, 80) : null;

const projectType = getProjectType(repoPath);
const pkgInfo = getPackageInfo(repoPath);

// Tree
const treeLines = [`${repoName}/`, ...buildTree(repoPath)];
const treeText = treeLines.join("\n");

// Description
let description = "";
if (pkgInfo.description) {
  description = pkgInfo.description;
} else if (readmeContent) {
  const lines = readmeContent.split("\n");
  let foundTitle = false;
  for (const line of lines) {
    const trimmed = line.trim();
    if (!foundTitle) {
      if (/^#+\s/.test(trimmed)) foundTitle = true;
      continue;
    }
    if (trimmed && !/^\[!\[/.test(trimmed) && !/^</.test(trimmed)) {
      description = trimmed;
      break;
    }
  }
}

// Version
let versionLine = "";
if (pkgInfo.version) versionLine += `v${pkgInfo.version} `;
if (pkgInfo.license) versionLine += `License: ${pkgInfo.license} `;
if (pkgInfo.go_version) versionLine += `Go ${pkgInfo.go_version} `;

// Counts
const { files: fileCount, dirs: dirCount } = countFiles(repoPath);

// ── Generate markdown ──────────────────────────────────────────────

const md = [];
md.push(`# ${repoName} Project Overview`);
md.push("");
md.push(`> Source: ${repoUrl}`);
md.push(`> Cloned: ${today}`);
if (versionLine.trim()) md.push(`> ${versionLine.trim()}`);
md.push("");
md.push("---");
md.push("");

md.push("## What is this project?");
md.push("");
if (description) {
  md.push(`**${repoName}** -- ${description}`);
  md.push("");
}

if (readmeContent) {
  md.push("### README Summary");
  md.push("");
  md.push("```");
  const rLines = readmeContent.split("\n").slice(0, 40);
  md.push(rLines.join("\n"));
  if (readmeContent.split("\n").length > 40)
    md.push("... (see full README.md)");
  md.push("```");
  md.push("");
}

md.push("### Tech Stack");
md.push("");
md.push(`- **Project type**: ${projectType}`);
md.push(`- **Files**: ${fileCount} | **Directories**: ${dirCount}`);
md.push("");

md.push("## Directory Tree");
md.push("");
md.push("```");
md.push(treeText);
md.push("```");
md.push("");

// Root files
let rootFiles;
try {
  rootFiles = readdirSync(repoPath, { withFileTypes: true })
    .filter((e) => e.isFile())
    .map((e) => e.name)
    .filter((n) => !/^\./.test(n) || /^\.(env|editorconfig|gitignore)/.test(n))
    .sort()
    .slice(0, 30);
} catch {
  rootFiles = [];
}

if (rootFiles.length) {
  md.push("## Root Files");
  md.push("");
  md.push("| File | Description |");
  md.push("|------|-------------|");
  for (const f of rootFiles) {
    md.push(`| \`${f}\` | ${FILE_DESC[f] || ""} |`);
  }
  md.push("");
}

// Directories
let topDirs;
try {
  topDirs = readdirSync(repoPath, { withFileTypes: true })
    .filter((e) => e.isDirectory() && e.name !== ".git")
    .map((e) => e.name)
    .sort();
} catch {
  topDirs = [];
}

if (topDirs.length) {
  md.push("## Directory Descriptions");
  md.push("");
  md.push("| Directory | Description |");
  md.push("|-----------|-------------|");
  for (const d of topDirs) {
    md.push(`| \`${d}/\` | ${DIR_DESC[d] || ""} |`);
  }
  md.push("");
}

// NPM scripts
if (pkgInfo.scripts) {
  md.push("## NPM Scripts");
  md.push("");
  md.push("```json");
  md.push(JSON.stringify(pkgInfo.scripts, null, 2));
  md.push("```");
  md.push("");
}

md.push("---");
md.push("");
md.push("*Auto-generated by scripts/analyze-repo.mjs*");

writeFileSync(outputFile, md.join("\n"), "utf-8");
console.log(`Generated: ${outputFile}`);

const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

const rootDir = path.join(__dirname, "..");
const writingDir = path.join(rootDir, "writing");
const manifestFile = path.join(rootDir, "public", "blog-posts-manifest.json");
const rssFile = path.join(rootDir, "public", "rss.xml");
const siteUrl = "https://yazanmashal.com";
const watchMode = process.argv.includes("--watch");

function parseScalar(value) {
  const trimmed = value.trim();
  if (trimmed === "true") return true;
  if (trimmed === "false") return false;
  if (trimmed.startsWith("[") && trimmed.endsWith("]")) {
    return trimmed
      .slice(1, -1)
      .split(",")
      .map((item) => item.trim().replace(/^['"]|['"]$/g, ""))
      .filter(Boolean);
  }
  return trimmed.replace(/^['"]|['"]$/g, "");
}

function readDocument(filePath) {
  const source = fs.readFileSync(filePath, "utf8");
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) throw new Error(`Missing YAML front matter in ${filePath}`);

  const metadata = {};
  match[1].split(/\r?\n/).forEach((line) => {
    const separator = line.indexOf(":");
    if (separator < 0) return;
    metadata[line.slice(0, separator).trim()] = parseScalar(line.slice(separator + 1));
  });

  const id = path.basename(path.dirname(filePath));
  const plainText = match[2]
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/\$\$[\s\S]*?\$\$/g, " ")
    .replace(/\$[^$]+\$/g, " ")
    .replace(/[#*_[\]{}>`]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const wordCount = plainText ? plainText.split(" ").length : 0;
  const parsedDate = new Date(`${metadata.date}T12:00:00Z`);

  return {
    id,
    title: metadata.title,
    date: metadata.date,
    excerpt: metadata.description || "",
    category: metadata.category || "Notebook",
    tags: Array.isArray(metadata.categories) ? metadata.categories : [],
    ...(metadata.draft ? { draft: true } : {}),
    isoDate: Number.isNaN(parsedDate.getTime())
      ? metadata.date
      : parsedDate.toISOString().slice(0, 10),
    wordCount,
    readingTime: Math.max(1, Math.ceil(wordCount / 220)),
    url: `/blog/${id}/`,
  };
}

function findDocuments() {
  return fs
    .readdirSync(writingDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith("_"))
    .map((entry) => path.join(writingDir, entry.name, "index.qmd"))
    .filter((filePath) => fs.existsSync(filePath));
}

function escapeXml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function createRss(posts) {
  const items = posts
    .map(
      (post) => `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${siteUrl}${post.url}</link>
      <guid>${siteUrl}${post.url}</guid>
      <pubDate>${new Date(`${post.isoDate}T12:00:00Z`).toUTCString()}</pubDate>
      <description>${escapeXml(post.excerpt)}</description>
      <category>${escapeXml(post.category)}</category>
    </item>`
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0">
  <channel>
    <title>Writing — Yazan Mash'Al</title>
    <link>${siteUrl}/blog</link>
    <description>Notes on mathematics, machine learning, research, and the ideas connecting them.</description>
    <language>en</language>
${items}
  </channel>
</rss>
`;
}

function runQuarto() {
  const args = [
    "render",
    writingDir,
    "--profile",
    watchMode ? "development" : "production",
  ];
  const result = spawnSync("quarto", args, { cwd: rootDir, stdio: "inherit" });
  if (result.error?.code === "ENOENT") {
    throw new Error("Quarto is not installed. Install it with `brew install --cask quarto`.");
  }
  if (result.status !== 0) throw new Error(`Quarto exited with status ${result.status}`);
}

function buildWriting() {
  fs.rmSync(path.join(writingDir, "_site"), { recursive: true, force: true });
  runQuarto();
  const allPosts = findDocuments().map(readDocument);
  const posts = allPosts
    .filter((post) => watchMode || !post.draft)
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  const renderedSite = path.join(writingDir, "_site");
  const publicSite = path.join(rootDir, "public", "blog");
  fs.rmSync(publicSite, { recursive: true, force: true });
  fs.cpSync(renderedSite, publicSite, { recursive: true });

  fs.writeFileSync(manifestFile, `${JSON.stringify(posts, null, 2)}\n`);
  fs.writeFileSync(rssFile, createRss(posts.filter((post) => !post.draft)));
  console.log(`Built ${posts.length} Quarto article${posts.length === 1 ? "" : "s"}${watchMode ? " (including drafts)" : ""}.`);
}

function sourceSignature() {
  const files = [
    ...findDocuments(),
    path.join(writingDir, "_quarto.yml"),
    path.join(writingDir, "_quarto-development.yml"),
    path.join(writingDir, "_quarto-production.yml"),
    path.join(writingDir, "index.qmd"),
    path.join(writingDir, "index-development.qmd"),
    path.join(writingDir, "article.css"),
    path.join(writingDir, "_includes", "header.html"),
    path.join(writingDir, "_includes", "footer.html"),
  ];
  return files
    .map((filePath) => {
      const stats = fs.statSync(filePath);
      return `${filePath}:${stats.mtimeMs}:${stats.size}`;
    })
    .join("|");
}

buildWriting();

if (watchMode) {
  let previousSignature = sourceSignature();
  let building = false;
  setInterval(() => {
    const nextSignature = sourceSignature();
    if (building || nextSignature === previousSignature) return;
    previousSignature = nextSignature;
    building = true;
    try {
      buildWriting();
    } catch (error) {
      console.error(error.message);
    } finally {
      building = false;
    }
  }, 750);
  console.log("Watching Quarto articles for changes...");
}

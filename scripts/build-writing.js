const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

const rootDir = path.join(__dirname, "..");
const writingDir = path.join(rootDir, "writing");
const buildDir = path.join(writingDir, "_build");
const renderedSite = path.join(buildDir, "_site");
const publicSite = path.join(rootDir, "public", "blog");
const manifestFile = path.join(rootDir, "public", "blog-posts-manifest.json");
const rssFile = path.join(rootDir, "public", "rss.xml");
const siteUrl = "https://www.yazanmashal.com";
const archiveUrl = "/blog/";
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

  const id = path.basename(filePath, ".qmd");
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
    url: `${archiveUrl}${id}/`,
  };
}

function isArticle(filePath) {
  return path.dirname(filePath) === "." && filePath.endsWith(".qmd") &&
    filePath !== "index.qmd" && !filePath.startsWith("_") && !filePath.startsWith(".");
}

function findDocuments() {
  return fs
    .readdirSync(writingDir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && isArticle(entry.name))
    .map((entry) => path.join(writingDir, entry.name))
    .sort();
}

// Keep authored files flat while rendering directory URLs through a disposable
// Quarto project. Never render the authored project directly.
function prepareProject(documents) {
  fs.rmSync(buildDir, { recursive: true, force: true });
  fs.mkdirSync(buildDir, { recursive: true });
  for (const entry of fs.readdirSync(writingDir, { withFileTypes: true })) {
    if (entry.name.startsWith(".") || ["_build", "_site"].includes(entry.name)) continue;
    if (entry.name.endsWith(".qmd") && entry.name !== "index.qmd") continue;
    fs.cpSync(path.join(writingDir, entry.name), path.join(buildDir, entry.name), { recursive: true });
  }
  for (const filePath of documents) stageArticle(filePath);
}

function stageArticle(filePath) {
  const articleDir = path.join(buildDir, path.basename(filePath, ".qmd"));
  const stagedFile = path.join(articleDir, "index.qmd");
  fs.mkdirSync(articleDir, { recursive: true });
  fs.copyFileSync(filePath, stagedFile);
  return stagedFile;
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
    <link>${siteUrl}${archiveUrl}</link>
    <description>Notes on mathematics, machine learning, research, and the ideas connecting them.</description>
    <language>en</language>
${items}
  </channel>
</rss>
`;
}

function createSitemap(posts) {
  const paths = [archiveUrl, ...posts.map((post) => post.url)];
  const urls = paths.map((url) => `  <url><loc>${escapeXml(siteUrl + url)}</loc></url>`);

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`;
}

function runQuarto(input = buildDir) {
  const args = [
    "render",
    input,
    "--profile",
    watchMode ? "development" : "production",
  ];
  const result = spawnSync("quarto", args, { cwd: rootDir, stdio: "inherit" });
  if (result.error?.code === "ENOENT") {
    throw new Error("Quarto is not installed. Install it with `brew install --cask quarto`.");
  }
  if (result.status !== 0) throw new Error(`Quarto exited with status ${result.status}`);
}

function publishRenderedSite(previousFiles) {
  if (!previousFiles) {
    fs.rmSync(publicSite, { recursive: true, force: true });
    fs.cpSync(renderedSite, publicSite, { recursive: true });
    return;
  }

  const currentFiles = fileSignatures(renderedSite);
  for (const filePath of previousFiles.keys()) {
    if (!currentFiles.has(filePath)) {
      fs.rmSync(path.join(publicSite, filePath), { force: true });
    }
  }
  for (const [filePath, signature] of currentFiles) {
    if (signature === previousFiles.get(filePath)) continue;
    const destination = path.join(publicSite, filePath);
    fs.mkdirSync(path.dirname(destination), { recursive: true });
    fs.copyFileSync(path.join(renderedSite, filePath), destination);
  }
}

function writeIfChanged(filePath, content) {
  if (!fs.existsSync(filePath) || fs.readFileSync(filePath, "utf8") !== content) {
    fs.writeFileSync(filePath, content);
  }
}

function buildWriting(changedArticles = [], previousOutput) {
  const documents = findDocuments();
  const allPosts = documents.map(readDocument);
  const posts = allPosts
    .filter((post) => watchMode || !post.draft)
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  if (changedArticles.length) {
    // Quarto also refreshes the listing page that includes these articles.
    const inputs = changedArticles.map((filePath) => stageArticle(path.join(writingDir, filePath)));
    for (const input of inputs) runQuarto(input);
  } else {
    // Exclude draft sources from the production project entirely, including
    // Quarto's ancillary output such as sitemap and listing metadata.
    prepareProject(documents.filter((filePath, index) => watchMode || !allPosts[index].draft));
    runQuarto();
  }

  // Use the canonical directory URLs in the rendered archive and sitemap.
  const archiveFile = path.join(renderedSite, "index.html");
  const archive = fs.readFileSync(archiveFile, "utf8");
  writeIfChanged(archiveFile, archive.replace(/href="\.\/([^/"<>]+)\/index\.html"/g, `href="${archiveUrl}$1/"`));

  const publishedPosts = posts.filter((post) => !post.draft);
  writeIfChanged(path.join(renderedSite, "sitemap.xml"), createSitemap(publishedPosts));
  publishRenderedSite(changedArticles.length ? previousOutput : undefined);
  writeIfChanged(manifestFile, `${JSON.stringify(posts, null, 2)}\n`);
  writeIfChanged(rssFile, createRss(publishedPosts));
  if (changedArticles.length) {
    console.log(`Updated ${changedArticles.join(", ")}.`);
    return;
  }
  console.log(`Built ${posts.length} Quarto article${posts.length === 1 ? "" : "s"}${watchMode ? " (including drafts)" : ""}.`);
}

function fileSignatures(directory, skipEntry = () => false) {
  const signatures = new Map();
  function collect(relativeDir) {
    const entries = fs.readdirSync(path.join(directory, relativeDir), { withFileTypes: true });
    for (const entry of entries) {
      if (skipEntry(entry.name)) continue;
      const relativePath = path.join(relativeDir, entry.name);
      if (entry.isDirectory()) collect(relativePath);
      if (entry.isFile()) {
        // Editors can remove or replace files between discovery and stat.
        const stats = fs.statSync(path.join(directory, relativePath), { throwIfNoEntry: false });
        if (stats) signatures.set(relativePath, `${stats.mtimeMs}:${stats.ctimeMs}:${stats.size}`);
      }
    }
  }
  collect("");
  return signatures;
}

function sourceSignatures() {
  return fileSignatures(writingDir, (name) => name.startsWith(".") || ["_build", "_site"].includes(name));
}

function changedFiles(previous, current) {
  return [...new Set([...previous.keys(), ...current.keys()])]
    .filter((filePath) => previous.get(filePath) !== current.get(filePath));
}

if (watchMode) {
  let builtSources = sourceSignatures();
  buildWriting();
  let publishedFiles = fileSignatures(renderedSite);
  let observedSources = builtSources;
  let rebuildProject = false;
  setInterval(() => {
    try {
      const sources = sourceSignatures();
      if (!changedFiles(observedSources, sources).length) return;
      observedSources = sources;

      const changes = changedFiles(builtSources, sources);
      if (!changes.length && !rebuildProject) return;
      const articleEdits = changes.every((filePath) => isArticle(filePath) && sources.has(filePath));
      rebuildProject ||= !articleEdits;
      buildWriting(rebuildProject ? [] : changes, publishedFiles);
      publishedFiles = fileSignatures(renderedSite);
      builtSources = sources;
      rebuildProject = false;
    } catch (error) {
      console.error(error.message);
    }
  }, 750);
  console.log("Watching Quarto articles for changes...");
} else {
  buildWriting();
}

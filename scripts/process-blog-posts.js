const fs = require('fs');
const path = require('path');

const blogPostsDir = path.join(__dirname, '../public/blog-posts');
const outputFile = path.join(__dirname, '../public/blog-posts-manifest.json');
const rssFile = path.join(__dirname, '../public/rss.xml');
const siteUrl = 'https://yazanmashal.com';

function escapeXml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function plainTextContent(content) {
  return content
    .replace(/%.*$/gm, '')
    .replace(/\\begin\{[\w*]+\}|\\end\{[\w*]+\}/g, ' ')
    .replace(/\\(?:section|subsection|emph|textbf|caption)\{([^}]+)\}/g, '$1')
    .replace(/\\[a-zA-Z]+(?:\[[^\]]*\])?\{([^}]*)\}/g, '$1')
    .replace(/[\\${}]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function parsePostDate(value) {
  const parsed = new Date(`${value} 12:00:00 UTC`);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

function parseTexFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8');
  const filename = path.basename(filePath, '.tex');
  
  // Extract metadata from comments at the top of the file
  // Format: % title: Title Here
  //        % date: Jan 1, 2024
  //        % excerpt: Short description...
  
  const lines = content.split('\n');
  const metadata = {
    id: filename,
    title: '',
    date: '',
    excerpt: '',
    category: 'Notebook',
    tags: []
  };
  
  let contentStart = 0;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (line.startsWith('% title:')) {
      metadata.title = line.replace('% title:', '').trim();
    } else if (line.startsWith('% date:')) {
      metadata.date = line.replace('% date:', '').trim();
    } else if (line.startsWith('% excerpt:')) {
      metadata.excerpt = line.replace('% excerpt:', '').trim();
    } else if (line.startsWith('% category:')) {
      metadata.category = line.replace('% category:', '').trim();
    } else if (line.startsWith('% tags:')) {
      metadata.tags = line
        .replace('% tags:', '')
        .split(',')
        .map(tag => tag.trim())
        .filter(Boolean);
    } else if (!line.startsWith('%') && line.length > 0) {
      contentStart = i;
      break;
    }
  }
  
  // Get the actual content (everything after metadata)
  const texContent = lines.slice(contentStart).join('\n');
  const wordCount = plainTextContent(texContent).split(/\s+/).filter(Boolean).length;
  const parsedDate = parsePostDate(metadata.date);
  
  return {
    ...metadata,
    isoDate: parsedDate ? parsedDate.toISOString().slice(0, 10) : metadata.date,
    wordCount,
    readingTime: Math.max(1, Math.ceil(wordCount / 220))
  };
}

function createRss(posts) {
  const items = posts.map(post => `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${siteUrl}/blog/${encodeURIComponent(post.id)}</link>
      <guid>${siteUrl}/blog/${encodeURIComponent(post.id)}</guid>
      <pubDate>${new Date(`${post.isoDate}T12:00:00Z`).toUTCString()}</pubDate>
      <description>${escapeXml(post.excerpt)}</description>
      <category>${escapeXml(post.category)}</category>
    </item>`).join('\n');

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

function processBlogPosts() {
  const files = fs.readdirSync(blogPostsDir);
  const texFiles = files.filter(f => f.endsWith('.tex'));
  
  const posts = texFiles.map(file => {
    const filePath = path.join(blogPostsDir, file);
    return parseTexFile(filePath);
  });
  
  // Sort by date (newest first)
  posts.sort((a, b) => {
    const dateA = new Date(a.date);
    const dateB = new Date(b.date);
    return dateB - dateA;
  });
  
  fs.writeFileSync(outputFile, JSON.stringify(posts, null, 2));
  fs.writeFileSync(rssFile, createRss(posts));
  console.log(`Processed ${posts.length} blog posts`);
}

processBlogPosts();

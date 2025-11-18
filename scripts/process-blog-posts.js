const fs = require('fs');
const path = require('path');

const blogPostsDir = path.join(__dirname, '../public/blog-posts');
const outputFile = path.join(__dirname, '../public/blog-posts-manifest.json');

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
    excerpt: ''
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
    } else if (!line.startsWith('%') && line.length > 0) {
      contentStart = i;
      break;
    }
  }
  
  // Get the actual content (everything after metadata)
  const texContent = lines.slice(contentStart).join('\n');
  
  return {
    ...metadata,
    content: texContent
  };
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
  console.log(`Processed ${posts.length} blog posts`);
}

processBlogPosts();
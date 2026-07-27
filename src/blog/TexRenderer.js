import React from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { slugifyHeading } from './blogUtils';

function TexRenderer({ content }) {
  // 0. Remove LaTeX-style comments (lines starting with %)
  let processedContent = content.replace(/^%.*$/gm, '').trim();

  processedContent = processedContent.replace(
    /\\begin\{verbatim\}([\s\S]*?)\\end\{verbatim\}/g,
    (match, verbatimContent) => {
      // Escape HTML entities to prevent interpretation as HTML
      const escaped = verbatimContent
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
      return `<pre><code>${escaped}</code></pre>`;
    }
  );

  // 1. Convert some LaTeX commands to simple HTML (same as before)
  // \section{...} → <h2>...</h2>
  processedContent = processedContent.replace(
    /\\section\{([^}]+)\}/g,
    (match, title) => `<h2 id="${slugifyHeading(title)}">${title}</h2>`
  );

  processedContent = processedContent.replace(/\\newline/g, '<br>');
  processedContent = processedContent.replace(/\\newpar/g, '<br> <br>');

  // \subsection{...} → <h3>...</h3>
  processedContent = processedContent.replace(
    /\\subsection\{([^}]+)\}/g,
    (match, title) => `<h3 id="${slugifyHeading(title)}">${title}</h3>`
  );

  // \emph{...} → <em>...</em>
  processedContent = processedContent.replace(
    /\\emph\{([^}]+)\}/g,
    '<em>$1</em>'
  );

  // \textbf{...} → <strong>...</strong>
  processedContent = processedContent.replace(
    /\\textbf\{([^}]+)\}/g,
    '<strong>$1</strong>'
  );

  // \begin{enumerate}...\end{enumerate} → <ol>...</ol>
  processedContent = processedContent.replace(
    /\\begin\{enumerate\}([\s\S]*?)\\end\{enumerate\}/g,
    (match, listContent) => {
      const items = listContent
        .split(/\\item/)
        .filter((item) => item.trim());
      const listItems = items
        .map((item) => `<li>${item.trim()}</li>`)
        .join('');
      return `<ol>${listItems}</ol>`;
    }
  );

  // \begin{itemize}...\end{itemize} → <ul>...</ul>
  processedContent = processedContent.replace(
    /\\begin\{itemize\}([\s\S]*?)\\end\{itemize\}/g,
    (match, listContent) => {
      const items = listContent
        .split(/\\item/)
        .filter((item) => item.trim());
      const listItems = items
        .map((item) => `<li>${item.trim()}</li>`)
        .join('');
      return `<ul>${listItems}</ul>`;
    }
  );

  // \begin{figure}...\end{figure} with \caption → <figure>...</figure>
  processedContent = processedContent.replace(
    /\\begin\{figure\}([\s\S]*?)\\end\{figure\}/g,
    (match, figureContent) => {
      // Extract caption if present
      const captionMatch = figureContent.match(/\\caption\{([^}]+)\}/);
      const caption = captionMatch ? captionMatch[1] : '';
      
      // Remove caption from content before processing includegraphics
      const contentWithoutCaption = figureContent.replace(/\\caption\{[^}]+\}/, '');
      
      // Process the includegraphics inside (this will be handled by the next replacement)
      // But we need to wrap it in a figure tag
      return `<figure style="text-align: center; margin: 1em 0;">${contentWithoutCaption.trim()}${caption ? `<figcaption style="font-style: italic; margin-top: 0.5em; color: #666;">${caption}</figcaption>` : ''}</figure>`;
    }
  );

  // \includegraphics{path} → <img src="path" />
  processedContent = processedContent.replace(
    /\\includegraphics(?:\[([^\]]+)\])?\{([^}]+)\}/g,
    (match, options, path) => {
      // Extract width/height from options if provided (e.g., [width=0.5\textwidth])
      let style = '';
      if (options) {
        const widthMatch = options.match(/width=([^,}]+)/);
        const heightMatch = options.match(/height=([^,}]+)/);
        if (widthMatch) {
          style += `width: ${widthMatch[1]}; `;
        }
        if (heightMatch) {
          style += `height: ${heightMatch[1]}; `;
        }
      }
      // Ensure path starts with /blog-posts/ if it's a relative path
      const imagePath = path.startsWith('/') ? path : `/blog-posts/${path}`;
      return `<img src="${imagePath}" alt="Martingale" style="${style}" />`;
    }
  );

  // 2. Replace math with KaTeX HTML strings
  // Block math first ($$...$$)
  const blockMathRegex = /\$\$([\s\S]+?)\$\$/g;
  processedContent = processedContent.replace(blockMathRegex, (match, math) =>
    katex.renderToString(math.trim(), {
      throwOnError: false,
      displayMode: true,
      output: 'html',
    })
  );

  // Inline math ($...$)
  const inlineMathRegex = /(?<!\$)\$(?!\$)([^$]+?)\$(?!\$)/g;
  processedContent = processedContent.replace(inlineMathRegex, (match, math) =>
    katex.renderToString(math.trim(), {
      throwOnError: false,
      displayMode: false,
      output: 'html',
    })
  );

  // 3. Render the entire processed string
  return (
    <div
      style={{ whiteSpace: 'pre-line' }}
      dangerouslySetInnerHTML={{ __html: processedContent }}
    />
  );
}

export default TexRenderer;

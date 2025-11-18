import React from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

function TexRenderer({ content }) {
  // 0. Remove LaTeX-style comments (lines starting with %)
  let processedContent = content.replace(/^%.*$/gm, '').trim();

  // 1. Convert some LaTeX commands to simple HTML (same as before)
  // \section{...} → <h2>...</h2>
  processedContent = processedContent.replace(
    /\\section\{([^}]+)\}/g,
    '<h2>$1</h2>'
  );

  // \subsection{...} → <h3>...</h3>
  processedContent = processedContent.replace(
    /\\subsection\{([^}]+)\}/g,
    '<h3>$1</h3>'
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
      style={{ whiteSpace: 'normal' }}
      dangerouslySetInnerHTML={{ __html: processedContent }}
    />
  );
}

export default TexRenderer;
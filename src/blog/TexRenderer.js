import React from 'react';
import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';

function TexRenderer({ content }) {
  // Split content by LaTeX math blocks
  // Supports both inline $...$ and block $$...$$ math
  const parts = [];
  let currentIndex = 0;
  
  // Match inline math: $...$ (not $$)
  const inlineMathRegex = /(?<!\$)\$(?!\$)([^$]+)\$(?!\$)/g;
  // Match block math: $$...$$
  const blockMathRegex = /\$\$([^$]+)\$\$/g;
  
  // Find all math blocks
  const mathBlocks = [];
  let match;
  
  // Find block math first
  while ((match = blockMathRegex.exec(content)) !== null) {
    mathBlocks.push({
      type: 'block',
      start: match.index,
      end: match.index + match[0].length,
      content: match[1]
    });
  }
  
  // Find inline math (excluding those already in block math)
  blockMathRegex.lastIndex = 0;
  while ((match = inlineMathRegex.exec(content)) !== null) {
    // Check if this match is inside a block math
    const isInsideBlock = mathBlocks.some(block => 
      match.index >= block.start && match.index < block.end
    );
    if (!isInsideBlock) {
      mathBlocks.push({
        type: 'inline',
        start: match.index,
        end: match.index + match[0].length,
        content: match[1]
      });
    }
  }
  
  // Sort by position
  mathBlocks.sort((a, b) => a.start - b.start);
  
  // Build the rendered content
  const elements = [];
  let lastIndex = 0;
  
  mathBlocks.forEach((mathBlock, idx) => {
    // Add text before this math block
    if (mathBlock.start > lastIndex) {
      const text = content.substring(lastIndex, mathBlock.start);
      if (text) {
        elements.push(
          <span key={`text-${idx}`} dangerouslySetInnerHTML={{ __html: text.replace(/\n/g, '<br />') }} />
        );
      }
    }
    
    // Add the math block
    if (mathBlock.type === 'block') {
      elements.push(
        <BlockMath key={`math-${idx}`} math={mathBlock.content} />
      );
    } else {
      elements.push(
        <InlineMath key={`math-${idx}`} math={mathBlock.content} />
      );
    }
    
    lastIndex = mathBlock.end;
  });
  
  // Add remaining text
  if (lastIndex < content.length) {
    const text = content.substring(lastIndex);
    if (text) {
      elements.push(
        <span key="text-final" dangerouslySetInnerHTML={{ __html: text.replace(/\n/g, '<br />') }} />
      );
    }
  }
  
  // If no math blocks found, just render the content
  if (elements.length === 0) {
    return <div dangerouslySetInnerHTML={{ __html: content.replace(/\n/g, '<br />') }} />;
  }
  
  return <div>{elements}</div>;
}

export default TexRenderer;
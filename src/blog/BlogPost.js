import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import './BlogPost.css';
import { Helmet } from "react-helmet";
import TexRenderer from './TexRenderer';

function BlogPost() {
  const { postId } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/blog-posts-manifest.json')
      .then(response => response.json())
      .then(data => {
        const foundPost = data.find(p => p.id === postId);
        if (foundPost) {
          // Fetch the actual .tex content
          fetch(`/blog-posts/${postId}.tex`)
            .then(response => response.text())
            .then(texContent => {
              // Parse the content (skip metadata lines)
              const lines = texContent.split('\n');
              let contentStart = 0;
              for (let i = 0; i < lines.length; i++) {
                const line = lines[i].trim();
                if (!line.startsWith('%') && line.length > 0) {
                  contentStart = i;
                  break;
                }
              }
              const content = lines.slice(contentStart).join('\n');
              setPost({ ...foundPost, content });
              setLoading(false);
            })
            .catch(error => {
              console.error('Error loading post content:', error);
              setLoading(false);
            });
        } else {
          setLoading(false);
        }
      })
      .catch(error => {
        console.error('Error loading blog posts:', error);
        setLoading(false);
      });
  }, [postId]);

  if (loading) {
    return (
      <div className="blog-post-container">
        <div className="blog-post-content">
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="blog-post-container">
        <div className="blog-post-content">
          <h1>Post not found</h1>
          <Link to="/blog">← Back to Blog</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="blog-post-container">
      <Helmet>
        <title>{post.title} - Yazan Mash'Al</title>
      </Helmet>
      <div className="blog-post-content">
        <Link to="/blog" className="back-link">← Back to Blog</Link>
        <div className="blog-post-date">{post.date}</div>
        <h1>{post.title}</h1>
        <div className="blog-post-body">
          <TexRenderer content={post.content} />
        </div>
      </div>
    </div>
  );
}

export default BlogPost;
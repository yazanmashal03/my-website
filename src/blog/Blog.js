import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Blog.css';
import { Helmet } from "react-helmet";

function Blog() {
  const [blogPosts, setBlogPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/blog-posts-manifest.json')
      .then(response => response.json())
      .then(data => {
        setBlogPosts(data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error loading blog posts:', error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="blog-container">
        <div className="blog-content">
          <h1>Blog</h1>
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="blog-container">
      <Helmet>
        <title>Blog - Yazan Mash'Al</title>
      </Helmet>
      <div className="blog-content">
        <h1>Blog</h1>
        <div className="blog-posts">
          {blogPosts.map((post) => (
            <div key={post.id} className="blog-post-item">
              <div className="blog-post-date">{post.date}</div>
              <Link to={`/blog/${post.id}`} className="blog-post-link">
                <h2>{post.title}</h2>
              </Link>
              <p className="blog-post-excerpt">{post.excerpt}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Blog;
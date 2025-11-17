import React from 'react';
import { Link } from 'react-router-dom';
import './Blog.css';
import { Helmet } from "react-helmet";

function Blog() {
  // Blog posts data - you can move this to a separate file or fetch from an API
  const blogPosts = [
    {
      id: 'post-1',
      date: 'Aug 23, 2025',
      title: 'On keeping an online diary',
      excerpt: 'Not long ago, I started this online blog. Maybe a bit longer with this hiatus. But I am glad I did. Nobody reads it, and I can think a bit on here. It is a weird feeling, thinking pseudo-publicly, but it is quite nice for someone who thinks.',
    },
  ];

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
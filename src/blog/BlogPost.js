import React from 'react';
import { useParams, Link } from 'react-router-dom';
import './BlogPost.css';
import { Helmet } from "react-helmet";

function BlogPost() {
  const { postId } = useParams();

  // Blog posts content - you can move this to a separate file or fetch from an API
  const blogPosts = {
    'post-1': {
        date: 'Aug 23, 2025',
        title: 'On keeping an online diary',
        content: `
          <p>Not long ago, I started this online blog. Maybe a bit longer with this hiatus. But I am glad I did. Nobody reads it, and I can think a bit on here. It is a weird feeling, thinking pseudo-publicly, but it is quite nice for someone who thinks.</p>
          
          <p>Usually, I like taking a walk every day towards the end of the day and think. Think about personal circumstances, mathematical concepts, concepts from books, dilemmas, anything. And I believe it is of utmost importance today, where the world seems to be heading to a brave new world dominated by dopamine and instant gratification. From the phones in our pockets to the relationships we foster with people, everything aims to be instantaneous, have a "spark", and fuel our desire for more. Therefore, during my walks, I can disconnect, think, and preserve one of the most important human aspects: autonomy and thought.</p>
        `,
      }
  };

  const post = blogPosts[postId];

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
        <div 
          className="blog-post-body"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </div>
    </div>
  );
}

export default BlogPost;
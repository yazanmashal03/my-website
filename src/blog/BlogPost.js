import React, { useMemo, useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import "./BlogPost.css";
import { Helmet } from "react-helmet";
import TexRenderer from "./TexRenderer";
import { formatPostDate, getPostHeadings } from "./blogUtils";

function BlogPost() {
  const { postId } = useParams();
  const [post, setPost] = useState(null);
  const [allPosts, setAllPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetch("/blog-posts-manifest.json")
      .then((response) => {
        if (!response.ok) throw new Error("The writing index could not be loaded.");
        return response.json();
      })
      .then((data) => {
        setAllPosts(data);
        const foundPost = data.find((item) => item.id === postId);
        if (foundPost) {
          fetch(`/blog-posts/${postId}.tex`)
            .then((response) => {
              if (!response.ok) throw new Error("The note could not be loaded.");
              return response.text();
            })
            .then((texContent) => {
              const lines = texContent.split("\n");
              let contentStart = 0;
              for (let i = 0; i < lines.length; i++) {
                const line = lines[i].trim();
                if (!line.startsWith('%') && line.length > 0) {
                  contentStart = i;
                  break;
                }
              }
              const content = lines.slice(contentStart).join("\n");
              setPost({ ...foundPost, content });
              setLoading(false);
            })
            .catch((error) => {
              console.error("Error loading post content:", error);
              setLoading(false);
            });
        } else {
          setLoading(false);
        }
      })
      .catch((error) => {
        console.error("Error loading blog posts:", error);
        setLoading(false);
      });
  }, [postId]);

  const headings = useMemo(() => getPostHeadings(post?.content), [post]);
  const currentIndex = allPosts.findIndex((item) => item.id === postId);
  const newerPost = currentIndex > 0 ? allPosts[currentIndex - 1] : null;
  const olderPost =
    currentIndex >= 0 && currentIndex < allPosts.length - 1
      ? allPosts[currentIndex + 1]
      : null;

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch (error) {
      console.error("Could not copy the link:", error);
    }
  };

  if (loading) {
    return (
      <div className="article-page page-shell" aria-live="polite">
        <p className="article-loading">Opening the note…</p>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="article-page page-shell">
        <div className="article-not-found">
          <h1>Post not found</h1>
          <Link to="/blog">← Back to writing</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="article-page page-shell">
      <Helmet>
        <title>{post.title} — Yazan Mash'Al</title>
        <meta name="description" content={post.excerpt} />
      </Helmet>

      <Link to="/blog" className="article-back">
        <span aria-hidden="true">←</span> All writing
      </Link>

      <header className="article-header">
        <span className="eyebrow">{post.category || "Notebook"}</span>
        <h1>{post.title}</h1>
        <p className="article-deck">{post.excerpt}</p>
        <div className="article-meta">
          <span>By Yazan Mash'Al</span>
          <time dateTime={post.isoDate || post.date}>
            {formatPostDate(post.date)}
          </time>
          <span>{post.readingTime || 1} min read</span>
        </div>
      </header>

      <div className="article-layout">
        <article className="blog-post-body">
          <TexRenderer content={post.content} />

          <footer className="article-footer">
            <p>Thanks for reading.</p>
            <div>
              {(post.tags || []).map((tag) => (
                <Link key={tag} to={`/blog?topic=${encodeURIComponent(tag)}`}>
                  {tag}
                </Link>
              ))}
            </div>
          </footer>
        </article>

        <aside className="article-aside">
          {!!headings.length && (
            <nav aria-label="On this page">
              <h2>On this page</h2>
              {headings.map((heading) => (
                <a
                  className={heading.level === 3 ? "is-subheading" : ""}
                  href={`#${heading.id}`}
                  key={`${heading.id}-${heading.level}`}
                >
                  {heading.title}
                </a>
              ))}
            </nav>
          )}
          <button type="button" className="copy-link" onClick={copyLink}>
            {copied ? "Link copied" : "Copy link"}
          </button>
        </aside>
      </div>

      <nav className="post-navigation" aria-label="More writing">
        {olderPost ? (
          <Link to={`/blog/${olderPost.id}`}>
            <span>← Older</span>
            <strong>{olderPost.title}</strong>
          </Link>
        ) : (
          <span />
        )}
        {newerPost && (
          <Link to={`/blog/${newerPost.id}`}>
            <span>Newer →</span>
            <strong>{newerPost.title}</strong>
          </Link>
        )}
      </nav>
    </div>
  );
}

export default BlogPost;

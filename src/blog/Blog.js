import React, { useMemo, useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import "./Blog.css";
import { Helmet } from "react-helmet";
import { formatPostDate, getArchiveLabel } from "./blogUtils";

function Blog() {
  const [searchParams] = useSearchParams();
  const [blogPosts, setBlogPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [activeTopic, setActiveTopic] = useState(
    () => searchParams.get("topic") || "All"
  );
  const [activeArchive, setActiveArchive] = useState("All");

  useEffect(() => {
    fetch("/blog-posts-manifest.json")
      .then((response) => {
        if (!response.ok) throw new Error("The writing index could not be loaded.");
        return response.json();
      })
      .then((data) => {
        setBlogPosts(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error loading blog posts:", error);
        setLoading(false);
      });
  }, []);

  const topics = useMemo(() => {
    const counts = new Map();
    blogPosts.forEach((post) => {
      [post.category, ...(post.tags || [])].filter(Boolean).forEach((topic) => {
        counts.set(topic, (counts.get(topic) || 0) + 1);
      });
    });
    return [...counts.entries()].sort((a, b) => a[0].localeCompare(b[0]));
  }, [blogPosts]);

  const archives = useMemo(() => {
    const counts = new Map();
    blogPosts.forEach((post) => {
      const label = getArchiveLabel(post.date);
      counts.set(label, (counts.get(label) || 0) + 1);
    });
    return [...counts.entries()];
  }, [blogPosts]);

  const filteredPosts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return blogPosts.filter((post) => {
      const postTopics = [post.category, ...(post.tags || [])].filter(Boolean);
      const matchesTopic =
        activeTopic === "All" || postTopics.includes(activeTopic);
      const matchesArchive =
        activeArchive === "All" || getArchiveLabel(post.date) === activeArchive;
      const haystack = [
        post.title,
        post.excerpt,
        post.category,
        ...(post.tags || []),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return matchesTopic && matchesArchive && haystack.includes(normalizedQuery);
    });
  }, [activeArchive, activeTopic, blogPosts, query]);

  const resetFilters = () => {
    setQuery("");
    setActiveTopic("All");
    setActiveArchive("All");
  };

  if (loading) {
    return (
      <div className="writing-page page-shell" aria-live="polite">
        <p className="writing-loading">Opening the notebook…</p>
      </div>
    );
  }

  return (
    <div className="writing-page page-shell">
      <Helmet>
        <title>Writing — Yazan Mash'Al</title>
        <meta
          name="description"
          content="Notes on mathematics, machine learning, research, and the ideas connecting them."
        />
        <link rel="alternate" type="application/rss+xml" href="/rss.xml" />
      </Helmet>

      <header className="writing-hero">
        <div>
          <span className="eyebrow">Notes & essays</span>
          <h1 className="writing-title">Writing</h1>
        </div>
        <div className="writing-intro">
          <p>
            Explorations in mathematics, machine learning, history, and whatever
            sits between them. Some are polished essays; others are working notes.
          </p>
          <a className="feed-link" href="/rss.xml">
            <span aria-hidden="true">↗</span> Subscribe via RSS
          </a>
        </div>
      </header>

      <div className="writing-tools" role="search">
        <label htmlFor="post-search">Search the archive</label>
        <div className="search-field">
          <span aria-hidden="true">⌕</span>
          <input
            id="post-search"
            type="search"
            placeholder="Try “probability” or “learning”"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          {query && (
            <button type="button" onClick={() => setQuery("")}>
              Clear
            </button>
          )}
        </div>
      </div>

      <div className="writing-layout">
        <main className="post-index" aria-live="polite">
          <div className="post-index__heading">
            <span>
              {filteredPosts.length} {filteredPosts.length === 1 ? "entry" : "entries"}
            </span>
            {(activeTopic !== "All" || activeArchive !== "All" || query) && (
              <button type="button" onClick={resetFilters}>
                Reset filters
              </button>
            )}
          </div>

          {filteredPosts.length ? (
            filteredPosts.map((post) => (
              <article key={post.id} className="post-row">
                <div className="post-row__meta">
                  <time dateTime={post.isoDate || post.date}>
                    {formatPostDate(post.date)}
                  </time>
                  <span>{post.readingTime || 1} min read</span>
                </div>
                <div className="post-row__body">
                  <span className="post-category">{post.category || "Notebook"}</span>
                  <Link to={`/blog/${post.id}`} className="post-row__link">
                    <h2>{post.title}</h2>
                  </Link>
                  <p>{post.excerpt}</p>
                  {!!post.tags?.length && (
                    <div className="post-tags" aria-label="Topics">
                      {post.tags.map((tag) => (
                        <button
                          type="button"
                          key={tag}
                          onClick={() => setActiveTopic(tag)}
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                <Link
                  to={`/blog/${post.id}`}
                  className="post-row__arrow"
                  aria-label={`Read ${post.title}`}
                >
                  ↗
                </Link>
              </article>
            ))
          ) : (
            <div className="empty-state">
              <p>No notes match those filters.</p>
              <button type="button" onClick={resetFilters}>
                Show the full archive
              </button>
            </div>
          )}
        </main>

        <aside className="writing-sidebar" aria-label="Browse writing">
          <section>
            <h2>Browse by topic</h2>
            <button
              className={activeTopic === "All" ? "is-active" : ""}
              type="button"
              onClick={() => setActiveTopic("All")}
            >
              <span>All writing</span>
              <span>{blogPosts.length}</span>
            </button>
            {topics.map(([topic, count]) => (
              <button
                className={activeTopic === topic ? "is-active" : ""}
                type="button"
                key={topic}
                onClick={() => setActiveTopic(topic)}
              >
                <span>{topic}</span>
                <span>{count}</span>
              </button>
            ))}
          </section>

          <section id="archive">
            <h2>Archive</h2>
            {archives.map(([archive, count]) => (
              <button
                className={activeArchive === archive ? "is-active" : ""}
                type="button"
                key={archive}
                onClick={() => setActiveArchive(archive)}
              >
                <span>{archive}</span>
                <span>{count}</span>
              </button>
            ))}
          </section>

          <section className="writing-colophon">
            <h2>About these notes</h2>
            <p>
              Written in plain text and LaTeX, with equations typeset for the web.
              The archive will grow without changing its shape.
            </p>
          </section>
        </aside>
      </div>
    </div>
  );
}

export default Blog;

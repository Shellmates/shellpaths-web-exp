"use client";

import { useEffect, useState } from 'react';

export default function BlogFeed() {
  const [blogs, setBlogs] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;

    fetch('/api/blogs')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to load posts');
        }
        return response.json();
      })
      .then((data) => {
        if (!cancelled) {
          setBlogs(Array.isArray(data.blogs) ? data.blogs : []);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err.message);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (error) {
    return <p className="helper">{error}</p>;
  }

  if (blogs.length === 0) {
    return <p className="helper">No posts yet.</p>;
  }

  return (
    <ul className="list">
      {blogs.map((blog) => (
        <li key={blog._id || blog.id}>
          <strong>{blog.title}</strong>
          <div className="meta">by {blog.author || 'anonymous'}</div>
        </li>
      ))}
    </ul>
  );
}

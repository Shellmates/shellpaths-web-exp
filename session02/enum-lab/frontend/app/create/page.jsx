"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function CreateBlog() {
  const [user, setUser] = useState(null);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const stored = localStorage.getItem('blogUser');
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        setUser(null);
      }
    }
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage('');

    const headers = { 'Content-Type': 'application/json' };
    if (user?.token) {
      headers.Authorization = `Bearer ${user.token}`;
    }

    const response = await fetch('/api/blogs', {
      method: 'POST',
      headers,
      body: JSON.stringify({ title, body, published: false })
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      setMessage(data.error || 'Create failed');
      return;
    }

    setTitle('');
    setBody('');
    setMessage('Draft saved.');
  };

  return (
    <main className="page">
      <section className="hero">
        <div className="hero-content">
          <div className="tag">Write</div>
          <h1>Start a new post.</h1>
          <p>
            Drafts are saved to your account so you can keep refining them.
          </p>
          <nav>
            <Link href="/">Home</Link>
            <Link href="/login">Sign in</Link>
          </nav>
        </div>
      </section>

      <section className="grid">
        <article className="card">
          <h2>New post</h2>
          {!user ? (
            <p className="helper">Sign in to start writing.</p>
          ) : (
            <p className="helper">Signed in as {user.username}</p>
          )}
          <form className="form" onSubmit={handleSubmit}>
            <label className="field">
              Title
              <input
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                disabled={!user}
                required
              />
            </label>
            <label className="field">
              Body
              <textarea
                value={body}
                onChange={(event) => setBody(event.target.value)}
                rows={6}
                disabled={!user}
                required
              />
            </label>
            <label className="field muted">
              Publish
              <input type="checkbox" disabled />
            </label>
            <button type="submit" disabled={!user}>
              Save draft
            </button>
            {message ? <p className="helper">{message}</p> : null}
          </form>
        </article>
      </section>
    </main>
  );
}

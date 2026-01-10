"use client";

import { useState } from 'react';
import Link from 'next/link';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage('');

    const response = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      setMessage(data.error || 'Login failed');
      return;
    }

    localStorage.setItem('blogUser', JSON.stringify(data.user));
    setMessage(`Welcome back, ${data.user.username}`);
  };

  return (
    <main className="page">
      <section className="hero">
        <div className="hero-content">
          <div className="tag">ShellBlogs</div>
          <h1>Welcome back to ShellBlogs.</h1>
          <p>Sign in to manage your drafts and posts.</p>
          <nav>
            <Link href="/">Home</Link>
            <Link href="/register">Create account</Link>
          </nav>
        </div>
      </section>

      <section className="grid">
        <article className="card">
          <h2>Sign in</h2>
          <form className="form" onSubmit={handleSubmit}>
            <label className="field">
              Username
              <input
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                required
              />
            </label>
            <label className="field">
              Password
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
            </label>
            <button type="submit">Sign in</button>
            {message ? <p className="helper">{message}</p> : null}
          </form>
        </article>
      </section>
    </main>
  );
}

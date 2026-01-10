"use client";

import { useState } from 'react';
import Link from 'next/link';

export default function Register() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage('');

    const response = await fetch('/api/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      setMessage(data.error || 'Registration failed');
      return;
    }

    localStorage.setItem('blogUser', JSON.stringify(data.user));
    setMessage(`Registered as ${data.user.username}`);
  };

  return (
    <main className="page">
      <section className="hero">
        <div className="hero-content">
          <div className="tag">ShellBlogs</div>
          <h1>Create your ShellBlogs account.</h1>
          <p>Start writing and build your personal archive.</p>
          <nav>
            <Link href="/">Home</Link>
            <Link href="/login">Sign in</Link>
          </nav>
        </div>
      </section>

      <section className="grid">
        <article className="card">
          <h2>Create account</h2>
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
            <button type="submit">Create account</button>
            {message ? <p className="helper">{message}</p> : null}
          </form>
        </article>
      </section>
    </main>
  );
}

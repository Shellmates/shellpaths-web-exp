import Link from 'next/link';
import BlogFeed from './components/BlogFeed';
import HiddenProbe from './components/HiddenProbe';

export default function Home() {
  return (
    <main className="page">
      <section className="hero">
        <div className="hero-content">
          <div className="tag">ShellBlogs</div>
          <h1>A simple home for your writing.</h1>
          <p>
            Create an account, draft posts, and share stories with your readers.
          </p>
          <nav>
            <Link href="/login">Sign in</Link>
            <Link href="/register">Create account</Link>
            <Link href="/create">Write a post</Link>
          </nav>
          <div className="badge">ShellBlogs · made for writers and teams</div>
        </div>
      </section>

      <section className="grid">
        <article className="card">
          <h2>Latest posts</h2>
          <BlogFeed />
        </article>
        <article className="card">
          <h2>Quick notes</h2>
          <ul className="list">
            <li>Only published posts appear here.</li>
            <li>Sign in to save drafts and manage posts.</li>
            <li>Use Write a post to start a new story.</li>
          </ul>
        </article>
      </section>

      <HiddenProbe />

      <footer>
        ShellBlogs — share stories, updates, and ideas with your audience.
      </footer>
    </main>
  );
}

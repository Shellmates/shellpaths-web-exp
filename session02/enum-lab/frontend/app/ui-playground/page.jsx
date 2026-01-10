import Link from 'next/link';

export default function UiPlayground() {
  return (
    <main className="page">
      <section className="hero">
        <div className="hero-content">
          <div className="tag">ShellBlogs</div>
          <h1>ShellBlogs style guide.</h1>
          <p>Preview of components, typography, and layout tokens.</p>
          <nav>
            <Link href="/">Home</Link>
          </nav>
        </div>
      </section>
    </main>
  );
}

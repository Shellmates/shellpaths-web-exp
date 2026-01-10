import './globals.css';

export const metadata = {
  title: 'ShellBlogs',
  description: 'A simple blogging platform for sharing stories.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

import "./globals.css";
import { ReactNode } from "react";

export const metadata = {
  title: "Not Just a Memory",
  description:
    "An original dark fantasy saga chronicling the rise of An Jal Roktense in a world caught between realms."
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body>
        <div className="page-shell">
          <header className="site-header">
            <div className="container">
              <div className="logo-mark" aria-hidden>∴</div>
              <span className="series-meta">An Original Dark Fantasy Epic</span>
            </div>
          </header>
          <main>{children}</main>
          <footer className="site-footer">
            <div className="container">
              <p>© {new Date().getFullYear()} Not Just a Memory — Storyverse Concept</p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}

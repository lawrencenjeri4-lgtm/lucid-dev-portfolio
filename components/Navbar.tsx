import Link from "next/link";

const links = [
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/channels", label: "Connect" },
];

export default function Navbar() {
  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Main navigation">
        <Link href="/" className="brand" aria-label="Lucid Dev home">
          <span className="brand-mark">L<span>.</span></span>
          <span className="brand-name">lucid<span>dev</span></span>
        </Link>
        <div className="nav-links">
          {links.map((link) => (
            <Link key={link.href} href={link.href}>{link.label}</Link>
          ))}
          <Link href="/contact" className="nav-cta">Let's talk <span>↗</span></Link>
        </div>
      </nav>
    </header>
  );
}

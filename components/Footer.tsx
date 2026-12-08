import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <Link href="/" className="brand footer-brand">
          <span className="brand-mark">L<span>.</span></span>
          <span className="brand-name">lucid<span>dev</span></span>
        </Link>
        <p>Thoughtfully built. Always learning. Based in Kenya.</p>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Lawrence Njeri</span>
          <span>Made with curiosity <b>✳</b></span>
        </div>
      </div>
    </footer>
  );
}

import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand-block">
          <Link className="brand brand-light" to="/">
            <span className="brand-mark" aria-hidden="true">
              f
            </span>
            <span>fitmeya</span>
          </Link>
          <p>Make room for movement. Find a rhythm that feels like yours.</p>
        </div>
        <div className="footer-links">
          <span className="footer-label">Explore</span>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div className="footer-note">
          <span className="footer-label">A little reminder</span>
          <p>Progress is personal. Start where you are.</p>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>&copy; {new Date().getFullYear()} Fitmeya</span>
        <span>Move at your own pace.</span>
      </div>
    </footer>
  );
}

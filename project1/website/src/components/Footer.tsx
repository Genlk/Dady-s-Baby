import "./Footer.css";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="footer-mark" aria-hidden="true" />
          <strong>墨贴 InkPad</strong>
          <p>磁吸式远程墨水屏备忘贴</p>
        </div>
        <div className="footer-links">
          <a href="#features">功能</a>
          <a href="#scenarios">场景</a>
          <a href="#app">App</a>
          <a href="#tech">技术</a>
        </div>
        <p className="footer-note">© {new Date().getFullYear()} InkPad · Dady&apos;s Baby</p>
      </div>
    </footer>
  );
}

import "./Footer.css";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <strong>咳记 CoughLog</strong>
          <p>统计咳嗽频率的轻量工具</p>
        </div>
        <div className="footer-links">
          <a href="#why">为什么</a>
          <a href="#features">功能</a>
          <a href="#product">App</a>
          <a href="#privacy">隐私</a>
        </div>
        <p className="footer-note">
          © {new Date().getFullYear()} CoughLog · 非医疗诊断工具
        </p>
      </div>
    </footer>
  );
}

import { motion } from "framer-motion";
import "./Nav.css";

const links = [
  { href: "#why", label: "为什么" },
  { href: "#features", label: "功能" },
  { href: "#product", label: "App" },
  { href: "#privacy", label: "隐私" },
];

export function Nav() {
  return (
    <motion.header
      className="nav"
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container nav-inner">
        <a className="nav-brand" href="#top">
          <span className="nav-mark" aria-hidden="true" />
          <span className="nav-name">咳记</span>
          <span className="nav-en">CoughLog</span>
        </a>
        <nav className="nav-links" aria-label="主导航">
          {links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <a className="btn btn-primary nav-cta" href="#product">
          打开 App
        </a>
      </div>
    </motion.header>
  );
}

import { motion } from "framer-motion";
import "./Nav.css";

const links = [
  { href: "#features", label: "功能" },
  { href: "#scenarios", label: "场景" },
  { href: "#app", label: "App" },
  { href: "#tech", label: "技术" },
];

export function Nav() {
  return (
    <motion.header
      className="nav"
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="container nav-inner">
        <a href="#top" className="nav-brand" aria-label="墨贴 InkPad">
          <span className="nav-mark" aria-hidden="true" />
          <span className="nav-name">墨贴</span>
          <span className="nav-en">InkPad</span>
        </a>
        <nav className="nav-links" aria-label="主导航">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <a className="btn btn-primary nav-cta" href="#app">
          获取 App
        </a>
      </div>
    </motion.header>
  );
}

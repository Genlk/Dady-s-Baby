import { motion } from "framer-motion";
import { DeviceScene } from "./DeviceScene";
import "./Hero.css";

export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-brand">
      <div className="hero-visual-plane" aria-hidden="true">
        <div className="hero-atmosphere" />
        <div className="hero-device-wrap">
          <DeviceScene />
        </div>
      </div>

      <div className="container hero-content">
        <motion.p
          id="hero-brand"
          className="hero-brand"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          墨贴 InkPad
        </motion.p>
        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          让备忘，贴到生活里
        </motion.h1>
        <motion.p
          className="hero-lead"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
        >
          磁吸式远程墨水屏备忘贴。手机一改，屏幕即显——冰箱、工位、门牌，随时同步。
        </motion.p>
        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
        >
          <a className="btn btn-primary" href="#app">
            下载手机 App
          </a>
          <a className="btn btn-ghost" href="#features">
            了解产品
          </a>
        </motion.div>
      </div>
    </section>
  );
}

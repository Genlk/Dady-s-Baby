import { motion } from "framer-motion";
import { WaveScene } from "./WaveScene";
import "./Hero.css";

export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-brand">
      <div className="hero-plane" aria-hidden="true">
        <div className="hero-atmosphere" />
        <WaveScene />
      </div>
      <div className="container hero-content">
        <motion.p
          id="hero-brand"
          className="hero-brand"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
        >
          咳记 CoughLog
        </motion.p>
        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08 }}
        >
          让咳嗽次数被看见
        </motion.h1>
        <motion.p
          className="hero-lead"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.16 }}
        >
          轻量记录每一次咳嗽，生成日/周频率趋势。宣传站配套 Web App 与微信小程序，本地优先，隐私友好。
        </motion.p>
        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.24 }}
        >
          <a className="btn btn-primary" href="#product">
            开始记录
          </a>
          <a className="btn btn-ghost" href="#features">
            了解功能
          </a>
        </motion.div>
      </div>
    </section>
  );
}

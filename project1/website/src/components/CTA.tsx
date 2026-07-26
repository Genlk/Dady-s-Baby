import { motion } from "framer-motion";
import "./CTA.css";

export function CTA() {
  return (
    <section className="section cta" id="contact">
      <div className="container">
        <motion.div
          className="cta-panel"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
        >
          <div className="cta-copy">
            <h2>准备把备忘贴上墙了吗？</h2>
            <p>
              用墨贴搭配手机 App，远程编辑、定时推送、家庭共享——从第一块屏幕开始。
            </p>
          </div>
          <div className="cta-actions">
            <a className="btn btn-primary" href="mailto:hello@inkpad.local">
              联系我们
            </a>
            <a className="btn btn-ghost" href="#app">
              了解 App
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

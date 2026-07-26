import { motion } from "framer-motion";
import "./CTA.css";

export function CTA() {
  return (
    <section className="section cta" id="start">
      <div className="container">
        <motion.div
          className="cta-panel"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div>
            <h2>从今天开始，认真数咳</h2>
            <p>打开 Web App 或微信小程序，一键记录，让趋势说话。</p>
          </div>
          <div className="cta-actions">
            <a className="btn btn-primary" href="#product">
              前往 App
            </a>
            <a className="btn btn-ghost" href="mailto:hello@coughlog.local">
              联系我们
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

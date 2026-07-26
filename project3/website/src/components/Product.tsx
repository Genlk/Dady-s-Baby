import { motion } from "framer-motion";
import "./Product.css";

export function Product() {
  return (
    <section className="section product" id="product">
      <div className="container product-grid">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-label">App & Mini Program</span>
          <h2 className="section-title">宣传站之外，真正用来记咳的两端</h2>
          <p className="section-lead">
            Web App 适合桌面与手机浏览器快速试用；微信小程序适合日常随手打开。两边同一套记次逻辑。
          </p>
          <ul className="product-list">
            <li>今日次数与上次记录时间</li>
            <li>大按钮「记一次咳嗽」</li>
            <li>近 7 日趋势图</li>
            <li>历史明细与误点撤销</li>
          </ul>
          <div className="product-actions">
            <a
              className="btn btn-aqua"
              href="http://127.0.0.1:5174"
              target="_blank"
              rel="noreferrer"
            >
              打开 Web App
            </a>
            <a className="btn btn-ghost" href="#privacy">
              查看隐私说明
            </a>
          </div>
          <p className="product-hint">
            本地请分别启动 <code>website</code>（宣传站）与 <code>app</code>（默认{" "}
            <code>5174</code> 端口）；小程序用微信开发者工具打开 <code>miniprogram/</code>。
          </p>
        </motion.div>
        <motion.div
          className="product-panel"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08 }}
        >
          <div className="panel-card">
            <h3>Web App</h3>
            <p>浏览器即用，数据存于本机。</p>
          </div>
          <div className="panel-card">
            <h3>微信小程序</h3>
            <p>扫码即开，适合碎片化记录。</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

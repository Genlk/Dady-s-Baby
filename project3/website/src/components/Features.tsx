import { motion } from "framer-motion";
import "./Features.css";

const features = [
  {
    title: "一键记咳",
    body: "感觉咳了一次，点一下就留下时间戳。误点可撤销，记录过程尽量无负担。",
  },
  {
    title: "日 / 周趋势",
    body: "今日合计、近 7 日对比，把「多了还是少了」变成看得见的曲线。",
  },
  {
    title: "隐私优先",
    body: "MVP 默认本地存储。不做悄悄上传，也不把产品包装成诊疗工具。",
  },
];

export function Features() {
  return (
    <section className="section features" id="features">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-label">Features</span>
          <h2 className="section-title">只把咳嗽频率这件事做好</h2>
          <p className="section-lead">
            不做庞大的健康操作系统。先让记录可靠、趋势清楚、隐私可控。
          </p>
        </motion.div>
        <div className="features-list">
          {features.map((f, i) => (
            <motion.article
              key={f.title}
              className="feature-row"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
            >
              <span>0{i + 1}</span>
              <div>
                <h3>{f.title}</h3>
                <p>{f.body}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

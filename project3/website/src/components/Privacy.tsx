import { motion } from "framer-motion";
import "./Privacy.css";

const points = [
  {
    title: "本地优先",
    body: "第一版记录保存在你的设备上，不强制注册登录。",
  },
  {
    title: "不做诊断",
    body: "我们只统计频率与趋势，不输出疾病结论或治疗建议。",
  },
  {
    title: "音频可选",
    body: "若未来增加麦克风辅助，将强调端侧处理，默认不上传原始音频。",
  },
  {
    title: "可清空",
    body: "设置页支持一键清空本地记录，数据掌控在你手里。",
  },
];

export function Privacy() {
  return (
    <section className="section privacy" id="privacy">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-label">Privacy</span>
          <h2 className="section-title">隐私与边界写在明处</h2>
          <p className="section-lead">
            健康相关产品更需要克制。咳记先把记录做好，再谈更复杂的能力。
          </p>
        </motion.div>
        <div className="privacy-grid">
          {points.map((p, i) => (
            <motion.article
              key={p.title}
              className="privacy-item"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

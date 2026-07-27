import { motion } from "framer-motion";
import "./WaveScene.css";

export function WaveScene() {
  return (
    <div className="wave-scene">
      <motion.svg
        className="wave-svg"
        viewBox="0 0 800 420"
        fill="none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <motion.path
          d="M40 220 C 100 120, 160 320, 220 220 S 340 120, 400 220 S 520 320, 580 220 S 700 120, 760 220"
          stroke="rgba(26,138,154,0.55)"
          strokeWidth="3"
          strokeLinecap="round"
          animate={{
            d: [
              "M40 220 C 100 120, 160 320, 220 220 S 340 120, 400 220 S 520 320, 580 220 S 700 120, 760 220",
              "M40 220 C 100 160, 160 280, 220 220 S 340 160, 400 220 S 520 280, 580 220 S 700 160, 760 220",
              "M40 220 C 100 120, 160 320, 220 220 S 340 120, 400 220 S 520 320, 580 220 S 700 120, 760 220",
            ],
          }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.path
          d="M40 250 C 110 190, 170 310, 240 250 S 360 190, 430 250 S 540 310, 610 250 S 710 190, 760 250"
          stroke="rgba(15,39,68,0.22)"
          strokeWidth="2"
          strokeLinecap="round"
          animate={{ opacity: [0.4, 0.75, 0.4] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.svg>

      <motion.div
        className="phone-mock"
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="phone-screen">
          <p className="phone-label">今日咳嗽</p>
          <strong className="phone-count">12</strong>
          <div className="phone-bars" aria-hidden="true">
            {[40, 65, 35, 80, 55, 70, 48].map((h, i) => (
              <span key={i} style={{ height: `${h}%` }} />
            ))}
          </div>
          <span className="phone-cta">记一次</span>
        </div>
      </motion.div>
    </div>
  );
}

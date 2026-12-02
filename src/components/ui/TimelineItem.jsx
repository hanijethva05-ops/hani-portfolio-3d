import { motion } from "framer-motion";

import { item } from "../../utils/motion";
import GlassCard from "./GlassCard";
import styles from "./TimelineItem.module.css";

export default function TimelineItem({ title, subtitle, period, chip, description }) {
  return (
    <motion.li className={styles.item} variants={item}>
      <span className={styles.dot} aria-hidden="true" />
      <GlassCard className={styles.card}>
        <div className={styles.head}>
          <div>
            <h3 className={styles.title}>{title}</h3>
            <p className={styles.subtitle}>{subtitle}</p>
          </div>
          <span className={styles.period}>{period}</span>
        </div>
        {chip && <span className={styles.chip}>{chip}</span>}
        {description && <p className={styles.description}>{description}</p>}
      </GlassCard>
    </motion.li>
  );
}
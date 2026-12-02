import { motion } from "framer-motion";
import { container, item } from "../../utils/motion";
import styles from "./SectionHeading.module.css";

export default function SectionHeading({ eyebrow, title, highlight, subtitle, align = "left" }) {
  return (
    <motion.div
      className={`${styles.heading} ${align === "center" ? styles.center : ""}`}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
    >
      {eyebrow && (
        <motion.p variants={item} className={styles.eyebrow}>
          {eyebrow}
        </motion.p>
      )}
      <motion.h2 variants={item} className={styles.title}>
        {title} {highlight && <span className="gradient-text">{highlight}</span>}
      </motion.h2>
      {subtitle && (
        <motion.p variants={item} className={styles.subtitle}>
          {subtitle}
        </motion.p>
      )}
      <motion.span variants={item} className={styles.bar} aria-hidden="true" />
    </motion.div>
  );
}
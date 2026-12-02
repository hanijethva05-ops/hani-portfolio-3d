import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";

import { item } from "../../utils/motion";
import styles from "./SocialLink.module.css";

export default function SocialLink({ icon: Icon, label, value, href, external = true }) {
  const newTab = external ? { target: "_blank", rel: "noopener noreferrer" } : {};

  return (
    <motion.a
      variants={item}
      className={`glass glass--interactive ${styles.link}`}
      href={href}
      aria-label={external ? `${label}: ${value} (opens in a new tab)` : `${label}: ${value}`}
      {...newTab}
    >
      <span className={styles.iconBox}>
        <Icon aria-hidden="true" />
      </span>
      <span className={styles.text}>
        <span className={styles.label}>{label}</span>
        <span className={styles.value}>{value}</span>
      </span>
      <FiArrowUpRight className={styles.arrow} aria-hidden="true" />
    </motion.a>
  );
}
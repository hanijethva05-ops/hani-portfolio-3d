import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import styles from "./RotatingText.module.css";

export default function RotatingText({ words, interval = 2200 }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (words.length < 2) return undefined;
    const timer = setInterval(() => setIndex((current) => (current + 1) % words.length), interval);
    return () => clearInterval(timer);
  }, [words.length, interval]);

  return (
    <span className={styles.wrap} aria-live="polite">
      <AnimatePresence mode="wait">
        <motion.span
          key={words[index]}
          className={`${styles.word} gradient-text`}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -14 }}
          transition={{ duration: 0.35 }}
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
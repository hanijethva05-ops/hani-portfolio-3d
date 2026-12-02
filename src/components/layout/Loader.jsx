import { useEffect } from "react";
import { motion } from "framer-motion";
import styles from "./Loader.module.css";

export default function Loader({ onDone, minTime = 1400 }) {
  // Stops the page from scrolling while the loader is showing
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  // Tells the app when the loader is finished
  useEffect(() => {
    const timer = setTimeout(onDone, minTime);
    return () => clearTimeout(timer);
  }, [onDone, minTime]);

  return (
    <motion.div
      className={styles.loader}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.6 } }}
      role="status"
      aria-live="polite"
    >
      <div className={styles.inner}>
        <div className={styles.ring}>
          <span className={`${styles.initials} gradient-text`}>HJ</span>
        </div>
        <p className={styles.text}>Loading portfolio</p>
        <div className={styles.track}>
          <motion.div
            className={styles.fill}
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: minTime / 1000, ease: "easeInOut" }}
          />
        </div>
      </div>
    </motion.div>
  );
}
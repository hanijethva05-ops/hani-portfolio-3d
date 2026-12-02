import { motion } from "framer-motion";
import { FiBarChart2, FiCalendar, FiUsers } from "react-icons/fi";

import { workshop } from "../../data/workshop";
import { item } from "../../utils/motion";
import GlassCard from "../ui/GlassCard";
import SectionHeading from "../ui/SectionHeading";
import styles from "./Workshop.module.css";

export default function Workshop() {
  return (
    <section id="workshop" className="section container">
      <SectionHeading eyebrow="Additional learning" title="Data Analytics" highlight="Workshop" />

      <motion.div
        variants={item}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <GlassCard className={styles.card}>
          <span className={styles.iconBox}>
            <FiBarChart2 aria-hidden="true" />
          </span>

          <div className={styles.content}>
            <h3 className={styles.title}>{workshop.title}</h3>

            <ul className={styles.details}>
              <li className={styles.row}>
                <FiCalendar aria-hidden="true" />
                <span>
                  <span className={styles.label}>Dates</span>
                  <span className={styles.value}>{workshop.dates}</span>
                </span>
              </li>
              <li className={styles.row}>
                <FiUsers aria-hidden="true" />
                <span>
                  <span className={styles.label}>Organized by</span>
                  <span className={styles.value}>{workshop.organizer}</span>
                </span>
              </li>
            </ul>
          </div>
        </GlassCard>
      </motion.div>
    </section>
  );
}
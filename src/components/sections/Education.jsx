import { motion } from "framer-motion";

import { education } from "../../data/education";
import { container } from "../../utils/motion";
import SectionHeading from "../ui/SectionHeading";
import TimelineItem from "../ui/TimelineItem";
import styles from "./Education.module.css";

export default function Education() {
  return (
    <section id="education" className="section container">
      <SectionHeading eyebrow="My background" title="My" highlight="Education" />

      <motion.ul
        className={styles.list}
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
      >
        {education.map((entry) => (
          <TimelineItem
            key={entry.id}
            title={entry.title}
            subtitle={entry.institution}
            period={entry.period}
            chip={entry.detail}
          />
        ))}
      </motion.ul>
    </section>
  );
}
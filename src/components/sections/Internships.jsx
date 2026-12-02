import { motion } from "framer-motion";

import { internships } from "../../data/internships";
import { container } from "../../utils/motion";
import SectionHeading from "../ui/SectionHeading";
import TimelineItem from "../ui/TimelineItem";
import styles from "./Internships.module.css";

export default function Internships() {
  return (
    <section id="internships" className="section container">
      <SectionHeading eyebrow="Hands-on learning" title="Internship" highlight="Experience" />

      <motion.ul
        className={styles.list}
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        {internships.map((entry) => (
          <TimelineItem
            key={entry.id}
            title={entry.title}
            subtitle={entry.company}
            period={entry.period}
            description={entry.description}
          />
        ))}
      </motion.ul>
    </section>
  );
}
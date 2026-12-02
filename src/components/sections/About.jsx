import { motion } from "framer-motion";
import { FiBookOpen, FiDatabase, FiMapPin } from "react-icons/fi";

import { profile } from "../../data/profile";
import { container, item } from "../../utils/motion";
import GlassCard from "../ui/GlassCard";
import SectionHeading from "../ui/SectionHeading";
import styles from "./About.module.css";

const initials = profile.name
  .split(" ")
  .map((word) => word[0])
  .join("");

export default function About() {
  const facts = [
    { icon: FiMapPin, label: "Based in", value: profile.location },
    { icon: FiDatabase, label: "Works with", value: profile.heroSkills.join(" · ") },
    { icon: FiBookOpen, label: "Currently learning", value: profile.learning },
  ];

  return (
    <section id="about" className="section container">
      <SectionHeading eyebrow="Get to know me" title="About" highlight="Me" />

      <motion.div
        className={styles.grid}
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className={styles.paragraphs}>
          {profile.about.map((paragraph, index) => (
            <motion.p
              key={index}
              variants={item}
              className={index === 0 ? styles.lead : undefined}
            >
              {paragraph}
            </motion.p>
          ))}
        </div>

        <motion.div variants={item}>
          <GlassCard className={styles.card}>
            <div className={styles.top}>
              <div className={styles.avatar} aria-hidden="true">
                {initials}
              </div>
              <div>
                <h3 className={styles.name}>{profile.name}</h3>
                <p className={styles.role}>{profile.role}</p>
              </div>
            </div>

            <ul className={styles.facts}>
              {facts.map(({ icon: Icon, label, value }) => (
                <li key={label} className={styles.fact}>
                  <span className={styles.factIcon}>
                    <Icon aria-hidden="true" />
                  </span>
                  <span>
                    <span className={styles.factLabel}>{label}</span>
                    <span className={styles.factValue}>{value}</span>
                  </span>
                </li>
              ))}
            </ul>
          </GlassCard>
        </motion.div>
      </motion.div>
    </section>
  );
}
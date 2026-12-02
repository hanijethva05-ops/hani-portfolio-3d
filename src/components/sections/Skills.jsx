import { motion } from "framer-motion";

import { skillGroups } from "../../data/skills";
import { container } from "../../utils/motion";
import GlassCard from "../ui/GlassCard";
import SectionHeading from "../ui/SectionHeading";
import SkillCard from "../ui/SkillCard";
import styles from "./Skills.module.css";

function SkillGroup({ group }) {
  return (
    <GlassCard className={styles.group}>
      <h3 className={styles.groupTitle}>{group.title}</h3>
      <motion.ul
        className={styles.grid}
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
      >
        {group.skills.map((skill) => (
          <li key={skill.name}>
            <SkillCard skill={skill} />
          </li>
        ))}
      </motion.ul>
    </GlassCard>
  );
}

export default function Skills() {
  const [primary, ...others] = skillGroups;

  return (
    <section id="skills" className="section container">
      <SectionHeading
        eyebrow="What I work with"
        title="Technical"
        highlight="Skills"
        subtitle="The tools I use to explore data, build projects and keep learning."
      />

      <div className={styles.groups}>
        <SkillGroup group={primary} />
        <div className={styles.secondary}>
          {others.map((group) => (
            <SkillGroup key={group.id} group={group} />
          ))}
        </div>
      </div>
    </section>
  );
}
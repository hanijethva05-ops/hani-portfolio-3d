import { item } from "../../utils/motion";
import { getSkillIcon } from "../../utils/skillIcons";
import TiltCard from "./TiltCard";
import styles from "./SkillCard.module.css";

export default function SkillCard({ skill }) {
  const Icon = getSkillIcon(skill.icon);
  const learning = skill.status === "Learning";

  return (
    <TiltCard className={`${styles.card} ${learning ? styles.learning : ""}`} variants={item}>
      <span className={styles.iconBox}>
        <Icon aria-hidden="true" />
      </span>
      <span className={styles.name}>{skill.name}</span>
      {skill.status && (
        <span className={styles.badge}>
          <span className={styles.pulse} aria-hidden="true" />
          {skill.status}
        </span>
      )}
    </TiltCard>
  );
}
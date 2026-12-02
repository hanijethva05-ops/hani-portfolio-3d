import { FiExternalLink, FiGithub } from "react-icons/fi";

import { item } from "../../utils/motion";
import TiltCard from "./TiltCard";
import styles from "./ProjectCard.module.css";

export default function ProjectCard({ project, featured = false }) {
  // The big word on the cover, for example "NovaMart"
  const shortName = project.title.split(" ")[0];
  const imageSrc = project.image ? `${import.meta.env.BASE_URL}${project.image}` : null;

  return (
    <TiltCard
      className={`glass ${styles.card} ${featured ? styles.featured : ""}`}
      maxTilt={4}
      variants={item}
    >
      <div className={styles.cover}>
        {imageSrc ? (
          <img src={imageSrc} alt={`Screenshot of ${project.title}`} loading="lazy" />
        ) : (
          <div className={styles.coverArt}>
            <span className={`${styles.coverName} gradient-text`}>{shortName}</span>
            <span className={styles.coverNote}>Screenshot coming soon</span>
          </div>
        )}
        {project.status && (
          <span className={styles.status}>
            <span className={styles.pulse} aria-hidden="true" />
            {project.status}
          </span>
        )}
      </div>

      <div className={styles.body}>
        <h3 className={styles.title}>{project.title}</h3>

        {project.tools.length > 0 && (
          <ul className={styles.tools} aria-label="Tools used">
            {project.tools.map((tool) => (
              <li key={tool} className={styles.tool}>
                {tool}
              </li>
            ))}
          </ul>
        )}

        {project.stats.length > 0 && (
          <dl className={styles.stats}>
            {project.stats.map((stat) => (
              <div key={stat.label} className={styles.stat}>
                <dd className={styles.statValue}>{stat.value}</dd>
                <dt className={styles.statLabel}>{stat.label}</dt>
              </div>
            ))}
          </dl>
        )}

        {project.highlights.length > 0 && (
          <ul className={styles.highlights}>
            {project.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        )}

        {project.links.length > 0 && (
          <div className={styles.links}>
            {project.links.map((link) => {
              const Icon = link.label === "GitHub" ? FiGithub : FiExternalLink;
              return (
                <a
                  key={link.url}
                  className={styles.link}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${link.label} for ${project.title} (opens in a new tab)`}
                >
                  <Icon aria-hidden="true" />
                  {link.label}
                </a>
              );
            })}
          </div>
        )}
      </div>
    </TiltCard>
  );
}
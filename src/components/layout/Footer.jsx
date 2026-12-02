import { FiArrowUp, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";

import { profile } from "../../data/profile";
import { scrollToSection } from "../../hooks/useSmoothScroll";
import styles from "./Footer.module.css";

export default function Footer() {
  const { email, linkedin, github } = profile.contact;

  const socials = [
    { label: "Email", href: `mailto:${email}`, icon: FiMail, external: false },
    { label: "LinkedIn", href: linkedin, icon: FiLinkedin, external: true },
    { label: "GitHub", href: github, icon: FiGithub, external: true },
  ];

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.info}>
          <p className={styles.name}>{profile.name}</p>
          <p className={styles.role}>{profile.role}</p>
          <p className={styles.copy}>
            © {new Date().getFullYear()} {profile.name}. Built with React, Three.js and Framer Motion.
          </p>
        </div>

        <div className={styles.actions}>
          <ul className={styles.socials}>
            {socials.map(({ label, href, icon: Icon, external }) => (
              <li key={label}>
                <a
                  className={styles.social}
                  href={href}
                  aria-label={external ? `${label} (opens in a new tab)` : label}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  <Icon aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>

          <button type="button" className={styles.top} onClick={() => scrollToSection("home")}>
            Back to top
            <FiArrowUp aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
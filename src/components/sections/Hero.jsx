import { Suspense, lazy, useState } from "react";
import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";

import { profile } from "../../data/profile";
import { scrollToSection } from "../../hooks/useSmoothScroll";
import { container, item } from "../../utils/motion";
import { isWebGLAvailable } from "../../utils/webgl";

import SceneBoundary from "../canvas/SceneBoundary";
import GlowButton from "../ui/GlowButton";
import ResumeButton from "../ui/ResumeButton";
import RotatingText from "../ui/RotatingText";
import styles from "./Hero.module.css";
const ComputerScene = lazy(() => import("../canvas/ComputerScene"));

export default function Hero({ ready = true }) {
  const [webgl] = useState(isWebGLAvailable);

  const fallback = (
    <div className={`glass ${styles.fallback}`}>
      <p>The interactive 3D view is not available on this device or browser.</p>
    </div>
  );

  const goToProjects = (event) => {
    event.preventDefault();
    scrollToSection("projects");
  };

  return (
    <section id="home" className={styles.hero}>
      <div className={`container ${styles.grid}`}>
        <motion.div
          className={styles.text}
          variants={container}
          initial="hidden"
          animate={ready ? "visible" : "hidden"}
        >
          <motion.p variants={item} className={styles.eyebrow}>
            <span className={styles.dot} aria-hidden="true" />
            Welcome to my portfolio
          </motion.p>

          <motion.h1 variants={item} className={styles.title}>
            Hi, I'm <span className="gradient-text">{profile.name}</span>
          </motion.h1>

          <motion.p variants={item} className={styles.role}>
            {profile.role}
          </motion.p>

          <motion.p variants={item} className={styles.skillsLine}>
            Working with <RotatingText words={profile.heroSkills} />
          </motion.p>

          <motion.p variants={item} className={styles.intro}>
            {profile.intro}
          </motion.p>

          <motion.p variants={item} className={styles.chip}>
            <span className={styles.pulse} aria-hidden="true" />
            Currently learning {profile.learning}
          </motion.p>

          <motion.div variants={item} className={styles.actions}>
            <GlowButton variant="primary" href="#projects" onClick={goToProjects}>
              View Projects
              <FiArrowRight aria-hidden="true" />
            </GlowButton>
            <ResumeButton variant="ghost" />
          </motion.div>
        </motion.div>

        <motion.div
          className={styles.visual}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          {webgl ? (
            <SceneBoundary fallback={fallback}>
              <Suspense fallback={null}>
  <ComputerScene />
</Suspense>
            </SceneBoundary>
          ) : (
            fallback
          )}
          <p className={styles.hint}>Drag to rotate</p>
        </motion.div>
      </div>

      <button
        type="button"
        className={styles.scrollCue}
        onClick={() => scrollToSection("about")}
        aria-label="Scroll down to the About section"
      >
        <span className={styles.mouse}>
          <span className={styles.wheel} />
        </span>
      </button>
    </section>
  );
}
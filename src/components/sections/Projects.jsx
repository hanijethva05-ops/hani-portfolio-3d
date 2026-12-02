import { motion } from "framer-motion";

import { projects } from "../../data/projects";
import { container } from "../../utils/motion";
import ProjectCard from "../ui/ProjectCard";
import SectionHeading from "../ui/SectionHeading";
import styles from "./Projects.module.css";

export default function Projects() {
  return (
    <section id="projects" className="section container">
      <SectionHeading
        eyebrow="What I've built"
        title="My"
        highlight="Projects"
        subtitle="Projects I have worked on, with links where available."
      />

      <motion.ul
        className={styles.grid}
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        {projects.map((project, index) => (
          <li key={project.id} className={index === 0 ? styles.wide : undefined}>
            <ProjectCard project={project} featured={index === 0} />
          </li>
        ))}
      </motion.ul>
    </section>
  );
}
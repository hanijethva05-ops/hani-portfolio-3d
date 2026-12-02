import { Suspense, lazy, useState } from "react";
import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail, FiMapPin } from "react-icons/fi";

import { profile } from "../../data/profile";
import { container, item } from "../../utils/motion";
import { isWebGLAvailable } from "../../utils/webgl";

import SceneBoundary from "../canvas/SceneBoundary";
import ResumeButton from "../ui/ResumeButton";
import SectionHeading from "../ui/SectionHeading";
import SocialLink from "../ui/SocialLink";
import styles from "./Contact.module.css";
const EarthScene = lazy(() => import("../canvas/EarthScene"));

// Shows the address without "https://" and the trailing "/"
const tidy = (url) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

export default function Contact() {
  const [webgl] = useState(isWebGLAvailable);
  const { email, linkedin, github } = profile.contact;

  return (
    <section id="contact" className="section container">
      <SectionHeading
        eyebrow="Contact"
        title="Get In"
        highlight="Touch"
        subtitle="I'm looking for a Data Analyst internship or an entry-level Data Analyst role. Feel free to reach out."
      />

      <div className={styles.grid}>
        <motion.div
          className={styles.links}
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <SocialLink icon={FiMail} label="Email" value={email} href={`mailto:${email}`} external={false} />
          <SocialLink icon={FiLinkedin} label="LinkedIn" value={tidy(linkedin)} href={linkedin} />
          <SocialLink icon={FiGithub} label="GitHub" value={tidy(github)} href={github} />

          <motion.p variants={item} className={styles.location}>
            <FiMapPin aria-hidden="true" />
            {profile.location}
          </motion.p>

          <motion.div variants={item} className={styles.resume}>
            <ResumeButton variant="primary" />
          </motion.div>
        </motion.div>

        {webgl && (
          <div className={styles.globe}>
            <SceneBoundary fallback={null}>
             <Suspense fallback={null}>
  <EarthScene />
</Suspense>
            </SceneBoundary>
          </div>
        )}
      </div>
    </section>
  );
}
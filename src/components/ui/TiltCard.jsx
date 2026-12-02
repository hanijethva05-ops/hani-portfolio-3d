import { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

import { useMediaQuery } from "../../hooks/useMediaQuery";
import styles from "./TiltCard.module.css";

export default function TiltCard({ children, className = "", maxTilt = 8, ...rest }) {
  const ref = useRef(null);
  const touch = useMediaQuery("(hover: none), (pointer: coarse)");
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const disabled = touch || reduceMotion;

  // Where the mouse is inside the card: 0 to 1 across, 0 to 1 down
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const smoothX = useSpring(x, { stiffness: 220, damping: 22 });
  const smoothY = useSpring(y, { stiffness: 220, damping: 22 });

  const rotateY = useTransform(smoothX, [0, 1], [-maxTilt, maxTilt]);
  const rotateX = useTransform(smoothY, [0, 1], [maxTilt, -maxTilt]);
  const glowX = useTransform(smoothX, [0, 1], ["0%", "100%"]);
  const glowY = useTransform(smoothY, [0, 1], ["0%", "100%"]);
  const glow = useMotionTemplate`radial-gradient(220px circle at ${glowX} ${glowY}, rgba(34, 211, 238, 0.2), transparent 70%)`;

  const handleMove = (event) => {
    if (disabled || event.pointerType !== "mouse" || !ref.current) return;
    const box = ref.current.getBoundingClientRect();
    x.set((event.clientX - box.left) / box.width);
    y.set((event.clientY - box.top) / box.height);
  };

  const handleLeave = () => {
    x.set(0.5);
    y.set(0.5);
  };

  return (
    <motion.div
      ref={ref}
      className={`${styles.card} ${className}`}
      style={disabled ? undefined : { rotateX, rotateY, transformPerspective: 900 }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      {...rest}
    >
      {!disabled && <motion.span className={styles.glow} style={{ background: glow }} aria-hidden="true" />}
      {children}
    </motion.div>
  );
}
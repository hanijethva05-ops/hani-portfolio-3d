import { useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Float, OrbitControls } from "@react-three/drei";

import { useInView } from "../../hooks/useInView";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import Earth from "./Earth";
import StarField from "./StarField";
import styles from "./EarthScene.module.css";

export default function EarthScene() {
  const wrapperRef = useRef(null);
  // Starts as "not visible" and only counts once you scroll near it
  const inView = useInView(wrapperRef, "200px", false);
  const [mounted, setMounted] = useState(false);

  const smallScreen = useMediaQuery("(max-width: 768px)");
  const touch = useMediaQuery("(hover: none), (pointer: coarse)");
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  const lowPower = smallScreen || touch;
  const interactive = !touch;

  // The 3D scene is only created the first time you get close to it
  useEffect(() => {
    if (inView) setMounted(true);
  }, [inView]);

  return (
    <div ref={wrapperRef} className={styles.wrapper}>
      {mounted && (
        <Canvas
          frameloop={inView ? "always" : "never"}
          dpr={lowPower ? [1, 1.5] : [1, 2]}
          camera={{ position: [0, 0, 5.2], fov: 40 }}
          gl={{
            antialias: !lowPower,
            powerPreference: lowPower ? "low-power" : "high-performance",
          }}
        >
          <ambientLight intensity={0.7} />
          <directionalLight position={[3, 3, 5]} intensity={1.1} />
          <pointLight position={[-3, 1, 3]} intensity={25} color="#22d3ee" />
          <pointLight position={[3, -2, 3]} intensity={22} color="#ec4899" />

          <Float
            speed={1.2}
            rotationIntensity={reduceMotion ? 0 : 0.1}
            floatIntensity={reduceMotion ? 0 : 0.35}
          >
            <Earth lowPower={lowPower} paused={reduceMotion} />
          </Float>

          <StarField lowPower={lowPower} />

          {interactive && (
            <OrbitControls
              enablePan={false}
              enableZoom={false}
              enableDamping
              dampingFactor={0.08}
              rotateSpeed={0.6}
            />
          )}
        </Canvas>
      )}
    </div>
  );
}
import { useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, OrbitControls } from "@react-three/drei";

import { useInView } from "../../hooks/useInView";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import Computer from "./Computer";
import Earth from "./Earth";
import StarField from "./StarField";
import styles from "./ComputerScene.module.css";

function Scene({ lowPower, interactive, reduceMotion }) {
  const width = useThree((state) => state.size.width);
  const narrow = width < 520;
  const swayRef = useRef(null);

  // Touch devices: gentle automatic sway (no dragging, so scrolling still works)
  useFrame((state) => {
    if (interactive || reduceMotion || !swayRef.current) return;
    swayRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.45) * 0.28;
  });

  // Globe position: [left/right, up/down, forward/back]
  const earthPosition = narrow ? [1.55, 1.5, -1.2] : [2.4, 1.9, -1.2];
  const earthScale = narrow ? 0.62 : 0.85;

  return (
    <>
      {/* Lights */}
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 4, 5]} intensity={1.2} />
      <pointLight position={[-4, 1, 3]} intensity={30} color="#22d3ee" />
      <pointLight position={[4, -1, 3]} intensity={25} color="#ec4899" />
      <pointLight position={[0, 3, -4]} intensity={25} color="#8b5cf6" />

      <group position={narrow ? [-0.35, -0.35, 0] : [-0.55, -0.45, 0]} scale={narrow ? 0.82 : 1}>
        <group ref={swayRef}>
          <Float
            speed={1.4}
            rotationIntensity={reduceMotion ? 0 : 0.12}
            floatIntensity={reduceMotion ? 0 : 0.45}
          >
            <Computer lowPower={lowPower} />
          </Float>
          <Earth
            position={earthPosition}
            scale={earthScale}
            lowPower={lowPower}
            paused={reduceMotion}
          />
        </group>
      </group>

      <StarField lowPower={lowPower} />

      {/* Drag to rotate, with limits so the screen always stays visible */}
      {interactive && (
        <OrbitControls
          enablePan={false}
          enableZoom={false}
          enableDamping
          dampingFactor={0.08}
          rotateSpeed={0.6}
          minPolarAngle={Math.PI / 2.6}
          maxPolarAngle={Math.PI / 1.85}
          minAzimuthAngle={-0.9}
          maxAzimuthAngle={0.9}
        />
      )}
    </>
  );
}

export default function ComputerScene() {
  const wrapperRef = useRef(null);
  const inView = useInView(wrapperRef);

  const smallScreen = useMediaQuery("(max-width: 768px)");
  const touch = useMediaQuery("(hover: none), (pointer: coarse)");
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  const lowPower = smallScreen || touch;
  const interactive = !touch;

  return (
    <div ref={wrapperRef} className={styles.wrapper}>
      <Canvas
        frameloop={inView ? "always" : "never"}
        dpr={lowPower ? [1, 1.5] : [1, 2]}
        camera={{ position: [0, 0.4, 9.4], fov: 40 }}
        gl={{
          antialias: !lowPower,
          powerPreference: lowPower ? "low-power" : "high-performance",
        }}
      >
        <Scene lowPower={lowPower} interactive={interactive} reduceMotion={reduceMotion} />
      </Canvas>
    </div>
  );
}
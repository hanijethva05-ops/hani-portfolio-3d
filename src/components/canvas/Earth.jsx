import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import * as THREE from "three";

// Glowing "data nodes" placed by latitude and longitude
const NODES = [
  [28.6, 77.2],
  [19.1, 72.9],
  [51.5, -0.1],
  [40.7, -74.0],
  [1.35, 103.8],
  [35.7, 139.7],
  [-33.9, 151.2],
  [-23.5, -46.6],
];

// Which nodes are connected by an arc
const LINKS = [
  [1, 2],
  [1, 4],
  [3, 2],
  [4, 5],
  [0, 3],
  [6, 4],
];

function toVector(lat, lon, radius = 1) {
  const phi = THREE.MathUtils.degToRad(90 - lat);
  const theta = THREE.MathUtils.degToRad(lon + 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

// A simple wavy pattern that gives continent-like clumps of dots
function landValue(x, y, z) {
  return (
    Math.sin(x * 3.3 + 1.2) * Math.cos(y * 2.9 - 0.6) +
    0.6 * Math.sin(z * 4.1 + x * 2.2) +
    0.4 * Math.cos(y * 6.3 + z * 3.7) +
    0.25 * Math.sin(x * 7.1 + y * 5.3 + z * 6.2)
  );
}

function buildLandPositions(samples) {
  const golden = Math.PI * (3 - Math.sqrt(5));
  const kept = [];
  for (let i = 0; i < samples; i += 1) {
    const y = 1 - (i / (samples - 1)) * 2;
    const ring = Math.sqrt(1 - y * y);
    const angle = golden * i;
    const x = Math.cos(angle) * ring;
    const z = Math.sin(angle) * ring;
    if (landValue(x, y, z) > 0.35) kept.push(x, y, z);
  }
  return new Float32Array(kept);
}

export default function Earth({ lowPower = false, paused = false, ...props }) {
  const spinRef = useRef(null);
  const satelliteRef = useRef(null);

  const dotsGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute(
      "position",
      new THREE.BufferAttribute(buildLandPositions(lowPower ? 2200 : 4200), 3)
    );
    return geometry;
  }, [lowPower]);

  useEffect(() => () => dotsGeometry.dispose(), [dotsGeometry]);

  const nodePositions = useMemo(() => NODES.map(([lat, lon]) => toVector(lat, lon, 1.01)), []);

  const arcs = useMemo(() => {
    const links = lowPower ? LINKS.slice(0, 3) : LINKS;
    return links.map(([a, b]) => {
      const start = toVector(NODES[a][0], NODES[a][1], 1.005);
      const end = toVector(NODES[b][0], NODES[b][1], 1.005);
      const middle = start
        .clone()
        .add(end)
        .normalize()
        .multiplyScalar(1 + start.distanceTo(end) * 0.3);
      return new THREE.QuadraticBezierCurve3(start, middle, end).getPoints(28);
    });
  }, [lowPower]);

  useFrame((state, delta) => {
    if (paused) return;
    if (spinRef.current) spinRef.current.rotation.y += delta * 0.2;
    if (satelliteRef.current) {
      const angle = state.clock.elapsedTime * 0.7;
      satelliteRef.current.position.set(Math.cos(angle) * 1.5, Math.sin(angle) * 1.5, 0);
    }
  });

  const segments = lowPower ? 32 : 48;

  return (
    <group {...props}>
      {/* The globe, tilted a little like the real Earth */}
      <group rotation={[0.25, 0, 0.35]}>
        <group ref={spinRef}>
          {/* Dark core */}
          <mesh>
            <sphereGeometry args={[0.985, segments, segments]} />
            <meshStandardMaterial color="#0a1128" emissive="#101c3f" emissiveIntensity={0.7} roughness={0.9} />
          </mesh>

          {/* Faint grid lines */}
          <mesh>
            <sphereGeometry args={[1.003, 24, 16]} />
            <meshBasicMaterial color="#8b5cf6" wireframe transparent opacity={0.12} />
          </mesh>

          {/* Glowing dots */}
          <points geometry={dotsGeometry}>
            <pointsMaterial size={0.02} color="#22d3ee" transparent opacity={0.9} sizeAttenuation depthWrite={false} />
          </points>

          {/* Data nodes */}
          {nodePositions.map((position, i) => (
            <mesh key={i} position={position}>
              <sphereGeometry args={[0.024, 10, 10]} />
              <meshBasicMaterial color="#ec4899" />
            </mesh>
          ))}

          {/* Connection arcs */}
          {arcs.map((points, i) => (
            <Line key={i} points={points} color="#ec4899" lineWidth={1.3} transparent opacity={0.8} />
          ))}
        </group>

        {/* Soft glow around the globe */}
        <mesh scale={1.12}>
          <sphereGeometry args={[1, segments, segments]} />
          <meshBasicMaterial
            color="#22d3ee"
            transparent
            opacity={0.08}
            side={THREE.BackSide}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      </group>

      {/* Orbit ring with a small satellite */}
      <group rotation={[1.2, 0.3, 0]}>
        <mesh>
          <torusGeometry args={[1.5, 0.004, 8, lowPower ? 64 : 128]} />
          <meshBasicMaterial color="#22d3ee" transparent opacity={0.45} />
        </mesh>
        <mesh ref={satelliteRef}>
          <sphereGeometry args={[0.045, 12, 12]} />
          <meshBasicMaterial color="#ec4899" />
        </mesh>
      </group>
    </group>
  );
}
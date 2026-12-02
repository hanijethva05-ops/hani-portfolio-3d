import { RoundedBox } from "@react-three/drei";
import DashboardScreen from "./DashboardScreen";

const BODY = "#0d1530";
const METAL = "#16224a";

export default function Computer({ lowPower = false }) {
  const smooth = lowPower ? 2 : 4;

  return (
    <group>
      {/* Monitor body */}
      <RoundedBox args={[3.4, 2.2, 0.14]} radius={0.07} smoothness={smooth} position={[0, 0.55, 0]}>
        <meshStandardMaterial color={BODY} metalness={0.7} roughness={0.35} />
      </RoundedBox>

      {/* The animated dashboard on the screen */}
      <DashboardScreen position={[0, 0.55, 0.075]} lowPower={lowPower} />

      {/* Tiny camera light at the top of the monitor */}
      <mesh position={[0, 1.585, 0.075]}>
        <sphereGeometry args={[0.02, 12, 12]} />
        <meshBasicMaterial color="#22d3ee" />
      </mesh>

      {/* Stand */}
      <mesh position={[0, -0.9, -0.12]}>
        <boxGeometry args={[0.32, 0.7, 0.14]} />
        <meshStandardMaterial color={METAL} metalness={0.8} roughness={0.3} />
      </mesh>
      <RoundedBox args={[1.5, 0.08, 0.85]} radius={0.03} smoothness={smooth} position={[0, -1.29, -0.05]}>
        <meshStandardMaterial color={METAL} metalness={0.8} roughness={0.3} />
      </RoundedBox>

      {/* Desk (made smaller so it fits inside the 3D area) */}
      <RoundedBox args={[4.2, 0.14, 2.6]} radius={0.05} smoothness={smooth} position={[0, -1.4, 0.8]}>
        <meshStandardMaterial color="#0a1128" metalness={0.6} roughness={0.45} />
      </RoundedBox>

      {/* Glowing ring around the desk */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.52, 0.8]}>
        <ringGeometry args={[2.3, 2.38, lowPower ? 64 : 96]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.35} />
      </mesh>

      {/* Keyboard with glowing key rows */}
      <RoundedBox args={[2.5, 0.07, 0.78]} radius={0.03} smoothness={smooth} position={[0, -1.295, 1.45]}>
        <meshStandardMaterial color={BODY} metalness={0.6} roughness={0.4} />
      </RoundedBox>
      {[1.2, 1.38, 1.56, 1.72].map((z) => (
        <mesh key={z} position={[0, -1.255, z]}>
          <boxGeometry args={[2.2, 0.012, 0.08]} />
          <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={0.9} />
        </mesh>
      ))}

      {/* Mouse */}
      <RoundedBox args={[0.3, 0.07, 0.5]} radius={0.03} smoothness={smooth} position={[1.75, -1.295, 1.45]}>
        <meshStandardMaterial color={BODY} metalness={0.6} roughness={0.4} />
      </RoundedBox>
    </group>
  );
}
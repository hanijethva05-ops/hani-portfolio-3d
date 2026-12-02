import { Stars } from "@react-three/drei";

export default function StarField({ lowPower = false }) {
  return (
    <Stars
      radius={45}
      depth={30}
      count={lowPower ? 700 : 2000}
      factor={lowPower ? 3 : 4}
      saturation={0}
      fade
      speed={0.6}
    />
  );
}
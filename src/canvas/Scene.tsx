import { Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { EffectComposer, Bloom, ChromaticAberration, Vignette } from "@react-three/postprocessing";
import { ParticleField, type ParticleLayer } from "./ParticleField";
import { Organism } from "./Organism";
import type { Genome } from "../lib/genome";

const PARTICLE_LAYERS: ParticleLayer[] = [
  { count: 450, radius: 16, color: "#8fb4ff", opacityRange: [0.15, 0.45], sizeRange: [0.8, 1.8] },
  { count: 320, radius: 11, color: "#ffa64d", opacityRange: [0.2, 0.5], sizeRange: [1.2, 2.4] },
  { count: 280, radius: 8, color: "#9d7eff", opacityRange: [0.25, 0.6], sizeRange: [1.0, 2.2] },
  { count: 200, radius: 5, color: "#ff6b9d", opacityRange: [0.3, 0.7], sizeRange: [1.4, 2.8] },
];

interface SceneProps {
  genomes: Genome[];
  onHover?: (genome: Genome | null) => void;
}

function CameraRig() {
  useFrame((state) => {
    const { pointer, camera } = state;
    const targetX = pointer.x * 0.6;
    const targetY = pointer.y * 0.35;
    camera.position.x += (targetX - camera.position.x) * 0.03;
    camera.position.y += (targetY - camera.position.y) * 0.03;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export function Scene({ genomes, onHover }: SceneProps) {
  return (
    <Canvas
      camera={{ position: [0, 0, 10.5], fov: 50 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      dpr={[1, 1.8]}
    >
      <color attach="background" args={["#05070d"]} />
      <fog attach="fog" args={["#05070d", 6, 17]} />
      <ambientLight intensity={0.15} />
      <CameraRig />
      <Suspense fallback={null}>
        {PARTICLE_LAYERS.map((layer) => (
          <ParticleField key={`${layer.radius}-${layer.color}`} layer={layer} driftSpeed={0.004} />
        ))}
        {genomes.map((genome) => (
          <Organism key={genome.id} genome={genome} onHover={onHover} />
        ))}
      </Suspense>
      <EffectComposer multisampling={0}>
        <Bloom
          intensity={0.6}
          luminanceThreshold={0.35}
          luminanceSmoothing={0.3}
          mipmapBlur
          radius={0.45}
        />
        <ChromaticAberration offset={[0.0006, 0.0006]} />
        <Vignette eskil={false} offset={0.25} darkness={0.7} />
      </EffectComposer>
    </Canvas>
  );
}

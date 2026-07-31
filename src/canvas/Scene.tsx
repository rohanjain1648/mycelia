import { Suspense, useEffect, useRef } from "react";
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
  interactiveMode?: boolean;
}

function CameraRig({ interactiveMode }: { interactiveMode?: boolean }) {
  const scrollOffset = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollOffset.current = window.scrollY / maxScroll;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useFrame((state) => {
    const { pointer, camera } = state;
    const scrollFactor = interactiveMode ? 0 : scrollOffset.current;
    
    const targetX = pointer.x * 0.7 + Math.sin(scrollFactor * Math.PI * 2) * 0.8;
    const targetY = pointer.y * 0.4 - scrollFactor * 2.2;
    const targetZ = 10.5 - scrollFactor * 2.5;

    camera.position.x += (targetX - camera.position.x) * 0.035;
    camera.position.y += (targetY - camera.position.y) * 0.035;
    camera.position.z += (targetZ - camera.position.z) * 0.035;
    camera.lookAt(0, -scrollFactor * 0.5, 0);
  });

  return null;
}

export function Scene({ genomes, onHover, interactiveMode = false }: SceneProps) {
  return (
    <Canvas
      camera={{ position: [0, 0, 10.5], fov: 50 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      dpr={[1, 1.8]}
    >
      <color attach="background" args={["#04060a"]} />
      <fog attach="fog" args={["#04060a", 6, 18]} />
      <ambientLight intensity={0.2} />
      <CameraRig interactiveMode={interactiveMode} />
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
          intensity={0.65}
          luminanceThreshold={0.3}
          luminanceSmoothing={0.3}
          mipmapBlur
          radius={0.45}
        />
        <ChromaticAberration offset={[0.0007, 0.0007]} />
        <Vignette eskil={false} offset={0.25} darkness={0.7} />
      </EffectComposer>
    </Canvas>
  );
}

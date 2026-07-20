import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { useCursor } from "@react-three/drei";
import * as THREE from "three";
import type { Genome } from "../lib/genome";
import { buildOrganismGeometry } from "../lib/branching";
import { boostSeed } from "../lib/api";
import {
  organismVertexShader,
  organismFragmentShader,
  nodeVertexShader,
  nodeFragmentShader,
} from "./organismShaders";

interface OrganismProps {
  genome: Genome;
  onHover?: (genome: Genome | null) => void;
}

const nodeGeometry = new THREE.IcosahedronGeometry(1, 1);
const dummy = new THREE.Object3D();
const BOOST_HOVER_MS = 1600;

function easeOutBack(x: number): number {
  const c1 = 1.7;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
}

export function Organism({ genome, onHover }: OrganismProps) {
  const groupRef = useRef<THREE.Group>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const instancedRef = useRef<THREE.InstancedMesh>(null);
  const [hovered, setHovered] = useState(false);
  const bornAt = useRef<number | null>(null);
  const boostTimer = useRef<number | null>(null);
  const leaveTimer = useRef<number | null>(null);
  const isHoveringRef = useRef(false);
  const boostPulse = useRef(0);
  useCursor(hovered);

  const { geometry, tips } = useMemo(() => buildOrganismGeometry(genome), [genome]);

  const color = useMemo(
    () => new THREE.Color().setHSL(genome.hue / 360, 0.55, 0.42),
    [genome.hue]
  );
  const glowColor = useMemo(
    () => new THREE.Color().setHSL(genome.hue / 360, 0.85, 0.68),
    [genome.hue]
  );

  const strengthMultiplier = useMemo(() => {
    const normalized = Math.min(1, Math.max(0, ((genome.strength ?? 1) - 1) / 5));
    return 0.75 + normalized * 0.35;
  }, [genome.strength]);

  const uniforms = useMemo(
    () => ({
      uColor: { value: color },
      uGlowColor: { value: glowColor },
      uTime: { value: 0 },
      uPulseSpeed: { value: 0.35 + genome.energy * 0.45 },
      uOpacity: { value: 0 },
      uStrength: { value: strengthMultiplier },
      uBoost: { value: 0 },
    }),
    [color, glowColor, genome.energy, strengthMultiplier]
  );

  const nodeUniforms = useMemo(
    () => ({ uColor: { value: glowColor }, uOpacity: { value: 0 } }),
    [glowColor]
  );

  useLayoutEffect(() => {
    if (!instancedRef.current) return;
    tips.forEach((tip, i) => {
      dummy.position.copy(tip);
      dummy.scale.setScalar(0.055 * genome.scale);
      dummy.updateMatrix();
      instancedRef.current!.setMatrixAt(i, dummy.matrix);
    });
    instancedRef.current.instanceMatrix.needsUpdate = true;
  }, [tips, genome.scale]);

  useFrame((state, delta) => {
    const elapsed = state.clock.elapsedTime;
    if (bornAt.current === null) bornAt.current = elapsed;
    const growProgress = THREE.MathUtils.clamp((elapsed - bornAt.current) / 1.4, 0, 1);
    const eased = easeOutBack(growProgress);
    const breathe = 1 + Math.sin(elapsed * 0.6 + genome.hue) * 0.015;
    const hoverMult = THREE.MathUtils.damp(
      groupRef.current?.userData.hoverMult ?? 1,
      hovered ? 1.08 : 1,
      4,
      delta
    );
    if (groupRef.current) {
      groupRef.current.userData.hoverMult = hoverMult;
      groupRef.current.scale.setScalar(eased * breathe * hoverMult);
    }
    boostPulse.current = THREE.MathUtils.damp(boostPulse.current, 0, 1.1, delta);
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = elapsed;
      materialRef.current.uniforms.uOpacity.value = Math.min(1, growProgress * 1.6);
      materialRef.current.uniforms.uBoost.value = boostPulse.current;
    }
    if (instancedRef.current) {
      const mat = instancedRef.current.material as THREE.ShaderMaterial;
      mat.uniforms.uOpacity.value = Math.min(1, Math.max(0, (growProgress - 0.3) * 1.8));
    }
  });

  return (
    <group
      ref={groupRef}
      position={genome.position}
      scale={0.001}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        onHover?.(genome);
        // Raycasts on thin, gently-breathing tubes can flicker for a frame; a brief
        // grace period on leave keeps that flicker from resetting the dwell timer.
        if (leaveTimer.current !== null) {
          window.clearTimeout(leaveTimer.current);
          leaveTimer.current = null;
        }
        if (!isHoveringRef.current) {
          isHoveringRef.current = true;
          boostTimer.current = window.setTimeout(() => {
            boostPulse.current = 1;
            void boostSeed(genome.id);
          }, BOOST_HOVER_MS);
        }
      }}
      onPointerOut={() => {
        setHovered(false);
        onHover?.(null);
        leaveTimer.current = window.setTimeout(() => {
          isHoveringRef.current = false;
          if (boostTimer.current !== null) {
            window.clearTimeout(boostTimer.current);
            boostTimer.current = null;
          }
        }, 220);
      }}
    >
      <mesh geometry={geometry}>
        <shaderMaterial
          ref={materialRef}
          vertexShader={organismVertexShader}
          fragmentShader={organismFragmentShader}
          uniforms={uniforms}
          transparent
        />
      </mesh>
      {tips.length > 0 && (
        <instancedMesh ref={instancedRef} args={[nodeGeometry, undefined, tips.length]}>
          <shaderMaterial
            vertexShader={nodeVertexShader}
            fragmentShader={nodeFragmentShader}
            uniforms={nodeUniforms}
            transparent
          />
        </instancedMesh>
      )}
    </group>
  );
}

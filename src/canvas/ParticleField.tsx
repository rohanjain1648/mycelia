import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const vertexShader = /* glsl */ `
  attribute float aSize;
  attribute float aTwinkle;
  attribute float aDepth;
  varying float vTwinkle;
  varying float vDepth;
  uniform float uTime;
  void main() {
    vTwinkle = sin(uTime * aTwinkle + position.x * 10.0) * 0.5 + 0.5;
    vDepth = aDepth;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * (28.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const fragmentShader = /* glsl */ `
  varying float vTwinkle;
  varying float vDepth;
  uniform vec3 uColor;
  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    float alpha = smoothstep(0.5, 0.0, d);
    gl_FragColor = vec4(uColor, alpha * vDepth * vTwinkle);
  }
`;

export interface ParticleLayer {
  count: number;
  radius: number;
  color: string;
  opacityRange: [number, number];
  sizeRange: [number, number];
}

interface ParticleFieldProps {
  layer: ParticleLayer;
  driftSpeed?: number;
}

export function ParticleField({ layer, driftSpeed = 0.004 }: ParticleFieldProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const { positions, sizes, twinkles, depths } = useMemo(() => {
    const positions = new Float32Array(layer.count * 3);
    const sizes = new Float32Array(layer.count);
    const twinkles = new Float32Array(layer.count);
    const depths = new Float32Array(layer.count);

    for (let i = 0; i < layer.count; i++) {
      const r = layer.radius * (0.2 + Math.random() * 0.8);
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.6;
      positions[i * 3 + 2] = r * Math.cos(phi) - 4;
      const [minSize, maxSize] = layer.sizeRange;
      sizes[i] = minSize + Math.random() * (maxSize - minSize);
      twinkles[i] = 0.2 + Math.random() * 0.8;
      const [minOp, maxOp] = layer.opacityRange;
      depths[i] = minOp + Math.random() * (maxOp - minOp);
    }
    return { positions, sizes, twinkles, depths };
  }, [layer]);

  const uniforms = useMemo(
    () => ({ uTime: { value: 0 }, uColor: { value: new THREE.Color(layer.color) } }),
    [layer.color]
  );

  useFrame((state, delta) => {
    if (materialRef.current) materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    if (pointsRef.current) pointsRef.current.rotation.y += delta * driftSpeed;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aSize" args={[sizes, 1]} />
        <bufferAttribute attach="attributes-aTwinkle" args={[twinkles, 1]} />
        <bufferAttribute attach="attributes-aDepth" args={[depths, 1]} />
      </bufferGeometry>
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

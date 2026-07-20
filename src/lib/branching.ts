import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import type { Genome } from "./genome";

interface Branch {
  points: THREE.Vector3[];
  radius: number;
  depth: number;
  isTerminal: boolean;
}

interface ArchetypeParams {
  spread: number;
  segLen: number;
  branchProb: number;
  upBias: number;
  roots: number;
  radiusDecay: number;
  tipBurstCount: number;
}

const ARCHETYPE_PARAMS: Record<Genome["archetype"], ArchetypeParams> = {
  coral: { spread: 0.85, segLen: 0.32, branchProb: 0.55, upBias: 0.55, roots: 1, radiusDecay: 0.62, tipBurstCount: 2 },
  mycelium: { spread: 1.25, segLen: 0.26, branchProb: 0.72, upBias: 0.1, roots: 3, radiusDecay: 0.58, tipBurstCount: 1 },
  vine: { spread: 0.45, segLen: 0.42, branchProb: 0.32, upBias: 0.8, roots: 1, radiusDecay: 0.7, tipBurstCount: 3 },
  crystal: { spread: 0.6, segLen: 0.38, branchProb: 0.38, upBias: 0.5, roots: 2, radiusDecay: 0.65, tipBurstCount: 2 },
  bloom: { spread: 0.95, segLen: 0.28, branchProb: 0.6, upBias: 0.4, roots: 1, radiusDecay: 0.68, tipBurstCount: 4 },
};

function mulberry32(seed: number) {
  let s = seed;
  return function () {
    s |= 0;
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function generateBranches(genome: Genome): Branch[] {
  const rand = mulberry32(Math.floor(genome.hue * 1000 + genome.energy * 7777 + genome.depth));
  const branches: Branch[] = [];
  const params = ARCHETYPE_PARAMS[genome.archetype];

  function grow(origin: THREE.Vector3, dir: THREE.Vector3, depth: number, radius: number) {
    const points: THREE.Vector3[] = [origin.clone()];
    let pos = origin.clone();
    const curDir = dir.clone();
    const segments = 3 + Math.floor(rand() * 3);

    for (let i = 0; i < segments; i++) {
      const jitter = new THREE.Vector3(
        (rand() - 0.5) * params.spread,
        (rand() - 0.5) * params.spread + params.upBias,
        (rand() - 0.5) * params.spread
      ).multiplyScalar(0.4);
      curDir.add(jitter).normalize();
      pos = pos.clone().add(curDir.clone().multiplyScalar(params.segLen * genome.scale));
      points.push(pos.clone());
    }

    const willBranch = depth < genome.depth && rand() < params.branchProb;
    branches.push({ points, radius, depth, isTerminal: !willBranch });

    if (willBranch) {
      const branchCount = 1 + Math.floor(rand() * 2);
      for (let b = 0; b < branchCount; b++) {
        const axis = new THREE.Vector3(rand() - 0.5, rand() - 0.5, rand() - 0.5).normalize();
        const newDir = curDir.clone().applyAxisAngle(axis, (rand() - 0.5) * Math.PI * 0.6).normalize();
        grow(pos, newDir, depth + 1, radius * params.radiusDecay);
      }
    }
  }

  for (let r = 0; r < params.roots; r++) {
    const initialDir = new THREE.Vector3(rand() - 0.5, 0.55 + rand() * 0.45, rand() - 0.5).normalize();
    grow(new THREE.Vector3(0, 0, 0), initialDir, 0, 0.05 * genome.scale);
  }

  return branches;
}

export interface OrganismGeometry {
  geometry: THREE.BufferGeometry;
  tips: THREE.Vector3[];
}

export function buildOrganismGeometry(genome: Genome): OrganismGeometry {
  const branches = generateBranches(genome);
  const maxDepth = Math.max(...branches.map((b) => b.depth), 1);
  const tubeGeometries: THREE.BufferGeometry[] = [];
  const tips: THREE.Vector3[] = [];
  const rand = mulberry32(Math.floor(genome.hue * 1000 + genome.energy * 7777 + genome.depth + 12345));
  const params = ARCHETYPE_PARAMS[genome.archetype];

  for (const branch of branches) {
    if (branch.points.length < 2) continue;
    const curve = new THREE.CatmullRomCurve3(branch.points);
    const tubularSegments = Math.min(40, Math.max(8, branch.points.length * 3));
    const radialSegments = 6;
    const geo = new THREE.TubeGeometry(curve, tubularSegments, branch.radius, radialSegments, false);

    const glow = new Float32Array((tubularSegments + 1) * (radialSegments + 1));
    for (let i = 0; i <= tubularSegments; i++) {
      const t = i / tubularSegments;
      const value = branch.depth / maxDepth + (t / maxDepth);
      for (let j = 0; j <= radialSegments; j++) {
        glow[i * (radialSegments + 1) + j] = Math.min(1, value);
      }
    }
    geo.setAttribute("aGlow", new THREE.Float32BufferAttribute(glow, 1));
    tubeGeometries.push(geo);

    if (branch.isTerminal) {
      tips.push(branch.points[branch.points.length - 1]);
      for (let b = 0; b < params.tipBurstCount - 1; b++) {
        const offset = new THREE.Vector3(
          (rand() - 0.5) * 0.08 * genome.scale,
          (rand() - 0.5) * 0.08 * genome.scale,
          (rand() - 0.5) * 0.08 * genome.scale
        );
        tips.push(branch.points[branch.points.length - 1].clone().add(offset));
      }
    }
  }

  const merged = mergeGeometries(tubeGeometries, false) ?? new THREE.BufferGeometry();
  tubeGeometries.forEach((g) => g.dispose());

  return { geometry: merged, tips };
}

# MYCELIA

A visual memory exploration interface where personal narratives grow into living, branching organisms in an immersive 3D canvas.

**MYCELIA** transforms the written word into botanical form—each memory becomes a unique archetype of growth. Hover over a memory to hear its emotional frequency. Watch a multi-layered particle field shift with depth and color. Share your growing garden with others in real time.

---

## 🌿 Overview

MYCELIA is a full-stack web application that visualizes human memory and emotion through procedurally generated 3D structures. When you plant a seed (submit text), it germinates as one of five archetypal life forms—each with its own aesthetic, growth patterns, and emotional resonance.

**Core Idea**: Memories are not stored as static text or tags. They're encoded as "genomes"—data structures containing emotional fingerprints, color palettes, and growth parameters. These genomes grow into organic 3D structures using deterministic branching algorithms. The result is a living garden where each plant *looks* like how it *feels*.

### Key Features

- **5 Memory Archetypes**: Each memory text is classified into one of five archetypal forms, each with distinct visual morphology:
  - **Coral**: Compact, radiating growth (warmth, social, connected)
  - **Mycelium**: Sprawling, underground networks (hidden, interconnected, spreading)
  - **Vine**: Climbing, directed growth (aspiration, reaching, growth)
  - **Crystal**: Geometric, precise structures (clarity, order, stillness)
  - **Bloom**: Explosive, multi-directional tips (creativity, expression, energy)

- **Procedural Growth Engine**: Memories grow using a deterministic branching algorithm parameterized by emotion and energy. Same text = same structure every time.

- **Multi-Layer Particle Depth**: Four depth-stratified particle layers (blue, orange, purple, pink) create a rich starfield with atmospheric depth perception.

- **Hover Audio Synthesis**: Hover over a memory to hear a generated tone encoding its emotional warmth and energy.

- **Real-Time Presence**: See other users' cursors as they explore the garden (via Supabase presence).

- **Mobile Responsive**: Fully responsive design from 375px (mobile) to 1920px+ (desktop) using Tailwind CSS with smart component scaling.

- **Live Collaboration**: Real-time seed updates via Supabase subscriptions—new memories appear instantly for all viewers.

- **Persistent Backend** (Optional): Connect to Supabase to store and sync genomes across sessions. Fallback to mock data if unconfigured.

---

## 🏗️ Architecture

### High-Level Flow

```
User Input (Text)
    ↓
textToGenome() → Genome { archetype, hue, energy, warmth, scale, depth }
    ↓
generateBranches() → Procedural growth with archetype-specific parameters
    ↓
buildOrganismGeometry() → Three.js Mesh with tube geometry + terminal tips
    ↓
Scene Render → WebGL canvas with post-processing (bloom, chromatic aberration, vignette)
    ↓
ParticleField × 4 layers → Depth-based opacity blending
    ↓
UI Overlay → Nav, Hero, HoverCaption, ContributePanel, PresenceLayer
```

### Component Structure

```
src/
├── canvas/
│   ├── Scene.tsx              # Main Three.js scene, particle layers, post-processing
│   ├── ParticleField.tsx      # Reusable particle system with custom shader
│   └── Organism.tsx           # Single 3D memory structure + interactivity
│
├── ui/
│   ├── Nav.tsx                # Top navigation with memory count
│   ├── Hero.tsx               # Title & tagline hero section
│   ├── HoverCaption.tsx       # Displays hovered memory text
│   ├── ContributePanel.tsx    # Input form for planting new seeds
│   ├── PresenceLayer.tsx      # Remote cursor rendering
│   └── GlassPanel.tsx         # Shared glass-effect wrapper component
│
├── lib/
│   ├── genome.ts              # Genome type definitions + textToGenome()
│   ├── branching.ts           # Procedural growth algorithm + archetype params
│   ├── api.ts                 # Supabase integration (fetch, subscribe, plant)
│   ├── supabase.ts            # Supabase client init + env validation
│   └── audio.ts               # Web Audio API tone synthesis
│
├── hooks/
│   └── usePresence.ts         # Presence sync via Supabase Realtime
│
├── App.tsx                    # Root component, state orchestration
├── main.tsx                   # React entry point
└── index.css                  # Global styles + responsive utilities
```

---

## 📦 Tech Stack

### Frontend
- **React 19.2** — Component framework
- **Three.js 0.185** — 3D rendering engine
- **React Three Fiber 9.6** — React abstraction for Three.js
- **@react-three/postprocessing** — Post-processing effects (Bloom, ChromaticAberration, Vignette)
- **Tailwind CSS 4.3** — Utility-first styling with responsive breakpoints
- **Framer Motion 12.42** — Animations for UI transitions
- **GSAP 3.15** — Advanced animation library

### Backend
- **Supabase** — PostgreSQL database + Realtime subscriptions + Edge Functions
- **TypeScript** — Full type safety across the stack

### Build & Dev Tools
- **Vite 8.1** — Lightning-fast build tool
- **TypeScript 6.0** — Static type checking
- **Oxlint** — Fast linting
- **@vitejs/plugin-react** — React JSX support

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ (tested on 20.x LTS)
- npm or pnpm

### Installation

1. **Clone the repository**
   ```bash
   git clone <repo-url>
   cd mycelia
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment (optional)**
   
   To enable persistent backend and real-time features, create a `.env.local` file:
   ```
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key
   ```
   
   Find these values in your Supabase project settings. If not set, the app falls back to mock data.

4. **Start the development server**
   ```bash
   npm run dev
   ```
   
   The app will be available at `http://localhost:5174` (or the next available port).

### Build for Production

```bash
npm run build
npm run preview  # Preview the production build locally
```

The build outputs to `dist/` with optimized bundles.

---

## 🧬 Key Concepts

### Genome

A `Genome` is the complete data structure representing a single memory:

```typescript
interface Genome {
  id: string;                    // Unique identifier
  text: string;                  // Original user input
  archetype: Archetype;          // "coral" | "mycelium" | "vine" | "crystal" | "bloom"
  hue: number;                   // [0-360] CSS hue for coloring
  warmth: number;                // [0-1] warm (reds) vs cool (blues)
  energy: number;                // [0-1] energy level affects branch density
  scale: number;                 // [0.5-1.3] size multiplier
  depth: number;                 // [3-5] branching recursion depth
  position: [x, y, z];           // 3D position in canvas
  essence?: number[];            // (Reserved) Emotional fingerprint from Claude
  strength?: number;             // (Reserved) Confidence score from Claude
  createdAt?: string;            // ISO timestamp
}
```

### Deterministic Growth

The `textToGenome()` function uses a **hash-seeded PRNG** (mulberry32) to ensure identical text always produces identical structure:

1. Hash the text string → seed integer
2. Create deterministic PRNG from seed
3. Use PRNG to sample archetype, hue, energy, scale
4. Pass parameters to `buildOrganismGeometry()`
5. Result: same text = same 3D plant forever

This makes genomes **reproducible** and **verifiable**—no random drift.

### Archetype Parameters

Each archetype has unique growth parameters encoded in `ARCHETYPE_PARAMS`:

| Param | Meaning | Range |
|-------|---------|-------|
| `spread` | Branch deviation angle variance | 0.45–1.25 |
| `segLen` | Length of each growth segment | 0.26–0.42 |
| `branchProb` | Probability of branching at each node | 0.32–0.72 |
| `upBias` | Upward gravitropism | 0.1–0.8 |
| `roots` | Number of root systems | 1–3 |
| `radiusDecay` | Radius taper per depth level | 0.58–0.7 |
| `tipBurstCount` | Number of micro-tips at terminals | 1–4 |

These parameters are hard-coded per archetype (derived from aesthetic intent), ensuring consistent visual identity.

### Particle Depth System

Four particle layers render at different distances with stratified colors and opacities:

```typescript
const PARTICLE_LAYERS = [
  { count: 450, radius: 16, color: "#8fb4ff", opacityRange: [0.15, 0.45], sizeRange: [0.8, 1.8] },   // Blue (outer)
  { count: 320, radius: 11, color: "#ffa64d", opacityRange: [0.2, 0.5], sizeRange: [1.2, 2.4] },     // Orange
  { count: 280, radius: 8,  color: "#9d7eff", opacityRange: [0.25, 0.6], sizeRange: [1.0, 2.2] },   // Purple
  { count: 200, radius: 5,  color: "#ff6b9d", opacityRange: [0.3, 0.7], sizeRange: [1.4, 2.8] },    // Pink (inner)
];
```

**Depth blending in GLSL**: `gl_FragColor = vec4(uColor, alpha * vDepth * vTwinkle)`

Each particle has random opacity within its layer's range, creating a parallax effect as you move the camera.

---

## 🎨 Visual System

### Archetype Silhouettes

Each archetype is visually distinct:

- **Coral**: Thick trunk, radial symmetry, compact crown (~0.75m tall)
- **Mycelium**: Sparse, tangled roots spreading horizontally (~1.2m spread)
- **Vine**: Single main stem with climbing coils (~1.2m tall)
- **Crystal**: Geometric, regular angles, minimalist form (~0.8m tall)
- **Bloom**: Explosion of tips, maximum energy, dense clusters (~1.0m tall)

### Color Encoding

Hue is deterministically derived from text warmth:

- **Red/Orange** (0°–60°): Warm memories (love, joy, warmth)
- **Blue/Cyan** (180°–240°): Cool memories (sadness, loneliness, reflection)
- **Purple** (260°–300°): Mixed emotional complexity

Saturation and brightness are fixed to ensure legibility in the dark scene.

### Post-Processing Effects

Scene applies three effects via `@react-three/postprocessing`:

1. **Bloom** — Glow halos around bright particles and tips
2. **Chromatic Aberration** — Subtle RGB fringing for dreamlike quality
3. **Vignette** — Dark edges to focus attention on center

---

## 🔊 Audio System

Hovering over a memory triggers procedural audio synthesis using the Web Audio API:

```typescript
playHoverTone(genome) {
  const baseFreq = 220 * (1 + genome.warmth);  // A3 to ~393Hz
  const duration = 0.3 + genome.energy * 0.2;
  // Synthesize oscillator with decay envelope
}
```

Tone frequency encodes emotional warmth. Energy affects sustain duration.

---

## 🌐 Backend Integration (Supabase)

### Database Schema

Expected Supabase tables:

**`genomes` table**
```sql
CREATE TABLE genomes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  text TEXT NOT NULL,
  archetype TEXT NOT NULL,
  hue FLOAT,
  warmth FLOAT,
  energy FLOAT,
  scale FLOAT,
  depth INT,
  position JSON,
  essence FLOAT[],
  strength FLOAT,
  created_at TIMESTAMP DEFAULT now()
);
```

### API Functions

**`fetchSeeds()`** — Retrieve all genomes
```typescript
const genomes = await fetchSeeds();
```

**`plantSeed(text)`** — Create and store a new genome
```typescript
const genome = await plantSeed("my memory text");
```

**`subscribeToSeeds(callback)`** — Listen for real-time updates
```typescript
const unsubscribe = subscribeToSeeds((genome) => {
  console.log("New seed planted:", genome);
});
```

### Fallback Mode

If Supabase is not configured or unreachable, the app uses `seedFallbackGarden()` with 7 hard-coded seed phrases. This ensures the app always works locally without backend setup.

### Future: Claude AI Integration

The architecture supports AI-driven genome extraction via Supabase Edge Functions:

```typescript
// Future: Replace textToGenome() with
const genome = await plantSeed(text); // Calls edge function
// Edge function calls Claude API to extract:
// - Emotional fingerprint (essence[])
// - Confidence/strength
// - Predicted archetype
// Returns enriched genome
```

---

## 📱 Responsive Design

MYCELIA adapts from 375px mobile to 1920px+ desktop:

### Breakpoints (Tailwind sm:)
- **Mobile** (< 640px): Compact text, tight spacing, smaller buttons
- **Desktop** (640px+): Expanded hero, larger fonts, generous padding

### Key Responsive Changes

| Component | Mobile | Desktop |
|-----------|--------|---------|
| Hero h1 | `clamp(1.8rem, 5vw, 4.6rem)` | Same (fluid) |
| Nav font | `text-sm` | `sm:text-lg` |
| Nav text | "growing" (abbreviated) | "memories growing" |
| Buttons | `px-3.5 py-2` | `sm:px-5 sm:py-2.5` |
| Hover caption | `max-w-sm` | `sm:max-w-md` |
| Particle cursors | Larger (h-3 w-3) | Smaller (sm:h-2.5 sm:w-2.5) |

All fonts use `clamp()` for fluid scaling—no discrete jumps.

---

## 🛠️ Development Guide

### Running Tests

Currently no test suite. Tests are encouraged; structure:

```bash
src/
├── lib/__tests__/
│   ├── genome.test.ts
│   ├── branching.test.ts
│   └── api.test.ts
└── ...
```

Suggested test framework: **Vitest** (Vite-native, fast).

### Debugging Tips

1. **WebGL Issues**: Check browser console for THREE.js warnings. Enable `gl.debug` in vite config if needed.
2. **Performance**: Use Chrome DevTools → Performance tab to profile rendering. Particle count can be reduced in `PARTICLE_LAYERS`.
3. **Supabase Sync**: Open browser DevTools → Network tab, filter for "realtime". Watch message flow.
4. **Audio Glitches**: Check Web Audio context state with `audioContext.state`. Resume if suspended.

### Adding a New Archetype

1. Add to `ARCHETYPES` in `genome.ts`
2. Define parameters in `ARCHETYPE_PARAMS` in `branching.ts`
3. (Optional) Create seed phrases in `SEED_PHRASES` to demo
4. No other changes needed—growth algorithm is generic

### Customizing Colors

**Particle layers**: Edit `PARTICLE_LAYERS` in `Scene.tsx`

**Archetype hues**: Modify the hue range calculation in `textToGenome()` (genome.ts, line 59)

**Post-processing**: Adjust Bloom, ChromaticAberration, Vignette props in `Scene.tsx`

**Dark theme**: Edit CSS variables in `index.css`

### Performance Tuning

- **Particle count**: Reduce values in `PARTICLE_LAYERS` count field (currently 1250 total)
- **Branching depth**: Reduce max `genome.depth` in `textToGenome()` (currently 5)
- **Organisms**: Limit canvas organisms by culling distant ones in `Scene.tsx`
- **Post-processing**: Disable effects in `EffectComposer` if needed

---

## 📖 File Reference

### `src/canvas/ParticleField.tsx`

Reusable particle rendering component using Three.js ShaderMaterial.

**Key Props**:
- `layer` (ParticleLayer) — Particle configuration (count, color, opacity range)
- `driftSpeed` (number) — Rotation speed of particle sphere

**GLSL Shaders**:
- **Vertex**: Calculates point size based on depth, applies twinkle animation
- **Fragment**: Soft circle alpha with depth-based opacity

### `src/canvas/Scene.tsx`

Main Three.js scene orchestrator.

**Features**:
- Camera rig following mouse movement
- Four particle field layers
- All organism meshes
- Post-processing effects
- Fog for depth perception

### `src/canvas/Organism.tsx`

Single memory organism: geometry, materials, hover detection, and audio trigger.

**Interactions**:
- Click/hover to trigger `onHover` callback
- Raycasting against mesh for precise detection

### `src/lib/branching.ts`

Procedural growth algorithm—core of visual generation.

**Main Export**:
- `buildOrganismGeometry(genome)` → Returns `{geometry, tips[]}`

**Algorithm**:
1. Seed multiple root origins
2. For each origin, recursively grow branches
3. At each node, apply jitter based on archetype `spread` and `upBias`
4. Stochastically branch based on `branchProb`
5. Taper radius with `radiusDecay`
6. Create tube geometry from points
7. Add burst tips at terminals

### `src/lib/genome.ts`

Genome type definitions and utilities.

**Key Functions**:
- `textToGenome(text, position)` — Hash-based deterministic genome generation
- `hashString(text)` → Deterministic seed integer

### `src/lib/api.ts`

Supabase integration layer.

**Exports**:
- `fetchSeeds()` — Fetch all genomes
- `plantSeed(text)` — Create and store new genome
- `subscribeToSeeds(callback)` — Subscribe to realtime updates
- Error handling with fallback to mock data

### `src/lib/supabase.ts`

Supabase client initialization and environment validation.

**Exports**:
- `supabase` (Supabase client) — For direct queries
- `isBackendConfigured` (boolean) — Whether env vars are set

### `src/hooks/usePresence.ts`

Presence sync hook for remote cursor tracking.

**Returns**: Array of cursor positions and colors from other users

**Implementation**: Supabase Realtime presence channel

### `src/index.css`

Global styles and Tailwind directives.

**Key additions**:
- `touch-action: manipulation` — Prevents double-tap zoom on mobile
- Responsive body font-size: `clamp(14px, 3.5vw, 16px)`
- Dark theme color scheme

---

## 🎯 Future Roadmap

### Phase 2: AI-Driven Genomes
- [ ] Implement Claude API edge function for emotional extraction
- [ ] Store embeddings in Supabase for semantic clustering
- [ ] Archetype prediction via fine-tuned classifier
- [ ] Essence visualization (fingerprint heatmap overlay)

### Phase 3: Social & Sharing
- [ ] Public/private garden access controls
- [ ] Genome collections (albums)
- [ ] Export garden as 3D model (GLTF/OBJ)
- [ ] Share snapshots with annotation

### Phase 4: Advanced Interactions
- [ ] Drag to reposition organisms
- [ ] Pinch-to-zoom on mobile
- [ ] Voice input for seed planting
- [ ] Archetype mutation UI

### Phase 5: Optimization & Scale
- [ ] Level-of-detail (LOD) for distant organisms
- [ ] Web Worker for branching generation
- [ ] Geometry instancing for large gardens
- [ ] Offscreen canvas particle rendering

---

## 🤝 Contributing

Contributions welcome! Please follow these guidelines:

1. **Fork** the repository
2. **Create a feature branch**: `git checkout -b feature/your-feature`
3. **Make changes** with clear commit messages
4. **Test locally**: `npm run build` must pass
5. **Submit a PR** with description of changes

### Code Style
- TypeScript strict mode enforced
- Tailwind CSS for styling (no inline CSS)
- React functional components + hooks
- Meaningful variable names over comments
- No commented-out code

### Reporting Bugs
Open an issue with:
- Browser/OS version
- Expected vs actual behavior
- Steps to reproduce
- Screenshots if visual

---

## 📄 License

This project is released under the [MIT License](LICENSE).

---

## 🙏 Acknowledgments

- Three.js community for robust 3D graphics
- React Three Fiber for elegant Three.js abstraction
- Supabase for real-time database
- Tailwind CSS for utility styling
- The memories that inspired this system

---

## 📞 Contact & Support

Questions or feedback? Reach out:

- **GitHub Issues**: [Project Issues](https://github.com/your-repo/issues)
- **Email**: [hello@mycelia.app](mailto:hello@mycelia.app)
- **Twitter**: [@MyCeliaMemory](https://twitter.com/MyCeliaMemory)

---

**MYCELIA** — *Where memories grow into life.*

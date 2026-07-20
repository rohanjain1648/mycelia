// A pentatonic scale keeps any two hues that get hovered back-to-back consonant,
// so wandering the garden reads as playing an instrument rather than random tones.
const PENTATONIC = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25, 783.99, 880.0];

interface AudioGraph {
  ctx: AudioContext;
  osc: OscillatorNode;
  filter: BiquadFilterNode;
  gain: GainNode;
  lfo: OscillatorNode;
  lfoGain: GainNode;
}

let graph: AudioGraph | null = null;

function ensureGraph(): AudioGraph {
  if (graph) return graph;

  const ctx = new AudioContext();
  const osc = ctx.createOscillator();
  osc.type = "sine";
  osc.frequency.value = 440;

  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 800;
  filter.Q.value = 0.7;

  const gain = ctx.createGain();
  gain.gain.value = 0;

  const lfo = ctx.createOscillator();
  lfo.frequency.value = 5;
  const lfoGain = ctx.createGain();
  lfoGain.gain.value = 3;
  lfo.connect(lfoGain);
  lfoGain.connect(osc.frequency);

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  osc.start();
  lfo.start();

  graph = { ctx, osc, filter, gain, lfo, lfoGain };
  return graph;
}

interface ToneGenome {
  hue: number;
  warmth: number;
  energy: number;
}

export function playHoverTone(genome: ToneGenome) {
  const { ctx, osc, filter, gain, lfo, lfoGain } = ensureGraph();
  if (ctx.state === "suspended") void ctx.resume();

  const index = Math.floor((genome.hue / 360) * PENTATONIC.length) % PENTATONIC.length;
  const freq = PENTATONIC[index];
  const now = ctx.currentTime;

  osc.frequency.cancelScheduledValues(now);
  osc.frequency.setTargetAtTime(freq, now, 0.12);

  filter.frequency.cancelScheduledValues(now);
  filter.frequency.setTargetAtTime(400 + genome.warmth * 2600, now, 0.15);

  lfo.frequency.setTargetAtTime(2.5 + genome.energy * 5, now, 0.2);
  lfoGain.gain.setTargetAtTime(1.5 + genome.energy * 5, now, 0.2);

  gain.gain.cancelScheduledValues(now);
  gain.gain.setTargetAtTime(0.05, now, 0.1);
}

export function stopHoverTone() {
  if (!graph) return;
  const { ctx, gain } = graph;
  const now = ctx.currentTime;
  gain.gain.cancelScheduledValues(now);
  gain.gain.setTargetAtTime(0, now, 0.25);
}

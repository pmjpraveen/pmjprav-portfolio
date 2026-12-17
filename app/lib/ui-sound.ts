/**
 * Small interface sounds, synthesised with Web Audio (no files), modelled on
 * the ones atulkhola.com plays: a "tick" when a contact icon is hovered, a
 * "press" / "release" pair when a project is clicked (mouse down, mouse up).
 * Each is a few milliseconds of band-passed noise, sometimes with a faint sine.
 *
 * They share the audio context that `primeCtaSound` unlocks on the visitor's
 * first click or key press; sounds before that stay silent.
 */
import { context } from "./cta-sound";

type Layer =
  | { kind: "noise"; filter: number; q: number; attack: number; decay: number; peak: number; offset?: number }
  | { kind: "tone"; frequency: number; attack: number; decay: number; peak: number; offset?: number };
type Recipe = { master: number; tune: number; layers: Layer[] };

const RECIPES = {
  tick: {
    master: 0.4,
    tune: 0.24,
    layers: [
      { kind: "noise", filter: 5400, q: 1.8, attack: 0.001, decay: 0.018, peak: 0.14 },
      { kind: "tone", frequency: 2600, attack: 0.001, decay: 0.012, peak: 0.018 },
    ],
  },
  press: {
    master: 0.4,
    tune: 0,
    layers: [{ kind: "noise", filter: 1700, q: 1.4, attack: 0.001, decay: 0.02, peak: 0.13 }],
  },
  release: {
    master: 0.4,
    tune: -0.35,
    layers: [
      { kind: "noise", filter: 4600, q: 1.8, attack: 0.001, decay: 0.016, peak: 0.12 },
      { kind: "tone", frequency: 3200, offset: 0.006, attack: 0.001, decay: 0.05, peak: 0.02 },
    ],
  },
} satisfies Record<string, Recipe>;

const TAIL = 0.05;
const HOVER_THROTTLE_MS = 150; // across all hover ticks, so a quick sweep does not chatter

let bus: GainNode | null = null;
let lastTick = 0;

/** Everything goes through a gain stage and a limiter, so peaks stay in check. */
function output(ac: AudioContext) {
  if (bus && bus.context === ac) return bus;
  const gain = ac.createGain();
  gain.gain.value = 4;
  const limiter = ac.createDynamicsCompressor();
  limiter.threshold.value = -8;
  limiter.knee.value = 6;
  limiter.ratio.value = 12;
  limiter.attack.value = 0.002;
  limiter.release.value = 0.08;
  gain.connect(limiter).connect(ac.destination);
  bus = gain;
  return gain;
}

function play(recipe: Recipe) {
  const ac = context();
  if (!ac || ac.state !== "running") return;

  const t = ac.currentTime;
  const master = ac.createGain();
  master.gain.value = recipe.master;
  master.connect(output(ac));

  let end = 0;
  for (const layer of recipe.layers) {
    const start = t + (layer.offset ?? 0);
    const length = layer.attack + layer.decay;
    end = Math.max(end, (layer.offset ?? 0) + length + TAIL);

    const envelope = ac.createGain();
    envelope.gain.setValueAtTime(0.0001, start);
    envelope.gain.exponentialRampToValueAtTime(layer.peak, start + layer.attack);
    envelope.gain.exponentialRampToValueAtTime(0.0001, start + length);
    envelope.connect(master);

    if (layer.kind === "noise") {
      const samples = Math.max(1, Math.floor((length + TAIL) * ac.sampleRate));
      const buffer = ac.createBuffer(1, samples, ac.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < samples; i++) data[i] = Math.random() * 2 - 1;
      const source = ac.createBufferSource();
      source.buffer = buffer;
      const band = ac.createBiquadFilter();
      band.type = "bandpass";
      band.frequency.value = layer.filter * 2 ** (recipe.tune / 12);
      band.Q.value = layer.q;
      source.connect(band).connect(envelope);
      source.start(start);
      source.stop(start + length + TAIL);
    } else {
      const osc = ac.createOscillator();
      osc.type = "sine";
      osc.frequency.value = layer.frequency;
      osc.detune.value = recipe.tune * 100;
      osc.connect(envelope);
      osc.start(start);
      osc.stop(start + length + TAIL);
    }
  }
  setTimeout(() => master.disconnect(), end * 1000 + 100);
}

export function playTick() {
  const now = performance.now();
  if (now - lastTick < HOVER_THROTTLE_MS) return;
  lastTick = now;
  play(RECIPES.tick);
}
export const playPress = () => play(RECIPES.press);
export const playRelease = () => play(RECIPES.release);

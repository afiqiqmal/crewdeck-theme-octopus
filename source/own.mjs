// What only the octopus does: more than two things at a time.
import { ball, box, INK, join3, lathe, ring, rod } from './kit.mjs'
const PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs
const blob = r => () => [[ball(r, 14, 10), '#312e4a'], [ball(r * 0.7, 12, 8), '#312e4a', [r * 0.8, r * 0.3, 0]], [ball(r * 0.6, 12, 8), '#312e4a', [-r * 0.8, r * 0.1, 0]]]
const plate = c => () => [[rod(0.022, 0.42), '#c98645', [0, -0.2, 0]], [lathe([[0, 0], [0.1, 0], [0.2, 0.045], [0.19, 0.055], [0, 0.03]], 20), c]]
const flag = c => () => [[rod(0.02, 0.52), '#c98645', [0, 0.18, 0]], [box(0.26, 0.24, 0.025, 0.01), c, [0.14, 0.31, 0]], [box(0.125, 0.115, 0.03, 0.01), '#fffaf0', [0.075, 0.37, 0]], [box(0.125, 0.115, 0.03, 0.01), '#fffaf0', [0.205, 0.25, 0]]]
const bubble = () => [[ball(0.055, 12, 8), '#bae6fd']]
export const things = {
  ink1: blob(0.17), ink2: blob(0.2), ink3: blob(0.15), ink4: blob(0.22),
  plate1: plate('#60a5fa'), plate2: plate('#fbbf24'), plate3: plate('#4ade80'), plate4: plate('#ffffff'),
  flag1: flag('#e23b3b'), flag2: flag('#3b82f6'),
  drum: () => [[rod(0.3, 0.26, 0.3, 24), '#3b82f6', [0, 0.14, 0]], [rod(0.28, 0.02, 0.28, 24), '#fffaf0', [0, 0.275, 0]], [ring(0.3, 0.022), '#fbbf24', [0, 0.26, 0], [PI / 2, 0, 0]], [ring(0.3, 0.022), '#fbbf24', [0, 0.02, 0], [PI / 2, 0, 0]]],
  stick1: () => [[rod(0.018, 0.3), '#c98645', [0, 0.05, 0]], [ball(0.035, 8, 6), '#fffaf0', [0, -0.11, 0]]], stick2: () => [[rod(0.018, 0.3), '#c98645', [0, 0.05, 0]], [ball(0.035, 8, 6), '#fffaf0', [0, -0.11, 0]]],
  cymbal: () => [[rod(0.014, 0.5), '#9ca3af', [0, -0.25, 0]], [lathe([[0.2, 0], [0.12, 0.02], [0.05, 0.05], [0, 0.06]], 18), '#fbbf24']],
  bottle: () => [[lathe([[0, 0], [0.11, 0], [0.12, 0.03], [0.12, 0.24], [0.05, 0.33], [0.05, 0.4], [0, 0.4]], 18), '#a7f3d0'], [rod(0.045, 0.07), '#c98645', [0, 0.42, 0]], [rod(0.045, 0.16), '#fffaf0', [0.01, 0.14, 0.09], [0, 0, 0.5]], [ring(0.047, 0.01), '#e23b3b', [0.01, 0.14, 0.09], [PI / 2, 0.5, 0]]],
  pole: () => [[rod(0.022, 0.95), '#c98645', [0, 0.3, 0]], [ball(0.05, 10, 8), '#e23b3b', [0, -0.1, 0]]], line: () => [[rod(0.009, 1), '#e5e7eb', [0, -0.5, 0]]],
  fish: () => [[ball(1, 16, 12), '#fb923c', [0, -0.12, 0], [0, 0, 0], [0.075, 0.13, 0.045]], [rod(0.09, 0.1, 0.01, 4), '#fb923c', [0, -0.27, 0], [0, 0, 0], [1, 1, 0.4]], [ball(0.018, 8, 6), INK, [0.03, -0.06, 0.042]]],
  water: () => [[ball(1, 28, 10), '#38bdf8', [0, 0, 0], [0, 0, 0], [0.42, 0.07, 0.26]], [ball(1, 18, 8), '#bae6fd', [-0.06, 0.05, 0.05], [0, 0, 0], [0.2, 0.025, 0.09]]],
  heart: () => [[ball(1, 18, 12), '#f43f5e', [-0.085, 0.07, 0], [0, 0, 0.6], [0.13, 0.17, 0.09]], [ball(1, 18, 12), '#f43f5e', [0.085, 0.07, 0], [0, 0, -0.6], [0.13, 0.17, 0.09]], [ball(1, 14, 10), '#f43f5e', [0, -0.04, 0], [0, 0, 0], [0.09, 0.12, 0.08]]],
  anchor: () => [[rod(0.035, 0.6), '#6b7280', [0, 0.36, 0]], [ring(0.07, 0.026), '#6b7280', [0, 0.72, 0]], [rod(0.03, 0.32), '#6b7280', [0, 0.56, 0], [0, 0, PI / 2]], [ring(0.24, 0.036, PI), '#6b7280', [0, 0.32, 0], [0, 0, PI]], ...[-1, 1].map(s => [rod(0.07, 0.13, 0.005, 4), '#6b7280', [s * 0.25, 0.36, 0]])],
  air1: bubble, air2: bubble, air3: bubble, air4: bubble
}
export const once = []
export function moves(D, { k, on, pop, blink, hop, wave, mod, jumpSq, breathe, puff, notes, zeds, spin, mix, clamp }) {
  const RL = [-D.rest[0], D.rest[1], D.rest[2]], RR = D.rest, f = D.front + 0.2, dy = D.face.at[1] - 0.76, T = D.top, H = D.helper ? 0 : 1
  const air = (u, n = 2) => Object.fromEntries([1, 2, 3, 4].map((i) => { const v = mod(u * n + i / 4); return [`air${i}`, [[-0.7, 0.66, -0.5, 0.78][i - 1] + 0.05 * sin(v * 8 + i), 0.5 + 0.95 * v, 0.3, (0.8 + 0.2 * (i % 2)) * Math.min(1, v * 5, (1 - v) * 5)]] }))
  return {
    // Types, drinks and hammers, all at once.
    Multi: [4, (t, u) => {
      const sip = on(t, 1.2, 2.4, 0.3), v = mod(t, 0.8), a = k(v, [0, 0], [0.42, 1, 'out'], [0.5, 1], [0.6, 0, 'in'], [0.8, 0]), y = n => 0.03 * abs(sin(t * 15 + n))
      const m = mix([-0.66, 0.8, 0.4], [-0.1, 0.72 + dy, f + 0.02], sip), h = mix([0.52, 0.66, 0.42], [0.56, 1.0, 0.36], a)
      return { hL: [-0.2, 0.31 + y(0), f - 0.02], hR: [0.2, 0.31 + y(1.6), f - 0.02], hA: [m[0] - 0.08, m[1] - 0.02, m[2]], hB: h, look: [k(t, [0.9, 0], [1.1, -0.4], [2.4, -0.2], [2.7, 0.5], [3.5, 0.5], [3.8, 0]), -0.08], mouth: sip > 0.7 ? 0.2 : 0, smile: 1.3, eye: blink(t, 1, 2.6, 3.6), brow: [0.7, 0], sq: 0.01 * sin(t * 15), legs: 0.1, p: { laptop: [0, 0.03, f + 0.05, 0.86], mug: [m[0], m[1], m[2] + 0.05, 1.05, -0.5 * sip, 0, -0.4 * sip], hammer: [h[0], h[1] - 0.03, h[2] + 0.04, 0.95, 0, 0, mix(-1.2, 0.2, a)], block: [0.72, 0.4, 0.36, 0.55], star1: [0.74, 0.66, 0.5, 0.8 * on(v, 0.58, 0.79, 0.05)] } }
    }],
    // Four hands on one keyboard.
    FourHands: [3, (t, u) => {
      const s = n => 0.12 * abs(wave(u, 18, n))
      return { hL: [-0.13, 0.32 + s(0), f], hR: [0.13, 0.32 + s(0.13), f], hA: [-0.32, 0.34 + s(0.25), f - 0.02], hB: [0.32, 0.34 + s(0.38), f - 0.02], look: [0.3 * wave(u, 2), -0.2], brow: [0.2, 0.8], mouth: 0.25, eye: 1.08, b: [0.01 * wave(u, 21), 0, 0], sq: 0.02 * wave(u, 9), hat: [0, 0.03 * abs(wave(u, 9)) * H, 0], legs: 0.18, legSpeed: 1.5, p: { laptop: [0, 0.03, f + 0.05, 1, 0, 0, 0.02 * wave(u, 15)] } }
    }],
    Plates: [4, (t, u) => {
      const at = [[-0.72, 0.92, 0.42], [0.72, 0.92, 0.42], [-0.5, 1.16, 0.0], [0.5, 1.16, 0.0]].map(([x, y, z], i) => [x + 0.04 * wave(u, 4, i * 0.25), y + 0.04 * wave(u, 2, i * 0.25), z])
      return { hL: at[0], hR: at[1], hA: at[2], hB: at[3], b: [0.05 * wave(u, 2), 0, 0], tilt: 0.07 * wave(u, 2), look: [0.5 * wave(u, 2), 0.35], brow: [0.9, 0], mouth: 0.3, legs: 0.16, size: 0.88, p: Object.fromEntries(at.map(([x, y, z], i) => [`plate${i + 1}`, [x * 0.88, y * 0.88 + 0.34, z * 0.88 + 0.02, 0.9, 0.25 * sin(u * PI * 16 + i), 0, 0.25 * cos(u * PI * 16 + i)]])) }
    }],
    Band: [3.2, (t, u) => {
      const l = Math.max(0, wave(u, 8)), r = Math.max(0, -wave(u, 8)), c = on(mod(t, 1.6), 1.2, 1.55, 0.1)
      return { hL: [-0.24, 0.52 + 0.2 * l, f + 0.02], hR: [0.24, 0.52 + 0.2 * r, f + 0.02], hB: [0.66, 0.98 - 0.12 * c, 0.3], hA: [-0.64, 0.86 + 0.1 * wave(u, 4), 0.3], tilt: 0.08 * wave(u, 2), sq: -0.04 * abs(wave(u, 8, 0.25)), happy: +(mod(u, 0.5) < 0.38), smile: 1.4, hat: [0, 0.04 * abs(wave(u, 8)) * H, 0], legs: 0.16, legSpeed: 1.5, p: { drum: [0, 0, f + 0.1, 0.95], stick1: [-0.2, 0.46 + 0.2 * l, f + 0.08, 1, 0, 0, -0.5], stick2: [0.2, 0.46 + 0.2 * r, f + 0.08, 1, 0, 0, 0.5], cymbal: [0.7, 0.82, 0.36, 1, 0.2 * c * sin(t * 40), 0, -0.15 * c], bell: [-0.66, 0.84 + 0.1 * wave(u, 4), 0.36, 0.7, 0, 0, 0.4 * wave(u, 4, 0.1)], note1: notes(u).note1 } }
    }],
    // Hides in its own ink.
    InkCloud: [5, (t, u) => {
      const a = k(t, [0.6, 0], [1, 1, 'out'], [2.8, 1], [3.8, 0]), j = on(t, 0.45, 1, 0.08, 0.3), s = sin(t * 44) * on(t, 1.4, 3)
      return { sq: k(t, [0.2, 0], [0.5, -0.2], [0.7, 0.14, 'out'], [1.1, -0.1], [3.2, -0.1], [3.8, 0]), brow: [0.6, -1], smile: -1, mouth: 0.7 * j, eye: blink(t, 2, 3), look: [0.4 * sin(t * 4) * on(t, 1.3, 3.4), 0.1], b: [0.01 * s, 0, 0], curl: 0.4 * a, legs: 0.08, hL: mix(RL, [-0.24, 0.56 + dy, 0.5], a), hR: mix(RR, [0.24, 0.56 + dy, 0.5], a), hat: [0, 0.12 * hop(t, 0.55, 0.4, 1) * H, 0], p: { ink1: [-0.42 - 0.16 * a, 0.3 + 0.03 * wave(u, 2), 0.55, 1.25 * a], ink2: [0.5 + 0.1 * a, 0.36, 0.5, 1.2 * a], ink3: [0.04, 0.2 - 0.03 * wave(u, 2), 0.72, 1.35 * a], ink4: [-0.74, 0.74, 0.1, 0.8 * a] } }
    }],
    // Which one was mine?
    Tangle: [5, (t, u) => {
      const p = on(t, 0.6, 1.5, 0.2) + on(t, 2, 2.9, 0.2), s = sin(t * 38) * p
      return { curl: 1.5, lift: -0.4, legs: 0.05 + 0.1 * p, hL: [0.3 + 0.02 * s, 0.36 + 0.08 * p, 0.52], hR: [-0.3 + 0.02 * s, 0.42 + 0.08 * p, 0.56], hA: [0.42, 0.62, 0.46], hB: [-0.42, 0.62, 0.42], root: [0, -0.05, 0], tilt: 0.12 * sin(t * 6) * p, b: [0.012 * s, 0, 0], cross: +(t > 3.1 && t < 4.4), eye: p > 0.5 ? 0.1 : blink(t, 1.8, 4.7), brow: [0.4, p > 0.4 ? 1 : -0.8], smile: -1, mouth: 0.35 * on(t, 3.1, 4.4), look: [0, -0.25], sq: 0.07 * p }
    }],
    Semaphore: [4, (t, u) => {
      const v = Math.floor(t) % 4, w = mod(t), P = [[[-0.6, 1.0], [0.6, 1.0]], [[-0.68, 0.64], [0.6, 1.0]], [[-0.6, 1.0], [0.68, 0.64]], [[-0.68, 0.64], [0.68, 0.64]]], at = i => mix(P[v][i], P[(v + 1) % 4][i], k(w, [0.6, 0], [0.85, 1, 'snap'], [1, 1])), a = at(0), b = at(1)
      return { hL: [...a, 0.44], hR: [...b, 0.44], hA: null, tilt: 0.04 * wave(u, 1), size: 0.86, look: [0, 0.1], brow: [1, 0], mouth: 0.5, eye: blink(t, 0.8, 2.8), sq: 0.04 * on(w, 0.6, 0.95, 0.1), root: [0, 0.04 * on(w, 0.6, 0.95, 0.12), 0], legs: 0.12, p: { flag1: [a[0] * 0.86, a[1] * 0.86 - 0.02, 0.42, 0.9, 0, PI, -0.1 + (1 - a[1]) * 1.6], flag2: [b[0] * 0.86, b[1] * 0.86 - 0.02, 0.42, 0.9, 0, 0, -0.1 + (1 - b[1]) * 1.6] } }
    }],
    AllHands: [2.4, (t, u) => {
      const w = n => 0.08 * wave(u, 6, n), h = hop(t, 0.3, 0.5, 0.14) + hop(t, 1.4, 0.5, 0.14)
      return { root: [0, h, 0], sq: jumpSq(t, 0.3, 0.5) + jumpSq(t, 1.4, 0.5), hL: [-0.76 + w(0), 0.86 + h, 0.42], hR: [0.76 + w(0.2), 0.86 + h, 0.42], hA: [-0.6 + w(0.5), 1.22 + h, 0], hB: [0.6 + w(0.7), 1.22 + h, 0], mouth: 1, brow: [1, 0], look: [0, 0.12], lift: 0.7 * h, legs: 0.2, legSpeed: 1.5, hat: [0, 0.7 * h * H, 0], size: 0.94 }
    }],
    // A letter for you.
    Message: [5, (t, u) => {
      const a = k(t, [0.3, 0], [0.8, 1, 'snap'], [4, 1], [4.5, 0]), y = 0.34 + 0.03 * wave(u, 4)
      return { lean: 0.06 * a, tilt: -0.05 * a, happy: +(t > 1.3 && t < 3.8), smile: 1.4, brow: [0.8 * a, 0], look: [0.15 * a, 0], eye: blink(t, 0.6, 4.3), sq: breathe(u, 2), hL: mix(RL, [0.14, y, f + 0.02], a), hR: mix(RR, [0.52, y + 0.06, f], a), hA: a > 0.3 ? [-0.7 + 0.07 * sin(t * 12), 1.0, 0.2] : null, p: { bottle: [0.33, y - 0.1, f + 0.08, 1.15 * clamp(a, 0, 1.1), 0, 0, -0.25 + 0.06 * wave(u, 3)] } }
    }],
    Swim: [5, (t, u) => {
      const v = mod(u * 2), y = k(v, [0, 0], [0.12, -0.05], [0.4, 0.24, 'out'], [1, 0]), kick = k(v, [0, 0.3], [0.12, 0.9], [0.32, -0.75, 'out'], [0.55, -0.6], [1, 0.3])
      return { root: [0.1 * wave(u, 1), y, 0], sq: k(v, [0, 0], [0.12, -0.14], [0.32, 0.13, 'out'], [0.7, 0.03], [1, 0]), lift: kick, legs: 0.05, tilt: -0.08 * wave(u, 1), look: [0.2 * wave(u, 1), 0.15], smile: 1.3, eye: blink(t, 1.8, 4), hL: [-0.62, 0.34 + 0.22 * kick + y, 0.2], hR: [0.62, 0.34 + 0.22 * kick + y, 0.2], hat: [0, -0.02 * H, 0], p: air(u, 2) }
    }],
    Fish: [6, (t, u) => {
      const b = on(t, 2.6, 3.4, 0.1), up = k(t, [3.2, 0], [3.7, 1, 'snap'], [5, 1], [5.4, 0]), bob = 0.02 * sin(t * 4), px = 0.28, tip = [px + 0.36, 1.14 + 0.1 * up], len = mix(0.94 + bob, 0.42, up)
      return { root: [-0.14, 0, 0], twist: 0.2, look: [0.4, k(t, [2.6, -0.3], [3.7, 0.15], [5, 0.15], [5.5, -0.3])], brow: [Math.max(b, up), 0], mouth: 0.6 * on(t, 3.3, 4.2, 0.1), happy: +(t > 4.1 && t < 5), smile: 1.2, eye: (t < 2.5 ? 0.65 : 1) * blink(t, 1.2, 5.6), sq: breathe(u, 3) + 0.05 * up, hR: [px + 0.14, 0.46 + 0.04 * up - 0.03 * b * sin(t * 30), f - 0.05], hL: [px - 0.06, 0.36, f], legs: 0.08, size: 0.94, p: { pole: [px + 0.02, 0.48 + 0.05 * up, f, 1, 0, 0, -0.5 - 0.0 * up], line: [tip[0], tip[1], f + 0.02, [1, Math.max(0.1, len), 1]], fish: [tip[0], tip[1] - len, f + 0.03, up > 0.05 ? 1.1 * up : 0, 0, 0, 0.4 * sin(t * 18) * up], water: [0.62, 0.08, f, 0.85] } }
    }],
    BigHug: [4, (t, u) => {
      const a = on(t, 0.4, 3.5, 0.35), s = 1 + 0.08 * abs(sin(t * PI * 2.5))
      return { hL: mix(RL, [-0.2, 0.4, f + 0.02], a), hR: mix(RR, [0.2, 0.36, f + 0.02], a), hA: a > 0.2 ? mix([-0.34, 0.6, 0.1], [-0.3, 0.6, f], a) : null, hB: a > 0.2 ? mix([0.34, 0.6, 0.1], [0.3, 0.6, f], a) : null, tilt: 0.09 * wave(u, 2) * a, happy: +(a > 0.6), smile: 1.4, sq: 0.03 * wave(u, 4), legs: 0.16, curl: 0.4 * a, p: { heart: [0, 0.44, f + 0.06, 1.25 * s * pop(t, 0.3, 3.7)], star1: [-0.72, 1.05, 0.4, on(t, 1, 2), 0, 0, t], star2: [0.72, 1.12, 0.4, on(t, 1.6, 2.7), 0, 0, -t] } }
    }],
    // Cap over the eyes, anchor down.
    Anchored: [5, (t, u) => {
      const b = 0.5 + 0.5 * wave(u, 1, -0.25)
      return { b: [-0.14, 0, 0], root: [0, -0.06, 0], sq: -0.08 + 0.05 * b, tilt: 0.07, eye: 0.07, smile: 0.6, mouth: 0.12 * b, legs: 0.04, curl: 0.5, hat: [0.0, (-0.2 + 0.02 * b) * H, 0.2 * H], head: [0.42 * H, 0, 0], rL: [-0.44, 0.24, 0.32], hR: [0.42, 0.5, 0.36], p: { anchor: [0.62, 0.02, 0.32, 1.1, 0, -0.2, -0.12], ...zeds(u) } }
    }]
  }
}
export const states = {
  idle: ['Sit', 'Swim', 'Look', 'Yawn', 'Fish'], thinking: ['Ponder', 'Idea', 'Overheat', 'Swim'],
  running_tool: ['Multi', 'FourHands', 'Plates', 'Band', 'Juggle', 'Stir', 'Lift'], waiting_subagent: ['Fish', 'Tap', 'Watch', 'Mug', 'Whistle'],
  needs_approval: ['AllHands', 'Semaphore', 'Wave', 'Sign', 'Bell', 'Knock'], your_turn: ['Message', 'Cheer', 'Tada', 'Dance', 'BigHug'],
  failed: ['InkCloud', 'Tangle', 'Rain', 'Dizzy', 'Sulk'], unresponsive: ['Droop', 'Doze', 'Stare'], ended: ['Anchored', 'Sleep', 'Float'],
  planning: ['Blueprint', 'Checklist', 'Ponder', 'Idea'], typing: ['FourHands', 'Type', 'Multi', 'Groove'], hammering: ['Hammer', 'Saw', 'Bonk', 'Band', 'Multi'],
  searching: ['Spyglass', 'Magnify', 'Look', 'Fish'], completed: ['BigHug', 'AllDone', 'Twirl', 'Tada', 'Plates'], stopped: ['Anchored', 'Sleep', 'Float']
}

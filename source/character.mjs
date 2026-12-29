import { ball, box, join3, lathe, mat, pill, ring, rod } from './kit.mjs'
import { moves, states, once, things } from './own.mjs'
const PI = Math.PI
export default {
  name: 'Octopus', description: 'An octopus sailor who does four jobs at once, with little squids as subagents.', moves, states, once, things,
  view: { zoom: 1.02, x: 0, y: -0.02 }, sounds: { ask: [[523, 0, 784], [523, 0.18, 784], [523, 0.36, 784]], done: [[392, 0], [523, 0.09], [659, 0.18], [784, 0.27], [1047, 0.38]], 'oh-no': [[440, 0, 330], [330, 0.22, 175]] }, tone: 0.5,
  measures: {
    headY: 1.24, top: 1.52, front: 0.44, face: { at: [0, 0.76, 0], eye: [0.16, 0.06, 0.365, 0.108], eyeTurn: 0.3, white: true, pupil: 0.7, smile: [0, -0.115, 0.425], mouth: [0, -0.145, 0.395], cheek: [0.29, -0.07, 0.325, 0.7], cheekColor: '#ffc2a8', browUp: 1.75 },
    shoulder: [0.33, 0.48, 0.16], rest: [0.56, 0.28, 0.26], arm: 0.3, hand: 0.085, limb: 0.07, limbColor: '#e86a80', handColor: '#ffb3a7', moreArms: [0.34, 0.6, -0.12], foot: null
  },
  helperMeasures: { headY: 1.05, top: 1.6, face: { at: [0, 0.66, 0], eye: [0.145, 0.05, 0.325, 0.1], eyeTurn: 0.35, white: true, pupil: 0.7, smile: [0, -0.11, 0.375], mouth: [0, -0.14, 0.35], cheek: [0.25, -0.07, 0.29, 0.7], cheekColor: '#ffb3a7', browUp: 1.75 }, limbColor: '#fff0df', handColor: '#ffd9c7' },
  shape({ o, put, chain, helper, status, type }) {
    const skin = helper ? type : mat('Skin', '#e86a80'), under = mat('Under', '#ffb3a7')
    if (helper) {
      put('Mantle', o.Body, lathe([[0, 0.34], [0.22, 0.35], [0.31, 0.42], [0.355, 0.56], [0.36, 0.72], [0.33, 0.9], [0.26, 1.1], [0.16, 1.3], [0.07, 1.42], [0, 1.45]]), skin)
      for (const [n, d] of [['L', -1], ['R', 1]]) put(`Fin${n}`, o.Body, ball(1, 18, 12), skin, [d * 0.23, 1.2, -0.03], [0, 0, d * 0.7], [0.21, 0.13, 0.045])
      put('Band', o.Body, ring(0.315, 0.045), status, [0, 0.42, 0], [PI / 2, 0, 0])
    } else {
      put('Dome', o.Body, lathe([[0, 0.34], [0.22, 0.35], [0.31, 0.42], [0.36, 0.54], [0.435, 0.68], [0.46, 0.84], [0.43, 1.02], [0.34, 1.17], [0.2, 1.27], [0, 1.3]], 32), skin)
      put('Spots', o.Body, join3([[-0.27, 1.1, 0.2, 0.07], [-0.36, 0.99, 0.16, 0.045], [0.29, 1.12, 0.17, 0.06], [0.0, 1.0, -0.42, 0.09]].map(([x, y, z, r]) => [ball(r, 12, 8), [x, y, z], [0, 0, 0], [1, 1, 0.75]])), mat('NoOutline Spot', '#cf4d68'))
      put('Cap', o.Head, lathe([[0.2, -0.02], [0.25, 0.0], [0.255, 0.1], [0.3, 0.13], [0.335, 0.18], [0.31, 0.22], [0.2, 0.25], [0, 0.26]], 26), mat('Cap', '#fffdf7'))
      put('CapBand', o.Head, lathe([[0.25, 0.015], [0.266, 0.02], [0.27, 0.095], [0.255, 0.105]], 26), status)
      put('Badge', o.Head, ball(0.04), mat('Badge', '#fbbf24'), [0, 0.06, 0.27], [0, 0, 0], [1, 1, 0.6])
    }
    const n = 6, chains = []
    for (let i = 0; i < n; i++) {
      const a = (i + 0.5) / n * PI * 2 + PI / 2, x = Math.cos(a), z = Math.sin(a) * 0.8, k = helper ? 0.72 : 1
      chain(`Leg${i}_`, o.Body, [[x * 0.18, 0.44, z * 0.18], [x * 0.33 * k, 0.24, z * 0.33 * k], [x * 0.5 * k, 0.09, z * 0.5 * k], [x * 0.7 * k, 0.09, z * 0.7 * k], [x * 0.8 * k, 0.2, z * 0.8 * k]], s => (helper ? 0.085 : 0.11) - (helper ? 0.045 : 0.06) * s, 3, helper ? mat('Leg', '#fff0df') : skin)
      chains.push({ name: `Leg${i}_`, pose: (p) => { const w = p.legs ?? 0.12, f = Math.max(1, Math.round((p.legSpeed ?? 1) * 2)), lift = p.lift ?? 0; return [0, 1, 2].map((j) => { const q = w * Math.sin(p.u * PI * 2 * f + i * 1.9 - j * 1.1) + lift * (j ? 0.5 : 0.25) + (j ? (p.curl ?? 0) * 0.7 : 0); return [-z * q * 1.2, 0, x * q] }) } })
    }
    return { chains, lid: skin }
  }
}

// Where every tree and plant of the museum of technology stands: [x, y, z, turn, size], and where its working machines stand. greenery.js plants the trees, the scene builder makes the trunks solid.
export const rnd = s => { let a = s * 7919 + 13; return () => (a = (a * 16807) % 2147483647) / 2147483647; };
// the machines that move: the still frames are built and lit by building.mjs, the moving parts are drawn by machines.js. Metres; ry = turn about the vertical axis
export const MACH = {
  pend: { z: 'V', p: [0, 14.3, 17.7], L: 13.85, a: 1.5, r: .17 }, // pivot, length of the wire, swing, radius of the ball
  beam: { z: 'TH', p: [0, .42, -27], l: 1.75, py: 3.05, cy: 1.36, r: .46, rod: 1.69, drop: .42, fw: 1.22, fx: -.72 }, // half beam, height of its axle, of the crank, crank radius, connecting rod, link, flywheel radius and place
  otto: { z: 'TH', p: [0, .5, -36.4], cy: .78, r: .3, rod: .92, bore: .3, pin: .16, top: 2.62, cam: 3.1 },
  wind: { z: 'CB', p: [-7.2, 0, -8.6], y: 9.05, R: 1.85, ry: .72, n: 18 },
  water: { z: 'CB', p: [7.2, 0, -8.6], y: 1.86, R: 1.62, w: .8, n: 24 },
  orrery: { z: 'TB', p: [0, 0, -82.4], y: 1.86 },
  clock: { z: 'CL', p: [-19.8, 0, -82.4], ry: Math.PI / 2, wy: 1.98, R: .42, n: 30, ay: 2.52, L: 1.56 },
  gear: { z: 'ME', p: [-20.6, 0, -9.2], ry: Math.PI / 2, y: 1.62, m: .0245, s: 20, pl: 16 },
  cradle: { z: 'PH', p: [20.6, 0, 5.2], ry: -Math.PI / 2, y: 1.98, L: .72, r: .085, n: 5 },
  rotary: { z: 'CA', p: [0, 0, -61.4], y: 1.75, n: 7, e: .15, rod: .62, bore: .125, out: .98 },
  gears: { z: 'P', p: [-23.6, -1.5, 25.2], ry: .12, y: 2.05, R: 1.35, n: 24, q: 14, d: .3 },
  tower: { z: 'P', p: [23.2, 0, 11.05], y: 17.1, h: 2.56, r: 1.3 },
};
export function planting(world) { if (world) import('./machines.js').then(m => m.start(world)).catch(e => console.warn('machines', e)); const r = rnd(67), oak = [], maple = [], ced = []; for (const s of [-1, 1]) for (const [x, z, k, t] of [[14.5, 77, .9, 1], [21.5, 72.5, 1.0, 0], [30.5, 43, .95, 1], [41, 51, 1.1, 0], [34.5, 59, 1.0, 1], [47, 63, 1.15, 0], [36, 73, 1.1, 0], [50, 78, 1.1, 2], [55, 47, 1.1, 1], [61, 32, 1.0, 2]]) [oak, maple, ced][t].push([s * (x + r() * .8), -1.6, z + r() * .8, r() * 6.28, k]);
  const small = [], low = []; for (const a of [-1, 1]) { small.push([a * 7.2, .4, 4.9, r() * 6.28, .5]); for (let i = 0; i < 6; i++) { const t = i * 1.047 + .4; low.push([a * 7.2 + Math.cos(t) * 1.0, .4, 4.9 + Math.sin(t) * 1.0, r() * 6.28, .42]); } }
  return [['oak', 'P', oak], ['maple', 'P', maple], ['cedar', 'P', ced], ['shrub', 'P', POTS.P.map(([x, z], i) => [x, -.62, z, i * 1.7, .8])], ['pachira', 'V', POTS.V.map(([x, z], i) => [x, .62, z, i * 1.7, .95])], ['oak2', 'CB', small], ['shrubb', 'CB', low], ['shrub', 'CB', POTS.CB.map(([x, z], i) => [x, .58, z, i * 1.4, .5])]]; }
export const POTS = { P: [[-19.6, 15.2], [18.6, 15.2], [-34.2, 15.2], [34.2, 15.2]], V: [[-14.1, 21.6], [14.1, 13.8], [-14.1, 13.8]], CB: [[-14.2, 11.2], [14.2, 11.2], [-14.2, -15.2], [14.2, -15.2]] };
// how thick a trunk is where people walk, for size 1
export const TRUNK = { oak: .3, oak2: .3, cedar: .35, maple: .16 };

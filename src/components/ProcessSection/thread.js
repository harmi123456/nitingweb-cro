export const STEPS = [
  { word: 'Research.', at: 0.13, wide: [128, 100], tall: [88, 44] },
  { word: 'Build.', at: 0.29, wide: [405, 114], tall: [250, 118] },
  { word: 'Test.', at: 0.44, wide: [680, 92], tall: [96, 192] },
  { word: 'Learn.', at: 0.6, wide: [955, 112], tall: [246, 266] },
  { word: 'Repeat.', at: 0.77, wide: [1230, 96], tall: [150, 342] },
]

export const WIDE = { width: 1376, height: 190 }
export const TALL = { width: 343, height: 396 }

const MOUTH = 0.45

function stitch([x, y], rx, ry, direction, turns) {
  const turn = (scale) => {
    const r = ry * scale
    const c = direction * rx * 1.45 * scale
    return `C ${x + c} ${y + r} ${x + c} ${y - r} ${x} ${y - r} C ${x - c} ${y - r} ${x - c} ${y + r}`
  }
  const exit = `${x + direction * rx * MOUTH} ${y + ry}`
  return turns === 2
    ? `${turn(1)} ${x} ${y + ry * 1.18} ${turn(1.18)} ${exit}`
    : `${turn(1)} ${exit}`
}

function weave({ key, rx, ry, slack, start, end, directions }) {
  const last = STEPS.length - 1
  return STEPS.reduce((path, step, i) => {
    const [x, y] = step[key]
    const direction = directions[i]
    const mouth = direction * rx * MOUTH
    const pull = direction * slack
    const base = y + ry
    const entry = `${x - mouth - pull} ${base} ${x - mouth} ${base}`
    const loop = stitch(step[key], rx, ry, direction, i === last ? 2 : 1)
    const exit = i === last ? end : `C ${x + mouth + pull} ${base}`
    return `${path} ${entry} ${loop} ${exit}`
  }, start)
}

export const widePath = weave({
  key: 'wide',
  rx: 120,
  ry: 55,
  slack: 72,
  start: 'M -520 40 C -300 40',
  end: 'C 1440 151 1440 300 1290 340',
  directions: [1, 1, 1, 1, 1],
})

export const tallPath = weave({
  key: 'tall',
  rx: 72,
  ry: 29,
  slack: 76,
  start: 'M -120 30 C -60 30',
  end: 'C 30 371 0 392 -90 392',
  directions: [1, 1, -1, 1, -1],
})

const variant = [
  [584, 480],
  [597, 478],
  [610, 475],
  [623, 470],
  [636, 463],
  [649, 456],
  [662, 452],
  [675, 449],
  [688, 447],
  [701, 446],
  [714, 446],
  [727, 445],
  [740, 441],
  [753, 440],
  [766, 439],
  [779, 435],
  [792, 431],
  [805, 427],
  [818, 426],
  [831, 426],
  [844, 426],
  [857, 425],
  [870, 424],
  [883, 423],
  [896, 420],
  [909, 415],
  [922, 412],
  [935, 411],
  [948, 411],
  [961, 409],
  [974, 408],
  [987, 407],
  [1000, 407],
  [1013, 407],
  [1026, 408],
  [1039, 406],
  [1052, 403],
  [1065, 399],
  [1078, 396],
  [1091, 396],
  [1104, 397],
  [1117, 398],
  [1130, 398],
  [1143, 396],
  [1156, 391],
  [1169, 389],
  [1182, 388],
  [1195, 387],
  [1208, 384],
  [1221, 382],
  [1234, 382],
  [1247, 384],
  [1260, 384],
  [1273, 382],
  [1286, 377],
  [1299, 374],
  [1312, 369],
  [1325, 367],
  [1338, 368],
  [1351, 370],
  [1364, 368],
  [1377, 369],
  [1390, 368],
  [1403, 370],
  [1416, 370],
  [1429, 368],
  [1442, 366],
  [1455, 366],
  [1468, 366],
  [1481, 362],
  [1494, 360],
  [1507, 362],
  [1520, 364],
  [1533, 362],
  [1546, 360],
  [1559, 362],
  [1572, 358],
  [1580, 357],
]

export const DASHBOARD = { width: 1662, height: 946 }
export const variantPath = `M ${variant.map((point) => point.join(' ')).join(' L ')}`
export const variantEnd = variant.at(-1)

export function pointOnVariant(x) {
  const next = variant.findIndex((point) => point[0] >= x)
  if (next === -1) return variantEnd
  if (next === 0) return variant[0]
  const [x1, y1] = variant[next - 1]
  const [x2, y2] = variant[next]
  return [x, y1 + ((y2 - y1) * (x - x1)) / (x2 - x1)]
}

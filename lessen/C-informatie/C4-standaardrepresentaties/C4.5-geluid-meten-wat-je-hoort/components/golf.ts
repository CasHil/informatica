export const W = 600
export const H = 300
export const golf = (t: number) => 4 * Math.sin((2 * Math.PI * t) / 8 + 0.6)
export const x = (t: number) => 20 + (t / 16) * (W - 40)
export const y = (v: number) => H / 2 - (v / 4) * (H / 2 - 24)
export const echt = Array.from({ length: 161 }, (_, i) => `${x(i / 10).toFixed(1)},${y(golf(i / 10)).toFixed(1)}`).join(' ')

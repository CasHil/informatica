export const UREN = [1, 2, 3, 4, 5, 6, 7, 8]
export const CIJFERS = [3.5, 4.5, 4, 6, 6.5, 6, 8, 8.5]

export function tekenvlak(W: number, H = 300) {
  const L = 36
  const R = 10
  const T = 10
  const B = 34
  const px = (x: number) => L + (x / 9) * (W - L - R)
  const py = (y: number) => H - B - (y / 10) * (H - T - B)
  return { W, H, L, R, T, B, px, py }
}

export function vind<T>(lijst: readonly T[], test: (x: T) => boolean): T {
  const gevonden = lijst.find(test)
  if (gevonden === undefined) throw new Error('Dit staat niet in de lijst')
  return gevonden
}

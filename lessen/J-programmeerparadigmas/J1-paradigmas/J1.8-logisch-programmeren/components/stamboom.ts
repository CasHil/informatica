export const STAMBOOM = [
  ['ouder', 'sam', 'noor'],
  ['ouder', 'sam', 'yara'],
  ['ouder', 'noor', 'daan'],
  ['ouder', 'noor', 'fenna'],
  ['ouder', 'yara', 'mees'],
  ['vrouw', 'noor'],
  ['vrouw', 'yara'],
  ['vrouw', 'fenna'],
]

export const feittekst = ([naam, ...rest]: string[]) => `${naam}(${rest.join(', ')})`

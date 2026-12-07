// Gegevens van volleybalclub Smash (verzonnen), zoals in H1.1 en H1.2, als tabellen.
export const lid = {
  id: 'lid', naam: 'leden',
  kolommen: ['lid_id', 'naam', 'geboortejaar', 'woonplaats', 'team_id'],
  sleutel: ['lid_id'], verwijst: ['team_id'],
  rijen: [
    [1, 'Yara', 2005, 'Zeist', 1],
    [2, 'Fenna', 2003, 'Zeist', 1],
    [3, 'Lotte', 2006, 'Utrecht', 1],
    [4, 'Sam', 2009, 'Zeist', 2],
    [5, 'Noor', 2009, 'Zeist', 2],
    [6, 'Ravi', 2008, 'Utrecht', 2],
    [7, 'Daan', 1998, 'Utrecht', 3],
    [8, 'Milan', 2000, 'Zeist', 3],
  ],
}
export const team = {
  id: 'team', naam: 'teams',
  kolommen: ['team_id', 'naam', 'trainingsdag', 'trainer_id'],
  sleutel: ['team_id'], verwijst: ['trainer_id'],
  rijen: [
    [1, 'Dames 1', 'dinsdag', 1],
    [2, 'Jeugd 16', 'woensdag', 2],
    [3, 'Heren 1', 'donderdag', 1],
  ],
}
export const teamFout = {
  id: 'teamFout', naam: 'teams (verwijzing aan de verkeerde kant?)',
  kolommen: ['team_id', 'naam', 'lid_id'],
  sleutel: ['team_id'], verwijst: ['lid_id'],
  rijen: [
    ['1', 'Dames 1', '1 en 2 en 3'],
    ['2', 'Jeugd 16', '4 en 5 en 6'],
  ],
}
export const toernooi = {
  id: 'toernooi', naam: 'toernooien',
  kolommen: ['toernooi_id', 'naam', 'datum', 'plaats'],
  sleutel: ['toernooi_id'],
  rijen: [
    [1, 'Voorjaarscup', '17 april', 'Zeist'],
    [2, 'Beachtoernooi', '12 juni', 'Zandvoort'],
    [3, 'Herfstcup', '9 oktober', 'Utrecht'],
  ],
}
// Eerste poging: een kolom toernooi_id in lid. Past niet voor Yara.
export const lidA = {
  id: 'lidA', naam: 'leden',
  kolommen: ['lid_id', 'naam', 'toernooi_id'],
  sleutel: ['lid_id'],
  rijen: [[1, 'Yara', '1 en 2 en 3'], [2, 'Fenna', ''], [4, 'Sam', '1'], [7, 'Daan', '1 en 3']],
}
// Tweede poging: een kolom per toernooi.
export const lidB = {
  id: 'lidB', naam: 'leden',
  kolommen: ['lid_id', 'naam', 'toernooi_1', 'toernooi_2', 'toernooi_3'],
  sleutel: ['lid_id'],
  rijen: [[1, 'Yara', 1, 2, 3], [2, 'Fenna', '', '', ''], [4, 'Sam', 1, '', ''], [7, 'Daan', 1, 3, '']],
}
export const inschrijving = {
  id: 'inschrijving', naam: 'inschrijvingen',
  kolommen: ['inschrijving_id', 'lid_id', 'toernooi_id', 'betaald'],
  sleutel: ['inschrijving_id'], verwijst: ['lid_id', 'toernooi_id'],
  rijen: [
    [1, 1, 1, 'ja'], [2, 4, 1, 'ja'], [3, 7, 1, 'nee'], [4, 3, 1, 'ja'],
    [5, 1, 2, 'ja'], [6, 5, 2, 'nee'], [7, 8, 2, 'ja'],
    [8, 1, 3, 'nee'], [9, 6, 3, 'ja'], [10, 7, 3, 'ja'],
  ],
}

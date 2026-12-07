/**
 * Afspraken en hun technische partner, zes paren in drie stappen.
 * E2.2 en E2.3 leren: versleuteling, hash met zout, tweede stap, updates, firewall, back-up.
 * Goedkeuringsstap, rollen en logbestanden zijn niet uit E2 en hier nieuw (uitE2: false).
 */
export interface Koppel {
  naam: string
  afspraak: string
  techniek: string
  zonder: string
  /** Staat de techniek in E2.2 of E2.3? Anders is het hier nieuw. */
  uitE2: boolean
}
export const stappen: Koppel[][] = [
  [
    {
      naam: 'Wachtwoordmanager en tweestapsverificatie',
      afspraak: 'Iedereen gebruikt ze, voor elk account.',
      techniek: 'De tweede stap uit E2.3 (tweestapsverificatie): iets wat je weet en iets wat je hebt',
      uitE2: true,
      zonder: 'De tweede stap staat uit, want het is gedoe. Eén gestolen wachtwoord is dan genoeg.',
    },
    {
      naam: 'Updatebeleid',
      afspraak: 'Elke eerste maandag werken we alles bij.',
      techniek: 'Updates (E2.3) dichten bekende kwetsbaarheden in software',
      uitE2: true,
      zonder: 'Updates blijven op "later" staan. De bekende gaten blijven open.',
    },
  ],
  [
    {
      naam: 'Vierogenprincipe',
      afspraak: 'Een betaling gaat pas door als een tweede persoon meekijkt.',
      techniek: 'Een goedkeuringsstap in het systeem: twee personen nodig',
      uitE2: false,
      zonder: 'Eén vergissing, of één nepbericht van "de voorzitter", is genoeg.',
    },
    {
      naam: 'Minste rechten',
      afspraak: 'Iedereen krijgt alleen de rechten die hij nodig heeft.',
      techniek: 'Accounts met rollen: toegangsbeheer',
      uitE2: false,
      zonder: 'Iedereen is beheerder. Eén gekaapt account kan alles zien en wissen.',
    },
  ],
  [
    {
      naam: 'Meldcultuur',
      afspraak: 'Wie iets raars ziet, meldt het meteen, zonder straf.',
      techniek: 'Logbestanden: wie deed wat, en wanneer',
      uitE2: false,
      zonder: 'Uit schaamte zegt niemand iets. Het lek groeit een week door.',
    },
    {
      naam: 'Incidentplan',
      afspraak: 'Eén A4 met wie wat doet bij een inbraak.',
      techniek: 'Back-ups (E2.3) en versleuteling (E2.2)',
      uitE2: true,
      zonder: 'In paniek bedenk je het ter plekke. Je vergeet iemand te waarschuwen.',
    },
  ],
]

/** Afspraken en hun technische partner (E2), zes paren in drie stappen. */
export interface Koppel {
  naam: string
  afspraak: string
  techniek: string
  zonder: string
}
export const stappen: Koppel[][] = [
  [
    {
      naam: 'Wachtwoordmanager en tweestapsverificatie',
      afspraak: 'Iedereen gebruikt ze, voor elk account.',
      techniek: 'Tweestapsverificatie: iets wat je weet en iets wat je hebt',
      zonder: 'De tweede stap staat uit, want het is gedoe. Eén gestolen wachtwoord is dan genoeg.',
    },
    {
      naam: 'Updatebeleid',
      afspraak: 'Elke eerste maandag werken we alles bij.',
      techniek: 'Updates dichten bekende kwetsbaarheden in software',
      zonder: 'Updates blijven op "later" staan. De bekende gaten blijven open.',
    },
  ],
  [
    {
      naam: 'Vierogenprincipe',
      afspraak: 'Een betaling gaat pas door als een tweede persoon meekijkt.',
      techniek: 'Een goedkeuringsstap in het systeem: twee personen nodig',
      zonder: 'Eén vergissing, of één nepbericht van "de voorzitter", is genoeg.',
    },
    {
      naam: 'Minste rechten',
      afspraak: 'Iedereen krijgt alleen de rechten die hij nodig heeft.',
      techniek: 'Accounts met rollen: toegangsbeheer',
      zonder: 'Iedereen is beheerder. Eén gekaapt account kan alles zien en wissen.',
    },
  ],
  [
    {
      naam: 'Meldcultuur',
      afspraak: 'Wie iets raars ziet, meldt het meteen, zonder straf.',
      techniek: 'Logbestanden: wie deed wat, en wanneer',
      zonder: 'Uit schaamte zegt niemand iets. Het lek groeit een week door.',
    },
    {
      naam: 'Incidentplan',
      afspraak: 'Eén A4 met wie wat doet bij een inbraak.',
      techniek: 'Back-ups en versleutelde opslag',
      zonder: 'In paniek bedenk je het ter plekke. Je vergeet iemand te waarschuwen.',
    },
  ],
]

/**
 * Zeven berichten voor les F4.1. Alle adressen eindigen op example.nl,
 * geen echte namen of bedrijven. Eén bron voor de berichtkaart en de matrix.
 */
export type Hefboom = 'haast' | 'autoriteit' | 'angst' | 'beloning' | 'vertrouwdheid'
export const hefbomen: Hefboom[] = ['haast', 'autoriteit', 'angst', 'beloning', 'vertrouwdheid']

export interface Deel {
  t: string
  /** Uitleg bij dit stukje. Zonder hint is het gewone tekst. */
  hint?: string
  hefboom?: Hefboom
}
export interface Regel {
  label?: string
  delen: Deel[]
}
export interface Bericht {
  nr: number
  soort: 'email' | 'chat' | 'telefoon'
  /** Korte naam voor de matrix. */
  kort: string
  echt: boolean
  /** Wie ontvangt dit bericht, boven de kaart. */
  context: string
  /** Chat: de naam boven het gesprek. Telefoon: de titel van het gesprek. */
  kop?: Deel
  regels: Regel[]
}

export const berichten: Bericht[] = [
  {
    nr: 1, soort: 'email', kort: 'Pakket', echt: false,
    context: 'Aan Yara',
    regels: [
      { label: 'Van', delen: [{ t: 'PakketPunt Klantenservice <klantenservice@pakket-bezorging.example.nl>', hint: 'De naam en het adres passen niet bij elkaar. Een afzender is zo na te maken.' }] },
      { label: 'Onderwerp', delen: [{ t: 'Uw pakket wacht: actie vereist' }] },
      { delen: [{ t: 'Beste klant,', hint: 'Ze kennen je naam niet. Dit bericht gaat naar heel veel mensen.' }] },
      { delen: [
        { t: 'Uw pakket kon niet worden bezorgd. Betaal ' },
        { t: 'binnen 2 uur', hint: 'Je krijgt geen tijd om na te denken of na te vragen.', hefboom: 'haast' },
        { t: ' € 1,95 verzendkosten, anders ' },
        { t: 'wordt uw pakket vernietigd en krijgt u een boete', hint: 'Een dreigement: je raakt iets kwijt of moet extra betalen.', hefboom: 'angst' },
        { t: '.' },
      ] },
      { delen: [{ t: 'https://betaal-nu.example.nl/pakket', hint: 'De link gaat naar een site die niets met een bezorger te maken heeft.' }] },
    ],
  },
  {
    nr: 2, soort: 'email', kort: 'Nieuw wachtwoord', echt: true,
    context: 'Aan Yara',
    regels: [
      { label: 'Van', delen: [{ t: 'Fotoclub <noreply@fotoclub.example.nl>', hint: 'Naam en adres passen bij elkaar. Het is een club waar jij een account hebt.' }] },
      { label: 'Onderwerp', delen: [{ t: 'Nieuw wachtwoord instellen' }] },
      { delen: [{ t: 'Hoi Yara,' }] },
      { delen: [
        { t: 'Je hebt ' },
        { t: 'zojuist gevraagd', hint: 'Klopt dit met wat Yara net deed? Ja: ze had zelf op "wachtwoord vergeten" gedrukt.' },
        { t: ' om een nieuw wachtwoord. Kies het via deze link:' },
      ] },
      { delen: [{ t: 'https://fotoclub.example.nl/nieuw-wachtwoord', hint: 'De link gaat naar dezelfde site als de afzender.' }] },
      { delen: [
        { t: 'De link werkt ' },
        { t: '30 minuten', hint: 'Ook echte berichten hebben soms een tijdslimiet. Hier is dat normaal.', hefboom: 'haast' },
        { t: '. ' },
        { t: 'Heb je dit niet gevraagd? Dan hoef je niets te doen.', hint: 'Geen dreigement: als je niets doet, gebeurt er niets.' },
      ] },
    ],
  },
  {
    nr: 3, soort: 'chat', kort: 'Hoi mam', echt: false,
    context: 'Aan de moeder van een klasgenoot',
    kop: { t: 'Onbekend nummer', hint: 'Je kent dit nummer niet.' },
    regels: [
      { delen: [
        { t: 'Hoi mam!', hint: 'Het klinkt als je eigen kind. Dat vertrouw je meteen.', hefboom: 'vertrouwdheid' },
        { t: ' Mijn telefoon is in het water gevallen. Dit is mijn nieuwe nummer.' },
      ] },
      { delen: [
        { t: 'Kun je nu een rekening voor me betalen? ' },
        { t: 'Het moet vandaag nog.', hint: 'Er is haast, dus je belt niet eerst even.', hefboom: 'haast' },
      ] },
      { delen: [
        { t: 'Ik leg het later uit. ' },
        { t: 'Bellen kan nu niet.', hint: 'Ze zorgen dat je het niet kunt controleren.' },
      ] },
    ],
  },
  {
    nr: 4, soort: 'chat', kort: 'Sam', echt: true,
    context: 'Aan Yara',
    kop: { t: 'Sam (staat in je contacten)', hint: 'Een contact dat je kent, via een nummer dat je al had.' },
    regels: [
      { delen: [
        { t: 'Hé Yara, weet jij ' },
        { t: 'wat we voor dinsdag moeten maken?', hint: 'Het gaat over iets wat jullie echt delen. Je kunt het nagaan.' },
        { t: ' Ik kan de opgave niet vinden.' },
      ] },
      { delen: [
        { t: 'Geen haast, hoor.', hint: 'Geen druk, geen geld en geen inloggegevens.' },
      ] },
    ],
  },
  {
    nr: 5, soort: 'telefoon', kort: 'Telefoon bank', echt: false,
    context: 'Aan een opa of oma. Dit zegt de beller.',
    kop: { t: 'Beller zonder nummer' },
    regels: [
      { delen: [
        { t: 'Goedemiddag, u spreekt met ' },
        { t: 'meneer De Vries van de beveiligingsafdeling van uw bank', hint: 'Een belangrijke functie, dus je gelooft hem snel. Of het klopt, weet je niet.', hefboom: 'autoriteit' },
        { t: '.' },
      ] },
      { delen: [
        { t: 'Er wordt ' },
        { t: 'nu geld van uw rekening afgeschreven', hint: 'Je schrikt, en wie schrikt denkt minder helder.', hefboom: 'angst' },
        { t: ' door criminelen.' },
      ] },
      { delen: [
        { t: 'Blijft u aan de lijn.', hint: 'Je mag niet ophangen en niet nadenken.', hefboom: 'haast' },
        { t: ' Ik stuur u een code: ' },
        { t: 'leest u die aan mij voor?', hint: 'Een echte medewerker vraagt nooit om een code die je net kreeg.' },
        { t: ' Dan stop ik het meteen.' },
      ] },
    ],
  },
  {
    nr: 6, soort: 'email', kort: 'Prijs', echt: false,
    context: 'Aan Yara',
    regels: [
      { label: 'Van', delen: [{ t: 'Winactie Spelplein <prijs@winactie-spelplein.example.nl>', hint: 'Een afzender die je niet kent, van een actie waar je niet aan meedeed.' }] },
      { label: 'Onderwerp', delen: [{ t: 'Je hebt gewonnen!' }] },
      { delen: [
        { t: 'Gefeliciteerd Yara! Je hebt ' },
        { t: 'een nieuwe spelcomputer gewonnen', hint: 'Een prijs voor iets waar jij niet aan meedeed. Dat klinkt te mooi.', hefboom: 'beloning' },
        { t: '.' },
      ] },
      { delen: [
        { t: 'Claim hem ' },
        { t: 'binnen 24 uur', hint: 'Weer een klok. Wie snel is, vraagt niet door.', hefboom: 'haast' },
        { t: ', anders gaat hij naar iemand anders.' },
      ] },
      { delen: [
        { t: 'Je adres doorgeven? ' },
        { t: 'Log in met je schoolaccount:', hint: 'Een prijs hoeft nooit je inlogcode. Daar gaat het ze om.' },
      ] },
      { delen: [{ t: 'https://claim-prijs.example.nl' }] },
    ],
  },
  {
    nr: 7, soort: 'chat', kort: 'Filmpje', echt: false,
    context: 'Aan Yara, van het account van Daan uit haar klas',
    kop: { t: 'Daan (staat in je contacten)', hint: 'Het komt van een vriend, dus je let minder op. Een account kan ook overgenomen zijn.', hefboom: 'vertrouwdheid' },
    regels: [
      { delen: [{ t: 'Hé Yara!! Heb je dit al gezien?' }] },
      { delen: [
        { t: 'Jij staat in dit filmpje.', hint: 'Je schrikt en je wilt weten wat erop staat.', hefboom: 'angst' },
        { t: ' Iedereen heeft het erover.' },
      ] },
      { delen: [
        { t: 'Kijk snel', hint: 'Hij wordt "zo verwijderd": weer haast.', hefboom: 'haast' },
        { t: ', hij wordt zo verwijderd: ' },
        { t: 'https://filmpje-delen.example.nl/yara', hint: 'Een link die je niet verwachtte. Ook niet als een vriend hem stuurt.' },
      ] },
    ],
  },
]

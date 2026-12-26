# Werkblad N2.5: Eindopdracht: beveiligingsadvies voor een echte toepassing

Naam: ............................................  Klas: ..............

**Dit leer je.** Je geeft een organisatie raad over hoe ze haar gegevens beschermt.

Jij adviseert een kleine organisatie: je tekent haar toepassing, zoekt de zwakke plekken, kiest maatregelen met hun grens en zegt wat er overblijft. Je probeert niets uit op een echt systeem: dat is strafbaar. De organisaties bestaan niet echt. Overleggen mag, maar je schrijft je eigen advies en je kunt elke keuze zelf uitleggen.

> **De vier vragen bij elke rij**
>
> 1. Welk risico, en welke score?
> 2. Welke maatregel, en is het techniek of organisatie?
> 3. Wat is de grens: welke aanval of fout komt er nog doorheen?
> 4. Wat blijft er over, met een nieuwe score?

## Stap 1: Plan je werk

| Mijlpaal | Wanneer | Afgetekend door docent |
| --- | --- | --- |
| M1 Schets, gegevens en twee risico's met reden en score klaar | 0:29 in de les | |
| M2 Minstens drie maatregelen met grens voor je hoogste risico's, restrisico begonnen | 0:40 in de les | |
| M3 Het complete advies ingeleverd | ............ (datum) | |
| M4 Uitleg van één rij in een gesprek van twee minuten | wordt nog afgesproken | |

Schat hoeveel minuten je thuis nog nodig hebt (havo: reken op 35, vwo op 45): ............ minuten.

## Hierop word je beoordeeld

| Onderdeel | Weging | Dit betekent niveau 2 (goed) |
| --- | --- | --- |
| 1 Toepassing en gegevens | 10 | Een duidelijke schets met onderdelen, gebruikers en gegevens; bij elk gegeven de belangrijkste eigenschap (vertrouwelijk, juist of beschikbaar) |
| 2 Risicoanalyse | 25 | Havo vier, vwo vijf risico's, elk met plek, wat gebeurt er, soort (mens, techniek, organisatie), kans en gevolg met een korte reden, en een score die klopt (kans maal gevolg), met erbij of die laag, midden of hoog is |
| 3 Technische maatregelen | 20 | Bij je hoogste risico's (havo de twee hoogste, vwo alle met score 6 of meer) een passende techniek met een concrete grens; minstens twee soorten techniek in het advies; vwo ook waarom niet een andere |
| 4 Organisatorische maatregelen | 15 | Bij dezelfde risico's een regel, werkwijze of oefening met wie, wat en wanneer, en een grens |
| 5 Afweging en restrisico | 10 | Per risico een restrisico met een nieuwe score; een keuze (verkleinen of accepteren) met een reden; vwo ook wat het kost en voor wie |
| 6 Verzorging en werkwijze | 5 | Op tijd ingeleverd, leesbaar, hulp en bronnen vermeld in het logboek |
| 7 Uitleg in het gesprek | 15 | Eén rij zelfstandig uitleggen met de vier vragen |

Niveau 0 is ontbreekt of fout. Niveau 1 is begonnen of niet af. Niveau 3 is meer dan goed (bijvoorbeeld bij risico's alle drie de soorten en een reden voor de volgorde): vraag je docent naar het hele model. Onderdeel 7 is een gesprek per leerling.

## Stap 2: Kies een scenario en teken het

Kies één scenario (of bedenk er een met toestemming van de docent). Teken op papier de onderdelen (apparaten, servers, diensten van anderen), de gebruikers en welke gegevens waar staan. Zet bij elk gegeven (het activum) de belangrijkste eigenschap: moet het geheim blijven, moet het kloppen, of moet het altijd beschikbaar zijn?

**A. Thuiszorg Zonnebloem.** Vijftien zorgverleners bezoeken cliënten thuis. Een app toont het rooster en de afspraken met korte notities (wat een cliënt nodig heeft). De notities staan op een server bij een hostingbedrijf (een bedrijf dat servers verhuurt). Het kantoor heeft twee medewerkers die de roosters maken.

**B. Sporthal Waterlelie.** Leden komen binnen met een app op hun telefoon die de deur opent. De sporthal heeft een ledenlijst (namen, abonnement), een kassa in het café en een beheerder die tijdelijk een vrijwilliger toegang geeft.

**C. Schoolkantine Smul.** Leerlingen bestellen via een site en betalen via een betaaldienst van een ander bedrijf. De kantine heeft drie medewerkers, waaronder twee scholieren met een bijbaan. Bestellingen komen op een scherm in de keuken.

**D. Stichting Boekenlift.** Vrijwilligers lenen boeken uit aan kinderen in een wijk. Een gedeelde online map heeft de ledenlijst, de uitleenlijst en een lijst met adressen. Vrijwilligers wisselen vaak.

**E. Festival Zomerklank.** Bezoekers kopen online kaartjes met een code en laten die bij de ingang scannen. De organisatie heeft een kaartverkoopsite en een scanapp voor de medewerkers bij de poort. Vrijwilligers werken alleen op de festivaldag.

Fietsdeel is het voorbeeld uit de les en is geen scenario.

Mijn scenario: ............................................

Schets:

(ruimte voor een tekening, ongeveer een halve pagina)

Gegevens en eigenschap:

| Gegeven | Wie gebruikt het | Belangrijkste eigenschap |
| --- | --- | --- |
| | | |
| | | |
| | | |

## Stap 3: Beschrijf de risico's

Schrijf voor M1 twee risico's, thuis maak je het aantal af: havo vier, vwo vijf. Gebruik de methode van de risicoanalyse (les N1.5). Kans en gevolg zijn cijfers van 1 tot 3, met een korte reden. Score = kans × gevolg; 6 of meer is hoog, 3 of 4 midden, 1 of 2 laag. De plek is de kwetsbaarheid, "wat gebeurt er" is de bedreiging. De eerste rij is een voorbeeld uit de les.

Soort. Mens: iemand maakt een fout of laat zich misleiden. Techniek: een zwakke plek in een apparaat of programma. Organisatie: er mist een afspraak, een controle of een oefening.

| # | Plek | Wat gebeurt er | Soort | Kans en reden | Gevolg en reden | Score (laag, midden, hoog) |
| --- | --- | --- | --- | --- | --- | --- |
| Fietsdeel | beheerportaal | beheerder hergebruikt een wachtwoord | mens | 3: gebeurt vaak | 3: portaal ziet alle ritten | 9 (hoog) |
| 1 | | | | | | |
| 2 | | | | | | |
| 3 | | | | | | |
| 4 (havo en vwo) | | | | | | |
| 5 (vwo) | | | | | | |

Welk risico heeft de hoogste score? Nummer: ......

Welk risico heeft de laagste score? Nummer: ......

Staat de versleuteling zelf lager dan een menselijke fout? Ja / nee, want: ............................................

## Stap 4: Kies maatregelen met hun grens

Havo: bij de twee hoogste risico's. Vwo: bij elk risico met score 6 of meer. Per risico een technische maatregel én een organisatorische maatregel, elk met een grens. Eén rij (één maatregel) is ongeveer drie minuten; voor M2 schrijf je er drie.

Technische maatregelen om uit te kiezen (mag ook een andere uit de lessen over wachtwoorden en maatregelen, of over sleutels en certificaten):

| Techniek | Doet | Les (waar je het leerde) |
| --- | --- | --- |
| versleutelen (gedeelde sleutel, sleutelpaar of hybride) | maakt de inhoud onleesbaar voor een luisteraar | N2.2, twee sleutels |
| handtekening en certificaat | laat zien van wie iets komt en dat het niet is veranderd | N2.3, bewijzen wie je bent |
| passkey | de server bewaart geen wachtwoord; er is niets om te hergebruiken | N2.3, bewijzen wie je bent |
| tweede stap | met alleen een gelekt wachtwoord kom je nog niet binnen | E2.3 wachtwoorden |
| uitdaging en antwoord | een afgeluisterd antwoord werkt niet een tweede keer | N2.3, bewijzen wie je bent |
| hash met zout | gelekte wachtwoordlijsten zijn minder bruikbaar | E2.3 wachtwoorden |
| updates | bekende fouten worden gedicht | E2.3 wachtwoorden |

Organisatorische maatregelen: back-up met 3-2-1 en een herstelproef, minste rechten, beleid (wie, wat, wanneer), een geoefend draaiboek, training tegen nepmails (N1.4; training alleen is niet genoeg).

Vul de nieuwe score in bij de laatste maatregel van elk risico.

| Risico | Maatregel | Techniek of organisatie | Wat dekt het | Grens: wat niet | Nieuwe score |
| --- | --- | --- | --- | --- | --- |
| Fietsdeel 1 | passkey | techniek | geen wachtwoord om te hergebruiken | telefoon kwijt | |
| Fietsdeel 1 | minste rechten, elk kwartaal nakijken | organisatie | een gehackt account kan minder | mensen omzeilen regels | 1 × 2 = 2 |
| | | | | | |
| | | | | | |
| | | | | | |
| | | | | | |
| | | | | | |

## Stap 5: Kies je techniek en bepaal wat overblijft

Kies minstens twee soorten techniek uit het advies en leg uit waarom (havo: één zin per keuze; vwo: ook waarom niet een andere).

| Techniek | Waar in mijn toepassing | Waarom deze | Waarom niet een andere (vwo) |
| --- | --- | --- | --- |
| | | | |
| | | | |

Restrisico per risico: wat blijft er over na de maatregelen, met nieuwe kans, gevolg en score (laag, midden of hoog)?

............................................................................................................

Keuze uit de vier mogelijkheden van de risicoanalyse voor wat overblijft (verkleinen, vermijden, overdragen of accepteren) en de reden (havo: accepteren of nog iets doen; vwo: ook waarom niet overdragen of vermijden): ............................................................

Wat het kost, in tijd of geld, en voor wie: ............................................................

## Stap 6: Controleer je werk en vul je logboek in

Vink af wat klopt:

- [ ] Elk risico heeft een kans en een gevolg met reden, een score die klopt met kans × gevolg, en een soort.
- [ ] Mijn hoogste risico's (havo twee, vwo alle met score 6 of meer) hebben een technische en een organisatorische maatregel.
- [ ] Elke maatregel heeft een grens ("welke aanval komt er nog doorheen?").
- [ ] Bij elk risico staat een restrisico met een nieuwe score, en ik heb gekozen tussen verkleinen en accepteren, met reden.
- [ ] Ik heb minstens twee soorten techniek gekozen en kan zeggen waarom.
- [ ] Ik heb niets uitgeprobeerd op een echt systeem.
- [ ] Ik kan elke rij uitleggen met de vier vragen.

Logboek: welke hulp heb ik gebruikt (AI-hulp, boek, klasgenoot, site) en voor welk onderdeel?

| Wat | Voor welk onderdeel | Wat heb ik zelf aangepast |
| --- | --- | --- |
| | | |

Terugblik (één zin): wat doe ik een volgende keer anders? ............................................

Uitleg voorbereiden: ik kies rij nummer ...... en kan de vier vragen daarbij zeggen.

## Stap 7: Val je eigen advies aan (extra)

Bestaat er een aanval of fout die langs twee van je maatregelen tegelijk komt? Beschrijf hem in drie zinnen. Geef de score (kans maal gevolg) en zeg wat je nu aan je advies verandert. Is er geen? Leg dan uit waarom niet.

............................................................................................................

## Exit-ticket (inleveren bij de deur)

1. Mijn zwaarste risico met plek, soort en score: ............................................
2. Een technische en een organisatorische maatregel erbij, met de grens: ............................................
3. Wat blijft er over, met een nieuwe score? Verklein of accepteer ik het, en waarom? ............................................
4. Thuis nog nodig: ............ minuten. Wat moet ik nog doen? ............................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Stap 2, hint 1.** Wie gebruikt de toepassing, en op welk apparaat?
- **Stap 2, hint 2.** Volg één gegeven: waar wordt het ingevoerd, bewaard en gelezen?
- **Stap 3, hint 1.** Loop de pijlen in je schets langs. Wat kan daar misgaan?
- **Stap 3, hint 2.** Denk ook aan een vergissing van een medewerker en aan een ontbrekende afspraak.
- **Stap 3, hint 3.** Kans: hoe vaak gebeurt dit? Gevolg: wie heeft er last van, en hoe erg?
- **Stap 4, hint 1.** Begin bij je hoogste score. Wat maakt die aanval mogelijk?
- **Stap 4, hint 2.** Zoek in de tabel wat precies die oorzaak aanpakt.
- **Stap 4, hint 3.** Voor de grens: stel dat de maatregel er is. Hoe kan het dan toch misgaan?
- **Stap 5, hint 1.** Geef het risico opnieuw een kans en een gevolg, met je maatregelen erbij.
- **Stap 5, hint 2.** Is nog een maatregel meer waard dan hij kost?
- **Stap 7, hint 1.** Kijk naar de grenzen van twee maatregelen bij hetzelfde risico. Kunnen die tegelijk gebeuren?

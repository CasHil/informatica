# Werkblad L4.3: Eindopdracht, een netwerk ontwerpen en beveiligen

Namen: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Jullie adviseren een kleine organisatie: je tekent het netwerk, zoekt de dreigingen, kiest maatregelen met hun grens en zegt wat er overblijft. Je probeert niets uit op een echt systeem: dat is strafbaar. De organisaties zijn verzonnen.

## Stap 1: planningsblad

| Mijlpaal | Wanneer | Afgetekend door docent |
| --- | --- | --- |
| M1 Schema, keuze met reden en de eerste dreiging klaar | 0:28 in de les | |
| M2 Minstens drie dreigingen met maatregel en grens, restrisico begonnen | 0:40 in de les | |
| M3 Het complete advies ingeleverd | ............ (datum) | |
| M4 Uitleg van één rij in een gesprek van twee minuten | wordt nog afgesproken | |

Thuis nog nodig volgens ons: ............ minuten. Wie doet wat? ............................................

## Hierop word je beoordeeld

| Onderdeel | Weging | Dit betekent niveau 2 (goed) |
| --- | --- | --- |
| 1 Ontwerp en keuze | 20 | Duidelijk schema; keuze client-server, peer-to-peer of cloud met een reden over gegevens of functies |
| 2 Dreigingsanalyse | 20 | Minstens vier (vwo vijf) dreigingen met plek, handeling, eigenschap die klopt, passief of actief |
| 3 Maatregelen en grenzen | 25 | Bij elke dreiging een passende maatregel met laag en een concrete grens |
| 4 Restrisico en afweging | 10 | Een restrisico dat bij een maatregel hoort en wat de organisatie ermee kan |
| 5 Netwerkkennis | 10 | De route van een bezoeker: naam en resolver, adres, pakketjes met koppen, routers, poort en protocol, allemaal juist |
| 6 Verzorging en werkwijze | 5 | Op tijd, leesbaar, hulp en bronnen vermeld |
| 7 Uitleg in het gesprek | 10 | Eén rij zelfstandig uitleggen met de vier vragen |

Niveau 0 is ontbreekt of fout. Niveau 1 is begonnen. Niveau 3 is meer dan goed: zie je docent voor het hele model. Onderdeel 7 krijgt iedere leerling apart, de andere onderdelen krijgt het tweetal samen.

## Stap 2: scenario kiezen en het netwerk tekenen

Kies één scenario (of bedenk er een met toestemming van de docent). Teken het netwerk: wie of wat zit erin (apparaten, servers, internet, wifi), en welke verbindingen er zijn.

**A. Muziekschool Klankbord.** Zes docenten, 180 leerlingen, drie lokalen. Er is een leerlingenadministratie (namen, contactgegevens, betalingen), een online rooster waarop leerlingen zich aanmelden, en een website. Concerten worden live gestreamd voor ouders; dan is het druk. De docenten werken soms thuis.

**B. Webwinkel Dolfijn.** Twee medewerkers verkopen shirts via een website. Klanten laten naam, adres en e-mail achter, en betalen via een betaaldienst van een ander bedrijf. Bij acties zijn er veel bezoekers tegelijk. De medewerkers werken thuis.

**C. Sportclub De Valk.** 400 leden, een ledenadministratie, een website met wedstrijdschema en uitslagen, en een kantine met een kassa. Vrijwilligers beheren alles met hun eigen laptops en telefoons.

Praktijk Beweegwijs is het voorbeeld uit de les en is geen scenario.

## Stap 3: de keuze

**Welke indeling kies je: client-server, peer-to-peer of cloud?** Leg uit met functies en gegevens:

- Waar staan de gegevens, en wie bewaart wat?
- Wie doet wat (vraagt, antwoordt)?
- Wat is de zwakke schakel van deze indeling?
- Waarom niet een van de andere twee?

## Stap 4: dreigingen

Minstens vier dreigingen van jullie eigen scenario (vwo vijf, waarvan één die volgt uit de gekozen indeling). Eén rij per dreiging. De voorbeeldrij uit de les telt niet mee. Denk ook aan drukte (de volle rij van L1.4: lijkt op een aanval) en aan wat een tussenman kan doen (L4.1).

| # | Plek | Wat doet de aanvaller | Eigenschap | Passief of actief |
| --- | --- | --- | --- | --- |
| voorbeeld (Beweegwijs) | server, beheerpoort | probeert in te loggen als beheerder | vertrouwelijkheid en integriteit | actief |
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 (vwo) | | | | |

## Stap 5: maatregelen en grenzen

Per dreiging één maatregel. De kolom Laag gebruikt de lagen van E1: fysiek, logisch of toepassing (niet de vier netwerklagen van L1.2). Een firewallregel mag een netwerk noemen, zoals 10.0.0.0/24 (L2.1). Kies minstens twee soorten: TLS of VPN (L4.2), firewall (L4.2), hash met zout, tweede stap, updates of back-up (E2.3), versleuteling (E2.2), of cloud (L3.1, alleen als de gedachte klopt).

| # | Maatregel | Laag | Wat dekt het | Wat niet (de grens) |
| --- | --- | --- | --- | --- |
| voorbeeld | firewall: poort 22 alleen voor het adres van de beheerder | logische laag | vreemde adressen komen er niet in | een beheerder met een gelekt wachtwoord |
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 (vwo) | | | | |

## Stap 6: restrisico

**Havo:** schrijf het belangrijkste restrisico op: wat blijft er over nadat alle maatregelen zijn genomen, en wat kan de organisatie daarmee?

**Vwo:** schrijf bij elke maatregel op wat er blijft, en weeg één maatregel af tegen een alternatief (veiligheid tegenover gemak of kosten). Kies en geef een reden.

## Stap 7: netwerkkennis

Een bezoeker typt de naam van jullie site. Beschrijf in vier of vijf zinnen hoe hij bij jullie server komt, met de woorden uit L1 en L2:

- Wat doet de resolver met de naam (L2.2), en wat is het resultaat?
- Welke koppen staan op een pakketje (L1.2): wat staat in de kop internet en wat in de kop transport (poort)?
- Wat leest een router, welke kop vervangt hij, en hoe kiest hij de volgende stap (L2.1)?
- Welk protocol gebruikt de bezoeker met jullie server?
- Bij welke netwerklaag grijpt elk van jullie maatregelen aan (verbinding, internet, transport of toepassing)?

## Stap 8: controlelijst, eigen werk en uitleg

- [ ] Elke dreiging heeft een plek, een eigenschap en passief of actief
- [ ] Elke maatregel heeft een laag en een grens
- [ ] Het restrisico noemt wat blijft, niet wat het kost
- [ ] Er staat minstens één maatregel uit elk van twee soorten
- [ ] We kunnen elke keuze uitleggen

**Eigen werk.** Wat we van anderen of van een AI-hulp hebben gebruikt, en voor welk onderdeel:

............................................................................................

**Uitleg voorbereiden (M4).** Kies één rij van jullie advies waar jij zelf aan hebt gewerkt. Zeg met de vier vragen wat de dreiging is, welke maatregel je kiest, wat hij dekt en wat niet.

Verklaring: "Dit advies hebben wij zelf gemaakt. Wat we van anderen of van een AI-hulp hebben gebruikt, staat hierboven. Ik kan elke keuze uitleggen."

Handtekening: ............................................ ............................................

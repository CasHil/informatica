# Antwoorden N2.5: Eindopdracht, analyse en advies voor een toepassing

Inhoud:

1. [Uitgewerkt voorbeeld: Fietsdeel](#uitgewerkt-voorbeeld-fietsdeel)
2. [Het beoordelingsmodel](#het-beoordelingsmodel): zeven onderdelen met niveaus en weging, en hoe het cijfer wordt berekend
3. [Het gesprek en de regelvragen](#het-gesprek-en-de-regelvragen), en de AI-hulp
4. [De controlemomenten en het exit-ticket](#de-controlemomenten-en-het-exit-ticket)

Het planningsblad en de korte versie van het beoordelingsmodel staan op het [werkblad](werkblad.md): de leerlingen weten vanaf het begin waarop ze beoordeeld worden.

## Uitgewerkt voorbeeld: Fietsdeel

RTTI van de stappen op het werkblad: stap 2 (T2), stap 3 (T2), stap 4 (I), stap 5 (I). Stap 1 en 6 zijn planning en controle en krijgen geen label.

Dit is één goed antwoord; er zijn veel andere goede.

**Toepassing.** Gebruikers openen een fiets met de app op hun telefoon en betalen via een betaaldienst van een ander bedrijf. De app praat met een server bij een hostingbedrijf. Vier medewerkers gebruiken een beheerportaal. Er is een back-up. Gegevens: ritten (wie, waar, wanneer: geheim), betaalgegevens (liggen bij de betaaldienst), de opdracht aan het slot (moet kloppen en moet vers zijn), de beschikbaarheid van de app (moet altijd werken).

**Risico's** (kans en gevolg op de schaal van N1.5, 1 tot 3).

| # | Plek (kwetsbaarheid) | Wat gebeurt er (bedreiging) | Soort | Kans en reden | Gevolg en reden | Score (klasse) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | beheerportaal | een beheerder gebruikt overal hetzelfde wachtwoord, dat elders is gelekt | mens | 3: dit gebeurt vaak en vier beheerders kunnen het doen | 3: het portaal ziet alle ritten | 9 (hoog) |
| 2 | de app | een fout laat gebruikers elkaars ritten zien | techniek | 2: nieuwe versies bevatten soms fouten | 3: ritten van alle gebruikers | 6 (hoog) |
| 3 | telefoon van de gebruiker | een nepmail vraagt om het inlog | mens | 3: veel gebruikers, dus bijna zeker dat er iemand toehapt (N1.4) | 2: één account, niet alle ritten | 6 (hoog) |
| 4 | server en back-up | de server valt uit en de back-up laat zich niet terugzetten | organisatie | 2: uitval komt voor, en niemand heeft het terugzetten geprobeerd | 3: de app ligt dagen stil | 6 (hoog) |
| 5 | het slot | de opdracht aan het slot wordt afgeluisterd en herhaald | techniek | 2: het kan, maar je moet in de buurt zijn | 2: één fiets gaat open | 4 (midden) |
| 6 | versleuteling | de gebruikte versleuteling zelf wordt gekraakt | techniek | 1: de gebruikte versleuteling is door velen getest | 3: alles wat versleuteld is wordt leesbaar | 3 (midden) |

De volgorde is 9, 6, 6, 6, 4, 3: de mensen en de organisatie staan bovenaan, de versleuteling onderaan. Dat is de ontdekking van slide 4 en 5. Kans 1 bij de versleuteling, omdat de gebruikte versleuteling door veel mensen is nagekeken; de zwakke plek is bijna altijd hoe hij wordt gebruikt.

**Maatregelen** (ik werk de risico's met score 6 of meer uit; 5 en 6 krijgen een regel).

| Risico | Maatregel | Soort | Wat dekt het | Grens: wat niet | Nieuwe score |
| --- | --- | --- | --- | --- | --- |
| 1 | passkey (N2.3): de server bewaart alleen het open slot | techniek | geen wachtwoord om te hergebruiken | telefoon kwijt; een herstelroute is nodig | 1 × 2 = 2 |
| 1 | minste rechten per beheerder, elk kwartaal nakijken (N2.4) | organisatie | een gehackt account kan minder | mensen omzeilen een lastige regel | zie boven |
| 2 | een test met twee testaccounts voor elke nieuwe versie, en updates (E2.3) | techniek | de fout valt op voor gebruikers hem zien | een fout die de test niet raakt | 1 × 3 = 3 |
| 2 | beleid: elke wijziging door een tweede persoon bekijken | organisatie | een fout wordt gezien | twee mensen kunnen beide over het hoofd zien | 1 × 3 = 3 |
| 3 | passkey: de passkey werkt alleen op het echte adres (N2.3, met het certificaat dat bij de naam hoort) | techniek | een nepsite krijgt niets bruikbaars | een gebruiker die een code doorgeeft | 2 × 2 = 4 |
| 3 | training: een nepmail melden, en wat je dan doet | organisatie | gebruikers herkennen de mail | een nieuwe truc | 2 × 2 = 4 |
| 4 | 3-2-1 met een kopie die niet meeverandert (N2.4) | techniek en organisatie | herstel na brand of wissen | een kopie die niemand kan terugzetten | 1 × 3 = 3 |
| 4 | herstelproef elk half jaar en een draaiboek (N2.4) | organisatie | je weet dat het werkt en hoe lang het duurt | een ramp die het draaiboek niet noemt | 1 × 2 = 2 |
| 5 | uitdaging en antwoord (N2.3): elke keer een nieuw getal | techniek | een herhaald antwoord werkt niet | de aanvaller die ook de telefoon heeft | 1 × 2 = 2 |
| 6 | een bekende, beproefde versleuteling, hybride (N2.2), niets zelf verzinnen | techniek | de kans dat het zwakke punt in de versleuteling zit, is laag | een sleutel die lekt | 1 × 3 = 3 |

**Cryptokeuze.** Hybride versleuteling voor het verkeer tussen de app en de server: de snelle gedeelde sleutel voor de gegevens, het sleutelpaar om hem veilig af te spreken (N2.2). Een certificaat bij de naam van de server, zodat de app het echte adres herkent (N2.3). Een handtekening op de opdracht aan het slot, zodat een ander hem niet kan maken (N2.3). Waarom niet een gedeelde sleutel alleen: de app en de server moeten hem dan eerst veilig uitwisselen, en bij vele duizenden gebruikers zijn dat vele sleutels (N2.2: n(n−1)/2).

**Restrisico en afweging.** Na deze maatregelen blijven over: de telefoon die kwijtraakt, een beheerder met te veel rechten voor even, en een back-up die in de praktijk toch niet snel terug te zetten is. De hoogste score wordt 4 (de nepmail), dus Fietsdeel verkleint en accepteert dit restrisico: het kost 50 euro per maand voor de passkey en de training, plus een extra handeling per inlog. Keuze uit de vier van N1.5: bij alle zes verkleint Fietsdeel eerst; wat overblijft is laag of midden. Plek 3 (4, midden) en plek 6 (3, midden) accepteert Fietsdeel bewust met een reden. Overdragen past bij de betaalgegevens: die laat Fietsdeel bij de betaaldienst, zodat Fietsdeel ze niet zelf hoeft te beveiligen. Afweging: Fietsdeel kiest eerst plek 1 en plek 4, want dat zijn de risico's waarbij een enkele fout alle ritten of alle diensten raakt. Plek 6 accepteert het bedrijf met een reden: de kans is laag en de maatregel (niets zelf verzinnen) kost niets.

## Het beoordelingsmodel

De beoordeling gebruikt dezelfde opzet als het practicum van D1.22 tot en met D1.25: zeven onderdelen met een weging, vier niveaus (0 tot en met 3) en een formule voor het cijfer. De leerlingen kennen de onderdelen en de weging vanaf slide 8, en op het werkblad wat niveau 2 betekent.

| # | Onderdeel | Eindterm | Weging |
| --- | --- | --- | --- |
| 1 | Toepassing en gegevens | N1 | 10 |
| 2 | Risicoanalyse | N1 | 25 |
| 3 | Technische maatregelen | N2 | 20 |
| 4 | Organisatorische maatregelen | N2 | 15 |
| 5 | Afweging en restrisico | N2 | 10 |
| 6 | Verzorging en werkwijze | (werkwijze) | 5 |
| 7 | Uitleg in het gesprek | N1 en N2 | 15 |

Samen: 100.

| # | Niveau 0 | Niveau 1 | Niveau 2 | Niveau 3 |
| --- | --- | --- | --- | --- |
| 1 Toepassing en gegevens | Geen schets of geen gegevens | Een schets met alleen apparaten, of gegevens zonder eigenschap | Duidelijke schets met onderdelen, gebruikers en gegevens; bij elk gegeven de belangrijkste eigenschap | Ook wie wat mag zien of doen en welk deel van een ander bedrijf is (diensten van anderen als eigen risico) |
| 2 Risicoanalyse | Geen risico's | Minder risico's dan bij niveau 2 (havo vier, vwo vijf), of zonder kans, gevolg, score of soort | Havo vier, vwo vijf risico's met plek, wat gebeurt er, soort, kans en gevolg met een korte reden, en een score die klopt met de klasse (kans maal gevolg) | Ook alle drie de soorten (mens, techniek, organisatie) en een lijst die van hoog naar laag is geordend met een reden voor de volgorde |
| 3 Technische maatregelen | Geen techniek | Een naam zonder koppeling aan een risico (bijvoorbeeld "versleuteling") of zonder grens | Bij de hoge risico's (havo de twee hoogste, vwo alle met score 6 of meer) een passende techniek met een concrete grens; minstens twee soorten techniek; vwo ook waarom niet een andere | Ook wat de techniek vraagt aan sleutels of vertrouwen (wie moet wat geheim houden of vertrouwen), en bij havo een keuze tussen twee technieken met een reden |
| 4 Organisatorische maatregelen | Geen regel | Een regel zonder wie, wat of wanneer, of zonder grens | Bij dezelfde risico's een regel, werkwijze of oefening met wie, wat en wanneer, en een grens | Ook hoe je controleert of de regel wordt nageleefd (herstelproef, nakijken, oefenen) |
| 5 Afweging en restrisico | Geen restrisico | Een restrisico dat een nadeel of kostenpost is, of zonder nieuwe score | Per maatregel een restrisico met een nieuwe score; een keuze verkleinen of accepteren met een reden; vwo ook wat het kost en voor wie | Ook een afweging tussen veiligheid en gemak of kosten en een onderbouwde keuze uit alle vier van N1.5, met waarom niet overdragen of vermijden |
| 6 Verzorging en werkwijze | Niet ingeleverd | M3 te laat, of M1 en M2 beide gemist, of geen logboek | Op tijd, leesbaar, hulp en bronnen vermeld in het logboek | Ook controlelijst aangevinkt en een terugblik van één zin |
| 7 Uitleg in het gesprek | Kan de eigen rij niet uitleggen | Legt de rij uit met hulp, maar noemt de grens niet | Legt één rij zelfstandig uit met de vier vragen | Ook antwoord op een "wat als"-vraag en noemt een grens die niet in het advies staat |

Niveau 3 is voor havo en vwo hetzelfde en niet voor iedereen haalbaar; het verschil tussen havo en vwo zit in de eisen van niveau 2 (aantal risico's, hoeveel risico's maatregelen krijgen, "waarom niet een andere", kosten).

**Het cijfer.** Punten per onderdeel = weging × niveau : 3. Het cijfer = 1 + 9 × (totaal aantal punten : 100), afgerond op één decimaal. Hoe zwaar het cijfer meetelt, staat in het PTA van de school. Alle onderdelen op niveau 2: 66,7 punten, cijfer 7,0. Alle niveau 1: 33,3 punten, cijfer 4,0. Alle niveau 3: 100 punten, cijfer 10,0.

**Een voorbeeld.** Een leerling haalt niveau 2, 3, 2, 2, 2, 3 op onderdeel 1 tot en met 6 en 2 bij het gesprek.

| # | Weging | Niveau | Punten |
| --- | --- | --- | --- |
| 1 | 10 | 2 | 6,7 |
| 2 | 25 | 3 | 25,0 |
| 3 | 20 | 2 | 13,3 |
| 4 | 15 | 2 | 10,0 |
| 5 | 10 | 2 | 6,7 |
| 6 | 5 | 3 | 5,0 |
| 7 | 15 | 2 | 10,0 |
| Totaal | 100 | | 76,7 |

Cijfer: 1 + 9 × 0,767 = 7,9.

**Havo en vwo.** Het model geldt voor beide. Het verschil staat in niveau 2: havo vier risico's en maatregelen bij de twee hoogste, vwo vijf risico's en maatregelen bij alle met score 6 of meer; vwo zegt ook waarom niet een andere techniek (onderdeel 3) en wat het kost en voor wie (onderdeel 5).

## Het gesprek en de regelvragen

**Het gesprek (M4), twee minuten per leerling.** Ik laat de leerling een rij kiezen die hij zelf heeft gemaakt en stel twee of drie van deze regelvragen:

- Waarom heeft dit risico deze score? Wat zou het veranderen als de kans lager was?
- Is dit een fout van een mens, van techniek of van de organisatie? Hoe zie je dat?
- Wat doet deze maatregel niet? Welke aanval of fout komt er nog doorheen?
- Wat gebeurt er als je deze maatregel weglaat?
- Waarom deze maatregel en niet een andere? (vwo: waarom niet een andere techniek?)
- Wat blijft er over, en met welke nieuwe score?
- Wat kost het, en voor wie?

Een goed gesprek: de leerling noemt de vier vragen, legt de grens uit met een voorbeeld en kan een "wat als" aan. Niveau 1: noemt maatregel en doel, de grens niet. Niveau 0: kan de eigen rij niet uitleggen.

**Signalen dat het advies niet van de leerling zelf is.** Twee leerlingen met bijna gelijke adviezen die elkaars rijen niet kunnen uitleggen; woorden die de leerling niet kan uitleggen; een tabel die op niveau 3 oogt maar in het gesprek niet te verdedigen is. Ik vraag hetzelfde als bij een gewoon gesprek en kijk of de leerling zijn eigen keuze kan toelichten. Lukt dat niet, dan geldt de afspraak: geen punten voor die onderdelen.

**AI-hulp.** Mag, mits vermeld in het logboek op het werkblad (stap 6). Een advies dat door een AI-hulp is geschreven en dat de leerling niet kan uitleggen, krijgt geen punten voor die rij. Dat is de afspraak uit D1.22 tot en met D1.25 en geldt hier ook. Een AI-hulp kan bij een toepassing meedenken, maar de leerling bepaalt de score en de keuze, en moet ze verdedigen.

**Geen aanval.** Wie in zijn advies een echt systeem heeft getest of aangevallen, krijgt geen cijfer voor die rij en een gesprek met mij: dat is niet de opdracht en het is strafbaar. Het advies blijft op papier.

## De controlemomenten en het exit-ticket

**Controle 1 (slide 2).** B (kans 3, gevolg 2, score 6). **Controle 2 (slide 10).** C (een tweede stap voor beheerders en minste rechten, met grens). **Controle 3 (slide 11).** D (een nepsite die ook de code vraagt: nu kans 2, gevolg 2). **Controle 4 (slide 12).** Schrijf-en-toon: plek, wat gebeurt er, soort, score die klopt met kans maal gevolg. Goed voorbeeld: "Beheerportaal, hergebruikt wachtwoord, mens, 3 × 3 = 9."

**Het exit-ticket (slide 15).** Goede antwoorden:

1. (T2, doel 1) Een risico met plek, soort en score, bijvoorbeeld "bij de server, geen back-up die terug te zetten is, organisatie, 2 × 3 = 6".
2. (I, doel 2) Een technische en een organisatorische maatregel met grens, bijvoorbeeld "een back-up op een andere plek die niet meeverandert (grens: een kopie die niemand kan terugzetten) en een herstelproef elk half jaar (grens: een ramp die het draaiboek niet noemt)".
3. (I, doel 3) Een restrisico met nieuwe score en de keuze, bijvoorbeeld "nieuwe kans 1, gevolg 3: score 3, midden; ik accepteer het, want de maatregel (nog een kopie) kost meer dan het oplevert".
4. Een getal en een lijstje van wat er nog moet (geen label). Wie meer dan 45 minuten schrijft, krijgt van mij een tip om te schrappen.

Veelgemaakte fouten: bij vraag 1 een score die niet klopt met kans maal gevolg, of een nepmail als techniek; bij vraag 2 twee maatregelen van dezelfde soort of een maatregel zonder grens; bij vraag 3 een nieuwe score 0 of "het kost veel" als restrisico.

**Hoe ik het planningsblad lees.** Een leerling die M1 niet haalt, krijgt een tip en een eerste rij samen. Een leerling die M2 niet haalt, schrijft thuis alleen de maatregelentabel af en laat de rest. Ik zet op mijn lijst wie M3 niet haalt en wie een extra les nodig heeft.

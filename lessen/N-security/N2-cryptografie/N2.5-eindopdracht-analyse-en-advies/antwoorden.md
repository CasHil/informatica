# Antwoorden N2.5: Eindopdracht: beveiligingsadvies voor een echte toepassing

Inhoud:

1. [Uitgewerkt voorbeeld: Fietsdeel](#uitgewerkt-voorbeeld-fietsdeel)
2. [Het beoordelingsmodel en het gesprek](#het-beoordelingsmodel-en-het-gesprek): waar het model staat, en de antwoorden op de nieuwe vragen
3. [De controlemomenten en het exit-ticket](#de-controlemomenten-en-het-exit-ticket)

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
| 3 | passkey: de passkey werkt alleen op het echte adres (N2.3, met het certificaat dat bij de naam hoort) | techniek | een nepsite krijgt niets bruikbaars | een nepsite die de gebruiker naar een andere route lokt, zoals inloggen met een code per sms | 2 × 2 = 4 |
| 3 | training: een nepmail melden, en wat je dan doet | organisatie | gebruikers herkennen de mail | een nieuwe truc | 2 × 2 = 4 |
| 4 | 3-2-1 met een kopie die niet meeverandert (N2.4) | techniek en organisatie | herstel na brand of wissen | een kopie die niemand kan terugzetten | 1 × 3 = 3 |
| 4 | herstelproef elk half jaar en een draaiboek (N2.4) | organisatie | je weet dat het werkt en hoe lang het duurt | een ramp die het draaiboek niet noemt | 1 × 2 = 2 |
| 5 | uitdaging en antwoord (N2.3): elke keer een nieuw getal | techniek | een herhaald antwoord werkt niet | de aanvaller die ook de telefoon heeft | 1 × 2 = 2 |
| 6 | een bekende, beproefde versleuteling, hybride (N2.2), niets zelf bedenken | techniek | de kans dat het zwakke punt in de versleuteling zit, is laag | een sleutel die lekt | 1 × 3 = 3 |

**Cryptokeuze.** Hybride versleuteling voor het verkeer tussen de app en de server: de snelle gedeelde sleutel voor de gegevens, het sleutelpaar om hem veilig af te spreken (N2.2). Een certificaat bij de naam van de server, zodat de app het echte adres herkent (N2.3). Een handtekening op de opdracht aan het slot, zodat een ander hem niet kan maken (N2.3). Waarom niet een gedeelde sleutel alleen: de app en de server moeten hem dan eerst veilig uitwisselen, en de server moet voor elke gebruiker een aparte geheime sleutel bewaren: bij n gebruikers n sleutels (n(n−1)/2 uit N2.2 geldt als iedereen met iedereen praat).

**Restrisico en afweging.** Na deze maatregelen blijven over: de telefoon die kwijtraakt, een beheerder met te veel rechten voor even, en een back-up die in de praktijk toch niet snel terug te zetten is. De hoogste score wordt 4 (de nepmail), dus Fietsdeel verkleint en accepteert dit restrisico: het kost 50 euro per maand voor de passkey en de training, plus een extra handeling per inlog. Keuze uit de vier van N1.5: bij alle zes verkleint Fietsdeel eerst; wat overblijft is laag of midden. Plek 3 (4, midden) en plek 6 (3, midden) accepteert Fietsdeel met een reden. Overdragen past bij de betaalgegevens: die laat Fietsdeel bij de betaaldienst, zodat Fietsdeel ze niet zelf hoeft te beveiligen. Afweging: Fietsdeel kiest eerst plek 1 en plek 4, want dat zijn de risico's waarbij een enkele fout alle ritten of alle diensten raakt. Plek 6 accepteert het bedrijf met een reden: de kans is laag en de maatregel (niets zelf bedenken) kost niets.

**Voorbeelden bij de scenario's** (twee risico's per scenario; kans × gevolg). Andere goede antwoorden zijn welkom.

- **A:** telefoon met notities kwijt (mens, 2 × 3 = 6); server valt uit zonder back-up (organisatie, 2 × 3 = 6).
- **B:** vrijwilliger houdt toegang (organisatie, 3 × 2 = 6); nepmail aan de beheerder (mens, 2 × 3 = 6).
- **C:** medewerkers delen één account (mens, 3 × 2 = 6); bestelsite ligt plat in de pauze (techniek, 2 × 2 = 4).
- **D:** oud-vrijwilligers kunnen nog in de map (organisatie, 3 × 3 = 9); link van de map wordt doorgestuurd (mens, 2 × 3 = 6).
- **E:** kaartcode gekopieerd (techniek, 3 × 2 = 6); scanapp valt uit bij de poort (techniek, 2 × 3 = 6).

**Stap 7 (extra).** (I) Een goed antwoord noemt één aanval of fout, zegt waarom beide maatregelen haar niet tegenhouden, geeft een score en past het advies aan. Voorbeeld bij Fietsdeel: een dief pakt de ontgrendelde telefoon van een beheerder. De passkey werkt dan gewoon, en minste rechten laat toe wat die beheerder mag. Kans 1, gevolg 3: score 3. Aanpassing: schermvergrendeling verplicht en het account meteen kunnen blokkeren. "Er is geen" is alleen goed met een uitleg per maatregel.

## Het beoordelingsmodel en het gesprek

Het beoordelingsmodel (zeven onderdelen, niveaus, cijferformule en de regelvragen voor het gesprek) staat in het lesplan, bij "Zelfstandig werken".

**Moment 2b (slide 10).** Nee: de kosten zijn een nadeel, geen grens. De grens van de passkey is de kwijtgeraakte telefoon.

**Wij doen: plek 4 (slide 9).** Organisatie; kans 2, gevolg 3, score 6 (hoog). Organisatorische maatregel: een herstelproef elk half jaar en een draaiboek. Grens: een ramp die het draaiboek niet noemt.

**Sluitvraag bij slide 5.** Een hergebruikt wachtwoord is een kwetsbaarheid van de soort mens. Versleuteling lost het niet op: het wachtwoord zelf is het gat.

## De controlemomenten en het exit-ticket

**Controle 1 (slide 2).** B (kans 3, gevolg 2, score 6). **Controle 2 (slide 10).** C (een tweede stap voor beheerders en minste rechten, met grens). **Controle 3 (slide 11).** D (een nepsite die ook de code vraagt: nu kans 2, gevolg 2). **Controle 4 (slide 12).** Schrijf-en-toon: plek, wat gebeurt er, soort, score die klopt met kans maal gevolg. Goed voorbeeld: "Beheerportaal, hergebruikt wachtwoord, mens, 3 × 3 = 9."

**Het exit-ticket (slide 15).** Goede antwoorden:

1. (T2, doel 1) Een risico met plek, soort en score, bijvoorbeeld "bij de server, geen back-up die terug te zetten is, organisatie, 2 × 3 = 6".
2. (I, doel 2) Een technische en een organisatorische maatregel met grens, bijvoorbeeld "een back-up op een andere plek die niet meeverandert (grens: een kopie die niemand kan terugzetten) en een herstelproef elk half jaar (grens: een ramp die het draaiboek niet noemt)".
3. (I, doel 3) Een restrisico met nieuwe score en de keuze, bijvoorbeeld "nieuwe kans 1, gevolg 3: score 3, midden; ik accepteer het, want de maatregel (nog een kopie) kost meer dan het oplevert".
4. Een getal en een lijstje van wat er nog moet (geen label). Wie meer dan 45 minuten schrijft, krijgt van mij een tip om te schrappen.

Veelgemaakte fouten: bij vraag 1 een score die niet klopt met kans maal gevolg, of een nepmail als techniek; bij vraag 2 twee maatregelen van dezelfde soort of een maatregel zonder grens; bij vraag 3 een nieuwe score 0 of "het kost veel" als restrisico.

**Hoe ik het planningsblad lees.** Een leerling die M1 niet haalt, krijgt een tip en een eerste rij samen. Een leerling die M2 niet haalt, schrijft thuis alleen de maatregelentabel af en laat de rest. Ik zet op mijn lijst wie M3 niet haalt en wie een extra les nodig heeft.

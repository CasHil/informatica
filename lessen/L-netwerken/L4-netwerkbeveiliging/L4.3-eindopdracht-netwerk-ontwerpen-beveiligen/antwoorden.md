# Antwoorden L4.3: Eindopdracht: een netwerk ontwerpen en beveiligen

Inhoud:

1. [Uitgewerkt voorbeeld: Webwinkel Dolfijn](#uitgewerkt-voorbeeld-webwinkel-dolfijn)
2. [Het beoordelingsmodel](#het-beoordelingsmodel): zeven onderdelen met niveaus en weging, en hoe het cijfer wordt berekend
3. [Individueel beoordelen in een tweetal](#individueel-beoordelen-in-een-tweetal), met de lijst voor de regelvragen
4. [Het exit-ticket en de ophaalvragen](#het-exit-ticket-en-de-controlemomenten)

Het planningsblad en de korte versie van het beoordelingsmodel staan op het [werkblad](werkblad.md): de leerlingen weten vanaf het begin waarop ze beoordeeld worden.

## Uitgewerkt voorbeeld: Webwinkel Dolfijn

Dit is één goed antwoord; er zijn veel andere goede.

**Schema.** (T2) Klant (telefoon of laptop) naar internet; de resolver zoekt de naam (DNS); daarna naar de webserver in de cloud, die de klantgegevens in een database naast zich heeft. De betaaldienst is een aparte server van een ander bedrijf. De twee medewerkers zitten thuis en loggen in op de beheerkant van de webserver.

**Keuze: cloud.** (I) De webshop en de klantgegevens staan op servers die Dolfijn bij een aanbieder huurt. Reden: de klantgegevens moeten op één plek kloppen (dus geen peer-to-peer), en bij een actie komen er plots veel bezoekers: in de cloud zet je er per uur servers bij (L3.1) in plaats van dure servers te kopen die de rest van het jaar stilstaan. De zwakke schakel van deze indeling: één webserver vol is de hele winkel stil, en de gegevens staan bij een ander.

**Dreigingen.** (T2)

| # | Plek | Wat doet de aanvaller | Eigenschap | Passief of actief |
| --- | --- | --- | --- | --- |
| 1 | wifi van de klant | leest mee met de bestelling | vertrouwelijkheid | passief |
| 2 | de naam van de site | stuurt klanten naar een nepsite met een bijna gelijke naam | integriteit (afzender klopt niet) | actief |
| 3 | de webserver bij een actie | overspoelt de winkel met verzoeken, of echte drukte (de volle rij van L1.4) | beschikbaarheid | actief |
| 4 | de beheerpoort van de server | probeert in te loggen als beheerder | vertrouwelijkheid en integriteit | actief |
| 5 | de webshopsoftware | misbruikt een bekende fout in de software | alle drie | actief |

**Maatregelen.** (T2)

| # | Maatregel | Laag | Wat dekt het | Wat niet (de grens) |
| --- | --- | --- | --- | --- |
| 1 | TLS (HTTPS) op de hele site | logische laag | de inhoud is onleesbaar voor wie meeluistert | een klant die op een nepsite zit; malware op het apparaat van de klant |
| 2 | Eén duidelijke naam, TLS met certificaat, klanten vertellen hoe de echte naam eruitziet | toepassingslaag | wie de echte naam kent en nakijkt, herkent de nepsite; het certificaat laat zien dat hij echt met die naam verbonden is | een klant die de naam niet nakijkt; een nepsite met eigen slotje (L4.2) |
| 3 | Extra servers per uur bij drukte (cloud) | fysieke laag (de servers) en logische laag | te veel bezoekers wordt opgevangen | een aanvaller kan meer sturen dan Dolfijn betaalt; de rekening loopt op |
| 4 | Firewall: poort 22 alleen voor de adressen van de medewerkers, plus een tweede stap bij inloggen (E2.3) | logische laag | vreemde adressen komen er niet in | wie de laptop van een medewerker overneemt én de tweede stap steelt; een medewerker die zich laat misleiden (F4) |
| 5 | Updates installeren zodra ze er zijn | toepassingslaag | bekende fouten | fouten die nog niet bekend zijn |

Bij TLS zijn "logisch" en "toepassing" allebei goed, met een reden.

**Restrisico.** (I) Een klant die op een nepsite betaalt, en een aanval die groter is dan wat de winkel kan betalen om op te vangen. Afweging: Dolfijn zet een maximum aan het aantal servers dat de cloud per uur mag bijzetten, zodat een aanval de rekening niet onbeperkt laat oplopen. Een deel van de klanten blijft dan buiten bereik tijdens een zware aanval. Dit is de afweging tussen beschikbaarheid en kosten.

**Netwerkkennis.** (T1) De klant typt de naam van de site. De resolver van zijn provider zoekt het adres: via de wortelserver, de server van het topniveau en de server van het domein, en hij onthoudt het antwoord tot de TTL verloopt (L2.2). De browser praat HTTPS met poort 443: HTTP met TLS erbij, boven TCP. Elk pakketje heeft een kop transport (poort 443, stuknummer), een kop internet (Van de klant, Aan het adres van de server) en een kop verbinding naar de volgende buur. Elke router leest alleen de kop internet, zoekt in zijn tabel de langste passende regel (L2.1) en vervangt de kop verbinding (L1.2). TCP laat de server elk stuk bevestigen (L1.3). Maatregel 1 (TLS) grijpt aan bij de toepassing, maatregel 4 (firewall op poort 22) bij de kop transport op de server, maatregel 2 (de naam met certificaat) bij de toepassing: bij het opzetten van TLS kijkt de browser of het certificaat bij de naam van de site hoort.

## Scenario A en C in steekwoorden

- **A, muziekschool:** meelezen op de wifi (vertrouwelijkheid); volle server bij een concert (beschikbaarheid); vreemde logt in als docent (vertrouwelijkheid, integriteit); administratie kwijt zonder back-up (beschikbaarheid).
- **C, sportclub:** laptop van een vrijwilliger zonder updates (alle drie); kassa op dezelfde wifi als bezoekers (integriteit); uitslagen veranderd (integriteit); ledenlijst gelekt (vertrouwelijkheid).

## Het beoordelingsmodel

De beoordeling gebruikt dezelfde opzet als het practicum van D1.22 tot en met D1.25: zeven onderdelen met een weging, vier niveaus (0 tot en met 3) en een formule voor het cijfer. De leerlingen kennen vanaf slide 8 de onderdelen en de weging, en op het werkblad wat niveau 2 betekent.

| # | Onderdeel | Eindterm | Weging | Samen of alleen |
| --- | --- | --- | --- | --- |
| 1 | Ontwerp en keuze | L3 | 20 | samen |
| 2 | Dreigingsanalyse | L4 | 20 | samen |
| 3 | Maatregelen en grenzen | L4 | 25 | samen |
| 4 | Restrisico en afweging | L4 | 10 | samen |
| 5 | Netwerkkennis: route en lagen | L1, L2 | 10 | samen |
| 6 | Verzorging en werkwijze | (werkwijze) | 5 | samen |
| 7 | Uitleg in het gesprek | L4 | 10 | alleen |

Samen: 100.

| # | Niveau 0 | Niveau 1 | Niveau 2 | Niveau 3 |
| --- | --- | --- | --- | --- |
| 1 Ontwerp en keuze | Geen schema of geen keuze | Een schema met apparaten; keuze genoemd zonder reden | Duidelijk schema met verbindingen; keuze met een reden over gegevens of functies | Ook per onderdeel wie bewaart en wie doet wat; reden vergeleken met minstens één andere indeling; de zwakke schakel van de gekozen indeling genoemd (vwo verplicht) |
| 2 Dreigingsanalyse | Geen dreigingen | Dreigingen zonder plek of eigenschap, of minder dan drie | Minstens vier (vwo vijf, waarvan één uit de gekozen indeling) dreigingen, elk met plek, handeling, eigenschap die klopt en passief of actief | Ook verschillende plekken en verschillende eigenschappen, en een dreiging die uit de gekozen indeling volgt |
| 3 Maatregelen en grenzen | Geen maatregel | Maatregelen zonder grens, of niet te koppelen aan een dreiging | Bij elke dreiging een passende maatregel met laag en een concrete grens ("welke aanval komt erdoor") | Ook minstens drie soorten maatregelen en één maatregel afgewogen tegen een alternatief |
| 4 Restrisico en afweging | Geen restrisico | Een restrisico dat een nadeel of kostenpost is | Een restrisico dat bij een maatregel hoort en wat de organisatie ermee kan. Vwo: met één afweging tussen veiligheid en gemak of kosten | Restrisico per maatregel en een afweging tussen veiligheid en gemak of kosten, met een keuze en reden |
| 5 Netwerkkennis | Geen route | Alleen client en server genoemd, of de route met een grote fout (bijvoorbeeld: een router leest het hele bericht) | Route met naam en resolver, adres, pakketjes met de koppen internet en transport (poort), routers en protocol, juist | Ook per stap de netwerklaag (L1.2), en waar de eigen maatregelen op die route aangrijpen |
| 6 Verzorging en werkwijze | Te laat en niet afgetekend | M3 te laat, of M1 en M2 beide gemist | Op tijd, leesbaar, hulp en bronnen vermeld | Ook controlelijst aangevinkt en een terugblik van één zin ("wat doe ik een volgende keer anders") |
| 7 Uitleg in het gesprek | Kan de eigen rij niet uitleggen | Legt de keten uit met hulp | Legt één rij zelfstandig uit met de vier vragen | Ook antwoord op een "wat als"-vraag en noemt een grens die niet in het advies staat |

**Het cijfer.** Punten per onderdeel = weging × niveau : 3. Het cijfer = 1 + 9 × (totaal aantal punten : 100), afgerond op één decimaal. Alle onderdelen op niveau 2: 66,7 punten, cijfer 7,0. Alle niveau 1: 33,3 punten, cijfer 4,0. Alle niveau 3: 100 punten, cijfer 10,0.

**Een voorbeeld.** Een tweetal haalt niveau 3, 2, 2, 2, 2, 3 op onderdeel 1 tot en met 6, en een leerling haalt 2 bij het gesprek.

| # | Weging | Niveau | Punten |
| --- | --- | --- | --- |
| 1 | 20 | 3 | 20,0 |
| 2 | 20 | 2 | 13,3 |
| 3 | 25 | 2 | 16,7 |
| 4 | 10 | 2 | 6,7 |
| 5 | 10 | 2 | 6,7 |
| 6 | 5 | 3 | 5,0 |
| 7 | 10 | 2 | 6,7 |
| Totaal | 100 | | 75,0 |

Cijfer: 1 + 9 × 0,75 = 7,75, afgerond 7,8.

**Havo en vwo.** Het model geldt voor beide. Het verschil staat in niveau 2: havo vier dreigingen en één restrisico, vwo vijf dreigingen (waarvan één uit de gekozen indeling) en een afweging bij het restrisico. Zie ook niveau 3 bij onderdeel 1 (de zwakke schakel is voor vwo verplicht).

## Individueel beoordelen in een tweetal

Onderdeel 1 tot en met 6 krijgt het tweetal samen; onderdeel 7 krijgt elke leerling apart. Wie zijn eigen keuzes niet kan uitleggen, krijgt voor de onderdelen waar hij dat niet kan geen punten (afspraak: je kunt elke keuze uitleggen).

**Het gesprek (M4), twee minuten per leerling.** Ik laat de leerling een rij kiezen die hij zelf heeft gemaakt en stel twee of drie van deze regelvragen:

- Waarom kies je deze indeling, en wat valt uit als de server uitvalt?
- Waar zit de aanvaller in deze rij, en merk je dat hij er is (passief of actief)?
- Wat doet deze maatregel niet? Welke aanval komt er nog doorheen?
- Wat gebeurt er als je deze maatregel weglaat?
- Wat als de aanvaller zich aan de regels houdt (bijvoorbeeld een toegestane poort gebruikt)?
- Waarom deze maatregel en niet een andere?
- Wat blijft er over, en wat kan de organisatie ermee?

Een goed gesprek: de leerling noemt de vier vragen uit de les, legt de grens uit met een voorbeeld en kan een "wat als" aan. Niveau 1: noemt de maatregel en het doel, maar de grens niet. Niveau 0: kan de eigen rij niet uitleggen.

**Signalen dat het advies niet van de leerling zelf is.** Twee leerlingen die elkaars rijen niet kunnen uitleggen; een advies waarvan de tabel zonder plek en passief of actief bij alle rijen op niveau 3 oogt maar in het gesprek niet te verdedigen is; woorden die de leerling niet kan uitleggen. In dat geval vraag ik hetzelfde als bij een gewoon gesprek en kijk ik of de leerling zijn eigen keuze kan toelichten. Als dat niet lukt, geldt de afspraak: geen punten voor die onderdelen.

**AI-hulp.** Mag, mits vermeld bij "Eigen werk" bij stap 7. Een advies dat door een AI-hulp is geschreven en dat de leerling niet kan uitleggen, krijgt geen punten voor die rij. Dat is de afspraak uit D1.22 tot en met D1.25 en geldt hier ook.

## Het exit-ticket en de controlemomenten

**Verder denken (extra, na stap 7).** (I) Ja, die bestaat altijd. Een goed antwoord noemt een aanval die de maatregelen niet raken, bijvoorbeeld iemand die een medewerker overhaalt zijn wachtwoord en code te geven, en zegt wat de organisatie dan doet: afspraken, meldplicht, back-up terugzetten.

**Controle 1 (slide 2).** A: de firewall dekt niet wat onderweg gebeurt. **Controle 2 (slide 10).** B: wie de laptop van de beheerder overneemt, komt er nog in. **Controle 3 (slide 11).** C: firewall op poort 22 voor vreemden, grens de overgenomen laptop van de beheerder. **Controle 4 (slide 12).** Schrijf-en-toon: plek, wat de aanvaller doet, eigenschap die bij de handeling past.

**Het exit-ticket (slide 15).** Goede antwoorden:

1. (T2) Doel 1. Een indeling met een reden over gegevens of functies, bijvoorbeeld "cloud: de klantgegevens moeten op één plek kloppen en bij acties zijn er veel bezoekers". Veelgemaakte fout: een indeling noemen zonder reden, of "cloud, want dat is veilig".
2. (T2) Doel 2. Eén zin met dreiging, maatregel en grens, bijvoorbeeld: "Een vreemde probeert in te loggen op de server; een firewall laat alleen het adres van de beheerder toe; wie de laptop van de beheerder overneemt, houdt hij niet tegen." Veelgemaakte fout: alleen "firewall" schrijven, zonder grens.
3. (I) Doel 3. Een restrisico dat bij die maatregel hoort ("via de overgenomen laptop van de beheerder kan iemand nog dossiers lezen"), geen kostenpost. Veelgemaakte fout: een nadeel noemen ("het kost veel") in plaats van wat blijft.
4. Geen label. Een getal en een lijstje van wat er nog moet. Wie meer dan 40 minuten schrijft, krijgt van mij een tip om te schrappen.

**Hoe ik het planningsblad lees.** Een tweetal dat M1 niet haalt, krijgt een tip en een eerste rij samen. Een tweetal dat M2 niet haalt, schrijft thuis alleen de maatregelentabel af en laat de rest. Ik zet op mijn lijst wie M3 niet haalt en wie een extra les nodig heeft.

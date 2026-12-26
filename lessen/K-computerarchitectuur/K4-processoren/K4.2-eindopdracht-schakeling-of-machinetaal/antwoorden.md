# Antwoorden K4.2: Eindopdracht: een schakeling of machinetaalprogramma maken

Alle schakelingen en programma's in deze antwoorden zijn uitgevoerd: de schakelingen met een Python-controle over alle rijen, de programma's met `machine.py`, dat je bij deze les downloadt. Hoe zwaar het cijfer meetelt voor het schoolexamen, staat in het PTA van de school.

## Inhoud

- Het beoordelingsmodel (zeven onderdelen, niveaus, cijfer)
- Havo en vwo
- Uitgewerkte voorbeelden: A1, A2, A3, B1, B2, B3
- Een sterke en een zwakke verantwoording
- Het gesprek
- Eigen werk en AI-hulp
- Antwoorden op opdracht 1, de controlevragen en het exit-ticket
- Veelgemaakte fouten

## Het beoordelingsmodel

De eindopdracht levert één cijfer per leerling op, op basis van individueel werk. Er zijn zeven onderdelen. Elk onderdeel krijgt een niveau van 0 tot en met 3. Niveau 2 is wat ik van elke leerling verwacht.

| # | Onderdeel | Eindterm | Weging | Waar ik het zie |
| --- | --- | --- | --- | --- |
| 1 | Plan en test vooraf | K2, K3, A1 | 15 | planblad (mijlpaal 1) |
| 2 | Het ontwerp werkt | K2 of K3, K1 | 25 | het ontwerp, mijlpaal 2, de uitkomsten van de tests |
| 3 | Tests | K2 of K3, A1 | 15 | de tabel of de testwaarden, de Python-controle |
| 4 | Uitleg van de werking | K2 of K3 | 10 | de uitleg van één test (draden of spoortabel) |
| 5 | Twee versies vergeleken | K4 | 15 | de vergelijkingstabel, verantwoording regel 2, 3 en 4 |
| 6 | Apparaat en grens | K4 | 10 | verantwoording regel 5 (en 7 bij vwo) |
| 7 | Uitleg in het gesprek | K2 of K3, K4 | 10 | het gesprek (mijlpaal 4) |
| | **Totaal** | | **100** | |

### De niveaus

| Onderdeel | 0 Nog niet | 1 Begin | 2 Op niveau | 3 Sterk |
| --- | --- | --- | --- | --- |
| **1 Plan en test vooraf** (15) | Geen planblad, of geen opdracht gekozen | Opdracht en uren staan er, maar de test vooraf ontbreekt, of de verwachte uitkomsten komen uit het ontwerp | Planblad met de vier regels: opdracht, test vooraf (de volledige tabel, of minstens vier testwaarden met een randgeval) met zelf uitgerekende uitkomsten, twee versies, uren die kloppen | Als 2, en het plan is bijgesteld met een reden in het logboek, of noemt vooraf een risico en wat je daaraan doet |
| **2 Het ontwerp werkt** (25) | Het ontwerp draait niet, of geen enkele test klopt | Het werkt voor een deel: de tabel klopt in minder dan alle rijen, of het programma klopt voor gewone gevallen maar niet voor het randgeval | Versie 1 klopt bij alle tests en voldoet aan de basiseisen van het niveau; versie 2 is geprobeerd en werkt | Als 2, en beide versies kloppen bij alle tests en zijn zuinig (geen overbodige poorten of instructies), of een extra eis is gehaald |
| **3 Tests** (15) | Geen tests | Tests, maar niet alle rijen (A), of alleen gewone gevallen (B), of de uitkomsten zijn uit het ontwerp afgelezen | Schakeling: alle rijen, met de Python-controle. Programma: minstens vier testwaarden met een randgeval. De verwachting is vooraf uitgerekend; alle tests zijn uitgevoerd en de uitkomsten staan erbij; afwijkingen zijn verklaard | Als 2, en dezelfde tests lopen over beide versies, en bij een fout staat waar je zocht (zoekgebied) |
| **4 Uitleg van de werking** (10) | Geen uitleg | Beschrijft wat het doet, maar niet hoe ("het telt op") | Schakeling: één ingangscombinatie gevolgd met de waarde op elke draad. Programma: een spoortabel van één test die klopt met `machine.py` | Als 2, en ook voor een tweede, lastiger geval (A: een rij waar twee AND-poorten tegelijk 1 geven; B: het randgeval) |
| **5 Twee versies vergeleken** (15) | Geen tweede versie | Een tweede versie, maar de vergelijking heeft geen getallen | Tabel met getallen (A: poorten en diepte; B: instructies en cellen) en een conclusie die klopt met de getallen. Vwo: ook de derde versie (bij B3 is versie 2 de uitbreiding) | Als 2, en de conclusie noemt een situatie waarin de andere versie beter is (afweging) |
| **6 Apparaat en grens** (10) | Geen koppeling aan een apparaat | Noemt een apparaat of een grens, maar legt geen verband met het ontwerp | Kiest een apparaat van de feitenkaart (K4.1), noemt de grens (energie, warmte, prijs) en past de keuze van versie daarbij, met een reden. Vwo: ook regel 7 | Als 2, en noemt een tweede apparaat waar de keuze andersom uitvalt, met reden |
| **7 Uitleg in gesprek** (10) | Kan aangewezen poorten of instructies niet uitleggen | Zegt wat er staat, maar niet waarvoor het dient | Legt in eigen woorden uit wat een poort of instructie doet en waarom hij er staat, ook in het vergelijkingsstuk | Als 2, en voorspelt wat er gebeurt als een poort of instructie verandert of de invoer op de rand zit |

### Het cijfer berekenen

Punten per onderdeel = weging × niveau : 3. Het cijfer = 1 + 9 × (totaal aantal punten : 100), afgerond op één decimaal.

| Alles op niveau | Punten | Cijfer |
| --- | --- | --- |
| 1 | 33,3 | 4,0 |
| 2 | 66,7 | 7,0 |
| 3 | 100 | 10,0 |

De grens voor een 5,5 ligt bij 50 punten.

**Voorbeeld.** Een leerling krijgt voor onderdeel 1 tot en met 7 de niveaus 2, 3, 2, 2, 1, 2 en 2. Dat is 10 + 25 + 10 + 6,7 + 5 + 6,7 + 6,7 = 70,0 punten, dus een cijfer van 1 + 9 × 0,70 = 7,3. De vergelijking op niveau 1 trekt het cijfer omlaag, hoewel het ontwerp sterk is. Dat is bedoeld.

**Onderdeel 7 en het gesprek.** Het niveau van onderdeel 7 is het gemiddelde van de twee vragen, waarvan er één over de tweede versie gaat. Komt dat op een half uit, dan geldt het niveau van de vraag over de tweede versie.

## Havo en vwo

Het model is hetzelfde; het verschil zit in de basiseisen waar onderdeel 2, 5 en 6 naar verwijzen.

| | Havo | Vwo |
| --- | --- | --- |
| Opdracht (onderdeel 2) | A1, A2, B1 of B2 | A2, A3, B2 of B3 |
| Versies (onderdeel 5) | twee versies | twee versies en een uitbreiding: (A) een versie zonder XOR-poort, met diepte; (B) een eigen instructie in `machine.py`, met klokslagen |
| Verantwoording (onderdeel 6) | zes regels, één pagina | zeven regels, anderhalve pagina |
| Tests (onderdeel 3) | A: alle rijen; B: vier testwaarden | A: alle rijen; B: vijf testwaarden, twee randgevallen |

## Uitgewerkte voorbeelden

### A1: meerderheid van drie (havo)

Tabel (8 rijen): uitgang 1 bij 011, 101, 110 en 111, anders 0.

| versie | formule | poorten | diepte |
| --- | --- | --- | --- |
| 1 | (A AND B) OR (B AND C) OR (A AND C) | 5 (3 AND, 2 OR) | 3 |
| 2 | (A AND B) OR (C AND (A OR B)) | 4 (2 AND, 2 OR) | 3 |

Beide versies geven bij alle 8 rijen de goede uitgang (Python-controle). Conclusie: versie 2 heeft een poort minder en dezelfde diepte, dus hier is versie 2 beter. Een sterke leerling noemt dat het bij meer ingangen anders kan zijn en dat hij de gelijkheid van de twee formules zelf heeft aangetoond (de tabellen gelijk, of met de regels van K1.2). Beide versies komen in de les voorbij; een leerling die A1 kiest, maakt dus een eigen versie 2. Bijvoorbeeld (A AND B) OR (C AND (A XOR B)): 4 poorten, diepte 3.

### A2: gelijk (havo en vwo)

Tabel (16 rijen): uitgang 1 bij 0000, 0101, 1010 en 1111 (P1 P0 Q1 Q0), anders 0.

| versie | formule | poorten | diepte |
| --- | --- | --- | --- |
| 1 (met XOR) | NOT((P1 XOR Q1) OR (P0 XOR Q0)) | 4 | 3 |
| 2 (met XOR) | NOT (P1 XOR Q1) AND NOT (P0 XOR Q0) | 5 | 3 |
| 3 (zonder XOR, vwo) | ((P1 AND Q1) OR (NOT P1 AND NOT Q1)) AND ((P0 AND Q0) OR (NOT P0 AND NOT Q0)) | 11 | 4 |

Versie 2 klopt op alle 16 rijen, maar heeft een poort meer dan versie 1. De XOR-versie geeft 1 als de bits gelijk zijn door de verschillen te tellen. Conclusie: een XOR-poort bespaart 7 poorten en een laag. In een chip betekent dat minder oppervlak en energie; in een horloge (energie telt) kies je de versie met XOR, tenzij de chip geen XOR-poort heeft. Havo vergelijkt versie 1 met een eigen tweede schakeling met dezelfde tabel, bijvoorbeeld de variant zonder XOR-poort (11 poorten); vwo doet dat als derde versie, naast een eigen tweede versie.

### A3: optellen (vwo)

Uitgangen S2 S1 S0 voor P1 P0 plus Q1 Q0, bijvoorbeeld 11 + 11 = 110, 01 + 11 = 100, 10 + 01 = 011 (alle 16 rijen komen uit de optelling).

| versie | opbouw | poorten | diepte |
| --- | --- | --- | --- |
| 1 (met XOR) | S0 = P0 XOR Q0; O0 = P0 AND Q0; X1 = P1 XOR Q1; S1 = X1 XOR O0; S2 = (P1 AND Q1) OR (X1 AND O0) | 7 | 3 |
| 2 (met XOR) | als versie 1, maar S2 = (P1 AND Q1) OR (O0 AND (P1 OR Q1)) | 8 | 3 |
| 3 (zonder XOR, vwo) | zelfde, met XOR = (A AND NOT B) OR (NOT A AND B) | 19 | 6 |

Versie 2 klopt op alle 16 rijen en kost een poort meer dan versie 1. Conclusie: de versie zonder XOR is bijna drie keer zo groot (19 tegen 7) en twee keer zo diep (6 tegen 3). De kolom van P1 en Q1 is de volledige opteller van K2.2 (O0 is de overdracht-in, S1 de som, S2 de overdracht-uit), de kolom van P0 en Q0 een halve opteller. Een snelle conclusie van een goede leerling: de XOR-poort is zo nuttig dat chips hem als bouwsteen aanbieden; dat is hetzelfde type afweging als een extra instructie (K4.1).

### B1: kassa met drie producten (havo)

Broodjes b, drankjes d, koekjes k: totaal = 4b + 3d + 2k (cel 20, 21, 22; totaal in cel 23).

| versie | programma | instructies | cellen |
| --- | --- | --- | --- |
| 1 | `LAAD 20`, `TEL 20` (3 keer), `TEL 21` (3 keer), `TEL 22` (2 keer), `BEWAAR 23`, `TOON 23`, `STOP` | 12 | 4 (cel 20 tot en met 23) |
| 2 (met tijdelijke cel) | `LAAD 20`, `TEL 20`, `TEL 21`, `TEL 22`, `BEWAAR 24`, `TEL 24`, `TEL 21`, `BEWAAR 23`, `TOON 23`, `STOP` | 10 | 5 (cel 20 tot en met 24) |
| 3 (vwo, eigen instructie `VERDUBBEL`) | `LAAD 20`, `VERDUBBEL`, `TEL 21`, `TEL 22`, `VERDUBBEL`, `TEL 21`, `BEWAAR 23`, `TOON 23`, `STOP` | 9 | 4 |

Versie 2 rekent 2 × (2b + d + k) + d: twee instructies korter ten koste van één cel. Testen (vooraf uitgerekend): 1, 1, 1 geeft 9; 0, 0, 0 geeft 0; 2, 3, 4 geeft 25; 5, 0, 1 geeft 22. Alle drie versies geven dit. Klokslagen met `VERDUBBEL` van m slagen (de rest 1 slag): 7 + 2m en versie 1 is 12: versie 3 is sneller als 7 + 2m < 12, dus m < 2,5, bij m is 2 of 1.

### B2: vijf cellen omkeren (havo en vwo)

Cel 20 tot en met 24 bevatten a, b, c, d, e. Na afloop: e, d, c, b, a.

| versie | opzet | instructies | cellen |
| --- | --- | --- | --- |
| 1 | twee wissels met een tijdelijke cel 25: (20, 24) en (21, 23); cel 22 blijft | 13 (12 plus `STOP`) | 6 (cel 20 tot en met 25) |
| 2 | twee wissels met optellen en aftrekken, zonder tijdelijke cel | 17 (16 plus `STOP`) | 5 (cel 20 tot en met 24) |

Versie 1 (wissel 20 en 24): `LAAD 20`, `BEWAAR 25`, `LAAD 24`, `BEWAAR 20`, `LAAD 25`, `BEWAAR 24`; dan hetzelfde voor 21 en 23; `STOP`. Versie 2 (wissel 20 en 24): `LAAD 20`, `TEL 24`, `BEWAAR 20`, `AFTREK 24`, `BEWAAR 24`, `LAAD 20`, `AFTREK 24`, `BEWAAR 20`; dan hetzelfde voor 21 en 23; `STOP`. Test: 1, 2, 3, 4, 5 geeft 5, 4, 3, 2, 1 in cel 20 tot en met 24 (met versie 1 staat in cel 25 dan een 2, de laatste kopie). Randgeval: vijf keer hetzelfde getal, of een 0 ertussen: 0, 1, 2, 3, 4 geeft 4, 3, 2, 1, 0. Conclusie: versie 2 gebruikt een gegevenscel minder, maar vier instructies meer. Programma en gegevens delen het geheugen, dus in totaal gebruikt versie 1 19 cellen en versie 2 22 cellen. Versie 1 is hier dus sneller en zuiniger met geheugen.

### B3: minuten naar seconden (vwo)

60 × m + s, met m in cel 20, s in cel 21, totaal in cel 22, tijdelijke cellen 23 en 24.

| versie | programma | instructies | cellen |
| --- | --- | --- | --- |
| 1 | `LAAD 20`, `TEL 20`, `BEWAAR 23`, `TEL 23`, `BEWAAR 24`, `TEL 24`, `BEWAAR 23`, `TEL 23`, `AFTREK 20`, `BEWAAR 23`, `TEL 23`, `BEWAAR 23`, `TEL 23`, `TEL 21`, `BEWAAR 22`, `TOON 22`, `STOP` | 17 | 5 (cel 20 tot en met 24) |
| 2 (eigen instructie `MAAL n`, de 60 in cel 23) | `LAAD 20`, `MAAL 23`, `TEL 21`, `BEWAAR 22`, `TOON 22`, `STOP` | 6 | 4 (cel 20 tot en met 23) |

Versie 1 rekent met verdubbelen: 2m, 4m, 8m, 16m, min m is 15m, dan twee keer verdubbelen is 60m. Test: 1 min 0 s geeft 60; 0 min 59 s geeft 59; 2 min 5 s geeft 125; 3 min 30 s geeft 210. Beide versies geven dit. Klokslagen met `MAAL` van m slagen: 5 + m tegen 17: versie 2 is sneller als m kleiner is dan 12. Een sterke leerling noemt dat de 60 in een cel moet staan (een extra gegeven) en dat de chip een vermenigvuldiger nodig heeft: dat is precies de afweging van K4.1.

## Een sterke en een zwakke verantwoording

**Zwak, bij A1 (niveau 1 op onderdeel 5 en 6):** "Mijn schakeling werkt voor alle rijen. Ik heb twee versies gemaakt en versie 2 is beter. Hij heeft minder poorten. Dit past bij een telefoon."

Wat ontbreekt: hoeveel poorten, wat "beter" is, welke grens van de telefoon, en wat versie 1 deed. Geen getallen, geen reden.

**Sterk, bij B3 voor vwo (niveau 3):** "Regel 1 en 6: het programma rekent minuten en seconden om naar seconden. Ik testte 1 min 0 s, 0 min 59 s, 2 min 5 s, 3 min 30 s en 0 min 0 s, vooraf uitgerekend; beide versies gaven 60, 59, 125, 210 en 0. Regel 2 en 3: versie 1 verdubbelt steeds, met 17 instructies en 5 cellen; versie 2 gebruikt mijn eigen instructie `MAAL`, met 6 instructies en 4 cellen. Regel 4 en 5: voor een telefoon telt energie het zwaarst. Ik kies versie 2, want zolang `MAAL` minder dan 12 slagen kost, heeft die minder slagen nodig en dus minder energie. Regel 7: voor een microcontroller telt de prijs het zwaarst. Daar kies ik versie 1, want een vermenigvuldiger maakt de chip groter en duurder."

Waarom sterk: getallen (17 en 6 instructies, 5 en 4 cellen), een keuze (versie 2), een reden gekoppeld aan een grens (energie van een telefoon), en een apparaat waar de keuze andersom uitvalt.

## Het gesprek

Per leerling 5 minuten (mijlpaal 4), aan mijn bureau of bij het scherm. Ik wijs twee dingen aan: bij een schakeling twee poorten (of een tussenstap in de formule), bij een programma twee instructies. Ik vraag steeds: "Wat doet dit? Waarom staat het hier? Wat gebeurt er als ik dit verander?" Voorbeelden: bij A1 "wat gebeurt er als de tweede OR een AND wordt?" (de uitgang is alleen 1 als alle drie 1 zijn, dus de schakeling kijkt naar drie enen); bij B1 "wat gebeurt er als ik `TEL 21` een keer verwijder?" (3d wordt 2d). Een leerling die het zelf heeft gebouwd, kan het antwoord afleiden uit het ontwerp, ook als hij het nog nooit heeft gezien.

## Eigen werk en AI-hulp

De regels staan op het werkblad en gelden voor de hele opdracht.

- Hulp vragen om iets te begrijpen mag altijd.
- Of AI-hulp om iets te begrijpen is toegestaan, bepaalt de docent. Code, schema's en tekst van iemand anders of van een AI-hulp neemt een leerling niet over. Een gevonden stukje van hoogstens vijf regels mag, met de bron in het logboek.
- Het gesprek is de controle: wie geen van beide aangewezen poorten of instructies kan uitleggen, krijgt voor onderdeel 7 niveau 0, en bij twijfel kijk ik opnieuw naar onderdeel 4.
- Signalen voor een gesprek met de leerling: een verantwoording waarin de getallen niet kloppen met het ontwerp; een ontwerp dat te mooi is voor het logboek; een tweede versie die zo uit een voorbeeld lijkt te komen (bijvoorbeeld de voorbeelden in dit bestand).

## Antwoorden op opdracht 1, de controlevragen en het exit-ticket

**Opdracht 1**

**a.** (T1) Niets: de leerling zegt alleen dat het werkt. Er staan geen getallen en geen keuze in.

**b.** (T1) Je kunt de poorten tellen (5 en 4), de diepte nagaan, en zien welke versie gekozen is en waarom (minder poorten, minder energie).

**c.** (I) Verantwoording 2. Ze heeft getallen, een keuze en een reden.

| Moment | Goed antwoord |
| --- | --- |
| Ophaalvraag (slide 2) | B: met de hand uitvoeren, kijken waar A afwijkt |
| Controle 1 (slide 7) | C: 16 rijen |
| Controle 2 (slide 9) | B: het ontwerp werkt (25 punten) |
| Controle 3 (slide 12) | D: 0, 1, 5, 20 (uitkomsten 0, 5, 25, 100) |
| Controle 4 (slide 13) | een opdracht met een eerste test en een vooraf uitgerekende uitkomst, bijvoorbeeld A1: ingangen 1, 0, 1 geeft 1; B1: 2, 3, 4 geeft 25 |

Exit-ticket:

1. (T2) Doel 2. Een gekozen opdracht met reden (bijvoorbeeld "A1, omdat ik van poorten hou" is zwak; "B1, omdat ik tijdelijke cellen wil oefenen" is goed). Veelgemaakt: alleen een opdracht noemen zonder reden, of een opdracht kiezen die niet bij de route past.
2. (T2) Doel 3. Een test met uitkomst die niet uit het ontwerp komt. Veelgemaakt: een invoer zonder verwachte uitkomst, of een uitkomst die uit het programma is overgenomen.
3. (R) Doel 2. Een datum en een aantal uren (havo ongeveer 2 uur, vwo ruim 3 uur). Veelgemaakt: alleen de datum, of een aantal uren dat niet bij de route past.
4. Eigen antwoord, zonder label.

**Opdracht 2 (extra)**

**a.** (I) Bijvoorbeeld (A AND B) OR (B AND C): de AND van A en C ontbreekt. Alleen rij 101 gaat fout.

**b.** (I) Wie zeven rijen test, kan precies die ene rij overslaan. Dan lijkt de schakeling goed.

**c.** (I) Elk programma met verwisselde prijzen, bijvoorbeeld 3b + 4d + 2k. Het geeft 9 bij 1, 1, 1 en 0 bij 0, 0, 0, maar 26 bij 2, 3, 4. Test dus ook met aantallen die van elkaar verschillen.

## Veelgemaakte fouten

- De verwachte uitkomst uit het ontwerp halen in plaats van vooraf uitrekenen (dan test je niets).
- Maar één of twee waarden testen, of geen randgeval (0 bij een programma).
- Bij de schakeling niet alle rijen nalopen.
- De twee versies even groot maken (en dus niets vergelijken), of vergelijken zonder getallen.
- Alleen poorten of instructies tellen en de diepte of de klokslagen vergeten.
- "Past bij een telefoon" zonder te zeggen welke grens.
- Een verantwoording die alleen beschrijft wat het ontwerp doet, niet waarom hij zo is.
- Bij machinetaal: gegevens in cellen zetten waar het programma staat (cel 0 tot en met 19) of een tijdelijke cel vergeten.

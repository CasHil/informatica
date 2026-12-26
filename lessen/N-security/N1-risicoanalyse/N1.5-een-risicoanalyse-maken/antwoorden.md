# Antwoorden N1.5: Een risicoanalyse maken

De cijfers zijn een onderbouwde schatting, geen meting. Een leerling die een cijfer één stap anders kiest, heeft het goed als er een reden bij staat die past bij de schaal (kans: hoe vaak? gevolg: hoe erg?). Twee stappen verschil: vraag naar de aanname. De getallen zijn met Python nagerekend.

## Opdracht 1

**a.** (T1) Mijn scores:

| Zorg | Kans | Gevolg | Risico | Klasse | Reden |
| --- | --- | --- | --- | --- | --- |
| A | 3 | 3 | 9 | hoog | Hetzelfde wachtwoord overal lekt vaak (kans 3); met het wachtwoord van de penningmeester kan iemand bij de bank en de ledenlijst (gevolg 3) |
| B | 2 | 3 | 6 | hoog | Een laptop in de auto laten liggen gebeurt soms (kans 2); zonder wachtwoord staan 120 namen en adressen, veel van kinderen, bloot (gevolg 3) |
| C | 1 | 3 | 3 | midden | Een natte kelder is zeldzaam (kans 1); zonder back-up is de hele administratie weg (gevolg 3) |
| D | 2 | 1 | 2 | laag | Een wijziging gebeurt soms (kans 2); een verkeerd schema is snel hersteld (gevolg 1) |
| E | 3 | 2 | 6 | hoog | Zulke berichten komen meerdere keren per jaar, en elke keer is er kans op een misser (N1.4: bij zes mensen met 5% ongeveer 26% per bericht, na vier berichten ruim 70%): kans 3; roosters en nummers zijn dagen werk, niet de ledenlijst of het geld (gevolg 2) |
| F | 3 | 1 | 3 | midden | Iedereen kent het wachtwoord al jaren (kans 3); de wifi staat los van het ledensysteem, dus er is weinig te halen (gevolg 1) |

Veelgemaakte fouten:

- Een leerling geeft een zorg gevolg 3 omdat hij het "zielig" of "spannend" vindt, zonder naar de schaal te kijken. Vraag: "Hoeveel mensen, hoeveel geld, hoe snel hersteld?"
- Een leerling zet bij kans een reden voor het gevolg (en andersom). Wijs op de twee vragen: hoe vaak, en hoe erg.
- Een leerling telt op in plaats van te vermenigvuldigen: A wordt 6 in plaats van 9.

**b.** (T1) Het raster (rijen van boven naar beneden: gevolg 3, 2, 1; kolommen kans 1, 2, 3):

| | kans 1 | kans 2 | kans 3 |
| --- | --- | --- | --- |
| **gevolg 3** | C | B | A |
| **gevolg 2** | | | E |
| **gevolg 1** | | D | F |

**c.** (I) De eerste twee zijn A (9) en één van B of E (beide 6). B of E: het risico is gelijk. Een goed antwoord zegt waarom hij er één kiest: bijvoorbeeld B, omdat de gegevens van kinderen dan echt weg zijn, en een maatregel (de schijf versleutelen) nauwelijks iets kost; of E, omdat trainers het meest te maken hebben met zulke berichten. Of de eerste keuze uit de les nu anders is, is persoonlijk: veel leerlingen kozen C of D; de matrix laat zien dat C (kleine kans, groot gevolg) maar midden is en D laag.

## Opdracht 2

**a.** (T1) Zorg F: kans 3 (iedereen kent het), gevolg 1 (wifi losstaand), risico 3, midden.

**b.** (T1) Zorg D: kans 2, gevolg 1, risico 2, laag.

**c.** (T1) Zorg G: kans 2 (het account blijft meestal ongebruikt, maar een vertrokken trainer of iemand die het kent kan het gebruiken), gevolg 3 (namen van kinderen), risico 6, hoog. Een leerling met kans 3 en reden ("al jaren aan") heeft ook gelijk: risico 9. Kans 1 zonder reden: vraag door.

## Opdracht 3

**a.** (T2) Mijn scores:

| Zorg | Kans | Gevolg | Risico | Klasse | Reden |
| --- | --- | --- | --- | --- | --- |
| H | 3 | 2 | 6 | hoog | Delen in een groepsapp is een gewoonte (kans 3); telefoonnummers van ouders bij oud-leden is privacyschade, maar geen geld of kindergegevens (gevolg 2) |
| I | 2 | 1 | 2 | laag | Een kassa valt soms uit (kans 2); een middag handmatig noteren, schade klein (gevolg 1) |
| J | 2 | 2 | 4 | midden | Overname van een account gebeurt soms (kans 2); een vreemde kan namens de club berichten plaatsen, vertrouwen raakt beschadigd (gevolg 2) |

**b.** (T2) H (6) eerst. Goed antwoord: het hoogste risico, met een reden. Een leerling die J kiest omdat de club ervoor in het nieuws komt, noemt een reden voor een hoger gevolg: mag, als hij het gevolg dan ook 3 noemt.

**c.** (I) Mijn lijst van hoog naar laag: A (9); B, E, G en H (6); J (4); C en F (3); D en I (2). Bij gelijke risico's: een goede leerling kiest op basis van wat het goedkoopst is, wat het meeste mensen raakt of wat het sterkst afhangt van gedrag (E en H zijn mensen, F en G zijn instellingen). Er is geen vaste volgorde, zolang er een reden bij staat.

## Opdracht 4

**a.** (T2) Voorbeeldantwoord:

| Zorg | Keuze | Maatregel (bij verkleinen) | Reden |
| --- | --- | --- | --- |
| A | verkleinen | wachtwoordmanager voor een eigen sterk wachtwoord per site, plus tweede stap (E2.3) | Hoogste risico, de maatregel is goedkoop |
| B | verkleinen | de ledenlijst op de schijf versleutelen (E2.3); of vermijden: geen ledenlijst op losse laptops | Kindergegevens zijn het zwaarste gevolg |
| C | verkleinen | een back-up op een andere plek, bijvoorbeeld in de cloud (E2.3) | Kleine kans maar groot gevolg: een goedkope back-up is het waard |
| D | accepteren | | Laag risico: een dure maatregel kost meer dan de schade |
| E | verkleinen | stop, controleer, meld (F4.1) en een tweede stap bij het inloggen (E2.3) | Kans verkleinen, en het gevolg beperken als iemand toch klikt |
| F | verkleinen (of accepteren) | het wachtwoord nu wijzigen en niet meer ophangen | Gratis en snel; of accepteren als je het toch laat staan, omdat het gevolg klein is |

**b.** (T2) D (laag: 2) en eventueel F (midden: 3, gevolg 1). Reden: de schade is klein en een maatregel zou meer kosten dan hij oplevert. Belangrijk: accepteren is een keuze met een reden, die je opschrijft, en je kijkt later of de kans stijgt.

**c.** (I) Overdragen (een verzekering) is slim als het gevolg groter is dan de club zelf kan dragen, en versleutelen alleen een deel van het risico dekt (de laptop is weg, de gegevens niet). Voor de ledenlijst is versleutelen beter en goedkoper; voor de laptop zelf (een materiële schade) is een verzekering een redelijke aanvulling. Beide kunnen samen.

## Opdracht 5 (vwo)

**a.** (T1)

| Zorg | Kans per jaar | Schade (euro) | Verwachte schade per jaar |
| --- | --- | --- | --- |
| A | 1,5 | 2000 | 3000 |
| C | 0,1 | 6000 | 600 |
| D | 1 | 50 | 50 |

**b.** (T2)

| Zorg | Maatregel | Kosten per jaar | Verwachte schade met | Winst per jaar |
| --- | --- | --- | --- | --- |
| A | wachtwoordmanager en tweede stap | 60 | 0,1 maal 2000 = 200 | 3000 min 200 min 60 = 2740 |
| C | back-up in de cloud | 120 | 0,1 maal 300 = 30 | 600 min 30 min 120 = 450 |
| D | extra beveiliging van de website | 200 | 0,1 maal 50 = 5 | 50 min 5 min 200 = min 155 |

Dus A en C doe je, D niet: de maatregel kost meer dan de schade (accepteren). Dit sluit aan bij de matrix: D is laag.

**c.** (I) Ja, de club neemt hem toch. De verwachte schade is een gemiddelde over veel jaren: 2000 euro per jaar. Maar een brand komt eenmaal, en dan is de schade 200.000 euro: twintig keer het jaarbudget van 10.000 euro. Die kan de club niet betalen, dus de club bestaat dan niet meer. Een verzekerde premie van 2500 euro is te dragen. Overdragen is verstandig als het gevolg groter is dan wat je zelf kunt dragen, ook als de premie hoger is dan de verwachte schade. De som kans maal schade ziet dit verschil niet.

**d.** (I) Voorbeelden van goede antwoorden: of een risico te dragen is voor de organisatie (zoals bij c), de onzekerheid in je schatting van de kans, afhankelijkheden (twee risico's tegelijk, bijvoorbeeld brand en geen back-up), niet in geld uit te drukken schade zoals vertrouwen of de veiligheid van kinderen, en of een maatregel zelf een nieuwe zwakke plek maakt.

## Opdracht 6

```python
for zorg in zorgen:
    score = risico(zorg)
    print(zorg["letter"], score, klasse(score))
```

**a.** (T1) Uitvoer:

```
A 9 hoog
B 6 hoog
C 3 midden
D 2 laag
E 6 hoog
F 3 midden
```

**b.** (T1) `zorg["kans"]` is 3, het getal bij de sleutel `"kans"` van de eerste dictionary (zorg A). `risico(zorg)` geeft 3 × 3 = 9. Veelgemaakt: 3 + 3 = 6.

**c.** (T1) De regel van C wordt `C 9 hoog` in plaats van `C 3 midden`: 3 × 3 = 9 en 9 is minstens 6. De andere regels blijven gelijk.

**d.** (T2)

```python
hoogste = zorgen[0]
for zorg in zorgen:
    if risico(zorg) > risico(hoogste):
        hoogste = zorg
print(hoogste["letter"])
```

Uitvoer: `A`. Bij `>=` in plaats van `>` zou het laatste van gelijke waarden winnen; hier is A het enige met 9, dus het maakt niet uit.

**e.** (T2)

```python
hoog = []
for zorg in zorgen:
    if klasse(risico(zorg)) == "hoog":
        hoog.append(zorg["letter"])
print(hoog)
```

Uitvoer: `['A', 'B', 'E']`.

**f.** (T2) Eigen werk; de volgorde moet kloppen met de cijfers die de leerling opgaf.

**g.** (I) Met cijfers van 1 tot 3 draait de volgorde nooit echt om. Sommige zorgen krijgen wel ineens hetzelfde getal: kans 1 en gevolg 3 geeft met plus 4, net als kans 2 en gevolg 2, terwijl maal 3 en 4 geeft. Met cijfers van 1 tot 5 draait het wel om: kans 1 en gevolg 5 is 5 maal en 6 plus, kans 2 en gevolg 3 is 6 maal en 5 plus.

## Exit-ticket

1. (T1) 2 maal 3 is 6: hoog. (Doel 1.) Veelgemaakte fouten: 5 (opgeteld), 8 (2 tot de macht 3) en 9 (het hoogste getal van de schaal in het kwadraat).
2. (T2) B (6) eerst, dan A (3), dan C (2). Reden: het hoogste risico het eerst. (Doel 2.) Veelgemaakte fouten: A, B, C (alleen op gevolg gekeken) en B, C, A (alleen op kans gekeken).
3. (I) Het risico is laag, of de maatregel kost meer dan de schade. Je kiest het bewust, met een reden, en schrijft het op. (Doel 3.) Veelgemaakte fouten: "omdat je geen zin hebt" of "omdat het nooit gebeurt" (geen reden, of een kans van nul), en "omdat het niet erg is" zonder naar de kans te kijken.
4. Eigen antwoord, geen label. Gebruik de antwoorden bij het sorteren van de briefjes op vraag 2 en 3.

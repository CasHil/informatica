# Antwoorden N2.4: Beveiliging organiseren: beleid, back-ups en oefenen

Alle getallen zijn nagerekend met Python 3 (`%` over de klok, de bedragen van opdracht 3).

## Opdracht 1: Oefen samen

**a.** (T1) Volgorde: **A, C, D, E, F**. Nooit: **B** (losgeld betalen).

- A eerst: wat zich verspreidt over het netwerk moet stoppen.
- C: mensen erbij die verstand hebben van de situatie en de beslissingen nemen.
- D: herstellen op een schone computer, uit een back-up die niet is meeversleuteld (offline).
- E: wachtwoorden wijzigen, vanaf een schone computer, anders ziet de aanvaller het nieuwe wachtwoord.
- F: informeren. Bij persoonsgegevens kan melden bij de toezichthouder binnen 72 uur verplicht zijn (AVG). Bron: Verordening (EU) 2016/679 (AVG), art. 33; Autoriteit Persoonsgegevens (autoriteitpersoonsgegevens.nl/themas/beveiliging/datalekken).
- B nooit: er is geen garantie dat de bestanden terugkomen, het geld gaat naar de aanvaller en de aanvaller komt vaak terug.

Ook goed: A, C, E, D, F (wachtwoorden wijzigen vóór het herstellen), als je dat vanaf een schone computer doet. Zet je met de back-up ook oude wachtwoorden terug, wijzig die dan opnieuw. Wie D voor A zet, herstelt op een besmet netwerk.

**b.** (T1) Elke zin die iets noemt wat pas bij het doen blijkt, is goed: een telefoonnummer klopt niet meer, de back-up blijkt niet terug te zetten, het herstel duurt veel langer dan gedacht, niemand weet wie beslist, een wachtwoord ligt op de computer die kapot is.

## Opdracht 2: Beoordeel drie back-upopzetten

**a.** (T1)

| ramp | X | Y | Z |
| --- | --- | --- | --- |
| de schijf van de server valt uit | blijft | blijft | blijft |
| brand in de serverruimte | weg | blijft | blijft |
| ransomware versleutelt alles | weg | weg | blijft |
| een map is per ongeluk gewist, na 3 dagen gemerkt | blijft | weg | blijft |

Uitleg: X staat in dezelfde kast en blijft aangesloten (brand, ransomware); de oude versies redden het wissen. Y synchroniseert, dus het wissen en de versleuteling gaan mee. Z heeft een offline schijf op een andere plek met oude versies.

**b.** (T1) Z, vier van vier: een kopie op een andere plek en een kopie die offline is en oude versies heeft.

**c.** (T2) Eén goedkope verandering: een schijf elke week offline mee naar huis nemen (dan wordt het Z), of een cloud back-up met oude versies erbij die niet synchroniseert. Beide zetten een kopie op een andere plek die niet meeverandert.

**d.** (vwo, T2) Drie kopieën: server, schijf in de kast, schijf thuis: ja. Twee soorten: nee, het zijn alleen schijven; een fout die schijven treft (een serie die uitvalt, een firmwarefout) treft alle drie. Eén elders: ja. Eén die niet meeverandert: ja.

**e.** (vwo, T2) een cloud back-up als tweede soort opslag.

## Opdracht 3: Reken dataverlies en schade uit

**a.** (T1)

| back-upschema | wanneer de storing is | dataverlies |
| --- | --- | --- |
| elke nacht om 02:00 | 16:00 | 14 uur |
| elk uur, op het hele uur | 09:30 | 30 minuten |
| elke vrijdag om 18:00 | zondag 12:00 | 42 uur (6 + 24 + 12) |
| elke avond om 22:00 | 03:00 (de nacht erna) | 5 uur |

**b.** (T1) 3 × 6 × 25 = **450 euro** omzet loopt mis.

**c.** (vwo, T2)

| schema | uren met bestellingen die je kwijt bent | bestellingen kwijt | schade in euro |
| --- | --- | --- | --- |
| elke nacht om 02:00 | 14 (08:00 tot 22:00; sinds de back-up zijn 20 uur voorbij, maar vóór 08:00 zijn er geen bestellingen) | 168 | 5040 |
| elk uur | 1 | 12 | 360 |

**d.** (vwo, T2) Verwachte schade per jaar: nachtelijk 0,5 × 5040 = 2520 euro; elk uur 0,5 × 360 = 180 euro.

**e.** (vwo, I) Het verschil is 2340 euro per jaar, de extra kosten zijn 600 euro. Elk uur scheelt dus netto 1740 euro per jaar: kies elk uur. Een kanttekening: dit is het slechtste geval; gemiddeld is het dataverlies ongeveer de helft. Dan is het verschil 2340 gedeeld door 2, dus 1170 euro per jaar. Dat is nog steeds meer dan de 600 euro kosten (netto 570 euro), dus elk uur blijft beter. Een tweede kanttekening: geld is niet het enige, klantvertrouwen telt mee. In de taal van N1.5: een back-up elk uur verkleint het gevolg; de kans op een storing blijft gelijk.

## Opdracht 4: Verdeel de rechten

**a.** (T2) Een voorbeeld (elke redelijke tabel met uitleg is goed):

| | Klantgegevens | Dieren en medisch | Planning | Boekhouding | Website | Back-ups |
| --- | --- | --- | --- | --- | --- | --- |
| Eigenaar | x | x | x | x | x | x |
| Baliemedewerker | x | | x | | | |
| Verzorger | | x | x | | | |
| Boekhouder | | | | x | | |

Let op bij leerlingen: de boekhouder van buiten krijgt alleen de boekhouding. Back-ups zijn voor de eigenaar of een beheerder. De baliemedewerker hoeft geen medische gegevens te zien.

**b.** (T1) Bij dit voorbeeld ziet de aanvaller **2 van 6** mappen (Klantgegevens en Planning). Elk antwoord bij een eigen tabel is goed als het klopt met de tabel.

**c.** (T1) 6 van 6.

**d.** (T2) Een voorbeeld: "Wie een medewerker laat vertrekken, is de eigenaar. Hij verwijdert het account en alle rechten uiterlijk op de laatste werkdag en schrijft de datum in het logboek." Een goede regel noemt wie, wat en wanneer.

## Opdracht 5: Reken dataverlies uit in Python

**a.** (T1) `14` en `5`.

**b.** (T2) De klok begint na 24 uur weer bij 0: 03 − 22 = −19, en −19 % 24 = 5. Zonder `% 24` komt een negatief aantal uren.

**c.** (T1) `dataverlies(6, 2)` geeft `20`: van 06:00 naar 02:00 de volgende nacht is 20 uur. Veelgemaakt: −4 (zonder `% 24`).

**d.** (T2)

```python
for storing in range(24):
    print(storing, dataverlies(2, storing))
```

**e.** (T1) Het grootste dataverlies is **23** (storing om 01:00, vlak voor de back-up van 02:00). De storing om 02:00 geeft 0.

**f.** (vwo, T2) Grootste en gemiddelde dataverlies, back-up eerste keer om 02:00, storing 0 tot en met 23:

| interval | grootste | gemiddelde |
| --- | --- | --- |
| 24 | 23 | 11,5 |
| 6 | 5 | 2,5 |
| 1 | 0 | 0 |

**g.** (vwo, I) Bij interval 1 in hele uren is het dataverlies 0 in deze meting; in het echt is het hoogstens een uur, want het model rekent alleen met hele uren. Het grootste verlies is steeds het interval min 1 (in hele uren), het gemiddelde ongeveer de helft daarvan. Vaker back-uppen verkleint het verlies recht evenredig met het interval.

## Opdracht 6: Kies maatregelen binnen een budget (extra)

**a.** en **b.** (I) Een goed antwoord, met reden: **A + B + C** (130 euro). Een schijf bij familie (A) en een cloud back-up met versies (B) zorgen dat ransomware en diefstal niet alles kosten: een kopie elders en een kopie die niet meeverandert. De herstelproef (C) laat zien dat het werkt. Samen 10 + 120 + 0 = 130 euro, binnen de 150. Overblijft het gekraakte account (risico 6): een wachtwoordkluis (D, 36 euro) past er niet meer bij, want 130 + 36 = 166 is meer dan 150. Dat is het restrisico, en je zegt het erbij (accepteren, met een reden).

Een alternatief: A, C, D en E (10 + 0 + 36 + 50 = 96 euro). Het account is dan goed beschermd en de familieschijf (alleen maandelijks bijgewerkt, zonder oude versies van B) redt de foto's na ransomware en diefstal, maar je verliest hooguit een maand werk en versies ontbreken. Welke keuze het beste is hangt af van wat de fotograaf het minst wil kwijtraken. Wat telt: de keuze zegt welke risico's kleiner worden en welke overblijven.

## Het exit-ticket en de controlemomenten

**Controle 1 (slide 2).** B (hij herstelt na de schade). **Controle 2 (slide 8).** D (een gewiste of versleutelde map wordt ook bijgewerkt). **Controle 3 (slide 10).** B (11 uur). **Controle 4 (slide 12).** C (minste rechten). **Controle 5 (slide 15).** Een ding dat pas bij het oefenen blijkt.

**Het exit-ticket.** Goede antwoorden:

1. (R, doel 1) Een wijziging, wissen of versleuteling wordt ook bijgewerkt; je hebt geen oude versie. Veelgemaakte antwoorden: "de cloud staat elders, dus het is een back-up" (de leerling ziet alleen de plek) en "de cloud is altijd veilig" (de leerling verwart veilig met terugdraaien kunnen).
2. (T1, doel 2) Dataverlies: 7 uur (21:00 tot 04:00, over middernacht). Stilliggen: 3 uur maal 100 euro is 300 euro. Wie 7 uur maal 100 euro rekent (700) of 10 uur gebruikt, mengt dataverlies en hersteltijd: het dataverlies is wat je kwijt bent, de hersteltijd hoe lang het stil ligt. Andere veelgemaakte fout: 19 uur (de klok niet over middernacht).
3. (T2, doel 3) Bijvoorbeeld minste rechten (verkleint het gevolg van een gehackt account), een draaiboek (iedereen weet wie wat doet) of een herstelproef (je weet dat de back-up werkt). Wat hij doet wat techniek niet doet: afspraken vastleggen, rollen verdelen, vooraf testen. Veelgemaakt: een technische maatregel noemen, zoals een langer wachtwoord.
4. Eigen vraag, geen label. Als veel leerlingen schrijven dat een back-up genoeg is: terug naar opdracht 2 en 1b.

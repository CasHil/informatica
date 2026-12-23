# Lesplan B1.9: De kortste route, een algoritme op een graaf

Wat is de snelste fietsroute van A naar F? Wie bij elke kruising de kortste weg kiest, doet er 14 minuten over, terwijl het in 11 kan. De klas zoekt daarom uit van welke kruisingen je de kortste afstand al zeker weet, en vindt zo stap voor stap het algoritme van Dijkstra. Aan het eind voeren de leerlingen het zelf uit op een kaart met hoogstens zeven punten.

| | |
| --- | --- |
| **Code** | B1.9 |
| **Domein** | B Grondslagen, subdomein B1 Algoritmen |
| **Eindtermen** | B1 (een oplossingsrichting uitwerken tot een algoritme; een standaardalgoritme herkennen en gebruiken: de kortste route met Dijkstra; correctheid onderzoeken met een tegenvoorbeeld), B2 (een graaf als abstracte datastructuur: knopen, kanten, gewichten) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | B1.8 Correctheid: klopt het altijd? |
| **Volgende les** | havo: B2.1 Rij of keten (B1.10 is alleen vwo); vwo: B1.10 Groei vergelijken. Deze les sluit leerjaar 4 af en B1.10 en B2 vallen in leerjaar 5 |
| **Voorkennis** | een tegenvoorbeeld bewijst dat een algoritme fout is, en de zin die na elke ronde waar blijft (B1.8); een tabel stap voor stap bijhouden, spoortabel (D1.7, D2.1); vergelijken van twee getallen en optellen. Niets uit B2: de leerlingen hebben nog nooit een graaf gezien. Voor opdracht 6 (extra): dictionaries (D1.16) |

Dit is de eerste keer dat de leerlingen een graaf zien. Leg de woorden uit op slide 8, in gewone taal: **knoop** (kruising of plaats), **kant** (weg tussen twee knopen), **buren**, **gewicht** (het getal bij een kant) en **afstand** (de kortste route vanaf het begin die je tot nu toe kent). Verder: **via** (de knoop waar je vandaan komt) en **vast** (de afstand is definitief). Noem de naam Dijkstra pas na de ontdekking.

B1.8 beloofde een tegenvoorbeeld voor "bij elke kruising de kortste weg nemen". Dat is slide 4.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. de kortste route in een gewogen graaf van hoogstens zeven knopen **vinden** met het algoritme van Dijkstra (toepassen). Je laat het zien door de tabel met afstand en via in te vullen en de route van achter naar voren op te schrijven.
2. **uitleggen** waarom "steeds de kortste kant nemen" niet altijd de kortste route geeft, en waarom je de knoop met de kleinste afstand mag vastzetten (begrijpen). Je laat het zien met een uitgerekend tegenvoorbeeld.
3. een kaart of netwerk als graaf **beschrijven** (begrijpen). Je laat het zien door de knopen, kanten en gewichten te noemen en een route op te tellen.

De doelen komen op slide 7, na de ontdekking: de klas vindt eerst zelf dat de dichtstbijzijnde nieuwe kruising vastligt.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over een tegenvoorbeeld | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 6 | Kaart: de kortste kant faalt, dan stap voor stap vastzetten | Zoekt in tweetallen, voorspelt |
| 0:13 | Leerdoelen | 7 | Noemt de drie doelen | Luistert |
| 0:14 | Uitleg: graaf | 8 en 9 | Knoop, kant, gewicht; wisbordvraag | Rekent een route uit |
| 0:17 | Voordoen | 10 | Dijkstra hardop met een afstandstabel | Zegt mee |
| 0:24 | Controle van begrip | 11 en 12 | Twee wisbordvragen | Schrijft op |
| 0:27 | Uitleg: waarom vast | 13 en 14 | Waarom de dichtstbijzijnde vastligt | Voorspelt, kiest een letter |
| 0:31 | Begeleide inoefening | 15 | Doet ronde 1 en 2 voor, laat dan los | Werkblad opdracht 1 |
| 0:37 | Zelfstandig werken | 16 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:45 | Afsluiting | 17 en 18 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 10: 7 minuten, met bij elke klik de vraag "Wie ligt vast?".

> **Loopt de les uit?** Sla controle 3 (slide 12) over en doe op slide 13 alleen klik 1 en 4. Doe bij opdracht 1 daarna alleen ronde 1 tot en met 4 klassikaal; havo maakt opdracht 2 deels thuis. Sla controle 2 en 5 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Een algoritme slaagde voor honderd tests en geeft bij één invoer een fout antwoord. Wat weet je? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: C (het is zeker fout). Eén tegenvoorbeeld bewijst dat.
- A: kijkt naar de honderd geslaagde tests. B: ziet niet dat één tegenvoorbeeld al een bewijs is. D: haalt tests en tegenvoorbeeld door elkaar.

Daarna twee vragen, mondeling:

- "Waarvoor gebruikt een routeplanner een algoritme?"
- Schrijf op het bord: `x = 10`, dan `while x > 4:` met `x = x - 3`. "Wat is `x` als de lus klaar is?" Vier. Zeven: stopt na één ronde. Eén: trekt te ver door. Een tabel stap voor stap bijhouden heb je straks nodig.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee, en tussen de stappen doet de klas iets.

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 6 | Steeds de kortste kant is fout; de dichtstbijzijnde nieuwe kruising ligt vast | Namen, tabel |
| 1 | 8 | De woorden knoop, kant en gewicht | Opslag in een programma, richting |
| 2 | 10 | De tabel met afstand, via en vast; een afstand mag nog verbeteren | Code |
| 3 | 13 | Een andere weg loopt via een knoop die verder is | Negatieve gewichten (vwo, opdracht 3) |

**Slides 3 tot 6, 10 minuten.** Zeg nog geen woorden als knoop of kant.

1. Slide 3: de kaart van A naar F, in minuten fietsen. Tweetallen, twee minuten: "Zoek de kortste route. Schrijf op hoe je het deed."
2. Slide 4: "Wie koos steeds de kortste weg?" Laat de lengte voorspellen (14), klik dan door. Klik 5 toont de echte kortste route: 11. Een leerling legt uit waar het misging: bij C naar D (3), terwijl E (4) slimmer was.
3. Slide 5: vraag voor elke "vast"-klik: "Van welke kruising weet je nu zeker hoe ver hij is?" Bij B (3): elke andere weg naar B begint met de kant naar C, en die is al 6.
4. Slide 6: een leerling zegt de regel in eigen woorden. Zeg het verschil met slide 4: daar het dichtst bij waar je staat, hier het dichtst bij het begin. Noem dan de naam: Edsger Dijkstra, een Nederlandse informaticus.

**Slides 13 en 14, 4 minuten.** "Waarom mag ik de dichtstbijzijnde vastzetten?" Een andere weg ernaartoe moet eerst langs een knoop die nog niet vastligt, en die is minstens zo ver. Zeg erbij dat dit alleen werkt als gewichten niet negatief zijn (vwo, opdracht 3). Daarna controle 4.

**Verbinding:** op slide 4 en 13 komt B1.8 terug: het tegenvoorbeeld, en een zin die na elke ronde waar blijft, nu voor de knopen die vastliggen.

## Voordoen (hardop denken)

**Slide 10, 7 minuten.** Een nieuwe kaart met de afstandstabel. Stel jezelf steeds drie vragen: "Wie ligt vast?", "Wat zijn de buren?" en "Is het via mij korter?"

| Klik | Wat je zegt |
| --- | --- |
| 0 | "A is het begin: afstand 0, vast. De rest is nog onbekend." |
| 1 | "Buren van A: B is 0 + 3 = 3, C is 5, D is 7. Via A." |
| 2 | "Wie ligt nu vast? De kleinste afstand van wat niet vastligt: B met 3." |
| 3 | "Buren van B: E is 3 + 9 = 12." |
| 4 | "De kleinste van de rest: C met 5. Vast." |
| 5 | "Buren van C: D wordt 5 + 1 = 6, korter dan 7. Verbeterd, via C. E wordt 8, korter dan 12." |
| 6 en 7 | "D met 6 ligt vast. F is 6 + 4 = 10." |
| 8 en 9 | "E met 8 ligt vast. F via E is 13: niet korter, dus F blijft 10 via D." |
| 10 en 11 | "F ligt vast. Van achter naar voren: F via D, D via C, C via A. Route A, C, D, F: 10." |

Een leerling legt uit waarom D bij klik 5 verbetert. Zeg: "Een afstand kan nog verbeteren zolang de knoop niet vastligt." Ter vergelijking: steeds de kortste kant geeft hier 20.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | Hoe lang is de route A, C, E, F? | B (12) | 3 | Wijs de kanten aan: 6 + 4 + 2 |
| 1b | 9 | Kaart 1 opnieuw getekend: knopen op andere plekken, dezelfde kanten en gewichten. Nog dezelfde graaf? (ja of nee) | Ja | 3 | Herhaal: alleen de knopen, kanten en gewichten tellen, niet de plek op de tekening |
| 2 | 11 | Welke knoop zet je nu vast? (schrijf de naam) | C | 1 | Slide 10, klik 4: de regel hardop |
| 2b | 11 | Na klik 1 heeft D afstand 7, via A. Ligt D vast? (ja of nee) | Nee | 1 | Herhaal: pas als D de kleinste afstand heeft van wat niet vastligt, ligt hij vast |
| 3 | 12 | X vast met 5, kant 4, Y heeft 11. Wat wordt Y? | A (9) | 1 | Slide 10, klik 5: "Is het via mij korter?" |
| 3b | 12 | X ligt vast met afstand 5 en de kant X–Y heeft gewicht 4. Is 4 de afstand van Y? (ja of nee) | Nee | 1 | Herhaal: de afstand telt alle kanten vanaf het begin, het gewicht is één kant |
| 4 | 14 | P 4, Q 6, R 9: welke mag je vastzetten, en waarom? | C (P) | 2 | Slide 13: waar moet een kortere weg beginnen? |
| 5 | 15 | Kaart 3: hoe ver is F van A? | 9 | 1 | Maak de tabel rij voor rij af op het bord |

Wat een fout antwoord betekent:

- Moment 1, A (11): geeft de kortste route, niet de gevraagde. C of D: een gewicht verkeerd gelezen.
- Moment 1b, nee: de leerling ziet een graaf als een plattegrond.
- Moment 2b, ja: de leerling denkt dat een opgeschreven afstand definitief is.
- Moment 3b, ja: de leerling haalt het gewicht van één kant door elkaar met de afstand.
- Moment 2, B: al vast. D: de volgende in de tabel. E: het laatst bijgewerkt. F: het einddoel.
- Moment 3, B (11): vergelijkt niet. C (4): alleen het gewicht. D (15): 11 + 4.
- Moment 4, A of B: kiest op een bijzaak. D: denkt dat je eerst alles moet weten.
- Moment 5, 11: de afstand van C. 15: steeds de kortste kant. 16: B niet verbeterd van 5 naar 4.

**Slide 15, 6 minuten: werkblad opdracht 1.** Kaart 3, zes rondes. Zeg vooraf: "Het is de tabel van slide 10, maar elke ronde krijgt een eigen regel."

- Ronde 1 en 2 op het bord, de klas zegt mee: A vast, B 5 en D 2; D vast, B wordt 4, E wordt 6.
- Ronde 3 en 4 in tweetallen: B vast, C 13; E vast, C blijft 13, F wordt 9.
- Ronde 5 en 6 alleen: F vast, C wordt 11; C vast. Daarna de afstand van F op het wisbordje (moment 5).

## Zelfstandig werken

**Slide 16, 8 minuten.** Begin pas als moment 2, 3 en 5 goed gingen. Anders doe je de eerste vier rondes van opdracht 2 klassikaal.

De slide noemt de route en toont kaart 4. De eerste twee minuten werkt iedereen alleen. Alles op papier. Wie klaar is, maakt opdracht 4a.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 2 | Kaart 4: tabel, route, de kortste kant | in de les | a en b in de les |
| 3 | Een negatief gewicht: Dijkstra faalt | overslaan | begin in de les, rest thuis |
| 4 | Een graaf in het echt; de schoolkaart | thuis | a thuis, b extra |
| 5 | Alle routes proberen tegenover Dijkstra | overslaan | thuis |
| 6 | Python: `kortste_route.py` | extra | extra |

Zeven rondes in zes minuten is krap: wie 2a niet af heeft, maakt hem thuis af. Huiswerk: havo ongeveer 15 minuten, vwo ongeveer 20 minuten.

Wie bij moment 2, 3 of 5 fout had, begint met jou aan de eerste rondes van opdracht 2. Loop eerst langs wie bij moment 5 geen 9 had. Vraag "Hoe controleer je dat?" (opdracht 2) of "Wat is je volgende stap?" (opdracht 3 en 4).

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur:

1. Metrokaart: wat zijn de knopen, kanten en gewichten? (doel 3; stations, verbindingen, reistijden)
2. De kaart op de slide (A–B 1, B–D 9, A–C 2, C–D 3). Waarom is steeds de kortste kant van A naar D fout? (doel 2; A, B, D is 10, A, C, D is 5)
3. Welke afstand geeft Dijkstra aan D, en via welke knoop? (doel 1; 5 via C)

Na de les: vraag 1 goed … %, vraag 2 met getallen … %, vraag 3 goed … %. Wie bij vraag 2 "het kost meer" schrijft zonder getallen, heeft het tegenvoorbeeld nog niet begrepen. Is een vraag onder de 80%, begin de volgende les dan met één wisbordvraag van dat soort.

**Slide 18, 1 minuut.** Vooruitblik. Vwo: B1.10 rekent uit hoe snel het werk groeit als je alle routes probeert (opdracht 5 is de aanloop). Iedereen: daarna komen datastructuren (B2). Er zit een zomervakantie tussen, dus beloof niets voor "volgende week".

## Differentiatie havo/vwo

- **Havo:** het algoritme met de hand op een kaart van zeven knopen, het tegenvoorbeeld van 2c en een graaf in de eigen omgeving (opdracht 4).
- **Vwo:** opdracht 3 (waarom negatieve gewichten de redenering breken) en opdracht 5 (het aantal routes verdubbelt met elke ruit; de aanloop naar B1.10).
- **Sneller klaar:** opdracht 4a op papier, of opdracht 6 op de computer.
- **Meer steun nodig:** vul bij opdracht 1 ronde 1 en 2 samen in, en doe bij opdracht 2 ook ronde 1 en 2 samen; daarna maakt de leerling de tabel af en schrijft de route op.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Graaf | graaf | Knopen met kanten ertussen; in deze les met een gewicht bij elke kant | Metrokaart: stations, verbindingen, reistijden | Een plattegrond op schaal |
| Afstand | afstand | De kortste route vanaf het begin die je tot nu toe kent | D eindigt op slide 10 op 6 | Het gewicht van één kant |
| Vast | vast | Een knoop waarvan de afstand niet meer verbetert | B met 3 op slide 10 | D met 7 na klik 1 |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Steeds de kortste kant geeft de kortste route | Kiest op slide 3 steeds de kleinste kant | Eerst zelf laten zoeken | Slide 4: 14 tegen 11; opdracht 2c: 27 tegen 12 | [Ginat (2003)](https://www.tau.ac.il/~csedu/greedy_trap.pdf), §1 |
| Een afstand die je hebt opgeschreven, verbeter je niet meer | Verbetert D niet bij klik 5 | Zeg bij klik 1 dat een afstand nog kan verbeteren | Pas als hij vastligt, is hij definitief | [Tilanterä e.a. (2024)](https://doi.org/10.1145/3632620.3671096), §4.5 |
| Je kijkt alleen naar de buren van de knoop die net vastligt, niet naar alle afstanden in de tabel | Zet de buur met de kleinste kant vast | Zeg op slide 6 het verschil met slide 4 | De kleinste afstand in de tabel, niet het kleinste gewicht | [Tilanterä e.a. (2024)](https://doi.org/10.1145/3632620.3671096), §4.2 |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket, potlood en gum (de tabel wordt doorgestreept).
- [`kortste_route.py`](kortste_route.py) voor opdracht 6 (extra), klaargezet in de digitale leeromgeving. Het draait in elke Python 3-omgeving, bijvoorbeeld Thonny.
- Kaart 3 staat op slide 15, kaart 4 op slide 16, de kaart van het exit-ticket op slide 17. Het werkblad geeft kaart 3 en 4 ook als lijst van kanten.
- Bron voor de naam Dijkstra: Edsger W. Dijkstra, "A note on two problems in connexion with graphs", Numerische Mathematik 1 (1959), bladzijde 269 tot 271, <https://link.springer.com/doi/10.1007/BF01386390>. Bedacht in 1956, gepubliceerd in 1959 (nagekeken op 6 december 2026).

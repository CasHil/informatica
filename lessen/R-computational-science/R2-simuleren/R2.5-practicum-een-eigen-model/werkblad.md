# Werkblad R2.5: Practicum: je eigen model bouwen

Naam: ............................................  Klas: ..............
Partner: .........................................  Mijn model (A tot F): ........

**Dit leer je.** Je bouwt stap voor stap een eigen model en controleert of het klopt.

Je bouwt met je partner een model van een verschijnsel uit een ander vak. Je controleert het met iets wat je al weet. In de volgende les (R2.6) beantwoord je er alleen een eigen vraag mee. Vandaag maak je de modelkaart en het begin van het programma. Bewaar dit werkblad tot en met R2.6.

Jullie zijn typer en meelezer. Wissel na opdracht 4b.

## De vijf mijlpalen

| | mijlpaal | wanneer | afgetekend door |
| --- | --- | --- | --- |
| 1 | De modelkaart is goedgekeurd | R2.5 | docent |
| 2 | Het model draait en klopt met het controlefeit | thuis, tonen aan het begin van R2.6 | buurtweetal, docent bij steekproef |
| 3 | Vraag en proefplan zijn goedgekeurd (een proefplan zegt wat je verandert, wat gelijk blijft en wat je meet) | R2.6 | buur, docent bij steekproef |
| 4 | Proeven en conclusie staan er | R2.6 | buur, docent bij steekproef |
| 5 | Verslag ingeleverd, gesprek gehad | inleverdatum: ................ | docent |

## Opdracht 1: kies een model

Kies één model uit de tabel.

| | verschijnsel | toestand | instellingen | wat er in één stap gebeurt |
| --- | --- | --- | --- | --- |
| A | Radioactief verval (natuurkunde) | aantal atomen dat nog over is | begin, kans per stap | elk atoom vervalt met die kans |
| B | Konijnen op een eiland (biologie) | aantal konijnen | begin, groei, plaats | er komen konijnen bij, minder als het eiland vol raakt |
| C | Valschermspringer (natuurkunde) | snelheid in m/s | g (zwaartekracht), c (luchtweerstand) | g maakt sneller, c keer snelheid keer snelheid remt |
| D | Sparen en bijstorten (economie) | saldo in euro | begin, rente, inleg | er komt rente bij en daarna de inleg |
| E | Een medicijn in het bloed (biologie) | hoeveelheid in het bloed | dosis, afbraak, interval | een deel breekt af, soms komt er een dosis bij |
| F | Eigen idee, de docent keurt het goed | één getal dat per stap verandert | zelf bedenken | zelf bedenken |

Het epidemiemodel uit les R2.1 (de ziekte in een groep) mag niet: dat is al gebouwd. Kies niet het moeilijkste model, maar een model waar je een vraag over wilt stellen.

Gekozen: ........  Schrijf op waarom: ..................................................................

## Opdracht 2: vul de modelkaart in

| onderdeel | jouw antwoord |
| --- | --- |
| Verschijnsel (uit welk vak) | |
| Toestand (het getal dat per stap verandert, met eenheid) | |
| Modelregel (hoe maak je de nieuwe toestand uit de oude?) | |
| Instellingen (naam, waarde, eenheid) | |
| Begin en duur (begintoestand, tijdstap, aantal stappen) | |
| Controlefeit (iets wat je weet zonder het model) | |
| Aanname (vwo: wat laat het model weg of houdt het gelijk?) | |

> **Hulp bij de modelregel**
>
> - **A.** Elk atoom vervalt per stap met een vaste kans. Loop alle atomen langs, zoals de stoplichten in R1.4. Is `random.random() < kans`, dan is er één atoom minder.
> - **B.** De regel staat op de slides. Neem een ander eiland: begin 10, groei 0,3 en plaats 400.
> - **C.** De regel staat op de slides. Reken met een tijdstap van 0,5 seconde: per stap komt er dan maar de helft bij.
> - **D.** Nieuw saldo = oud saldo + de rente over het oude saldo + de inleg. Controlefeit nodig? Zet de inleg op 0. Dan kun je het saldo na 10 jaar met een macht uitrekenen.
> - **E.** Elk uur verdwijnt een vast deel van wat er is. Om de paar uur (het interval) komt er een dosis bij.

> **Controlefeit.** Een controlefeit is geen uitkomst van je eigen programma. Het is een meting of een bekend feit, zoals de thee-metingen uit les R2.3, maar dan van voordat je het model bouwt. Bijvoorbeeld een eindwaarde, een formule of een tijd die je kent.

## Opdracht 3: reken twee stappen met de hand

a. Reken met je modelregel de eerste twee stappen uit. Schrijf elke berekening op.

| stap | toestand voor | berekening | toestand na |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |

b. Laat mijlpaal 1 aftekenen. De docent kijkt of de toestand één getal is, of de instellingen namen en getallen hebben, of het controlefeit erbij staat en of de handrekening klopt. Wacht niet op de docent: ga door met opdracht 4a.

Afgetekend: ........ (paraaf docent)

## Opdracht 4: bouw het programma in vier stappen

Begin met dit skelet en vul het aan voor jouw model. Elke `...` vul je zelf in.

```python
toestand = ...        # begin
instelling = ...      # elke instelling met een eigen naam
for stap in range(1, ... + 1):
    toestand = ...    # de modelregel
    print(stap, round(toestand, 1))
```

Verschilt je programma van je handrekening? Zoek dan eerst waarom. Werkt je model met toeval (model A), dan hoeft het alleen in de buurt te liggen.

a. Zet de begintoestand en de instellingen bovenaan, met namen. Voer de modelregel één keer uit en print de uitkomst. Vergelijk die met je handrekening.

b. Zet de modelregel in de `for`-lus en laat hem eerst drie stappen doen. Klopt het nog met je handrekening? Laat hem daarna de hele duur doen.

c. Print alleen de stappen die je nodig hebt, bijvoorbeeld elke vijfde met `if stap % 5 == 0:`. Het teken `%` geeft de rest bij delen, dus dit klopt bij stap 5, 10, 15 enzovoort.

d. Leg de uitvoer naast je controlefeit. Schrijf in je logboek of het klopt. Klopt het niet, zoek dan de oorzaak en schrijf die op.

## Opdracht 5 (extra): laat de uitvoer zien als staafjes

a. Print achter elke uitkomst een staafje van hekjes, bijvoorbeeld met `print(stap, '#' * round(toestand / 10))`. Kies zelf het getal waardoor je deelt, zodat het staafje op het scherm past. (`'#' * 3` geeft `###`.)

b. Bedenk een tweede controlefeit en leg je uitvoer daarnaast.

c. Bestaat er een instelling waarbij je model je controlefeit niet meer haalt? Zoek er een. Leg uit wat er gebeurt.

..........................................

## Planning en logboek

| wat | af voor | gedaan |
| --- | --- | --- |
| Het programma staat bij jullie allebei: stuur het bestand naar je partner | einde R2.5 | |
| Mijlpaal 1 (opdracht 1 tot en met 3) | einde R2.5 | |
| Opdracht 4a en 4b | einde R2.5 | |
| Opdracht 4c en 4d | thuis | |
| Mijlpaal 2 laten aftekenen | begin R2.6 | |

Schrijf na elke keer werken een regel in je logboek.

| datum | wat af is | wat mis ging en waarom | volgende keer |
| --- | --- | --- | --- |
| | | | |
| | | | |

## Beoordeling en eigen werk

Je krijgt punten voor zeven onderdelen, samen 100. Samen met je partner: modelkaart en model 25, controle van het model 10. Alleen: vraag en proefplan 15, proeven en resultaten 15, conclusie 15, verslag 5 en uitleg in het gesprek 15. Je cijfer is 1 plus 9 keer je punten gedeeld door 100.

- De vraag, de proeven, de conclusie en het verslag zijn je eigen werk, ook als je het model samen bouwt.
- Dit mag: hulp van je partner bij het model en een voorbeeld uit de les. Dit mag niet: werk van iemand anders overschrijven, of een programma laten schrijven door een ander of een AI-chatbot als je het niet kunt uitleggen.
- In het gesprek leg je je eigen code uit. Lukt dat niet, dan krijg je nog geen cijfer, maar eerst een extra gesprek over je code.
- Heb je hulp gebruikt, zoals een website, een AI-chatbot of een voorbeeld? Schrijf in je logboek waarvoor.

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 2, hint 1.** Toestand: welk getal in jouw verschijnsel is na elke stap anders?
- **Opdracht 2, hint 2.** Modelregel: lees de laatste kolom van opdracht 1. Welke instellingen heb je daarvoor nodig?
- **Opdracht 2, hint 3.** Controlefeit: wat weet je zonder programma over het begin, het einde of een formule?
- **Opdracht 3, hint 1.** Gebruik ronde waarden die je zelf kunt narekenen.
- **Opdracht 3, hint 2.** De 'toestand na' van stap 1 is de 'toestand voor' van stap 2.
- **Opdracht 4, hint 1.** Vervang de `...` één voor één. Geef elke instelling een eigen naam.
- **Opdracht 4, hint 2.** Krijg je een foutmelding? Let op de dubbele punt, het inspringen en de punt in kommagetallen.
- **Opdracht 4, hint 3.** Bij a: laat de regel met `for` nog weg. Zet de modelregel er los onder en print `toestand`.
- **Opdracht 5, hint 1.** Bij a: is het staafje te lang? Deel dan door een groter getal.
- **Opdracht 5, hint 2.** Bij c: verander één instelling tegelijk en maak haar veel groter of kleiner.

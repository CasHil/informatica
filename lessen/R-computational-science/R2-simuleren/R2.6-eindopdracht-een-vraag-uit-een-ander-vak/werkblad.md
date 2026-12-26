# Werkblad R2.6: Eindopdracht: een vraag beantwoorden met je model

Naam: ............................................  Klas: ..............
Mijn model (A tot F): ........   Partner: ............................

**Dit leer je.** Je stelt een vraag aan je eigen model en beantwoordt die met een eerlijke proef.

Houd je werkblad van R2.5 erbij (modelkaart, handrekening, logboek). Het model heb je samen met je partner gebouwd. De vraag, de proeven, de conclusie en het verslag maak je alleen.

## Opdracht 1: laat zien dat je model draait (mijlpaal 2)

Laat je model zien aan een buurtweetal. Zij zetten een kruisje bij wat klopt en tekenen af.

- [ ] Het programma draait zonder foutmelding.
- [ ] De eerste twee stappen zijn gelijk aan de handrekening.
- [ ] De uitvoer is naast het controlefeit gelegd, en dat staat in het logboek.
- [ ] Ik kan elke regel van de code uitleggen.

Afgetekend door: ........................  Datum: ..........

## Opdracht 2: stel een vraag en maak een proefplan (mijlpaal 3)

> **Een goede vraag** zegt wat je meet, wat je verandert en waarmee je vergelijkt. Begin dus niet met "Wat gebeurt er als ...?", maar bijvoorbeeld met "Na hoeveel ..." of "Hoe groot is ... bij ...".

a. Schrijf je vraag op.

Neem niet de vraag uit de les (konijnen en de plaats, sparen en de inleg).

Vraag: ..................................................................................

b. Vul het proefplan in.

| onderdeel van het plan | mijn antwoord |
| --- | --- |
| Ik verander (één instelling, met drie of meer waarden) | |
| Gelijk (alle andere instellingen, met hun waarden) | |
| Ik meet (één getal dat het model uitrekent) | |
| Herhaling (zonder toeval: één run; met toeval: minstens 20 runs, vwo 50) | |

c. Controleer of je model de vraag kan beantwoorden zonder iets nieuws. Zo niet, maak je vraag kleiner.

d. Laat je buur mijlpaal 3 controleren: één getal om te meten, één instelling die verandert, wat gelijk blijft en hoe vaak je draait. Paraaf buur: ........

## Opdracht 3: doe de proef

Draai het model voor elke waarde die je verandert en zet de uitkomsten in de tabel. Heb je meer waarden, maak de tabel dan breder.

> **Model met toeval? Zo draai je het 20 keer.**
>
> ```python
> uitkomsten = []
> totaal = 0
> for seed in range(1, 21):
>     random.seed(seed)
>     # zet hier je hele model, vier spaties ingesprongen
>     uitkomsten.append(gemeten)   # het getal dat je meet
>     totaal = totaal + gemeten
> print(uitkomsten)
> print(totaal / 20)
> ```
>
> Haal een eigen regel `random.seed(1)` uit je model weg, anders krijg je 20 keer hetzelfde. Lees de kleinste en de grootste af uit de lijst.

| waarde van ........................ | | | | |
| --- | --- | --- | --- | --- |
| uitkomst ........................ | | | | |
| bij toeval: kleinste en grootste | | | | |

## Opdracht 4 (vwo): doe een tweede proef

Doe een tweede proef waarin je een andere instelling verandert. Maak er een eigen tabel voor, zoals bij opdracht 3.

## Opdracht 5: schrijf je conclusie (mijlpaal 4)

> **Een conclusie heeft drie delen.** 1. *In dit model*: de zin begint zo, of zegt het ergens. 2. *Met getallen*: de uitkomsten uit je tabel. 3. *Met voorwaarden*: wat gelijk bleef (ook de tijdstap), hoe vaak je draaide en hoe lang het model liep.

a. Schrijf je conclusie in één of twee zinnen. Vwo: noem ook één aanname van het model die de uitkomst kan vertekenen.

...............................................................................................

...............................................................................................

b. Laat je buur mijlpaal 4 controleren: staat er "in dit model", staan er getallen, staan de voorwaarden erbij? Paraaf buur: ........

## Opdracht 6: schrijf het verslag (mijlpaal 5)

Inleveren uiterlijk: ................. Gesprek op: .................

Schrijf in je eigen woorden een verslag van één tot twee pagina's, met zes delen:

1. **Model**: de modelkaart (toestand, modelregel, instellingen, begin en duur).
2. **Controle**: het controlefeit, de handrekening en of de uitvoer daarmee klopte.
3. **Vraag en plan**: je vraag en het proefplan van opdracht 2.
4. **Resultaten**: de tabel van opdracht 3 (vwo ook die van opdracht 4).
5. **Conclusie**: je conclusie van opdracht 5.
6. **Terugblik**: wat ging mis, wat was de oorzaak en wat kan dit model niet?

Voeg je programma toe. Schrijf onderaan waarbij je hulp had (partner, voorbeeld, website, AI-chatbot) en waarvoor.

## Hier krijg je een cijfer voor

| onderdeel | weging | wie |
| --- | --- | --- |
| Modelkaart en model | 25 | samen |
| Controle van het model | 10 | samen |
| Vraag en proefplan | 15 | alleen |
| Proeven en resultaten | 15 | alleen |
| Conclusie | 15 | alleen |
| Verslag | 5 | alleen |
| Uitleg in het gesprek | 15 | alleen |

Voor elk onderdeel krijg je een niveau van 0 tot 3. Je punten voor een onderdeel zijn de weging maal het niveau gedeeld door 3. Je cijfer is 1 plus 9 keer je punten gedeeld door 100. Voorbeeld: de niveaus 3, 2, 3, 2, 2, 2, 2 geven 80 punten en een 8,2.

Je krijgt alleen een cijfer als je het verslag hebt ingeleverd en het gesprek hebt gehad.

## Eigen werk

- Dit mag: hulp van je partner bij het model, een voorbeeld uit de les, en uitleg van een website of een AI-chatbot.
- Dit mag niet: werk overschrijven, of een programma of verslag laten schrijven door een ander of een AI-chatbot als je het niet kunt uitleggen.
- In het gesprek leg je je eigen code uit, en wat er gebeurt als je een instelling verandert. Lukt dat niet, dan krijg je nog geen cijfer, maar eerst een extra gesprek.
- Schrijf in je logboek waarvoor je hulp had.

## Planning

| wat | wanneer | gedaan |
| --- | --- | --- |
| Mijlpaal 2: het model draait en klopt | begin van de les | |
| Mijlpaal 3: vraag en proefplan | in de les | |
| Mijlpaal 4: proeven en conclusie | in de les, anders thuis | |
| Verslag schrijven (havo ongeveer 45 minuten, vwo ongeveer 60) | thuis | |
| Verslag inleveren | ................ | |
| Gesprek | ................ | |

## Opdracht 7: waar houdt je conclusie op? (extra)

Bestaat er een waarde waarbij je conclusie niet meer klopt? Voorspel eerst, probeer het dan en leg uit wat je ziet.

..........................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 2, hint 1.** Kies eerst wat je wilt meten: een tijd, een aantal of een hoogste waarde?
- **Opdracht 2, hint 2.** Kijk op je modelkaart. Over welke instelling ben je nieuwsgierig?
- **Opdracht 2, hint 3.** Vul in: "Na hoeveel ... is ... bij ...?"
- **Opdracht 3, hint 1.** Verander in je programma alleen die ene waarde. Draai en schrijf de uitkomst op.
- **Opdracht 3, hint 2.** Zoek je het eerste moment? Zet een `if` in de lus die print als het zover is.
- **Opdracht 5, hint 1.** Lees het kader. Welk van de drie delen mist je zin nog?
- **Opdracht 5, hint 2.** Zet na je getallen tussen haakjes wat gelijk bleef.
- **Opdracht 6, hint 1.** Leg je twee werkbladen en je logboek naast de zes delen. Wat heb je al?
- **Opdracht 7, hint 1.** Probeer een veel grotere of veel kleinere waarde dan in je tabel.

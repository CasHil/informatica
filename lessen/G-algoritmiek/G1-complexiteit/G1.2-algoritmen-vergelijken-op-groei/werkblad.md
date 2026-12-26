# Werkblad G1.2: Algoritmen vergelijken op groei

Naam: ............................................  Klas: ..............

**Dit leer je.** Je rekent van tevoren uit welk algoritme het snelst is bij veel gegevens.

Je mag bij alle opdrachten een rekenmachine gebruiken.

> **Wat je nodig hebt.** Een computer doet 10⁹ stappen per seconde. De zes groeiklassen, van langzaam naar snel groeiend: log₂ n, n, n · log₂ n, n², n³, 2ⁿ. log₂ n is hoe vaak je n kunt halveren tot er 1 over is. Op je rekenmachine: log(n) / log(2). Selection sort zoekt steeds de kleinste in de hele rest. Merge sort halveert de lijst en voegt samen.

## Opdracht 1: het grootste n

Zoek het grootste n waarbij het algoritme niet meer stappen doet dan gegeven.

> **Machten van 2.** 2¹⁰ = 1024, ongeveer 10³. Dus 2²⁰ is ongeveer 10⁶, 2³⁰ ongeveer 10⁹ en 2⁴⁰ ongeveer 10¹².

**a.** n² stappen, hoogstens 10⁶: n = ........

**b.** n² stappen, hoogstens 10¹⁰: n = ........

**c.** 2ⁿ stappen, hoogstens 10⁶. Welke n kan nog net? n = ........

## Opdracht 2: groeiklassen herkennen

**a.** Schrijf bij elk algoritme zijn groeiklasse.

| algoritme | groeiklasse |
| --- | --- |
| lineair zoeken | |
| binair zoeken | |
| selection sort | |
| merge sort | |
| alle teams langslopen (vorige les) | |

**b.** Vul de tabel in voor n = 1024. Gebruik log₂ 1024 = 10. Laat 2ⁿ leeg.

| groeiklasse | log₂ n | n | n · log₂ n | n² | n³ | 2ⁿ |
| --- | --- | --- | --- | --- | --- | --- |
| aantal stappen | | | | | | |

**c.** 2¹⁰²⁴ past niet op je rekenmachine. Is het groter of kleiner dan 10⁸⁰, ongeveer het aantal atomen in het heelal? Leg uit: ........................................

## Opdracht 3: een snellere computer (havo)

Een algoritme moet binnen een uur klaar zijn. In een uur doet de computer 3600 · 10⁹ = 3,6 · 10¹² stappen.

**a.** Het algoritme doet n² stappen. Tot welke n is het binnen een uur klaar? n = ........

**b.** Je koopt een computer die 100 keer sneller is. Tot welke n is het nu binnen een uur klaar? Hoeveel keer zo groot is dat n?

n = ........  keer zo groot: ........

**c.** Een ander algoritme doet 2ⁿ stappen. Tot welke n is het binnen een uur klaar op de gewone computer? n = ........

**d.** Tot welke n is het 2ⁿ-algoritme binnen een uur klaar op de computer die 100 keer sneller is? Hoeveel n komt erbij?

n = ........  erbij: ........

## Opdracht 4: wie wint bij welke n?

Algoritme A doet 100 · n stappen. Algoritme B doet n² stappen.

**a.** Vul de tabel in.

| n | 10 | 50 | 100 | 200 |
| --- | --- | --- | --- | --- |
| A: 100 · n | | | | |
| B: n² | | | | |
| minste stappen | | | | |

**b.** Bij welke n doen A en B evenveel stappen? n = ........

**c.** Je moet 1 000 000 getallen verwerken. Welk algoritme kies je? Hoeveel keer zoveel stappen doet het andere?

keuze: ........  keer zoveel: ........

## Opdracht 5: vaste factoren en snellere computers (vwo)

**a.** Algoritme C doet 20 · n · log₂ n stappen, algoritme D doet n². Vanaf welke n doet C minder stappen dan D? Begin bij n = 100.

**b.** Nu doet C 1000 · n · log₂ n stappen. Vanaf welke n doet C nu minder stappen dan D, ongeveer?

**c.** Wat zegt dit over een algoritme met een grote vaste factor?

**d.** Een computer wordt 1000 keer sneller. Laat met een formule zien dat het grootste n bij n² dan √1000 keer zo groot wordt.

**e.** Met welke factor wordt het grootste n bij n³ groter?

**f.** Hoeveel komt er bij 2ⁿ bij het grootste n bij? Leg uit waarom dat ongeveer log₂ 1000 is.

## Opdracht 6: sorteren in Python

Je docent geeft je het bestand `sorteren.py`. Open het in je programmeeromgeving. Het telt de vergelijkingen van selection sort en merge sort voor n = 250, 500, 1000, 2000 en 4000. Per n print het n, de twee tellingen en selection sort gedeeld door merge sort.

**a.** Hoeveel vergelijkingen doet selection sort bij n = 2000, denk je? Gebruik n(n − 1) / 2. En merge sort, met n · log₂ n?

**b.** Draai het programma en vul de tabel in.

| n | selection sort | merge sort | selection sort / merge sort |
| --- | --- | --- | --- |
| 1000 | | | |
| 2000 | | | |
| 4000 | | | |

**c.** Met welke factor groeit selection sort als n verdubbelt? En merge sort?

**d.** Hoeveel keer zoveel vergelijkingen doet selection sort als merge sort bij n = 1 000 000, ongeveer? Gebruik de formules.

## Opdracht 7: wanneer verliest merge sort? (extra)

Algoritme E doet n(n − 1) / 2 stappen. Algoritme F doet n · log₂ n stappen. Bestaat er een n vanaf 2 waarbij E minder stappen doet dan F? Zoek al die n. Bedenk daarna hoe je merge sort met dit idee sneller kunt maken.

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Welk getal mag je uitrekenen: n zelf, n keer n, of 2 tot de macht n?
- **Opdracht 1, hint 2.** Bij a zoek je een getal dat keer zichzelf 1 000 000 is.
- **Opdracht 2, hint 1.** Bij a: denk aan wat het algoritme steeds doet. Halveert het, of loopt het alles langs?
- **Opdracht 2, hint 2.** Bij c: 2¹⁰ is ongeveer 10³. Hoe vaak past 10 in 1024?
- **Opdracht 3, hint 1.** Bij a zoek je het grootste getal dat keer zichzelf hoogstens 3,6 · 10¹² is.
- **Opdracht 3, hint 2.** Bij b: reken eerst uit hoeveel stappen er nu in een uur passen.
- **Opdracht 3, hint 3.** Bij c: verdubbel door tot je boven 3,6 · 10¹² komt.
- **Opdracht 4, hint 1.** Bij b: kijk in je tabel waar beide rijen hetzelfde getal hebben.
- **Opdracht 4, hint 2.** Bij c: reken 100 · n en n² uit met n = 1 000 000.
- **Opdracht 5, hint 1.** Bij a: maak een tabel met n, 20 · n · log₂ n en n². Verhoog n in stappen.
- **Opdracht 5, hint 2.** Bij d: noem het oude aantal stappen N. Dan is nu n² = 1000 · N.
- **Opdracht 6, hint 1.** Bij c: deel de telling bij n = 2000 door die bij n = 1000.
- **Opdracht 7, hint 1.** Begin bij n = 2 en reken beide uit. Ga door tot E meer doet.
- **Opdracht 7, hint 2.** Merge sort knipt de lijst in steeds kleinere stukjes. Wat doe je met heel korte stukjes?

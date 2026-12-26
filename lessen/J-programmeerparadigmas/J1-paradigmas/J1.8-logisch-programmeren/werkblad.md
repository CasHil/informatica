# Werkblad J1.8: Logisch programmeren: feiten en regels

Naam: ............................................  Klas: ..............

**Dit leer je.** Je leert een heel andere manier om een computer vragen te laten beantwoorden.

Bij alle opdrachten gebruik je deze acht feiten. `ouder(sam, noor)` betekent: Sam is een ouder (vader of moeder) van Noor. `vrouw(noor)` betekent: Noor is een vrouw.

| nr | feit |
| --- | --- |
| 1 | `ouder(sam, noor)` |
| 2 | `ouder(sam, yara)` |
| 3 | `ouder(noor, daan)` |
| 4 | `ouder(noor, fenna)` |
| 5 | `ouder(yara, mees)` |
| 6 | `vrouw(noor)` |
| 7 | `vrouw(yara)` |
| 8 | `vrouw(fenna)` |

## Ontdekken: wie is grootouder van Mees? (in tweetallen)

**a.** Wie zijn de kinderen van Sam?

**b.** Wie is de ouder van Mees?

**c.** Wie is grootouder van Mees? Dat staat niet bij de feiten. Hoe weet je het toch?

**d.** Schrijf je redenering op als een regel die voor iedereen werkt, niet alleen voor Mees. Begin zo: "X is grootouder van Z als ..."

> **Hoofdletter of kleine letter.** Een woord met een hoofdletter (X, Y, K) is een variabele: een gat dat de computer invult. Een woord met een kleine letter (sam, noor) is een vaste naam. In één antwoord heeft dezelfde variabele overal dezelfde waarde. Een vraag bestaat uit een of meer doelen. `ouder(sam, Y), ouder(Y, Z)` heeft er twee.

## Opdracht 1: vind alle antwoorden

Loop de feiten van boven naar beneden af. Schrijf bij elke vraag alle antwoorden op.

**a.** `ouder(X, mees)`

**b.** `ouder(noor, K), vrouw(K)`

**c.** `ouder(X, Y), vrouw(Y)`

Aantal antwoorden bij c: ........

## Opdracht 2: schrijf zelf een vraag

**a.** Pas de vraag van opdracht 1c aan, zodat hij alle kleinkinderen van Sam vindt. Schrijf ook de antwoorden op.

**b.** Schrijf een vraag die de moeder van Daan vindt. Een moeder is een ouder die een vrouw is.

**c.** Leg uit waarom `ouder(X, Y), ouder(Y, X)` geen enkel antwoord geeft.

## Opdracht 3: vragen aan de motor (computer)

De motor is het Python-programma dat vragen beantwoordt. Je docent geeft je het bestand `logica.py`. Draai het. Onderaan staan twee vragen, die je met `vraag(...)` stelt. Hun antwoorden zie je als een lijst.

**a.** Voorspel op papier wat deze vier vragen geven. Typ ze daarna onderaan in het bestand en vergelijk.

1. `vraag([["ouder", "noor", "K"]])`
2. `vraag([["ouder", "X", "Y"], ["vrouw", "X"]])`
3. `vraag([["vrouw", "sam"]])`
4. `vraag([["vrouw", "noor"]])`

**b.** Zet het feit `["ouder", "daan", "lars"]` onder de andere feiten. Schrijf een vraag met drie doelen die de achterkleinkinderen van Sam vindt.

**c.** Haal eerst het feit van 3b weer weg. Schrijf een functie `kleinkinderen_van(naam)` die een lijst met alleen de namen teruggeeft. Gebruik `vraag`. Test hem met `"sam"` en met `"noor"`.

## Opdracht 4: hoe `past` werkt (verdieping)

> **Zo werkt het.** `past(patroon, feit, antwoord)` geeft het uitgebreide antwoord terug, of `None` (niets) als het patroon niet past op het feit. Het derde deel is het antwoord tot nu toe; `{}` is nog leeg.

**a.** Voorspel met de hand wat `past` teruggeeft.

1. `past(["ouder", "X", "daan"], ["ouder", "noor", "daan"], {})`
2. `past(["ouder", "Y", "Z"], ["ouder", "yara", "mees"], {"Y": "noor"})`
3. `past(["ouder", "X", "X"], ["ouder", "sam", "noor"], {})`
4. `past(["ouder", "Y", "Z"], ["ouder", "noor", "daan"], {"Y": "noor"})`

**b.** Broers en zussen hebben dezelfde ouder. Controleer dat het feit van 3b weg is en draai de vraag `[["ouder", "P", "X"], ["ouder", "P", "Y"]]`. Hoeveel antwoorden krijg je, en wat is daar mis mee?

**c.** Pas `zoek` aan: een doel `["ongelijk", "X", "Y"]` gaat alleen door als X en Y een verschillende waarde hebben. Zet daarvoor in `zoek`, onder het basisgeval, een `if`.

## Opdracht 5: lussen of feiten en regels

Dit is de grootouder-vraag in gewoon Python, met lussen:

```python
def grootouders_van_lus(naam):
    resultaat = []
    for feit in feiten:
        if feit[0] == "ouder" and feit[2] == naam:
            for ander in feiten:
                if ander[0] == "ouder" and ander[2] == feit[1]:
                    resultaat.append(ander[1])
    return resultaat
```

**a.** Typ de functie over in `logica.py` en draai `grootouders_van_lus("mees")`. Vergelijk de uitkomst met de vraag `[["ouder", "X", "Y"], ["ouder", "Y", "mees"]]`.

**b.** Je wilt nu de kleinkinderen van Sam. Wat moet je daarvoor veranderen in de lusversie? En wat in de vraag aan de motor?

**c.** Wat bepaal jij in de lusversie, en wat bepaalt de computer in de motorversie? Schrijf twee zinnen.

## Opdracht 6: alle voorouders (extra)

**a.** Een voorouder is een ouder, of een ouder van een ouder, enzovoort. Schrijf een recursieve functie `voorouders(naam)` die met `vraag` alle voorouders in een lijst teruggeeft. Wat is het basisgeval?

**b.** `vraag([["vrouw", "noor"]])` geeft `[{}]` en `vraag([["vrouw", "sam"]])` geeft `[]`. Leg uit wat die twee antwoorden betekenen.

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Leg je vinger op feit 1. Passen de vaste woorden uit de vraag daarop?
- **Opdracht 1, hint 2.** Bij b: zoek eerst alle K die een kind van Noor zijn. Kijk dan bij `vrouw`.
- **Opdracht 2, hint 1.** Bij a: welke letter in de vraag moet een vaste naam worden?
- **Opdracht 2, hint 2.** Bij b: je hebt twee patronen met dezelfde letter nodig.
- **Opdracht 3, hint 1.** Doe eerst met je vinger wat de motor doet: elk feit, van boven naar beneden.
- **Opdracht 3, hint 2.** Bij b: elk doel gaat één stap omlaag, van Sam naar A, naar B, naar C.
- **Opdracht 3, hint 3.** Bij c: begin met `namen = []` en loop met `for` door `vraag(...)`. Eén antwoord is een dictionary: `antwoord["Z"]` is de naam.
- **Opdracht 4, hint 1.** Vergelijk woord voor woord. Heeft de letter al een waarde?
- **Opdracht 4, hint 2.** Bij c: begin met `if doelen[n][0] == "ongelijk":`.
- **Opdracht 5, hint 1.** Welke plek in `feit` wordt met `naam` vergeleken?
- **Opdracht 6, hint 1.** Vraag eerst de ouders van `naam`. Wat doe je daarna met elke ouder?

# Werkblad D1.15: Tekst doorlopen, teken voor teken

Naam: ............................................  Klas: ..............

**Dit leer je.** Je laat de computer een woord letter voor letter bekijken en er een nieuwe tekst van maken.

Een tekst is een rij tekens. Een teken is een letter, een cijfer, een leesteken of een spatie. Elk teken heeft een index, vanaf 0.

```python
woord = "banaan"
```

| index | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| **teken** | b | a | n | a | a | n |

> **Zo bouw je een nieuwe tekst op.** Een tekst kun je lezen, maar niet veranderen. Wil je een andere tekst, begin dan met een lege tekst (`""`) en plak er in de lus elke ronde iets achter.

```python
print(woord[0])         # b
print(len(woord))       # 6

aantal = 0              # tekens tellen
for teken in woord:
    if teken == "a":
        aantal = aantal + 1

beeld = ""              # een nieuwe tekst opbouwen
for teken in woord:
    if teken == "a":
        beeld = beeld + teken
    else:
        beeld = beeld + "_"
print(beeld)            # _a_aa_
```

## Opdracht 1: een nieuwe tekst opbouwen

Schrijf per ronde op wat er aan het eind van de ronde in `teken` en in `nieuw` of `beeld` zit.

**a.** Vul de tabel in.

```python
woord = "les"
nieuw = ""
for teken in woord:
    nieuw = nieuw + teken + "-"
print(nieuw)
```

| ronde | `teken` | `nieuw` |
| --- | --- | --- |
| vóór de lus | | (leeg) |
| 1 | | |
| 2 | | |
| 3 | | |

Uitvoer: ..............

**b.** Vul de tabel in. Let op de volgorde rechts van de `=`.

```python
woord = "rood"
nieuw = ""
for teken in woord:
    nieuw = teken + nieuw
print(nieuw)
```

| ronde | `teken` | `nieuw` |
| --- | --- | --- |
| vóór de lus | | (leeg) |
| 1 | | |
| 2 | | |
| 3 | | |
| 4 | | |

Uitvoer: ..............

**c.** Vul de tabel in. Het is galgje: het woord is appel, en iemand raadt de p.

```python
woord = "appel"
letter = "p"
beeld = ""
for teken in woord:
    if teken == letter:
        beeld = beeld + teken
    else:
        beeld = beeld + "_"
print(beeld)
```

| ronde | `teken` | `beeld` |
| --- | --- | --- |
| vóór de lus | | (leeg) |
| 1 | | |
| 2 | | |
| 3 | | |
| 4 | | |
| 5 | | |

Uitvoer: ..............

## Opdracht 2: wat is de waarde? (havo)

Doe dit op papier, zonder computer.

```python
vak = "informatica"
zin = "Hoi Sam!"
```

**a.** Vul de tabel in. Schrijf `fout` als Python een foutmelding geeft.

| | expressie | waarde |
| --- | --- | --- |
| 1 | `vak[0]` | |
| 2 | `vak[2]` | |
| 3 | `len(vak)` | |
| 4 | `vak[len(vak) - 1]` | |
| 5 | `vak[11]` | |
| 6 | `len(zin)` | |
| 7 | `zin[3]` | |

**b.** Hoeveel rondes maakt de lus `for teken in zin:`? Leg uit hoe je dat weet.

..............................................................................

## Opdracht 3: tekens tellen en vervangen

Doe dit op de computer.

**a.** Dit programma telt hoe vaak de letter `e` in een zin voorkomt. Voorspel eerst wat het print bij `een kleine kikker` en bij `Een kleine kikker`: .......... en ..........
Voer het programma daarna uit. Wat valt je op? ........................

```python
zin = input("Typ een zin: ")
aantal = 0
for teken in zin:
    if teken == "e":
        aantal = aantal + 1
print("Aantal keer e:", aantal)
```

Pas het programma nu aan, zodat het zelf vraagt welke letter het moet tellen (`letter = input("Welke letter tel ik? ")`).

> **Zo werkt `.lower()`.** `zin.lower()` geeft een nieuwe tekst in kleine letters terug. `zin` zelf verandert niet. Wil je de nieuwe tekst houden, schrijf dan `zin = zin.lower()`.

**b.** Verbeter je programma van a met `.lower()`. Bij `Een kleine kikker` en de letter `e` moet er nu 5 uitkomen. Werkt het ook als je de hoofdletter `E` als letter intypt? Zo niet, verbeter het.

**c.** In een gebruikersnaam mogen geen spaties staan. Schrijf een programma dat een naam vraagt en een nieuwe tekst opbouwt waarin elke spatie een laag streepje (`_`) is. Bij `Sam de Vries` print het `Sam_de_Vries`.

## Opdracht 4: cijfers optellen en een woord omkeren

**a.** Een getal dat je intypt, is tekst: een rij cijfers. Schrijf een programma dat de cijfers van `getal` optelt. Bij `"2025"` is dat 2 + 0 + 2 + 5 = 9.

```python
getal = "2025"
```

**b.** Wat gaat er mis als je `totaal = totaal + teken` schrijft? Hoe maak je van een teken een getal?

**c.** (vwo) Een palindroom is een woord dat achterstevoren hetzelfde is, zoals lepel. Schrijf een programma dat een woord vraagt, het omgekeerde woord opbouwt (zoals in opdracht 1b) en print of het een palindroom is. Test met `lepel`, `kaas` en `meetsysteem`.

## Opdracht 5: een stuk uit een tekst (vwo)

Met twee getallen en een dubbele punt tussen de rechte haken pak je een stuk uit een tekst.

```python
woord = "programma"
print(woord[0:3])
print(woord[3:7])
print(woord[5:9])
```

**a.** Wat printen de drie regels? Schrijf eerst je voorspelling op: .............................. Voer het programma daarna uit.

**b.** Wat betekent het eerste getal, en wat het tweede?

..............................................................................

**c.** Wat geeft `woord[2:3]`? En `woord[4:4]`?

**d.** Schrijf een programma dat een naam vraagt en de eerste drie tekens print met drie puntjes erachter. Bij `Yara` print het `Yar...`.

## Opdracht 6: geheimtaal

**a.** Schrijf een programma dat een zin vraagt en een nieuwe tekst opbouwt. Daarin is elke `e` een `3`, elke `a` een `4` en elke `o` een `0`. De andere tekens blijven hetzelfde.

Test met `een goede les over tekst`. Dan print het:

```text
33n g03d3 l3s 0v3r t3kst
```

**b.** Is de nieuwe tekst even lang als de oude? Hoe weet je dat zonder te tellen?

## Opdracht 7: het hele spel galgje (extra)

Voor het hele spel bewaar je alle geraden letters in een lijst. Met `in` vraag je of iets in een lijst of een tekst zit:

```python
geraden = ["a", "n"]
print("a" in geraden)     # True
print("x" in geraden)     # False
print("b" in "banaan")    # True
```

Schrijf het spel:

- Het woord staat bovenaan in het programma, bijvoorbeeld `woord = "banaan"`.
- Elke ronde bouwt het programma het beeld op en print het. Een teken dat in `geraden` zit, komt in het beeld; voor elk ander teken komt er een streepje.
- De speler typt een letter, en die komt in de lijst `geraden`. Zit de letter niet in het woord, dan komt er een fout bij.
- Het spel stopt als het beeld gelijk is aan het woord, of bij zes fouten.

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Kijk eerst naar de regel rechts van de `=`. Wat zit er nu in `nieuw`, en wat komt erbij?
- **Opdracht 1, hint 2.** Bij a is `teken` in ronde 1 de `l`. In `nieuw` komt dan `l-`.
- **Opdracht 2, hint 1.** Schrijf het woord in vakjes en zet de index eronder. Begin bij 0.
- **Opdracht 2, hint 2.** Bij `zin` zijn de spatie en het uitroepteken ook tekens. Geef ze een eigen vakje.
- **Opdracht 3, hint 1.** Bij b: is `E` hetzelfde teken als `e`? Waar kun je dat gelijk maken?
- **Opdracht 3, hint 2.** Bij b: lees het kader over `.lower()`. Op welke tekst pas je het toe, en vóór of in de lus?
- **Opdracht 3, hint 3.** Bij c: begin met `nieuw = ""`. Welke vraag stel je over elk teken?
- **Opdracht 4, hint 1.** Bij a: welk type heeft `teken`? Kun je dat bij een getal optellen?
- **Opdracht 4, hint 2.** Bij a: welk vakje zet je vóór de lus klaar? En hoe maakte je bij `input` van tekst een getal?
- **Opdracht 4, hint 3.** Bij c: vergelijk na de lus het omgekeerde woord met het woord.
- **Opdracht 5, hint 1.** Zet de index onder elk teken van `programma`. Welke tekens zie je in de uitvoer terug?
- **Opdracht 5, hint 2.** Kijk bij `woord[0:3]`: doet het teken met index 3 mee?
- **Opdracht 6, hint 1.** Welk programma uit opdracht 3 vervangt al een teken door een ander teken?
- **Opdracht 6, hint 2.** Begin met `if teken == "e":` en plak dan `"3"` achter de nieuwe tekst.
- **Opdracht 7, hint 1.** Maak eerst alleen het beeld, met `geraden = ["a"]`. Klopt dat? Voeg dan de lus met `input` toe.
- **Opdracht 7, hint 2.** Het beeld begint elke ronde weer leeg. Waar zet je dan `beeld = ""`?

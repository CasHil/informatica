# Werkblad D1.15: Tekst als rij tekens

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## Dit heb je nodig

Lees dit na het spel galgje.

- Een **tekst** is een rij **tekens**. Een teken is een letter, een cijfer, een leesteken of een spatie.
- Elk teken heeft een **index**, geteld vanaf 0. `len(tekst)` geeft het aantal tekens.
- Met `for teken in tekst:` loop je door de tekst, teken voor teken.
- Een tekst kun je **lezen**, niet veranderen. Wil je een andere tekst, dan **bouw je een nieuwe op**: begin met een lege tekst (`""`) en plak er elke ronde iets achter.
- Een tekst heeft **methoden**. Je roept ze aan met een punt: `woord.upper()` en `woord.lower()`. Een methode geeft een **nieuwe tekst** terug; `woord` zelf verandert niet. Wil je de nieuwe tekst houden, dan bewaar je hem in een variabele.

```python
woord = "banaan"
```

| index | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| **teken** | b | a | n | a | a | n |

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

print(woord.upper())    # BANAAN: een nieuwe tekst
print(woord)            # banaan: niet veranderd
groot = woord.upper()   # zo bewaar je de nieuwe tekst
```

## Opdracht 1: samen een nieuwe tekst opbouwen

Per ronde één regel. Schrijf op wat er aan het eind van de ronde in `nieuw` of `beeld` zit.

**a.** (traceren) Deze doen we samen.

```python
woord = "les"
nieuw = ""
for teken in woord:
    nieuw = nieuw + teken + "-"
print(nieuw)
```

| ronde | `teken` | `nieuw` |
| --- | --- | --- |
| voor de lus | | (leeg) |
| 1 | | |
| 2 | | |
| 3 | | |

Uitvoer: ..............

**b.** (traceren) In tweetallen. Let goed op de volgorde rechts van de `=`.

```python
woord = "rood"
nieuw = ""
for teken in woord:
    nieuw = teken + nieuw
print(nieuw)
```

| ronde | `teken` | `nieuw` |
| --- | --- | --- |
| voor de lus | | (leeg) |
| 1 | | |
| 2 | | |
| 3 | | |
| 4 | | |

Uitvoer: ..............

**c.** (traceren) Alleen. Galgje: het woord is appel, iemand raadt de p.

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
| voor de lus | | (leeg) |
| 1 | | |
| 2 | | |
| 3 | | |
| 4 | | |
| 5 | | |

Uitvoer: ..............

## Opdracht 2: voorspel (havo)

Op papier, zonder computer. Opdracht a tot en met g is traceren.

```python
vak = "informatica"
zin = "Hoi Sam!"
```

Wat is de waarde? Schrijf `fout` als Python een foutmelding geeft.

| | expressie | waarde |
| --- | --- | --- |
| a | `vak[0]` | |
| b | `vak[2]` | |
| c | `len(vak)` | |
| d | `vak[len(vak) - 1]` | |
| e | `vak[11]` | |
| f | `len(zin)` | |
| g | `zin[3]` | |

**h.** (uitleggen) Hoeveel rondes maakt de lus `for teken in zin:`? Leg uit hoe je daaraan komt.

## Opdracht 3: tekens tellen en vervangen (havo en vwo)

Op de computer.

**a.** (schrijven) Maak dit programma af. Het telt hoe vaak de letter in de zin voorkomt en print het aantal.

```python
zin = input("Typ een zin: ")
letter = input("Welke letter tel ik? ")
```

Test met de zin `een kleine kikker` en de letter `e`. Reken eerst zelf uit wat eruit moet komen. Test daarna met `Een kleine kikker`. Wat valt je op?

**b.** (schrijven) In een gebruikersnaam mogen geen spaties staan. Schrijf een programma dat een naam vraagt en een nieuwe tekst opbouwt waarin elke spatie een laag streepje (`_`) is geworden. Bij `Sam de Vries` print het `Sam_de_Vries`.

Probeer eerst of je de spatie in de naam zelf kunt veranderen. Welke foutmelding krijg je?

**c.** (schrijven) Bij a telde je programma in `Een kleine kikker` maar vier keer de e. Verbeter het met `.lower()`, zodat een hoofdletter en een kleine letter allebei meetellen. Test met `Een kleine kikker` en de letter `e`: nu moet er 5 uitkomen. Test daarna met de hoofdletter `E` als letter. Wat moet er dan nog bij?

## Opdracht 4: cijfers en omkeren (havo en vwo)

**a.** (schrijven en uitleggen) Een getal dat je intypt, komt binnen als tekst: een rij cijfers. Schrijf een programma dat de cijfers van `getal` bij elkaar optelt. Bij `"2025"` is dat 2 + 0 + 2 + 5 = 9.

```python
getal = "2025"
```

Wat gaat er mis als je `totaal = totaal + teken` schrijft? Wat heb je nodig om van een teken een getal te maken?

**b.** (schrijven; vwo) Een palindroom is een woord dat achterstevoren hetzelfde is, zoals lepel. Schrijf een programma dat een woord vraagt, het omgekeerde woord opbouwt (kijk naar opdracht 1b) en print of het woord een palindroom is. Test met `lepel`, `kaas` en `meetsysteem`.

## Opdracht 5: een stuk uit een tekst (vwo, huiswerk)

Met twee getallen en een dubbele punt tussen de rechte haken pak je een stuk uit een tekst.

```python
woord = "programma"
print(woord[0:3])
print(woord[3:7])
print(woord[5:9])
```

**a.** (traceren) Voorspel eerst wat de drie regels printen. Voer het programma daarna uit.

**b.** (uitleggen) Schrijf de regel op: wat betekenen het eerste en het tweede getal? Waar heb je eerder gezien dat het tweede getal zelf niet meedoet?

**c.** (traceren en uitleggen) Wat geeft `woord[2:3]`? En `woord[4:4]`? Leg uit met je regel van b.

**d.** (schrijven) Schrijf een programma dat een voornaam en een achternaam vraagt en de initialen print. Bij `Noor` en `Bakker` print het `NB`.

**e.** (schrijven) Schrijf een programma dat een naam vraagt en de eerste drie tekens print met drie puntjes erachter. Bij `Yara` print het `Yar...`.

## Opdracht 6: geheimtaal (havo en vwo, huiswerk)

(schrijven) Schrijf een programma dat een zin vraagt en een nieuwe tekst opbouwt. Daarin is elke `e` een `3` geworden, elke `a` een `4` en elke `o` een `0`. Alle andere tekens blijven gelijk.

Test met `een goede les over tekst`. De uitvoer is dan:

```text
33n g03d3 l3s 0v3r t3kst
```

Is de nieuwe tekst even lang als de oude? Hoe weet je dat zonder te tellen?

## Opdracht 7: extra, het hele spel galgje

Je kunt nu het beeld met streepjes maken voor één geraden letter. Voor het hele spel bewaar je alle geraden letters in een lijst. Eén ding is nieuw: met `in` vraag je of iets in een lijst of een tekst zit.

```python
geraden = ["a", "n"]
print("a" in geraden)     # True
print("x" in geraden)     # False
print("b" in "banaan")    # True
```

(schrijven) Schrijf het spel:

- Het woord staat bovenaan in het programma (bijvoorbeeld `woord = "banaan"`).
- Elke ronde bouwt het programma het beeld op: een teken dat in `geraden` zit, laat het zien, voor de rest een streepje. Dan print het het beeld.
- De speler typt een letter. Die komt in de lijst `geraden`. Zit de letter niet in het woord, dan komt er een fout bij.
- Het spel stopt als het beeld gelijk is aan het woord, of bij zes fouten.

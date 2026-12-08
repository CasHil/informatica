# Antwoorden D1.15: Tekst als rij tekens

Alle programma's zijn uitgevoerd met Python 3.13. De foutmeldingen zijn die van Python 3.11 en nieuwer.

## Het spel galgje (slide 3)

De voorspelvraag: om alle a's in banaan te vinden bekijkt de computer **alle zes** de vakjes, niet drie. Hij weet vooraf niet waar de a's staan, en na een treffer kan er nog een komen. Met "Toon hoe de computer zoekt" aan telt de teller er bij elke letter de lengte van het woord bij op.

## Opdracht 1

**a.** (T1)

| ronde | `teken` | `nieuw` |
| --- | --- | --- |
| voor de lus | | (leeg) |
| 1 | l | `l-` |
| 2 | e | `l-e-` |
| 3 | s | `l-e-s-` |

Uitvoer: `l-e-s-`

**b.** (T1)

| ronde | `teken` | `nieuw` |
| --- | --- | --- |
| voor de lus | | (leeg) |
| 1 | r | `r` |
| 2 | o | `or` |
| 3 | o | `oor` |
| 4 | d | `door` |

Uitvoer: `door`. Het teken komt steeds vóór wat er al was, dus het woord staat er achterstevoren.

**c.** (T2)

| ronde | `teken` | `beeld` |
| --- | --- | --- |
| voor de lus | | (leeg) |
| 1 | a | `_` |
| 2 | p | `_p` |
| 3 | p | `_pp` |
| 4 | e | `_pp_` |
| 5 | l | `_pp__` |

Uitvoer: `_pp__`

Veelgemaakte fouten: `_p___` (gestopt na de eerste p), `pp` (de `else` vergeten), `appel` (gedacht dat het woord zelf geprint wordt).

## Opdracht 2

Labels: a tot en met d (R), e tot en met g (T1).

| | expressie | waarde |
| --- | --- | --- |
| a | `vak[0]` | `"i"` |
| b | `vak[2]` | `"f"` |
| c | `len(vak)` | `11` |
| d | `vak[len(vak) - 1]` | `"a"` |
| e | `vak[11]` | fout: `IndexError: string index out of range` |
| f | `len(zin)` | `8` |
| g | `zin[3]` | `" "` (een spatie) |

**h.** (I) Acht rondes: één per teken. De spatie en het uitroepteken zijn ook tekens.

Veelgemaakte fouten: bij b `"n"` (tellen vanaf 1), bij f `6` of `7` (de spatie of het uitroepteken niet meegeteld), bij g `"S"` (de spatie overgeslagen).

## Opdracht 3

**a.** (T1)

```python
zin = input("Typ een zin: ")
letter = input("Welke letter tel ik? ")
aantal = 0
for teken in zin:
    if teken == letter:
        aantal = aantal + 1
print("De letter", letter, "komt", aantal, "keer voor.")
```

Bij `een kleine kikker` en `e` is het aantal 5. Bij `Een kleine kikker` is het 4: de hoofdletter `E` is een ander teken dan de kleine `e`. Opdracht 3c lost dat op.

**b.** (T2)

```python
naam = input("Wat is je naam? ")
nieuw = ""
for teken in naam:
    if teken == " ":
        nieuw = nieuw + "_"
    else:
        nieuw = nieuw + teken
print(nieuw)
```

Uitvoer bij `Sam de Vries`: `Sam_de_Vries`.

Wie de naam zelf probeert te veranderen, bijvoorbeeld met `naam[3] = "_"`, krijgt `TypeError: 'str' object does not support item assignment`.

Veelgemaakte fouten: `nieuw = ""` in de lus (dan print het programma alleen `s`, het laatste teken), en de `else` vergeten (dan print het alleen de streepjes: `__`).

**c.** (T2)

```python
zin = input("Typ een zin: ")
letter = input("Welke letter tel ik? ")
zin = zin.lower()
letter = letter.lower()
aantal = 0
for teken in zin:
    if teken == letter:
        aantal = aantal + 1
print("De letter", letter, "komt", aantal, "keer voor.")
```

Bij `Een kleine kikker` en `e` is het aantal nu 5. Met alleen `zin = zin.lower()` gaat het bij de letter `E` mis: dan zoekt het programma een hoofdletter in een zin zonder hoofdletters en komt er 0 uit. Daarom ook `letter = letter.lower()`. Ook goed: `for teken in zin.lower():`, of in de `if` vergelijken met `teken.lower() == letter.lower()`.

Veelgemaakte fout: `zin.lower()` op een eigen regel, zonder `zin =` ervoor. Dan maakt Python de nieuwe tekst en gooit hem weg; `zin` is niet veranderd en het aantal blijft 4. Dit is de fout van controle 3 (slide 13).

## Opdracht 4

**a.** (T2)

```python
getal = "2025"
totaal = 0
for teken in getal:
    totaal = totaal + int(teken)
print(totaal)
```

Uitvoer: `9`.

Met `totaal = totaal + teken` krijg je `TypeError: unsupported operand type(s) for +: 'int' and 'str'`: een getal en een tekst kun je niet optellen (D1.3). `int(teken)` maakt van het teken `"2"` het getal 2. Wie begint met `totaal = ""`, krijgt geen foutmelding en als uitvoer `2025`: dan is er geplakt en niet opgeteld.

**b.** (I)

```python
woord = input("Typ een woord: ")
omgekeerd = ""
for teken in woord:
    omgekeerd = teken + omgekeerd
if omgekeerd == woord:
    print(woord, "is een palindroom")
else:
    print(woord, "is geen palindroom, omgekeerd is het", omgekeerd)
```

`lepel` en `meetsysteem` zijn palindromen. `kaas` niet: omgekeerd is het `saak`.

## Opdracht 5

**a.** (T1) `pro`, `gram` en `amma`.

**b.** (I) Het eerste getal is de index waar het stuk begint. Het tweede getal is de index waar het stopt, en dat teken zelf doet niet meer mee. `woord[3:7]` zijn de tekens met index 3, 4, 5 en 6. Dat is dezelfde regel als bij `range(3, 7)` uit D1.8: de stop doet niet mee. Het aantal tekens is stop min start.

**c.** (T2) `woord[2:3]` is `"o"`: alleen index 2. `woord[4:4]` is de lege tekst `""`: het stuk stopt waar het begint, dus er zit niets in.

**d.** (T2)

```python
voornaam = input("Voornaam: ")
achternaam = input("Achternaam: ")
print(voornaam[0] + achternaam[0])
```

**e.** (T2)

```python
naam = input("Naam: ")
print(naam[0:3] + "...")
```

Bij een naam van twee tekens, zoals `Jo`, geeft `naam[0:3]` geen foutmelding: je krijgt gewoon `Jo`. Een stuk mag voorbij het einde wijzen, een losse index niet. Een leerling die dat ontdekt, heeft goed getest.

## Opdracht 6

(T2) De geheimtaal is een nieuwe situatie van het opbouwrecept; de vraag over de lengte is (I).

```python
zin = input("Typ een zin: ")
nieuw = ""
for teken in zin:
    if teken == "e":
        nieuw = nieuw + "3"
    elif teken == "a":
        nieuw = nieuw + "4"
    elif teken == "o":
        nieuw = nieuw + "0"
    else:
        nieuw = nieuw + teken
print(nieuw)
```

Uitvoer bij `een goede les over tekst`: `33n g03d3 l3s 0v3r t3kst`.

De nieuwe tekst is even lang als de oude (24 tekens): elke ronde komt er precies één teken bij, en er is één ronde per teken van de zin.

Veelgemaakte fout: drie losse `if`'s in plaats van `if`, `elif`, `elif`, `else`. Dan hoort de `else` alleen bij de laatste `if`, en komt een `e` twee keer in de nieuwe tekst: als `3` en als `e`.

## Opdracht 7

(I) Eén mogelijke oplossing:

```python
woord = "banaan"
geraden = []
fouten = 0
beeld = ""
while beeld != woord and fouten < 6:
    beeld = ""
    for teken in woord:
        if teken in geraden:
            beeld = beeld + teken
        else:
            beeld = beeld + "_"
    print(beeld)
    if beeld != woord:
        letter = input("Raad een letter: ")
        geraden.append(letter)
        if letter in woord:
            print("Goed!")
        else:
            fouten = fouten + 1
            print("Fout. Aantal fouten:", fouten)
if beeld == woord:
    print("Geraden!")
else:
    print("Helaas. Het woord was", woord)
```

Een spel met de letters a, x, n en b geeft achtereenvolgens `______`, `_a_aa_`, `_a_aa_`, `_anaan` en `banaan`.

Punten om op te letten: de regel `beeld = ""` staat in de `while`-lus en vóór de `for`-lus, want het beeld wordt elke ronde opnieuw opgebouwd. De lijst `geraden` staat juist buiten de lus. Een leerling die een letter twee keer raadt, krijgt in dit programma bij een foute letter twee fouten; dat verbeteren met `if letter in geraden:` is een mooie uitbreiding.

## Exit-ticket

1. (R, doel 1) `stad[1]` is `"w"` (de Z heeft index 0). `len(stad)` is 6. Veelgemaakte antwoorden: `"Z"` en 5 of 7 (vanaf 1 geteld).
2. (T1, doel 2) `ppeenn`. Elke ronde komt het teken er twee keer achter. Wie `pen` schrijft, plakt het teken één keer. Wie `nn` schrijft, denkt dat `uit` elke ronde opnieuw begint.
3. (T2, doel 3) Python stopt met een `TypeError`: een tekst kun je niet veranderen. Je bouwt een nieuwe tekst op. Bijvoorbeeld: begin met een lege tekst, loop door het woord, plak bij de `k` een `b` erachter en bij elk ander teken het teken zelf. Ook goed: `nieuw = "b" + woord[1] + woord[2] + woord[3]`, of gewoon `woord = "baas"` (het vakje krijgt dan een heel nieuwe tekst).
   Veelgemaakte antwoorden: "dat kan wel, `woord[0]` wordt dan b" (de leerling denkt dat een tekst verandert zoals een lijst) en een `TypeError` zonder te zeggen hoe het wel moet.
4. Eigen antwoord, geen label. Wie bij vraag 2 het opbouwen nog niet heeft, krijgt opdracht 1 opnieuw mee.

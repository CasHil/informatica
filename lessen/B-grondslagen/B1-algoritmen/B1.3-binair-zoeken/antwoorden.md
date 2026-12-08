# Antwoorden B1.3: Binair zoeken

De lijst bij alle opdrachten:

| plek | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **getal** | 2 | 5 | 8 | 12 | 16 | 23 | 38 | 45 | 46 | 56 | 72 | 81 | 90 | 95 | 99 |

## Opdracht 1

**a.** (T1) Zoek 23.

| ronde | laag | hoog | midden | getal op midden | besluit |
| --- | --- | --- | --- | --- | --- |
| 1 | 0 | 14 | 7 | 45 | te groot, dus hoog = 6 |
| 2 | 0 | 6 | 3 | 12 | te klein, dus laag = 4 |
| 3 | 4 | 6 | 5 | 23 | gevonden op plek 5 |

Aantal vergelijkingen: **3**. Ronde 4 blijft leeg.

**b.** (T1) Zoek 90.

| ronde | laag | hoog | midden | getal op midden | besluit |
| --- | --- | --- | --- | --- | --- |
| 1 | 0 | 14 | 7 | 45 | te klein, dus laag = 8 |
| 2 | 8 | 14 | 11 | 81 | te klein, dus laag = 12 |
| 3 | 12 | 14 | 13 | 95 | te groot, dus hoog = 12 |
| 4 | 12 | 12 | 12 | 90 | gevonden op plek 12 |

Aantal vergelijkingen: **4**.

## Opdracht 2

**a.** (T1) Zoek 60.

| ronde | laag | hoog | midden | getal op midden | besluit |
| --- | --- | --- | --- | --- | --- |
| 1 | 0 | 14 | 7 | 45 | te klein, dus laag = 8 |
| 2 | 8 | 14 | 11 | 81 | te groot, dus hoog = 10 |
| 3 | 8 | 10 | 9 | 56 | te klein, dus laag = 10 |
| 4 | 10 | 10 | 10 | 72 | te groot, dus hoog = 9 |

Ronde 5 is er niet.

**b.** (T1) `laag` = 10 en `hoog` = 9.

**c.** (T1) `laag` is groter dan `hoog`: er is geen plek meer over waar 60 kan staan. In de code is de voorwaarde `laag <= hoog` dan niet meer waar, de lus stopt en de functie geeft -1 terug.

**d.** (T2) 15. Lineair zoeken uit B1.2 bekijkt elk element. Een leerling die opmerkt dat je in een gesorteerde lijst al bij 72 kunt stoppen (11 vergelijkingen), heeft een goed punt. Geef daar een compliment voor.

## Opdracht 3

**a.** (T1)

| aantal getallen | lineair (ergste geval) | binair (ergste geval) | halveren |
| --- | --- | --- | --- |
| 8 | 8 | 4 | 8, 4, 2, 1 |
| 32 | 32 | 6 | 32, 16, 8, 4, 2, 1 |
| 500 | 500 | 9 | 500, 250, 125, 62, 31, 15, 7, 3, 1 |
| 1 000 000 | 1 000 000 | 20 | twintig keer |

Veelgemaakte fout: de laatste stap niet meetellen (3, 5, 8 en 19). Ook als er nog één element over is, moet je dat element bekijken.

**b.** (T2) Lineair: 1 000 000 erbij. Binair: 1 erbij (21 in totaal).

**c.** (T2) Voorbeeld van een goed antwoord: de contacten staan op alfabetische volgorde, dus de telefoon kan binair zoeken. Voor duizenden namen zijn dan maar een stuk of twaalf vergelijkingen nodig.

Punten om op te letten: de leerling noemt dat de lijst gesorteerd is, en dat het aantal stappen klein blijft.

## Opdracht 4

**a.** (T1) `5`, `-1` en `14`.

**b.** (T2)

1. Zoeken naar 99 met `laag = midden`:

   | ronde | laag | hoog | midden | getal op midden |
   | --- | --- | --- | --- | --- |
   | 1 | 0 | 14 | 7 | 45 |
   | 2 | 7 | 14 | 10 | 72 |
   | 3 | 10 | 14 | 12 | 90 |
   | 4 | 12 | 14 | 13 | 95 |
   | 5 | 13 | 14 | 13 | 95 |
   | 6 | 13 | 14 | 13 | 95 |

2. Vanaf ronde 5 verandert er niets meer: (13 + 14) // 2 = 13, en `laag` wordt weer 13. De lus stopt nooit. Bij 23 gaat het goed omdat het doel gevonden wordt voordat `laag` en `hoog` naast elkaar staan.
3. Eén voorbeeld dat goed gaat, bewijst niet dat de code klopt. Test ook de randen: het eerste element, het laatste element en een getal dat er niet in zit.

**c.** (T2) Eén mogelijke oplossing:

```python
def binair_zoeken(lijst, doel):
    laag = 0
    hoog = len(lijst) - 1
    vergelijkingen = 0
    while laag <= hoog:
        midden = (laag + hoog) // 2
        vergelijkingen += 1
        if lijst[midden] == doel:
            return midden, vergelijkingen
        elif lijst[midden] < doel:
            laag = midden + 1
        else:
            hoog = midden - 1
    return -1, vergelijkingen
```

Uitvoer met de grote lijst: `(999999, 20)` en `(-1, 20)`. Beide zoektochten zijn een ergste geval: 20 vergelijkingen, zoals voorspeld in opdracht 3. Een zoektocht kan eerder klaar zijn, nooit later.

## Opdracht 5

**a.** (T2)

| n | log₂ n | ⌊log₂ n⌋ + 1 | geteld in opdracht 3 |
| --- | --- | --- | --- |
| 8 | 3 | 4 | 4 |
| 15 | ongeveer 3,9 | 4 | 4 |
| 500 | ongeveer 8,97 | 9 | 9 |

**b.** (I) Precies k. Bij 2ᵏ − 1 elementen blijven er na het bekijken van het midden aan beide kanten evenveel elementen over, namelijk 2ᵏ⁻¹ − 1. Dat is weer een lengte van dezelfde vorm. Zo ga je van 15 naar 7 naar 3 naar 1.

**c.** (I)

1. Vóór de eerste ronde is `laag` = 0 en `hoog` de laatste plek. Dat is de hele lijst, dus als het doel erin zit, zit het daartussen.
2. `laag = midden + 1` gebeurt alleen als het getal op `midden` kleiner is dan het doel. De lijst is gesorteerd, dus alle getallen op plek `midden` en lager zijn ook kleiner dan het doel. Daar kan het doel niet staan. Het staat dus, als het er is, van `midden + 1` tot en met `hoog`.
3. Dan is er geen enkele plek meer van `laag` tot en met `hoog`. Het doel zit dus niet in de lijst, en -1 teruggeven is juist.

**d.** (T2) Bijvoorbeeld:

- De lijst is niet gesorteerd en je zoekt maar één keer. Eerst sorteren kost meer dan één keer alles aflopen.
- De lijst is heel kort. Bij vijf elementen scheelt het niets en is lineair zoeken eenvoudiger.

Ook goed: de gegevens komen één voor één binnen en je kunt niet naar het midden springen.

## Opdracht 6

(I) Eén mogelijke oplossing:

```python
laag = 1
hoog = 1000
gokken = 0
while laag <= hoog:
    gok = (laag + hoog) // 2
    gokken += 1
    antwoord = input(f"Is het {gok}? (h/l/g) ")
    if antwoord == "g":
        print(f"Geraden in {gokken} keer.")
        break
    elif antwoord == "h":
        laag = gok + 1
    else:
        hoog = gok - 1
else:
    print("Dat kan niet kloppen. Heb je steeds eerlijk geantwoord?")
```

Tien gokken zijn altijd genoeg: 1000, 500, 250, 125, 62, 31, 15, 7, 3, 1 zijn tien stappen. Anders gezegd: 2¹⁰ = 1024 is meer dan 1000.

## Exit-ticket

1. (R) In een gesorteerde lijst weet je na één vergelijking welke helft afvalt: alles links is kleiner, alles rechts is groter. Zonder volgorde weet je dat niet.
2. (T1) 7 (100, 50, 25, 12, 6, 3, 1). Veelgemaakte antwoorden: 6 (de laatste vergelijking niet meegeteld), 50 (één keer halveren) en 100 (lineair denken).
3. Eigen antwoord, geen label. Gebruik deze antwoorden voor de start van B1.4.

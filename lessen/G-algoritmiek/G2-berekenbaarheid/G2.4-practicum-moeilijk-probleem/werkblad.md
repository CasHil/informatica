# Werkblad G2.4: Practicum: een moeilijk probleem aanpakken met een programma

Naam: ______________________  Klas: __________  Partner: ______________________

**Dit leer je.** Je meet hoe lang een computer zoekt en voorspelt hoe lang grotere gevallen duren.

Wij kiezen spoor: **A de rondreis** (`rondreis.py`)  of  **B de rugzak** (`rugzak.py`). Omcirkel.

Je meet samen met je partner (je docent geeft je het bestand), maar je vult je eigen meetkaart in (laatste bladzijde). Vandaag zijn er drie mijlpalen. Een handtekening zet je pas als het echt klopt.

| Mijlpaal | Wat | Wie tekent | Handtekening |
| --- | --- | --- | --- |
| 1 | Mijn voorspelling klopt (stap 1) | buurtweetal (het tweetal naast je) | |
| 2 | De kwaliteit is gemeten (stap 3) | docent | |
| 3 | Mijn meetkaart is af (stap 4) | buurtweetal | |

Je hebt 20 minuten. Na 5 minuten heb je je eerste tabel, na 11 minuten ben je bij stap 3 en na 16 minuten vul je je meetkaart in.

## Stap 1: meten en voorspellen (6 minuten)

Open je bestand en draai het. Je ziet twee tabellen: eerst hoe lang **alles proberen** duurt, dan de gulzige regel op drie kaarten. Neem de eerste tabel over.

**Spoor A: de rondreis.** Stad 0 is het begin. De routes zijn de andere steden in elke volgorde.

| steden | routes | seconden | keer zoveel tijd als de rij erboven |
| --- | --- | --- | --- |
| 7 | | | |
| 8 | | | |
| 9 | | | |
| 10 (voorspeld) | | | |
| 10 (gemeten) | | | |

**Spoor B: de rugzak.** De rugzak mag hoogstens 20 kilo wegen. Alles proberen is 2ⁿ rugzakken.

| voorwerpen | rugzakken | seconden | keer zoveel tijd als de rij erboven |
| --- | --- | --- | --- |
| 14 | | | |
| 16 | | | |
| 18 | | | |
| 20 (voorspeld) | | | |
| 20 (gemeten) | | | |

**a.** Vul de laatste kolom in voor de gemeten rijen: deel elke tijd door de tijd in de rij erboven. De eerste rij heeft niets erboven: laat die leeg.

**b.** Kies je factor: neem het laatste getal uit die kolom. Dat getal is het betrouwbaarst, want daar is de tijd het langst.

Factor: ............

Spoor B: dit is de factor voor twee voorwerpen erbij. Voor één voorwerp is het ongeveer 2.

**c.** Voorspel de tijd voor de volgende rij (A: 10 steden, B: 20 voorwerpen): vermenigvuldig je laatste tijd met je factor. Schrijf de voorspelling in de tabel **voordat** je meet.

**d.** Meet de volgende rij. Pas daarvoor het getal in de lus aan (A: `range(5, 11)`, B: de lijst `[10, 12, 14, 16, 18, 20]`) en draai het bestand opnieuw. Schrijf de gemeten tijd in de laatste rij.

**e.** Vergelijk je meting met je voorspelling. Is de ene minder dan twee keer zo groot als de andere? ............

Mijlpaal 1: laat je buurtweetal je voorspelling en je meting zien en laat tekenen.

## Stap 2: de grens van een minuut (4 minuten)

De **grens** is de grootste n waarvoor alles proberen binnen een minuut (60 seconden) klaar is.

> **Zo reken je door.** Neem je laatste gemeten tijd en vermenigvuldig die per stad of voorwerp erbij met de factor voor één stap. Spoor A: van n naar n + 1 steden is die factor ongeveer n (van 10 naar 11 steden × 10, van 11 naar 12 steden × 11). Spoor B: één voorwerp erbij is ongeveer × 2.

| n | tijd (doorgerekend) | binnen een minuut? |
| --- | --- | --- |
| | | |
| | | |
| | | |
| | | |

**a.** Reken in de tabel door, rij voor rij, tot je boven 60 seconden komt.

**b.** Schrijf je grens op: de laatste n die nog binnen een minuut blijft.

Mijn grens van een minuut: n = ............

**c.** Reken uit hoe lang alles proberen duurt bij 15 steden (A) of 40 voorwerpen (B). Gebruik een rekenmachine en schrijf het antwoord in dagen of maanden.

............

### De grens van een dag (vwo)

Een dag is 86 400 seconden. Deze code rekent voor je door:

```python
tijd = 1.7        # jouw tijd bij je laatste meting (seconden)
n = 10            # en het bijbehorende n
while tijd < 86400:
    n = n + 1
    tijd = tijd * (n - 1)      # spoor A. Spoor B: tijd = tijd * 2
print(n, tijd)
```

**d.** Vul in de eerste twee regels je eigen meting in, pas bij spoor B de regel met `tijd * (n - 1)` aan en draai de code.

**e.** Schrijf de grens van een dag op. Let op: de lus stopt bij de eerste n die **boven** een dag komt, dus je grens is één lager.

Mijn grens van een dag: n = ............

**f.** Voorspel eerst hoeveel de grens opschuift als je computer 1000 keer zo snel is. Deel daarna de tijd in de eerste regel door 1000 en draai de code opnieuw. Hoeveel steden of voorwerpen schuift de grens op? ............

## Stap 3: hoe goed is de gulzige regel? (6 minuten)

Onder aan de uitvoer staan drie kaarten (A) of drie sets (B). Het zaad is het nummer van de kaart of de set. De gulzige regel is "steeds naar de dichtstbijzijnde stad" (A) of "steeds het voorwerp met de meeste punten per kilo dat nog past" (B).

**Spoor A: procent langer = (gulzig − beste) : beste × 100.**

| kaart | beste | gulzig | procent langer |
| --- | --- | --- | --- |
| zaad 2 | | | |
| zaad 6 | | | |
| zaad 7 | | | |

**Spoor B: procent van het beste = gulzig : beste × 100.**

| set | beste | gulzig | procent van het beste |
| --- | --- | --- | --- |
| zaad 1 | | | |
| zaad 3 | | | |
| zaad 15 | | | |

**a.** Vul de tabel van je spoor in.

**b.** Reken het gemiddelde van je drie percentages uit: ............ %

**c.** Schrijf het percentage van de slechtste kaart of set op: ............ %

**d.** Schrijf in één zin of de gulzige regel hier goed genoeg is, met een getal uit je tabel erin. Er is geen goed of fout: het moet kloppen met jouw getallen.

............................................................................................

Mijlpaal 2: de docent komt langs en stelt je een vraag over je kaart. Schrijf de vraag op: ............................................................

### Hoeveel stappen? (vwo)

De gulzige regel doet ongeveer n × n stappen. Alles proberen betekent: bij spoor A (n − 1)! routes nakijken, bij spoor B 2ⁿ rugzakken. (n − 1)! is (n − 1) × (n − 2) × … × 1.

**e.** Reken beide uit. Spoor A bij 9 steden: n × n = ......, (n − 1)! = ...... Spoor B bij 16 voorwerpen: n × n = ......, 2ⁿ = ......

**f.** Deel het tweede getal door het eerste. Hoeveel keer zoveel werk is alles proberen? ............

## Stap 4: de meetkaart (4 minuten)

**a.** Vul je meetkaart in op de laatste bladzijde. Wat je niet hebt kunnen meten, schrijf je op als "niet gemeten". Dat is beter dan raden.

**b. (extra)** Bestaat er een geval waarin de gulzige regel het veel slechter doet dan bij jou? Bedenk het zelf en reken het na.

- Spoor A: zet thuis op plek 0 en vier steden op één rechte weg. Lukt het dat de gulzige ronde meer dan 30% langer is?
- Spoor B: bedenk twee voorwerpen voor een rugzak van 20 kilo. Haalt de gulzige regel minder dan de helft van het beste?

............................................................................................

Mijlpaal 3: laat je buurtweetal de kaart lezen. Kunnen ze daarna zeggen wat het probleem kost? Dan tekenen ze.

## Logboek en eigen werk

Wat deed ik zelf? ...................................................................................

Wat deed mijn partner? ..............................................................................

Hulp of bronnen (wie, wat, waarvoor): ...............................................................

Afspraak: ik kan elke regel van mijn meetkaart uitleggen, en ik zeg erbij waar een getal vandaan komt.

---

# Mijn meetkaart (scheur hem van het werkblad af en neem hem mee naar de volgende les, de eindopdracht)

Naam: ______________________  Spoor: A rondreis / B rugzak  Mijn computer: ______________________

| | Wat | Mijn uitkomst |
| --- | --- | --- |
| 1 | Alles proberen: de grootste n die ik heb gemeten, en de tijd | n = ......  tijd = ...... s |
| 2 | De factor voor één stap erbij, uit het kader van stap 2 | A: van ...... naar ...... steden is het × ......  B: één voorwerp erbij is × ...... |
| 3 | Mijn grens van een minuut | n = ...... |
| 4 | Tijd voor de eerste n boven mijn grens (voorspeld) | n = ......  tijd = ...... |
| 5 | Gulzige regel op drie kaarten of sets: de drie percentages | ......  ......  ...... |
| 6 | Gemiddeld, en de slechtste kaart of set | ...... %  ...... % |
| 7 | Mijn oordeel in één zin (goed genoeg?) | |
| 8 | Wat heb ik niet gemeten of niet gecontroleerd? | |

Handtekening mijlpaal 3: ......................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Stap 1, hint 1.** Bij a: welke tijd staat in de rij erboven? Deel door die tijd.
- **Stap 1, hint 2.** Voorbeeld met andere getallen: 0,2 s na 0,05 s geeft 0,2 : 0,05 = 4.
- **Stap 2, hint 1.** Met welk getal vermenigvuldig je voor één stad of voorwerp erbij? Kijk in het kader.
- **Stap 2, hint 2.** Bij c: reken elke stap apart, of doe 2 keer 2 keer 2 net zo vaak als er voorwerpen bijkomen.
- **Stap 3, hint 1.** Staat de beste of de gulzige onder de deelstreep?
- **Stap 3, hint 2.** Voorbeeld spoor A: beste 20, gulzig 25. Het verschil is 5, en 5 : 20 × 100 = 25%.
- **Stap 4, hint 1.** Bij b, spoor A: zet steden links en rechts van thuis. Ga steeds naar de dichtstbijzijnde.
- **Stap 4, hint 2.** Bij b, spoor B: maak één licht voorwerp met veel punten per kilo en één zwaar voorwerp.

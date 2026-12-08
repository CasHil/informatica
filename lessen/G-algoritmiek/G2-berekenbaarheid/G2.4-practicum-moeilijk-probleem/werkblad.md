# Werkblad G2.4: Practicum: een moeilijk probleem aanpakken

Naam: ______________________  Klas: __________  Partner: ______________________

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Wij kiezen spoor: **A de rondreis** (`rondreis.py`)  of  **B de rugzak** (`rugzak.py`). Omcirkel.

Je meet samen met je partner, maar je vult je eigen meetkaart in (laatste bladzijde). Vandaag zijn er drie mijlpalen. Een handtekening zet je pas als het echt klopt.

| Mijlpaal | Wat | Wie tekent | Handtekening |
| --- | --- | --- | --- |
| 1 | Mijn voorspelling klopt (stap 1) | buurtweetal | |
| 2 | De kwaliteit is gemeten (stap 3) | docent | |
| 3 | Mijn meetkaart is af (stap 4) | buurtweetal | |

Planning: om 0:30 heb je je eerste tabel. Om 0:36 ben je bij stap 3. Om 0:41 vul je je meetkaart in.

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

**1a.** Reken de laatste kolom uit voor de gemeten rijen: tijd gedeeld door de tijd erboven. Kijk naar de laatste twee getallen. Welke factor neem je om door te rekenen?

Factor: ............

**1b.** Voorspel de tijd voor de volgende rij (A: 10 steden, B: 20 voorwerpen) met je factor. Schrijf de voorspelling op in de tabel **voor** je meet.

**1c.** (schrijven) Meet nu: pas het getal in de lus aan zodat het bestand ook die n draait (A: `range(5, 11)`, B: de lijst `[10, 12, 14, 16, 18, 20]`). Schrijf de gemeten tijd in de laatste rij. Hoeveel verschilt hij van je voorspelling? Is het meer dan een factor twee? ............

Mijlpaal 1: laat je buurtweetal je voorspelling en je meting zien en laat tekenen.

## Stap 2: de grens van een minuut (4 minuten)

De **grens** is de grootste n waarvoor alles proberen binnen een minuut (60 seconden) klaar is. Reken door met je factor, rij voor rij, tot je boven 60 seconden komt.

Reken nu per extra stad of voorwerp, niet per twee. Spoor A: van n naar n + 1 steden is de factor ongeveer n (van 10 naar 11 steden ongeveer 10 keer zoveel, van 11 naar 12 ongeveer 11 keer). Spoor B: van n naar n + 1 voorwerpen is de factor ongeveer 2.

| n | tijd (reken door) | binnen een minuut? |
| --- | --- | --- |
| | | |
| | | |
| | | |
| | | |

**2a.** Mijn grens van een minuut: n = ............

**2b.** Hoe lang duurt alles proberen bij 15 steden (A) of 40 voorwerpen (B)? Reken door en schrijf het op in dagen of maanden. Gebruik een rekenmachine.

............ (vwo: in de les, havo: huiswerk)

**2c (vwo, huiswerk).** (schrijven) Maak de grens van een dag (86 400 seconden) met een `while`-lus. Vul in en draai:

```python
tijd = 1.7        # jouw tijd bij je laatste meting (seconden)
n = 10            # en het bijbehorende n
while tijd < 86400:
    n = n + 1
    tijd = tijd * (n - 1)      # spoor A. Spoor B: tijd = tijd * 2
print(n, tijd)
```

Wat is de grens van een dag? ............ Hoeveel schuift de grens op als je computer 1000 keer zo snel is? ............

## Stap 3: hoe goed is de gulzige regel? (6 minuten)

Onder aan de uitvoer staan drie kaarten (A) of drie sets (B). De gulzige regel is "steeds naar de dichtstbijzijnde stad" (A) of "steeds het voorwerp met de meeste punten per kilo dat nog past" (B).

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

**3a.** Gemiddeld: ............ %  De slechtste kaart (of set): ............ %

**3b.** Is de gulzige regel hier goed genoeg? Schrijf één zin met een getal erin. Er is geen goed of fout: het moet kloppen met jouw getallen.

............................................................................................

**3c (vwo, huiswerk).** Hoeveel stappen doet de gulzige regel ongeveer (n × n), en hoeveel stappen doet alles proberen? Spoor A bij 9 steden: n × n = ......, (n − 1)! = ...... Spoor B bij 16 voorwerpen: n × n = ......, 2ⁿ = ...... Hoeveel keer zoveel is dat?

............

Mijlpaal 2: de docent komt langs en stelt een vraag over je kaart. Schrijf op wat ze vroeg.

## Stap 4: de meetkaart (4 minuten)

Vul hem in op de laatste bladzijde. Wat je niet hebt kunnen meten, schrijf je op als "niet gemeten". Dat is beter dan raden.

Mijlpaal 3: laat je buurtweetal de kaart lezen. Kan hij zeggen wat het probleem kost? Zo ja: handtekening.

## Logboek en eigen werk

Wat deed ik zelf? ...................................................................................

Wat deed mijn partner? ..............................................................................

Hulp of bronnen (wie, wat, waarvoor): ...............................................................

Afspraak, net als bij het eigen programma: ik kan elke regel van mijn meetkaart uitleggen, en ik zeg erbij waar een getal vandaan komt.

---

# Mijn meetkaart (scheur hem van het werkblad af en neem hem mee naar G2.5)

Naam: ______________________  Spoor: A rondreis / B rugzak  Mijn computer: ______________________

| | Wat | Mijn uitkomst |
| --- | --- | --- |
| 1 | Alles proberen: het grootste n dat ik heb gemeten, en de tijd | n = ......  tijd = ...... s |
| 2 | De factor die ik gebruik voor één stap erbij (A: een stad, B: een voorwerp) | ...... |
| 3 | Mijn grens van een minuut | n = ...... |
| 4 | Tijd voor het volgende n boven mijn grens (voorspeld) | n = ......  tijd = ...... |
| 5 | Gulzige regel op drie kaarten of sets: de drie percentages | ......  ......  ...... |
| 6 | Gemiddeld, en de slechtste kaart of set | ...... %  ...... % |
| 7 | Mijn oordeel in één zin (goed genoeg?) | |
| 8 | Wat heb ik niet gemeten of niet gecontroleerd? | |

Handtekening mijlpaal 3: ......................

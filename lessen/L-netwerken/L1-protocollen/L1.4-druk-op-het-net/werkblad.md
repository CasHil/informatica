# Werkblad L1.4: Wat gebeurt er als het druk wordt?

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Zo werkt de router in alle opdrachten. Per tik doe je drie dingen, in deze volgorde:

1. **Erbij:** de pakketjes die binnenkomen.
2. **Past het?** Er is plek voor `plekken - rij`. Wat niet past, valt weg.
3. **Eruit:** de router stuurt er hoogstens `snelheid` door. Wat overblijft, is de rij.

**Wachttijd** van het laatste pakketje dat past: het aantal pakketjes voor dat pakketje, gedeeld door `snelheid`, naar beneden afgerond. Past er niets, dan schrijf je een streepje.

## Opdracht 1: samen de rij uitrekenen

Router: **3 per tik**, rij van **5 plekken**. De rij is aan het begin leeg. Binnen per tik: 5, 5, 5, 2, 2, 2. Tik 1 doen we samen.

**a.** Vul de tabel in.

| tik | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- |
| komt binnen | 5 | 5 | 5 | 2 | 2 | 2 |
| valt weg | 0 | | | | | |
| verstuurd | 3 | | | | | |
| blijft in de rij | 2 | | | | | |
| wachttijd (tikken) | 1 | | | | | |

Totaal weggevallen: ........

**b.** Extra oefening. Router: 2 per tik, rij van 4 plekken, binnen per tik 3, steeds. Tik 1 is ingevuld.

| tik | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- |
| komt binnen | 3 | 3 | 3 | 3 | 3 | 3 |
| valt weg | 0 | | | | | |
| verstuurd | 2 | | | | | |
| blijft in de rij | 1 | | | | | |
| wachttijd (tikken) | 1 | | | | | |

Wat valt je op aan de rij vanaf tik 3? ..............................................................

## Opdracht 2: hoeveel afzenders kan de router aan?

Router: **2 per tik**, rij van **6 plekken**. Elke afzender stuurt elke tik **1** pakketje.

**a.** Er zijn 2 afzenders. Wat gebeurt er met de rij en met het verlies?

**b.** Er zijn 3 afzenders. Vanaf welke tik valt er voor het eerst iets weg? Reken het uit in een tabel op de achterkant.

**c.** Er zijn 4 afzenders. Vanaf welke tik valt er iets weg en hoeveel per tik?

**d.** (vwo, huiswerk; havo extra) De rij heeft nu **10 plekken** en er zijn 3 afzenders. Vanaf welke tik valt er iets weg? Hoe lang is de wachttijd dan? Wat is er beter geworden en wat slechter?

## Opdracht 3: uitleggen (havo)

**a.** Een klasgenoot zegt: "Verloren pakketjes gewoon opnieuw sturen, dan komt alles alsnog aan." Leg in twee zinnen uit waarom dat in een volle rij niet genoeg is.

**b.** Het is zaterdagavond en het hele huis kijkt streaming. Je videogesprek hapert. Welke twee dingen gebeuren er in de router van het huis? Gebruik de woorden wachtrij, vertraging en verlies.

## Opdracht 4: de zaagtand

Sam en Noor delen één verbinding van **10 pakketjes per ronde**. De regel: past alles (samen hoogstens 10), dan sturen ze volgende ronde elk 1 meer. Valt er iets weg (samen meer dan 10), dan sturen ze volgende ronde elk de helft, naar beneden afgerond (minstens 1). Ronde 1 tot en met 3 zijn ingevuld.

| ronde | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Sam | 1 | 2 | 3 | | | | | |
| Noor | 7 | 8 | 9 | | | | | |
| samen | 8 | 10 | 12 | | | | | |
| verlies? | nee | nee | ja | | | | | |

**a.** Vul de tabel verder in.

**b.** In welke rondes gaat er iets verloren?

**c.** Waarom blijft het totaal nooit lang boven de 10? Eén zin.

## Opdracht 5: waarom komen ze bij elkaar? (vwo; havo extra)

Sam en Noor beginnen ongelijk. Ze volgen de regel van opdracht 4.

**a.** Sam stuurt 4 en Noor 12, en er valt iets weg. Wat sturen ze daarna, en wat is dan het verschil? Doe het nog twee keer, steeds met verlies.

**b.** Wat doet "elk één erbij" met het verschil tussen Sam en Noor? Wat doet "de helft" met het verschil?

**c.** Stel dat ze bij verlies elk 1 afhalen in plaats van te halveren, en bij succes 1 erbij doen. Wordt het verschil dan ooit kleiner? Leg uit.

## Opdracht 6: Python (huiswerk)

Je hebt Python op een computer nodig. `min(a, b)` geeft het kleinste van twee getallen, `max(a, b)` het grootste.

**a. (traceren)** Dit programma is de router van opdracht 1. Voorspel eerst wat het laatste regeltje afdrukt, voer het dan uit.

```python
def router(binnen_per_tik, snelheid, plekken):
    rij = 0
    verloren = 0
    for tik in range(len(binnen_per_tik)):
        binnen = binnen_per_tik[tik]
        past = min(binnen, plekken - rij)
        verloren = verloren + (binnen - past)
        rij = rij + past
        verstuurd = min(snelheid, rij)
        rij = rij - verstuurd
        print("tik", tik + 1, "verstuurd", verstuurd, "rij", rij, "verloren", verloren)

router([5, 5, 5, 2, 2, 2], 3, 5)
```

**b. (uitleggen)** Verander `plekken` in 8. Wat verandert er aan het verlies? Wat vermoed je over de wachttijd?

**c. (traceren)** Dit programma laat Sam en Noor volgens de regel van de les sturen. Wat drukt de regel van ronde 3 af?

```python
sam = 2
noor = 8
capaciteit = 12
for ronde in range(1, 9):
    totaal = sam + noor
    print(ronde, sam, noor, totaal)
    if totaal > capaciteit:
        sam = max(1, sam // 2)
        noor = max(1, noor // 2)
    else:
        sam = sam + 1
        noor = noor + 1
```

**d. (vwo, schrijven)** Maak het programma zo dat er een derde afzender Yara bijkomt, die met 5 begint. Wat gebeurt er met de rondes waarin het mis gaat?

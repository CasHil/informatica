# Werkblad L1.4: Drukte op het netwerk

Naam: ............................................  Klas: ..............

**Dit leer je.** Je rekent uit wat een router doet als er meer binnenkomt dan eruit kan.

> **Zo werkt de router.** Een tik is een klein tijdstapje. `snelheid` is het getal bij "per tik", `plekken` het aantal plekken in de rij. Per tik doe je drie dingen, in deze volgorde:
>
> 1. **Erbij:** de pakketjes die binnenkomen.
> 2. **Past het?** Er is plek voor `plekken - rij`. Wat niet past, valt weg.
> 3. **Eruit:** de router stuurt er hoogstens `snelheid` door. Wat overblijft, is de rij.
>
> De **wachttijd** gaat over het laatste pakketje dat past: tel de pakketjes die vóór dat pakketje staan (nog voor de router er iets uit stuurt), deel door `snelheid` en rond naar beneden af. Past er niets, schrijf dan een streepje.

## Opdracht 1: Vul de spoortabel van een router in

Router: **3 per tik**, rij van **5 plekken**. De rij is aan het begin leeg. Tik 1 doet je docent voor.

**a.** Vul de tabel in.

| tik | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- |
| komt binnen | 5 | 5 | 5 | 2 | 2 | 2 |
| valt weg | 0 | | | | | |
| verstuurd | 3 | | | | | |
| blijft in de rij | 2 | | | | | |
| wachttijd (tikken) | 1 | | | | | |

**b.** Hoeveel pakketjes zijn er in totaal weggevallen? ........

**c.** Vul nog een tabel in. Router: **2 per tik**, rij van **4 plekken**. Er komen elke tik 3 pakketjes binnen.

| tik | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- |
| komt binnen | 3 | 3 | 3 | 3 | 3 | 3 |
| valt weg | 0 | | | | | |
| verstuurd | 2 | | | | | |
| blijft in de rij | 1 | | | | | |
| wachttijd (tikken) | 1 | | | | | |

**d.** Wat valt je op aan de rij vanaf tik 3?

..............................................................

## Opdracht 2: Zoek uit hoeveel afzenders de router aankan

Router: **2 per tik**, rij van **6 plekken**. Elke afzender stuurt elke tik **1** pakketje. De rij is aan het begin leeg.

**a.** Er zijn 2 afzenders. Beschrijf wat er met de rij en met het verlies gebeurt.

..............................................................

**b.** De rij heeft nu **5 plekken** en er zijn 3 afzenders. Vul de tabel in.

| tik | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- |
| komt binnen | 3 | 3 | 3 | 3 | 3 | 3 |
| valt weg | | | | | | |
| blijft in de rij | | | | | | |
| wachttijd (tikken) | | | | | | |

**c.** De rij heeft weer **6 plekken**. Er zijn 4 afzenders. In welke tik valt er voor het eerst iets weg? ........

**d.** Hoeveel pakketjes vallen er vanaf dan per tik weg? ........

**e.** (vwo) De rij heeft nu **10 plekken** en er zijn 3 afzenders. In welke tik valt er voor het eerst iets weg? Reken het uit op de achterkant. ........

**f.** (vwo) Hoe lang is de wachttijd in die tik? ........

**g.** (vwo) Wat is er beter geworden door de grotere rij, en wat slechter?

..............................................................

## Opdracht 3: Leg uit wat een volle rij doet (havo)

**a.** Een klasgenoot zegt: "Stuur verloren pakketjes gewoon opnieuw, dan komt alles alsnog aan." Leg in twee zinnen uit waarom dat bij een volle rij niet genoeg is.

..............................................................

Wachtrij: de rij in de router. Vertraging: het wachten in die rij. Verlies: wat wegvalt omdat de rij vol is.

**b.** Het is zaterdagavond en iedereen in huis kijkt een serie. Je videogesprek hapert. Beschrijf wat er in de router van het huis gebeurt. Gebruik de woorden wachtrij, vertraging en verlies.

..............................................................

## Opdracht 4: Zet de rondes van Sam en Noor voort

> **De regel.** Sam en Noor delen één verbinding van **10 pakketjes per ronde**. Past alles (samen hoogstens 10), dan sturen ze de volgende ronde elk 1 meer. Valt er iets weg (samen meer dan 10), dan sturen ze de volgende ronde elk de helft, naar beneden afgerond, en minstens 1.

Ronde 1 tot en met 3 zijn ingevuld.

| ronde | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Sam | 1 | 2 | 3 | | | | | |
| Noor | 7 | 8 | 9 | | | | | |
| samen | 8 | 10 | 12 | | | | | |
| verlies? | nee | nee | ja | | | | | |

**a.** Vul de tabel verder in.

**b.** In welke rondes gaat er iets verloren? ........

**c.** Leg in één zin uit waarom het totaal nooit lang boven de 10 blijft.

..............................................................

## Opdracht 5: Ontdek waarom Sam en Noor naar elkaar toe groeien (vwo)

Sam en Noor volgen de regel van opdracht 4.

**a.** Sam stuurt 4 en Noor 12, en er valt iets weg. Daarna valt er nog twee keer iets weg. Vul de tabel in.

| | Sam | Noor | verschil |
| --- | --- | --- | --- |
| begin | 4 | 12 | 8 |
| na 1 keer verlies | | | |
| na 2 keer verlies | | | |
| na 3 keer verlies | | | |

**b.** Wat doet "elk 1 erbij" met het verschil tussen Sam en Noor?

..............................................................

**c.** Wat doet "de helft" met het verschil?

..............................................................

**d.** Stel: bij verlies halen ze elk 1 eraf in plaats van te halveren, en als alles past, doen ze er elk 1 bij. Wordt het verschil dan ooit kleiner? Leg uit.

..............................................................

## Opdracht 6: Programmeer de router in Python

Je hebt een computer met Python nodig. `min(a, b)` geeft het kleinste van twee getallen, `max(a, b)` het grootste. `//` deelt en rondt naar beneden af.

Dit programma is de router van opdracht 1:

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

**a.** Voorspel de laatste regel die op het scherm komt.

..............................................................

**b.** Voer het programma uit en controleer je voorspelling.

**c.** Verander `plekken` in 8. Wat verandert er aan het verlies?

..............................................................

**d.** Wat vermoed je over de wachttijd met 8 plekken?

..............................................................

Dit programma laat Sam en Noor sturen volgens de regel van de les:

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

**e.** Voorspel wat de regel van ronde 3 afdrukt. Controleer dat daarna op de computer. ........................

**f.** (vwo) Voeg een derde afzender toe: Yara, die met 5 begint.

**g.** (vwo) Wat gebeurt er met de rondes waarin het misgaat?

..............................................................

## Opdracht 7: Eén die niet afremt (extra)

Yara doet niet mee aan de regel: ze stuurt elke ronde **8** pakketjes. Sam en Noor volgen de regel wel. De verbinding kan **12** per ronde aan.

**a.** Sam begint met 2 en Noor met 8. Vul de tabel in.

| ronde | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Sam | 2 | | | | | | |
| Noor | 8 | | | | | | |
| Yara | 8 | 8 | 8 | 8 | 8 | 8 | 8 |

**b.** Sam zegt: "Dan doe ik net als Yara." Wat gebeurt er als ze dat alle drie doen?

..............................................................

**c.** Bedenk wat een router zou kunnen doen om Sam en Noor te beschermen.

..............................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Werk één kolom helemaal af. Stel drie vragen: erbij, past het, eruit.
- **Opdracht 1, hint 2.** Neem voor tik 2 eerst de rij van tik 1. Hoeveel plekken zijn er dan nog vrij?
- **Opdracht 2, hint 1.** Vergelijk hoeveel er per tik binnenkomt met hoeveel eruit gaat.
- **Opdracht 2, hint 2.** Bij e: schrijf per tik alleen de rij op. Wanneer passen er geen 3 meer bij?
- **Opdracht 3, hint 1.** Kijk bij a naar wat er in de volgende tik allemaal binnenkomt.
- **Opdracht 3, hint 2.** Bij b: vertraging is wachten. Verlies is wegvallen. Wat gebeurt er eerst?
- **Opdracht 4, hint 1.** Kijk eerst bij "verlies?". Daarna weet je welke regel je gebruikt.
- **Opdracht 4, hint 2.** Kijk voor ronde 4 wat er in ronde 3 gebeurde. Welke zin uit de regel hoort daarbij?
- **Opdracht 5, hint 1.** Reken per regel eerst Sam en Noor uit, en daarna pas het verschil.
- **Opdracht 5, hint 2.** Bij b: probeer het met twee getallen die je zelf kiest.
- **Opdracht 6, hint 1.** Speel het programma na met de tabel van opdracht 1.
- **Opdracht 6, hint 2.** Bij f: zoek elke regel met `noor`. Yara heeft zo'n regel ook nodig.
- **Opdracht 7, hint 1.** Tel elke ronde alle drie bij elkaar op. Is het meer dan 12?
- **Opdracht 7, hint 2.** Bij c: wat kan de router allemaal aan een pakketje zien?

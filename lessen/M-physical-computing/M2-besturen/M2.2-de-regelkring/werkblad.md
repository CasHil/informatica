# Werkblad M2.2: Meten, beslissen, bijsturen

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Een **regelkring** heeft een **sensor** (meet), een **regelaar** (vergelijkt met het **doel** en beslist), een **actuator** (stuurt bij) en een **proces** (wat je wilt sturen). Wat de actuator doet, meet de sensor weer: dat is de **terugkoppeling**.

In de kamer van de les is de sensor een thermometer, de regelaar een functie `regel(temperatuur)`, de actuator de verwarming en het proces de kamer.

## Opdracht 1: samen, de koelkast

Een koelkast moet op 5 graden blijven. Als de temperatuur hoger is dan 5, gaat het koelen aan (1). Anders uit (0).

**a.** (schrijven) Vul de lege plekken in.

```python
DOEL = 5

def regel(temperatuur):
    if temperatuur ......... DOEL:
        return .........
    return .........
```

**b.** (traceren) Vul de tabel in.

| meting (graden) | geeft regel | koeling |
| --- | --- | --- |
| 7,2 | | |
| 5,0 | | |
| 4,6 | | |
| 5,4 | | |

## Opdracht 2: regelkringen herkennen

**a, b, c.** Vul de tabel in voor drie systemen.

| systeem | sensor | doel | actuator | proces |
| --- | --- | --- | --- | --- |
| **a.** cruisecontrol van een auto | | | | |
| **b.** een lamp in een lokaal die het licht op één waarde houdt, ook als de zon schijnt | | | | |
| **c.** een koelkast | | | | |

**d.** Welke van deze systemen is een regelkring (er gaat een pijl terug van het resultaat naar de sensor) en welke een vast schema? Schrijf "kring" of "schema".

| systeem | kring of schema? |
| --- | --- |
| Een tuinlamp die om 18:00 aan en om 23:00 uit gaat, met een klok. | |
| Een plantenbak die water pompt als de aarde droog is. | |
| Een wasmachine die elke keer precies 40 minuten wast. | |

**e.** (vwo) In de les deed een vast schema het goed op een gewone dag. Noem een voordeel van een vast schema boven een regelkring.

## Opdracht 3: de regelaar volgen

De regelaar van de verwarming (DOEL 20) krijgt de ruwe waarde van de sensor. De ijkpunten zijn 140 (0 graden) en 268 (40 graden): `graden = (ruw - 140) * 40 / 128`. Vul de tabel in. Rond de graden af op één decimaal.

**a.** (traceren) Vul de tabel in.

| ruw | graden | geeft regel | verwarming |
| --- | --- | --- | --- |
| 188 | | | |
| 204 | | | |
| 207 | | | |
| 200 | | | |
| 236 | | | |

**b.** (uitleggen, vwo, huiswerk) De echte temperatuur is 20 graden, maar de sensor heeft ruis en geeft soms 203 en soms 205. Wat geeft `regel` bij 203 en bij 205? Wat doet de verwarming als de metingen steeds wisselen tussen die twee? Welk middel uit M1.4 kun je gebruiken?

## Opdracht 4: de kamer draaien (huiswerk, computer nodig)

Zet `sim_microbit.py`, `kamer_wereld.py` en `regelkring.py` in één map en open `regelkring.py` (Thonny of een andere editor). Draai het. In de nabootsing is 1 seconde slapen 1 minuut in de kamer en het programma stopt na een uur.

**a.** (traceren) Schrijf de vier getallen onder de tabel op: hoogste temperatuur, laagste na minuut 20, temperatuur na 60 minuten, hoe vaak de verwarming aan of uit gaat.

**b.** (traceren) Verander `BUITEN = 10.0` in `BUITEN = 4.0` (een koude dag). Voorspel eerst: wordt het na een uur nog 20? Draai en schrijf de vier getallen op. Hoeveel verandert de regelaar zelf?

**c.** (traceren) Zet `BUITEN` terug op 10.0 en verander `DOEL = 20` in `DOEL = 22`. Wat is nu de temperatuur na een uur? Verandert de hoogste temperatuur ook met 2?

## Opdracht 5: minder vaak meten (vwo, huiswerk, computer nodig)

**a.** (traceren) Verander `sleep(1000)` in `sleep(5000)`: het programma meet nu maar eens in de 5 minuten. Voorspel eerst: wordt het slingeren groter of kleiner? Draai en schrijf de vier getallen op.

**b.** (uitleggen) Leg uit wat je ziet. Denk aan wat de verwarming doet tussen twee metingen.

**c.** (uitleggen) Bedenk een idee om het slingeren kleiner te maken zonder vaker te meten. Je hoeft het niet te programmeren. Schrijf in twee zinnen wat de regelaar dan anders doet.

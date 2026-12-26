# Werkblad M2.2: De regelkring: meten, beslissen en bijsturen

Naam: ............................................  Klas: ..............

**Dit leer je.** Je laat een programma een kamer warm houden door steeds te meten.

> **Zo werkt een regelkring.** De **sensor** meet. De **regelaar** vergelijkt de meting met het **doel** en beslist. De **actuator** stuurt bij. Het **proces** is wat je wilt sturen. Wat de actuator doet, meet de sensor weer: dat is de **terugkoppeling**.
>
> Bij de kamer uit de les: de thermometer is de sensor, de functie `regel(temperatuur)` de regelaar, de verwarming de actuator en de kamer het proces.

## Opdracht 1: de koelkast

Een koelkast moet op 5 graden blijven. Is het warmer dan 5 graden, dan gaat het koelen aan (1). Anders gaat het uit (0).

**a.** Vul de lege plekken in.

```python
DOEL = 5

def regel(temperatuur):
    if temperatuur ......... DOEL:
        return .........
    return .........
```

**b.** Vul de tabel in.

| meting (graden) | `regel` geeft | koelen |
| --- | --- | --- |
| 7,2 | | |
| 5,0 | | |
| 4,6 | | |
| 5,4 | | |

## Opdracht 2: regelkringen herkennen

**a.** Vul de tabel in.

| systeem | sensor | doel | actuator | proces |
| --- | --- | --- | --- | --- |
| de cruisecontrol van een auto (houdt de auto vanzelf op dezelfde snelheid) | | | | |
| een lamp die het licht in een lokaal op één waarde houdt, ook als de zon schijnt | | | | |
| een koelkast | | | | |

**b.** Een regelkring meet het resultaat van wat hij doet. Een vast schema doet dat niet. Schrijf bij elk systeem "kring" of "schema".

| systeem | kring of schema? |
| --- | --- |
| Een tuinlamp die met een klok om 18:00 aangaat en om 23:00 uit. | |
| Een plantenbak die water pompt als de aarde droog is. | |
| Een wasmachine die elke keer precies 40 minuten wast. | |

**c.** (vwo) Noem een voordeel van een vast schema boven een regelkring.

......................................................

## Opdracht 3: de regelaar volgen

De verwarming heeft `DOEL = 20`. `regel` is de functie uit de les: 1 (verwarming aan) als het kouder is dan het doel, anders 0. De regelaar krijgt de ruwe waarde van de sensor en rekent die om naar graden:

`graden = (ruw - 140) * 40 / 128`

**a.** Vul de tabel in. Rond de graden af op één decimaal.

| ruw | graden | `regel` geeft | verwarming |
| --- | --- | --- | --- |
| 188 | | | |
| 204 | | | |
| 207 | | | |
| 200 | | | |
| 236 | | | |

**b.** (vwo) De kamer is precies 20 graden. Door ruis geeft de sensor soms 203 en soms 205. Wat geeft `regel` bij 203? En bij 205?

......................................................

**c.** (vwo) Wat doet de verwarming als de metingen steeds wisselen tussen 203 en 205? Hoe los je dat op met wat je over ruis leerde?

......................................................

## Opdracht 4: de kamer op de computer

Je docent geeft je `sim_microbit.py`, `kamer_wereld.py` en `regelkring.py`. Zet ze in één map. Open `regelkring.py` en start het. Eén seconde slapen is in de kamer één minuut. Na een uur stopt het programma en print het vier getallen.

**a.** Schrijf de vier getallen op.

| hoogste temperatuur | laagste na minuut 20 | na 60 minuten | aan of uit gezet |
| --- | --- | --- | --- |
| | | | |

**b.** Verander `BUITEN = 10.0` in `BUITEN = 4.0`: een koude dag. Voorspel eerst: wordt het na een uur nog 20 graden? Start het programma en schrijf de vier getallen op.

| hoogste temperatuur | laagste na minuut 20 | na 60 minuten | aan of uit gezet |
| --- | --- | --- | --- |
| | | | |

**c.** Wat moest je in de regelaar veranderen om de koude dag aan te kunnen?

......................................................

**d.** Zet `BUITEN` terug op `10.0` en verander `DOEL = 20` in `DOEL = 22`. Hoe warm is het na een uur? Is de hoogste temperatuur ook 2 graden hoger dan bij a?

......................................................

## Opdracht 5: minder vaak meten (vwo, extra)

Je hebt hiervoor de computer nodig, zoals bij opdracht 4.

**a.** Verander `sleep(1000)` in `sleep(5000)`. Het programma meet nu maar eens in de 5 minuten. Voorspel eerst: wordt het schommelen groter of kleiner? Start het programma en schrijf de vier getallen op.

| hoogste temperatuur | laagste na minuut 20 | na 60 minuten | aan of uit gezet |
| --- | --- | --- | --- |
| | | | |

**b.** Leg uit waarom het schommelen verandert. Denk aan wat de verwarming doet tussen twee metingen.

......................................................

**c.** Bedenk hoe de regelaar minder kan schommelen zonder vaker te meten. Schrijf in twee zinnen wat de regelaar dan anders doet. Programmeren hoeft niet.

......................................................

**d.** Stel: de regelaar meet heel vaak, zonder pauze. Blijft de kamer dan precies op 20 graden? Leg uit.

......................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Vergelijk met de verwarming. Wanneer moet een koelkast juist iets doen?
- **Opdracht 1, hint 2.** Bij b: vergelijk elke meting met 5. Kijk goed bij 5,0.
- **Opdracht 2, hint 1.** Vraag bij elk systeem: wat wil je gelijk houden, en wat meet dat?
- **Opdracht 2, hint 2.** Bij b: kijkt het systeem zelf of het resultaat er al is?
- **Opdracht 2, hint 3.** Bij c: wat heeft een kring nodig dat een schema niet heeft?
- **Opdracht 3, hint 1.** Reken eerst de graden uit. Vergelijk ze daarna met `DOEL`.
- **Opdracht 3, hint 2.** Bij c: hoe maakte je in de les over meten de ruis kleiner?
- **Opdracht 4, hint 1.** Kijk helemaal onderaan de uitvoer. Daar staan de vier getallen.
- **Opdracht 5, hint 1.** Bij b: wat doet de verwarming in de 5 minuten tussen twee metingen?
- **Opdracht 5, hint 2.** Bij c: de regelaar kiest wanneer hij verwarmt. Wat kan hij nog meer kiezen?
- **Opdracht 5, hint 3.** Bij d: kijk naar het moment waarop de verwarming uitgaat.

# Werkblad E1.4: Wat doet het besturingssysteem?

Naam: ............................................  Klas: ..............

**De vier taken van het besturingssysteem**

Een **beurt** is de tijd dat één programma de processor mag gebruiken.

| taak | wat het besturingssysteem doet |
| --- | --- |
| **Processor** | Verdeelt de beurten over de programma's |
| **Geheugen** | Geeft elk programma eigen vakjes en houdt ze gescheiden |
| **Bestanden** | Slaat bestanden op en vindt ze terug |
| **Apparaten** | Stuurt printer, scherm, toetsenbord en andere apparaten aan |

## Opdracht 1: welke taak is dit?

Schrijf bij elke situatie de taak: Processor, Geheugen, Bestanden of Apparaten.

| nr | situatie | taak |
| --- | --- | --- |
| 1 | Je muziekspeler en je browser lijken tegelijk te werken. | |
| 2 | Een spel mag niet in het geheugen van je chatapp schrijven. | |
| 3 | Je zet een werkstuk in de map "School". | |
| 4 | Je steekt een usb-stick in en de computer herkent hem. | |
| 5 | Een programma start en krijgt vrije vakjes in het geheugen. | |
| 6 | Vier programma's staan open. Elk krijgt even vaak een korte beurt. | |

## Opdracht 2: wie heeft de processor?

Browser heeft **4** beurten nodig, Muziek **2** en Tekst **3**. Het besturingssysteem geeft de beurten in de volgorde Browser, Muziek, Tekst, en dan weer van voren af aan. Wie klaar is, doet niet meer mee.

**a.** Vul in wie in elke beurt de processor heeft.

| beurt | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| programma | Browser | | | | | | | | |

**b.** Na welke beurt is elk programma klaar?

Browser: ........  Muziek: ........  Tekst: ........

**c.** Hoeveel beurten van andere programma's zitten er tussen de tweede en de derde beurt van Browser? ........

**d.** Een beurt duurt 10 milliseconden en wisselen kost geen tijd. Na hoeveel milliseconden is Tekst klaar? ........

## Opdracht 3: een liedje door de lagen

Je tikt in je muziekapp op een liedje en het klinkt uit je speaker. Dit gebeurt er, door elkaar:

- de opslag leest het liedje en de speaker maakt geluid;
- de muziekapp vraagt om het liedje;
- het besturingssysteem zoekt het bestand en geeft de opdracht door.

**a.** Zet elke zin bij de goede laag.

| laag | wat er gebeurt |
| --- | --- |
| toepassingslaag | |
| logische laag | |
| fysieke laag | |

**b.** Waarom mag de muziekapp niet zelf bij de opslag? Noem twee redenen.

## Opdracht 4: kijk in Taakbeheer

Een **proces** is een programma dat draait. Open Taakbeheer (Windows: `Ctrl+Shift+Esc`), Activiteitenweergave (Mac) of Taakbeheer op een Chromebook (`Zoeken+Esc`).

**a.** Hoeveel processen staan er in de lijst? ........

**b.** Welk proces gebruikt nu het meeste geheugen? En welk het meeste van de processor?

**c.** Sluit een programma dat je niet nodig hebt. Wat gebeurt er met de lijst en met het geheugen?

## Opdracht 5: hoe lang duurt een beurt? (vwo)

Elke keer dat de processor van programma wisselt, kost dat **0,1 milliseconde** (ms). In die tijd gebeurt er niets nuttigs.

> **Zo reken je.** De tijd per beurt is de beurt plus het wisselen. Het deel dat verloren gaat, is het wisselen gedeeld door die tijd.

**a.** Een beurt duurt 10 ms. Hoeveel procent van de tijd gaat naar wisselen? Rond af op één decimaal.

**b.** Een beurt duurt 1 ms. Hoeveel procent gaat nu naar wisselen?

**c.** Er draaien 10 programma's en een beurt duurt 10 ms. Hoe lang wacht jouw programma tussen twee van zijn beurten? En als een beurt 100 ms duurt?

**d.** Waarom maakt een besturingssysteem de beurt niet zo kort mogelijk, maar ook niet heel lang? Schrijf het op in twee zinnen.

**e.** Een processor heeft 4 kernen (een kern is een eigen rekenonderdeel dat één programma tegelijk kan doen) en er draaien 40 programma's. Moet het besturingssysteem dan nog wisselen? Leg uit.

## Opdracht 6: jouw programma is een proces

Typ dit programma over en voer het twee keer uit.

```python
import os
print("Mijn procesnummer:", os.getpid())
print("Aantal kernen:", os.cpu_count())
```

**a.** Schrijf eerst je voorspelling op: is het procesnummer de tweede keer hetzelfde? Wat zegt het antwoord over hoe het besturingssysteem je programma ziet?

**b.** Vergelijk het aantal kernen met het aantal processen uit opdracht 4. Wat valt je op?

## Opdracht 7: het DBMS (extra)

Een school bewaart de cijfers van alle leerlingen in een database. Tussen de cijferapp en de bestanden met de cijfers zit een **DBMS** (database management system).

**a.** De cijferapp vraagt het gemiddelde van een leerling. Wat doet het DBMS dan?

.................................................................................................

**b.** Schrijf bij elk onderdeel de laag.

| onderdeel | laag |
| --- | --- |
| de cijferapp | |
| het DBMS | |
| de bestanden met de cijfers | |

**c.** Ook de absentieapp wil bij dezelfde leerlinggegevens. Waarom is het handig dat beide apps het DBMS gebruiken?

.................................................................................................

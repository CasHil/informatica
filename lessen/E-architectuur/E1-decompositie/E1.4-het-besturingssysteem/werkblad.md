# Werkblad E1.4: Wat doet het besturingssysteem?

Naam: ............................................  Klas: ..............

**Dit leer je.** Je ontdekt hoe een computer veel programma's tegelijk aankan en wie dat regelt.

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

.................................................................................................

.................................................................................................

## Opdracht 4: kijk in Taakbeheer

Een **proces** is een programma dat draait. Open Taakbeheer (Windows: `Ctrl+Shift+Esc`), Activiteitenweergave (Mac) of Taakbeheer op een Chromebook (`Zoeken+Esc`).

Geen computer thuis? Doe deze opdracht op school.

**a.** Hoeveel processen staan er in de lijst? ........

**b.** Welk proces gebruikt nu het meeste geheugen? En welk het meeste van de processor?

.................................................................................................

**c.** Sluit een programma dat je niet nodig hebt. Wat gebeurt er met de lijst en met het geheugen? Schrijf één zin.

.................................................................................................

## Opdracht 5: hoe lang duurt een beurt? (vwo)

Elke keer dat de processor van programma wisselt, kost dat **0,1 milliseconde** (ms). In die tijd gebeurt er niets nuttigs.

> **Zo reken je.** De tijd per beurt is de beurt plus het wisselen. Het deel dat verloren gaat, is het wisselen gedeeld door die tijd.

**a.** Een beurt duurt 10 ms. Hoeveel procent van de tijd gaat naar wisselen? Rond af op één decimaal.

**b.** Een beurt duurt 1 ms. Hoeveel procent gaat nu naar wisselen?

**c.** Er draaien 10 programma's en een beurt duurt 10 ms. Hoe lang wacht jouw programma tussen twee van zijn beurten? En als een beurt 100 ms duurt?

**d.** Waarom maakt een besturingssysteem de beurt niet zo kort mogelijk, maar ook niet heel lang? Schrijf het op in twee zinnen.

**e.** Een processor heeft 4 kernen (een kern is een eigen rekenonderdeel dat één programma tegelijk kan doen) en er draaien 40 programma's. Moet het besturingssysteem dan nog wisselen? Leg uit in twee zinnen.

.................................................................................................

## Opdracht 6: jouw programma is een proces

Typ dit programma over en voer het twee keer uit.

```python
import os
print("Mijn procesnummer:", os.getpid())
print("Aantal kernen:", os.cpu_count())
```

**a.** Schrijf eerst je voorspelling op: is het procesnummer de tweede keer hetzelfde? Wat zegt het antwoord over hoe het besturingssysteem je programma ziet?

.................................................................................................

**b.** Vergelijk het aantal kernen met het aantal processen uit opdracht 4. Wat valt je op?

.................................................................................................

## Opdracht 7: het DBMS (extra)

Een school bewaart de cijfers van alle leerlingen in een database. Tussen de cijferapp en de bestanden met de cijfers zit een **DBMS** (database management system).

**a.** De cijferapp vraagt het gemiddelde van een leerling. Wat doet het DBMS dan?

.................................................................................................

**b.** Schrijf bij elk onderdeel de laag.

| onderdeel | laag |
| --- | --- |
| de cijferapp | |
| het DBMS | |
| de opslag waar de cijfers op staan | |

**c.** Ook de absentieapp wil bij dezelfde leerlinggegevens. Waarom is het handig dat beide apps het DBMS gebruiken?

.................................................................................................

**d.** Twee docenten veranderen op hetzelfde moment het cijfer van dezelfde leerling. Wat kan er misgaan als niemand dat regelt? Bedenk een regel voor het DBMS.

.................................................................................................

.................................................................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Wat wordt er verdeeld of geregeld: rekentijd, vakjes, bestanden of een apparaat?
- **Opdracht 1, hint 2.** Bij situatie 2 gaat het om een vakje. Zoek die taak in de tabel bovenaan.
- **Opdracht 2, hint 1.** Turf per programma hoeveel beurten het nog nodig heeft.
- **Opdracht 2, hint 2.** Beurt 2 is Muziek en beurt 3 is Tekst. Muziek heeft dan nog één beurt nodig.
- **Opdracht 3, hint 1.** Welke zin gaat over iets wat je kunt aanraken?
- **Opdracht 3, hint 2.** Bij b: denk aan Spel dat in de vakjes van Chat schreef.
- **Opdracht 4, hint 1.** Kijk bovenaan de kolommen. Klik op een kolom om de lijst te sorteren.
- **Opdracht 5, hint 1.** Een beurt van 10 ms plus wisselen duurt 10,1 ms. Welk deel daarvan is wisselen?
- **Opdracht 5, hint 2.** Bij c: hoeveel andere programma's krijgen eerst een beurt?
- **Opdracht 6, hint 1.** Een proces is een programma dat draait. Wat gebeurt er als je het opnieuw start?
- **Opdracht 7, hint 1.** Kijk bij het DBMS wie de bestanden leest: de app of het DBMS?
- **Opdracht 7, hint 2.** Bij d: stel dat beide docenten eerst het oude cijfer lezen en daarna pas schrijven.

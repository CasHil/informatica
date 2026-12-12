# Werkblad E1.4: Het besturingssysteem

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Het besturingssysteem heeft vier taken:

| Taak | Wat het doet |
| --- | --- |
| **Processor** | Verdeelt de beurten over de programma's |
| **Geheugen** | Geeft elk programma eigen vakjes en houdt ze gescheiden |
| **Bestanden** | Slaat bestanden op en vindt ze terug |
| **Apparaten** | Stuurt printer, scherm, toetsenbord en andere apparaten aan |

## Opdracht 1: welke taak is dit?

Zet bij elke situatie de taak: Processor, Geheugen, Bestanden of Apparaten. Situatie a doen we samen voor, b en c samen, d doe je op je wisbordje.

| | Situatie | Taak |
| --- | --- | --- |
| a | Je muziekspeler en je browser lijken tegelijk te werken. | |
| b | Een spel mag niet in het geheugen van je chat-app schrijven. | |
| c | Je zet een werkstuk in de map "School". | |
| d | Je steekt een usb-stick in en de computer herkent hem. | |
| e | Een programma start. Het besturingssysteem zoekt vrije vakjes voor dat programma. | |
| f | Vier programma's staan open. Elk krijgt even vaak een korte beurt. | |

## Opdracht 2: de beurten uitschrijven

Drie programma's hebben werk. Browser heeft **4** beurten nodig, Muziek **2** en Tekst **3**. Het besturingssysteem geeft de beurten om de beurt, in de volgorde Browser, Muziek, Tekst. Wie klaar is, doet niet meer mee.

**a.** Vul in wie in elke beurt de processor heeft.

| beurt | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| programma | Browser | | | | | | | | |

**b.** Na welke beurt is elk programma klaar?

Browser: ........  Muziek: ........  Tekst: ........

**c.** Hoeveel beurten van andere programma's zitten er tussen de tweede en de derde beurt van Browser?

**d.** Een beurt duurt 10 milliseconden. Na hoeveel milliseconden is Tekst klaar? Reken met alleen de beurten, het wisselen telt hier niet mee.

## Opdracht 3: een liedje afspelen door de lagen

Je tikt in je muziekapp op een liedje. De app zet het liedje op je speaker. Vul de tabel in. Gebruik de woorden uit het kader.

Kader: de opslag leest het liedje, de muziekapp vraagt om het liedje, het besturingssysteem zoekt het bestand en geeft de opdracht door, de speaker maakt geluid.

| Laag | Wie | Wat gebeurt er |
| --- | --- | --- |
| Toepassingslaag | | |
| Logische laag | | |
| Fysieke laag | | |

**b.** Waarom mag de muziekapp niet zelf bij de opslag? Noem twee redenen.

## Opdracht 4: kijk op je eigen computer (huiswerk)

Een proces is een programma dat draait. Open Taakbeheer (Windows: `Ctrl+Shift+Esc`), Activiteitenweergave (Mac) of de Taakbeheer van je Chromebook (`Zoeken+Esc`).

**a.** Hoeveel programma's of processen staan er in de lijst?

**b.** Welk programma gebruikt nu het meeste geheugen? Welk gebruikt het meeste van de processor?

**c.** Sluit een programma dat je niet nodig hebt. Wat gebeurt er met de lijst en met het geheugen?

## Opdracht 5: hoe lang moet een beurt duren? (vwo, havo extra)

Elke keer dat de processor van programma wisselt, kost dat **0,1 milliseconde** (voorbeeldwaarde) waarin niets nuttigs gebeurt.

**a.** Een beurt duurt 10 milliseconden. Welk deel van de tijd gaat verloren aan wisselen? Geef een percentage, afgerond op één decimaal. Tip: de totale tijd per beurt is beurt plus wisselen.

**b.** Nu duurt een beurt 1 milliseconde. Welk percentage gaat nu verloren?

**c.** Er zijn 10 programma's. Hoe lang moet het programma waar jij mee werkt wachten tussen twee van zijn beurten, als elke beurt 10 milliseconden duurt, plus 0,1 milliseconde wisselen? En als elke beurt 100 milliseconden duurt, plus 0,1 milliseconde wisselen?

**d.** Wat is de afweging? Schrijf in twee zinnen waarom een besturingssysteem de beurt niet zo kort mogelijk maakt, en ook niet heel lang.

**e.** Een processor heeft 4 kernen en er draaien 40 programma's. Hoeveel programma's zijn er gemiddeld per kern? Doet een extra kern het wisselen overbodig?

## Opdracht 6: je programma is een proces (huiswerk, computer nodig)

Typ dit programma over en draai het twee keer.

```python
import os
print("Mijn procesnummer:", os.getpid())
print("Aantal kernen:", os.cpu_count())
```

**a.** (uitleggen) Is het procesnummer de tweede keer hetzelfde? Wat zegt dat over hoe het besturingssysteem jouw programma ziet?

**b.** (uitleggen) Het aantal kernen is wat jouw computer meldt. Hoeveel programma's staan er in Taakbeheer (opdracht 4)? Zijn er meer programma's dan kernen?

## Opdracht 7: het DBMS (extra, huiswerk)

Een school bewaart de cijfers van alle leerlingen in een database. De cijferapp vraagt het gemiddelde van een leerling.

**a.** (uitleggen) Wat is een DBMS en wat doet het tussen de cijferapp en de bestanden met de cijfers?

.................................................................................................

**b.** (toepassen) In welke laag zit het DBMS? In welke laag zit de cijferapp? In welke laag staan de bestanden zelf?

.................................................................................................

**c.** (uitleggen) Ook de app voor de absentie wil bij dezelfde leerlinggegevens. Waarom is het handiger dat beide apps het DBMS gebruiken dan dat ze elk zelf in de bestanden zoeken?

.................................................................................................

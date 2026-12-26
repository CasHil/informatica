# Antwoorden E1.4: Wat doet het besturingssysteem?

## Opdracht 1

(T1)

| nr | situatie | taak |
| --- | --- | --- |
| 1 | Muziek en browser lijken tegelijk te werken | Processor |
| 2 | Een spel mag niet in het geheugen van de chatapp schrijven | Geheugen |
| 3 | Een werkstuk in de map "School" | Bestanden |
| 4 | Een usb-stick wordt herkend | Apparaten |
| 5 | Vrije vakjes voor een nieuw programma | Geheugen |
| 6 | Vier programma's krijgen even vaak een beurt | Processor |

Veelgemaakte fouten: bij 1 "Geheugen" (omdat er veel programma's open staan); bij 4 "Bestanden" (het gaat om het herkennen van het apparaat).

## Opdracht 2

**a.** (T1)

| beurt | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| programma | Browser | Muziek | Tekst | Browser | Muziek | Tekst | Browser | Tekst | Browser |

Na beurt 5 is Muziek klaar, na beurt 8 Tekst. Beurt 9 heeft Browser alleen.

**b.** (T1) Browser na beurt 9, Muziek na beurt 5, Tekst na beurt 8.

**c.** (T2) Twee: beurt 5 en 6 (Muziek en Tekst). Browser heeft beurt 4 en beurt 7.

**d.** (T2) 8 × 10 = 80 milliseconden.

Veelgemaakte fout: Muziek blijft na beurt 5 meedoen, waardoor alles opschuift.

## Opdracht 3

**a.** (T2)

| laag | wat er gebeurt |
| --- | --- |
| toepassingslaag | de muziekapp vraagt om het liedje |
| logische laag | het besturingssysteem zoekt het bestand en geeft de opdracht door |
| fysieke laag | de opslag leest het liedje en de speaker maakt geluid |

**b.** (I) Twee van deze redenen:

- Dan moet elke app elke soort opslag en speaker kennen. Het besturingssysteem kent ze en regelt het voor iedereen.
- Twee apps kunnen dan tegelijk naar dezelfde plek schrijven en elkaars bestanden overschrijven, zoals in ronde 1 van het spel.
- Een app met een fout of kwade bedoelingen kan dan bij de gegevens van anderen.

## Opdracht 4

(T2) Verschilt per computer. Er staan meestal veel meer processen dan de leerling zelf heeft geopend, omdat het besturingssysteem er zelf ook veel laat draaien. Bij c verdwijnt het programma uit de lijst en komt het geheugen vrij.

## Opdracht 5

**a.** (T2) 0,1 / (10 + 0,1) = 0,0099, dus **1,0%**.

**b.** (T2) 0,1 / (1 + 0,1) = 0,0909, dus **9,1%**.

**c.** (T2) Tussen twee beurten van jouw programma krijgen de negen andere programma's elk een beurt, en wordt er tien keer gewisseld.

- Beurt van 10 ms: 9 × 10 + 10 × 0,1 = **91 ms**.
- Beurt van 100 ms: 9 × 100 + 10 × 0,1 = **901 ms**, bijna een seconde. Dan voelt typen traag.

Wie 9 × 10,1 = 90,9 ms en 9 × 100,1 = 900,9 ms rekent, heeft het ook goed.

**d.** (I) Korte beurten verspillen veel tijd aan wisselen (bij b gaat 9% verloren). Lange beurten laten de gebruiker wachten (bij c bijna een seconde). Daarom kiest het besturingssysteem iets daartussen.

**e.** (I) Ja. Er zijn 40 / 4 = 10 programma's per kern. Zolang er meer programma's zijn dan kernen, moet elke kern blijven wisselen.

## Opdracht 6

Voorbeelduitvoer (de getallen verschillen per computer en per keer):

```text
Mijn procesnummer: 29138
Aantal kernen: 4
```

**a.** (I) Nee, het procesnummer is steeds anders. Elke keer dat je het programma start, maakt het besturingssysteem een nieuw proces met een eigen nummer en eigen geheugen.

**b.** (T2) Er zijn veel meer processen (tientallen tot honderden) dan kernen (een paar). Daarom moet het besturingssysteem beurten blijven verdelen.

## Opdracht 7

**a.** (R) Het DBMS neemt de vraag van de app aan, controleert hem, zoekt de cijfers op in de bestanden, rekent het gemiddelde uit en geeft het antwoord aan de app.

**b.** (T1)

| onderdeel | laag |
| --- | --- |
| de cijferapp | toepassingslaag |
| het DBMS | logische laag |
| de bestanden met de cijfers | fysieke laag (ze staan op de opslag) |

**c.** (I) De apps hoeven niet te weten hoe de bestanden zijn opgebouwd, en ze kunnen tegelijk bij dezelfde gegevens zonder elkaar in de weg te zitten. Het DBMS bewaakt ook wie waarbij mag. "De app is sneller" is niet het punt.

**d.** (I) De ene verandering kan de andere overschrijven zonder dat iemand het merkt. Een goede regel: het DBMS voert de veranderingen na elkaar uit. De tweede docent ziet eerst het nieuwe cijfer, of krijgt een melding.

## Exit-ticket

1. (T1) Doel 1. De processor wisselt razendsnel van beurt tussen de programma's, daardoor lijkt het tegelijk. Veelgemaakte fouten: "twee processors" of "ze draaien echt tegelijk".
2. (R) Doel 2. Drie van: de processor verdelen, het geheugen verdelen, bestanden beheren, apparaten aansturen.
3. (R) Doel 3. De logische laag. Erboven de toepassingslaag, eronder de fysieke laag.
4. Eigen antwoord.

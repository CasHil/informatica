# Werkblad C4.1: Binaire getallen: tellen met twee cijfers

Naam: ............................................  Klas: ..............

**Dit leer je.** Je leert hoe een computer getallen opschrijft, en rekent ze zelf om.

## Opdracht 1: welke getallen kun je maken?

Je hebt vier kaarten met 8, 4, 2 en 1 stippen. Elke kaart ligt open (o) of dicht (d). Je telt de stippen die je ziet.

**a.** Maak 11 en 6. Schrijf bij elke kaart o of d.

| getal | kaart met 8 | kaart met 4 | kaart met 2 | kaart met 1 |
| --- | --- | --- | --- | --- |
| 11 | | | | |
| 6 | | | | |

**b.** Kun je 11 ook op een andere manier maken? Leg uit.

................................................................................

**c.** Wat is het grootste getal dat je kunt maken? Welke kaarten liggen dan open?

................................................................................

**d.** Kun je elk getal van 0 tot en met dat grootste getal maken? Ook 0?

................................................................................

<div style="page-break-before: always"></div>

## Opdracht 2: zet om naar binair

Een open kaart schrijf je als **1**, een dichte kaart als **0**. Begin bij de grootste kaart die past en trek die af. Bij 13: 8 past (nog 5), 4 past (nog 1), 2 past niet, 1 past. Dat is 1101.

| getal | 32 | 16 | 8 | 4 | 2 | 1 | binair getal |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **a.** 6 | | | | | | | |
| **b.** 19 | | | | | | | |
| **c.** 37 | | | | | | | |

Controleer elk antwoord: tel de waarden van de enen op.

## Opdracht 3: omzetten

De kaarten zijn 128, 64, 32, 16, 8, 4, 2 en 1: elke kaart is twee keer de kaart rechts ervan.

**a.** Zet om naar een decimaal getal (een gewoon getal). Schrijf de optelling op, bijvoorbeeld 1011 = 8 + 2 + 1 = 11.

1. 101 = ........................................................
2. 1001 = ........................................................
3. 11110 = ........................................................
4. 10000000 = ........................................................

**b.** Zet om naar binair. Schrijf bij elke kaart op wat er nog bij moet.

- Havo: 9, 20 en 45.
- Vwo: 45, 100 en 200.

................................................................................

................................................................................

................................................................................

**c.** Sam zegt: "10111 is groter dan 11001, want er staan meer enen in." Reken beide getallen uit. Heeft Sam gelijk?

................................................................................

## Opdracht 4: bits en bytes

**a.** Hoeveel verschillende getallen kun je maken met 3 bits? En met 10 bits?

................................................................................

**b.** Wat is het grootste getal met 5 bits? Schrijf het binair en decimaal.

................................................................................

**c.** Een agenda geeft elke dag van de week een eigen getal. Hoeveel bits heb je minstens nodig? Leg uit waarom twee bits niet genoeg zijn.

................................................................................

**d.** (vwo) Een spel heeft 100 levels. Hoeveel bits heb je minstens nodig om elk level een eigen nummer te geven? Hoeveel hele bytes zijn dat?

................................................................................

## Opdracht 5: controleer met Python

Reken eerst zelf. Gebruik Python daarna om te controleren.

**a.** Controleer je antwoorden van opdracht 3 met `bin(...)` en `int("...", 2)`, bijvoorbeeld:

```python
print(bin(45))
print(int("101101", 2))
```

**b.** Voorspel wat dit programma print. Draai het daarna.

```python
for n in range(8):
    print(n, bin(n))
```

**c.** Welk patroon zie je in de laatste bit?

................................................................................

**d.** Waarom print Python bij `bin(5)` geen nullen vooraan, zoals `0b00000101`?

................................................................................

## Opdracht 6: omzetten door te delen (vwo)

Je kunt een getal ook omzetten door steeds door 2 te delen en de rest op te schrijven. Daarvoor gebruik je `//` (delen, naar beneden afgerond) en `%` (de rest).

| n | n // 2 | n % 2 |
| --- | --- | --- |
| 37 | 18 | 1 |
| 18 | | |
| 9 | | |
| 4 | | |
| 2 | | |
| 1 | | |

**a.** Maak de tabel af.

**b.** Lees de kolom `n % 2` van onder naar boven. Vergelijk met opdracht 2c.

................................................................................

**c.** Leg uit waarom die kolom de bits van rechts naar links geeft.

................................................................................

**d.** Schrijf een functie `naar_binair(getal)` met een `while`-lus die een tekst met nullen en enen teruggeeft. Test haar met `bin(...)`.

## Opdracht 7: Romeins of binair (extra)

De Romeinen schreven 14 als XIV. Binair is het 1110.

**a.** Schrijf 19 als Romeins getal.

................................................................................

**b.** In 14 is de 1 tien waard, in 41 is hij één waard. Is een X ook op elke plek iets anders waard? Kijk naar IX en XI.

................................................................................

**c.** Noem twee redenen waarom een computer beter met binair kan rekenen dan met Romeinse getallen.

................................................................................

**d.** Stel dat een computer drie standen had: 0, 1 en 2. De kaarten zijn dan 9, 3 en 1. Schrijf 14 zo op. Tot welk getal kom je met drie kaarten?

................................................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Begin bij de grootste kaart. Past die in het getal?
- **Opdracht 1, hint 2.** Bij 11: leg eerst de kaart met 8 open. Hoeveel moet er dan nog bij?
- **Opdracht 2, hint 1.** Welke kaart is de grootste die in het getal past?
- **Opdracht 2, hint 2.** Bij 19: 16 past. Dan moet er nog 3 bij. Past 8 in 3?
- **Opdracht 3, hint 1.** Schrijf boven elke 0 en 1 de waarde van de kaart. Begin rechts met 1.
- **Opdracht 3, hint 2.** Bij b: begin bij de grootste kaart die past en trek die af.
- **Opdracht 4, hint 1.** Met 1 bit maak je 2 getallen. Wat gebeurt er bij elke bit erbij?
- **Opdracht 4, hint 2.** Bij c: tel eerst hoeveel verschillende getallen je nodig hebt.
- **Opdracht 5, hint 1.** Zet de tekst binnen `int("...", 2)` tussen aanhalingstekens.
- **Opdracht 6, hint 1.** Neem de uitkomst van `n // 2` als de nieuwe `n` in de volgende rij.
- **Opdracht 6, hint 2.** Bij d: herhaal zolang `getal > 0`. Zet elke rest vóór de tekst die je al hebt.
- **Opdracht 7, hint 1.** Bij d: je mag een kaart nul, één of twee keer gebruiken.

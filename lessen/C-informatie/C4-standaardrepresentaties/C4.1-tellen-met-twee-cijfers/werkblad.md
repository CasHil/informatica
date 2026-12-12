# Werkblad C4.1: Tellen met twee cijfers

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## Opdracht 1: ontdekken met vier kaarten

Je hebt vier kaarten met 8, 4, 2 en 1 stippen. Elke kaart ligt open (o) of dicht (d). Je telt de stippen die je ziet.

**a.** Maak 11 en 6. Schrijf bij elke kaart o of d.

| getal | kaart met 8 | kaart met 4 | kaart met 2 | kaart met 1 |
| --- | --- | --- | --- | --- |
| 11 | | | | |
| 6 | | | | |

**b.** Kun je 11 op een tweede manier maken? Zo ja, laat zien hoe. Zo nee, hoe weet je dat zeker?

**c.** Wat is het grootste getal dat je kunt maken? Welke kaarten liggen dan open?

**d.** Zijn alle getallen van 0 tot en met dat grootste getal te maken? Hoe maak je 0?

## Opdracht 2: samen omzetten naar binair

Een open kaart schrijf je op als **1**, een dichte kaart als **0**. Zet deze getallen om. Begin bij de grootste kaart die past en trek hem af.

| getal | 32 | 16 | 8 | 4 | 2 | 1 | binair getal |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **a.** 6 | | | | | | | |
| **b.** 19 | | | | | | | |
| **c.** 37 | | | | | | | |

Controleer elk antwoord door terug te lezen: tel de waarden van de enen op.

## Opdracht 3: omzetten (havo en vwo)

**a.** Zet om naar een gewoon (decimaal) getal. Schrijf de optelling op.

1. 101
2. 1001
3. 11110
4. 10000000

**b.** Zet om naar binair. Schrijf bij elke stap wat er nog bij moet.

- Havo: 9, 20 en 45.
- Vwo: 45, 100 en 200.

**c.** Sam zegt: "11001 is groter dan 10111, want er staan meer enen in 11001." Klopt dat? Reken beide getallen uit.

## Opdracht 4: bits en bytes (havo en vwo)

**a.** Hoeveel verschillende getallen kun je maken met 3 bits? En met 10 bits?

**b.** Wat is het grootste getal met 5 bits? Schrijf het binair en decimaal op.

**c.** Een agenda moet de zeven dagen van de week kunnen opslaan, elke dag als een eigen getal. Hoeveel bits heb je daarvoor minstens nodig? Leg uit waarom twee bits niet genoeg zijn.

**d.** (vwo) Een spelletje heeft 100 verschillende levels. Hoeveel bits heb je minstens nodig om elk level een eigen nummer te geven? En hoeveel bytes zijn dat, als je alleen hele bytes kunt gebruiken?

## Opdracht 5: Python laat het zien (huiswerk, computer nodig)

Gebruik Python alleen om je antwoorden te controleren, nadat je zelf hebt gerekend.

**a.** (schrijven) Controleer je antwoorden van opdracht 3 met `bin(...)` en `int("...", 2)`. Typ bijvoorbeeld:

```python
print(bin(45))
print(int("101101", 2))
```

**b.** (traceren) Voorspel wat dit programma straks op het scherm zet. Draai het daarna. Welk patroon zie je in de laatste bit?

```python
for n in range(8):
    print(n, bin(n))
```

**c.** (uitleggen) Waarom staat er bij `bin(5)` niet `0b00000101`? Hoeveel nullen zet Python voor een binair getal? Probeer het met een paar getallen.

## Opdracht 6: de andere kant op, delen door 2 (vwo)

Er is een tweede manier om een getal om te zetten naar binair, zonder kaarten. Je deelt steeds door 2 en schrijft de rest op. Dat zijn `//` en `%` uit D1.4.

| n | n // 2 | n % 2 |
| --- | --- | --- |
| 37 | 18 | 1 |
| 18 | | |
| 9 | | |
| 4 | | |
| 2 | | |
| 1 | | |

**a.** Maak de tabel af. Stop zodra `n // 2` gelijk is aan 0 (dat is bij de rij met n = 1).

**b.** Lees de rest-kolom van onder naar boven. Wat staat er? Vergelijk met opdracht 2c.

**c.** Wat vertelt `n % 2` over de allerlaatste bit van n? Leg uit waarom de rest-kolom de bits van rechts naar links geeft.

**d.** (schrijven, huiswerk) Schrijf een functie `naar_binair(getal)` die een tekst met nullen en enen teruggeeft, met een `while`-lus en de twee tekens uit de tabel. Test haar met `bin(...)`.

## Opdracht 7: extra, tellen op je vingers

Met je vingers kun je normaal tot 10 tellen. Als elke vinger een bit is (omhoog is 1, omlaag is 0), kun je veel verder.

**a.** Tot welk getal kun je met één hand tellen? Welke vingers staan omhoog bij 19?

**b.** Tot welk getal kun je met twee handen tellen?

## Opdracht 8: extra, Romeins of binair

De Romeinen schreven 14 als XIV. In binair is het 1110.

**a.** Schrijf 19 als Romeins getal. Welke tekens tel je op en welke trek je af?

**b.** In 14 staat een 1 voor tien. In 41 staat dezelfde 1 voor één. Leg uit: verandert de waarde van een X in een Romeins getal ook als je hem op een andere plek zet? Let op IX en XI.

**c.** Waarom is een stelsel waarin de plek de waarde bepaalt handiger voor een computer dan Romeinse getallen? Noem twee redenen.

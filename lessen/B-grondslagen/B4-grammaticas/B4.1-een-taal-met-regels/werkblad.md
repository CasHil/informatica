# Werkblad B4.1: Een taal met regels

Naam: ............................................  Klas: ..............

Afspraak: een hoofdletterwoord is een nonterminal (moet nog worden vervangen). Al het andere is een terminal (blijft staan). Je vervangt steeds het meest linkse hoofdletterwoord. Een streepje `|` betekent "of".

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## Opdracht 1: samen woorden maken

De regels van de **Stallingtaal** (de plekken in een fietsenstalling). Het startsymbool is PLEK.

```text
PLEK   → LETTER CIJFER CIJFER
LETTER → A | B | C
CIJFER → 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9
```

**a.** We maken samen het woord **A07**. De eerste stap staat er al.

| stap | regel die ik gebruik | wat er nu staat |
| --- | --- | --- |
| 0 | (begin) | PLEK |
| 1 | PLEK → LETTER CIJFER CIJFER | LETTER CIJFER CIJFER |
| 2 | | |
| 3 | | |
| 4 | | |

**b.** Maak zelf het woord **C99**. Maak je eigen tabel: stap, regel, wat er nu staat.

**c.** Schrijf een woord op dat bij de Stallingtaal hoort, en een bijna-woord dat er niet bij hoort. Leg uit waarom het bijna-woord niet kan.

Woord: ................ Bijna-woord: ................ Omdat: ......................................................

## Opdracht 2: hoort het erbij? (begin hier als opdracht 1 lastig was)

Zet een kruisje in de goede kolom. Een woord hoort erbij als je het met de regels van opdracht 1 kunt maken.

| woord | hoort erbij | hoort er niet bij |
| --- | --- | --- |
| A12 | | |
| D12 | | |
| B5 | | |
| 7B | | |
| C00 | | |
| AA1 | | |

## Opdracht 3: een regel aanpassen

**a.** De gemeente bouwt rij D en rij E erbij. Welke regel verandert, en hoe ziet hij er daarna uit?

**b.** Alle plekken krijgen drie cijfers, zoals A007. Schrijf de regel opnieuw op die dan verandert.

**c.** (vwo: verplicht, havo: als je tijd hebt) De oude plekken (twee cijfers) blijven bestaan naast de nieuwe (drie cijfers). Schrijf de regel op, met `|`.

## Opdracht 4: de Somtaal uitbreiden

De Somtaal uit de les:

```text
SOM    → CIJFER | CIJFER + SOM
CIJFER → 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9
```

**a.** Je wilt dat ook `3*4` en `3+4*5` woorden zijn. Welke regel moet erbij? Schrijf de nieuwe regels van SOM helemaal op.

**b.** Maak met jouw regels het woord `3+4*5`. Schrijf elke stap op.

**c.** Is `*3` een woord? Leg uit waarom wel of niet.

## Opdracht 5: kloktijden (havo)

```text
TIJD   → UUR : MINUUT
UUR    → 0 CIJFER | 1 CIJFER
MINUUT → ZES CIJFER
ZES    → 0 | 1 | 2 | 3 | 4 | 5
CIJFER → 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9
```

Het startsymbool is TIJD. De dubbele punt is een terminal.

**a.** Maak het woord `09:45` stap voor stap. Je hebt zes stappen nodig.

**b.** Is `20:15` een woord? Waarom wel of niet?

**c.** Pas de regels aan, zodat ook de uren 20 tot en met 23 kunnen, maar `24:00` niet. Je mag een regel toevoegen.

## Opdracht 6: grammatica's bedenken (vwo)

**a.** De taal Lach heeft de woorden `ha`, `haha`, `hahaha`, enzovoort. Schrijf een grammatica van twee regels (of minder).

**b.** De taal Haakjes heeft de woorden `ab`, `aabb`, `aaabbb`, enzovoort: eerst evenveel a's als b's, de a's vooraan. Schrijf een grammatica van twee regels met startsymbool S.

**c.** Laat zien dat `aabbb` geen woord is van jouw grammatica uit b. Gebruik de regels, niet alleen "dat zie je zo".

## Opdracht 7: Python zelf testen (extra of huiswerk, computer nodig)

**a.** Typ in Thonny (of de Python-omgeving van school) elk van deze getallen apart in de shell en schrijf op wat er gebeurt: `0`, `00`, `07`, `70`, `700`, `4 2`.

**b.** Schrijf in één zin op wat jij denkt dat de regel van Python voor een getal is.

**c.** Bedenk zelf een regel in Python die met een SyntaxError stopt, en leg uit welke regel van Python je overtreedt.

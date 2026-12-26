# Werkblad B4.1: Wat is een grammatica?

Naam: ............................................  Klas: ..............

> **Zo lees je de regels.** Een symbool dat links van een pijl staat, zoals SOM, LETTER of CIJFER, is een **nonterminal**: dat moet je nog vervangen. Al het andere is een **terminal**: dat blijft staan, ook de A, B en C in de Stallingtaal. Je vervangt steeds de meest linkse nonterminal. Een pijl `→` betekent: vervang de linkerkant door de rechterkant. Een streepje `|` betekent "of". Het **startsymbool** is het woord waar je mee begint.

## Opdracht 1: maak woorden met de Stallingtaal

De Stallingtaal beschrijft de plekken in een fietsenstalling. Het startsymbool is PLEK.

```text
PLEK   → LETTER CIJFER CIJFER
LETTER → A | B | C
CIJFER → 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9
```

**a.** Maak het woord **A07**. Vul de tabel in; de eerste stap staat er al.

| stap | regel die je gebruikt | wat er nu staat |
| --- | --- | --- |
| 0 | (begin) | PLEK |
| 1 | PLEK → LETTER CIJFER CIJFER | LETTER CIJFER CIJFER |
| 2 | | |
| 3 | | |
| 4 | | |

**b.** Maak het woord **C99**.

| stap | regel die je gebruikt | wat er nu staat |
| --- | --- | --- |
| 0 | (begin) | PLEK |
| 1 | | |
| 2 | | |
| 3 | | |
| 4 | | |

**c.** Schrijf een ander woord op dat bij de Stallingtaal hoort. ................

**d.** Schrijf een bijna-woord op: lijkt op een woord, maar hoort er niet bij. Welke regel past niet?

Bijna-woord: ................ Omdat: ......................................................

## Opdracht 2: hoort het erbij?

Vond je opdracht 1 lastig? Begin dan hier.

Zet een kruisje in de goede kolom. Een woord hoort erbij als je het met de regels van opdracht 1 kunt maken.

| woord | hoort erbij | hoort er niet bij |
| --- | --- | --- |
| A12 | | |
| D12 | | |
| B5 | | |
| 7B | | |
| C00 | | |
| AA1 | | |

## Opdracht 3: pas een regel aan

**a.** De stalling krijgt rij D en rij E erbij. Schrijf de regel op die verandert, zoals hij daarna is.

..................................................................................

**b.** Alle plekken krijgen drie cijfers, zoals A007. Schrijf de regel op die verandert, zoals hij daarna is.

..................................................................................

**c. (vwo)** De oude plekken met twee cijfers blijven bestaan naast de nieuwe met drie cijfers. Schrijf de regel op, met `|`.

..................................................................................

## Opdracht 4: breid de Somtaal uit

De Somtaal uit de les:

```text
SOM    → CIJFER | CIJFER + SOM
CIJFER → 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9
```

**a.** Je wilt dat ook `3*4` en `3+4*5` woorden zijn. Schrijf de nieuwe regel voor SOM op.

..................................................................................

**b.** Maak met jouw regels het woord `3+4*5`.

| stap | regel die je gebruikt | wat er nu staat |
| --- | --- | --- |
| 0 | (begin) | SOM |
| 1 | | |
| 2 | | |
| 3 | | |
| 4 | | |
| 5 | | |
| 6 | | |

**c.** Is `*3` een woord? Leg uit waarom wel of niet.

..................................................................................

## Opdracht 5: kloktijden

Het startsymbool is TIJD. De dubbele punt is een terminal.

```text
TIJD   → UUR : MINUUT
UUR    → 0 CIJFER | 1 CIJFER
MINUUT → ZES CIJFER
ZES    → 0 | 1 | 2 | 3 | 4 | 5
CIJFER → 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9
```

**a.** Maak het woord `09:45`.

| stap | regel die je gebruikt | wat er nu staat |
| --- | --- | --- |
| 0 | (begin) | TIJD |
| 1 | | |
| 2 | | |
| 3 | | |
| 4 | | |
| 5 | | |
| 6 | | |

**b.** Is `20:15` een woord? Leg uit waarom wel of niet.

..................................................................................

**c.** Pas de regels aan, zodat ook de uren 20 tot en met 23 kunnen, maar `24:00` niet. Je mag een regel toevoegen.

..................................................................................

## Opdracht 6: bedenk een grammatica (vwo)

**a.** De taal Lach heeft de woorden `ha`, `haha`, `hahaha`, enzovoort. Schrijf een grammatica van hoogstens twee regels.

..................................................................................

**b.** Een andere taal heeft de woorden `ab`, `aabb`, `aaabbb`, enzovoort: eerst een aantal a's, dan evenveel b's. Schrijf een grammatica van twee regels met startsymbool S.

..................................................................................

**c.** Laat met de regels van b zien dat `aabbb` geen woord is. "Dat zie je zo" is niet genoeg.

..................................................................................

## Opdracht 7: test Python zelf (extra)

Hiervoor heb je een computer met Python nodig, bijvoorbeeld Thonny.

**a.** Schrijf eerst op of Python het getal toestaat. Typ het daarna in de shell en schrijf op wat er gebeurt.

| je typt | jouw voorspelling (ja of nee) | wat er gebeurt |
| --- | --- | --- |
| `0` | | |
| `00` | | |
| `07` | | |
| `70` | | |
| `700` | | |
| `4 2` | | |

**b.** Wat is volgens jou de regel van Python voor een getal? Schrijf het op in één zin.

..................................................................................

**c.** Bedenk een regel code die een SyntaxError geeft. Welke regel van Python overtreed je?

..................................................................................

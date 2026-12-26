# Antwoorden B4.1: Wat is een grammatica?

Alle woorden en afleidingen zijn nagelopen met een programma dat de taal opsomt (tot en met negen terminals).

## Opdracht 1

**a.** (T1) Het woord A07.

| stap | regel die je gebruikt | wat er nu staat |
| --- | --- | --- |
| 0 | (begin) | PLEK |
| 1 | PLEK → LETTER CIJFER CIJFER | LETTER CIJFER CIJFER |
| 2 | LETTER → A | A CIJFER CIJFER |
| 3 | CIJFER → 0 | A 0 CIJFER |
| 4 | CIJFER → 7 | A 0 7 |

Na stap 4 staan er alleen terminals: A07 is een woord.

**b.** (T1)

| stap | regel die je gebruikt | wat er nu staat |
| --- | --- | --- |
| 0 | (begin) | PLEK |
| 1 | PLEK → LETTER CIJFER CIJFER | LETTER CIJFER CIJFER |
| 2 | LETTER → C | C CIJFER CIJFER |
| 3 | CIJFER → 9 | C 9 CIJFER |
| 4 | CIJFER → 9 | C 9 9 |

Let op de volgorde: steeds de meest linkse nonterminal. A, B en C zijn terminals.

**c.** (T1) Een letter A, B of C gevolgd door twee cijfers, bijvoorbeeld B42.

**d.** (T2) Bijvoorbeeld A7 (te weinig cijfers: PLEK vraagt twee CIJFERs), D12 (D is geen LETTER), 12A (verkeerde volgorde) of AB1 (twee letters). Laat de leerling zeggen welke regel niet past.

## Opdracht 2

(T1)

| woord | hoort erbij | hoort er niet bij |
| --- | --- | --- |
| A12 | x | |
| D12 | | x (D is geen LETTER) |
| B5 | | x (maar één cijfer) |
| 7B | | x (volgorde verkeerd) |
| C00 | x | |
| AA1 | | x (twee letters, één cijfer) |

Veelgemaakte fout: C00 afkeuren omdat er "niets" staat. 0 is een CIJFER.

## Opdracht 3

**a.** (T1) Alleen de regel voor LETTER: `LETTER → A | B | C | D | E`.

**b.** (T2) `PLEK → LETTER CIJFER CIJFER CIJFER`. De regels voor LETTER en CIJFER blijven.

**c.** (T2) `PLEK → LETTER CIJFER CIJFER | LETTER CIJFER CIJFER CIJFER`.

## Opdracht 4

**a.** (T2) `SOM → CIJFER | CIJFER + SOM | CIJFER * SOM`. Alleen de regel voor SOM verandert. Drie losse regels die elk met `SOM →` beginnen, zijn ook goed.

**b.** (T1)

| stap | regel die je gebruikt | wat er nu staat |
| --- | --- | --- |
| 0 | (begin) | SOM |
| 1 | SOM → CIJFER + SOM | CIJFER + SOM |
| 2 | CIJFER → 3 | 3 + SOM |
| 3 | SOM → CIJFER * SOM | 3 + CIJFER * SOM |
| 4 | CIJFER → 4 | 3 + 4 * SOM |
| 5 | SOM → CIJFER | 3 + 4 * CIJFER |
| 6 | CIJFER → 5 | 3 + 4 * 5 |

**c.** (I) Nee. Een woord begint met een CIJFER, want elke regel van SOM begint met CIJFER. Er is geen regel die met een sterretje begint.

## Opdracht 5

**a.** (T1)

| stap | regel die je gebruikt | wat er nu staat |
| --- | --- | --- |
| 0 | (begin) | TIJD |
| 1 | TIJD → UUR : MINUUT | UUR : MINUUT |
| 2 | UUR → 0 CIJFER | 0 CIJFER : MINUUT |
| 3 | CIJFER → 9 | 0 9 : MINUUT |
| 4 | MINUUT → ZES CIJFER | 0 9 : ZES CIJFER |
| 5 | ZES → 4 | 0 9 : 4 CIJFER |
| 6 | CIJFER → 5 | 0 9 : 4 5 |

**b.** (T1) Nee. UUR begint met 0 of 1, dus 20 kan niet. Dat is jammer: 20:15 bestaat wel.

**c.** (T2) Voeg toe: `UUR → 0 CIJFER | 1 CIJFER | 2 DRIE` en `DRIE → 0 | 1 | 2 | 3`. Dan kunnen de uren 20 tot en met 23, maar 24:00 niet (DRIE bevat geen 4). Een leerling die `UUR → 2 CIJFER` schrijft, laat ook 24 tot 29 toe: laat dat zien met 29:00.

## Opdracht 6 (vwo)

**a.** (T2) `LACH → ha | ha LACH`. Het startsymbool is LACH. Een leerling die `LACH → ha LACH` zonder `ha` schrijft, krijgt nooit een woord: er blijft altijd een nonterminal staan.

**b.** (I) `S → a b | a S b`. Afleiding van aabb: S ⇒ a S b ⇒ a a b b.

**c.** (I) Elke toepassing van `S → a S b` voegt één a en één b toe. De laatste stap, `S → a b`, voegt er ook één van elk toe. Dus een woord heeft altijd evenveel a's als b's. `aabbb` heeft twee a's en drie b's, dus het kan niet.

## Opdracht 7

**a.** (T1) Voorspelling en uitkomst vergelijken: ja bij `0`, `00`, `70` en `700`; nee bij `07` en `4 2`. `0` geeft 0. `00` geeft 0. `07` geeft een SyntaxError. `70` geeft 70. `700` geeft 700. `4 2` geeft een SyntaxError.

Foutmeldingen vanaf Python 3.11: bij `07` "leading zeros in decimal integer literals are not permitted; use an 0o prefix for octal integers", bij `4 2` "invalid syntax" (soms met "Perhaps you forgot a comma?" erachter).

**b.** (I) Goed is bijvoorbeeld: een getal begint niet met een nul als er nog cijfers volgen, behalve als het alleen nullen zijn. De precieze regel komt in B4.3.

**c.** (T2) Eigen antwoord. Voorbeelden: `5 = x` (links van = moet een naam staan), `print("a"` (haakje niet gesloten), `x = = 5`.

**d.** (I) Bijvoorbeeld, met startsymbool GETAL:

```text
GETAL   → NULLEN | NIETNUL | NIETNUL CIJFERS
NULLEN  → 0 | 0 NULLEN
CIJFERS → CIJFER | CIJFER CIJFERS
NIETNUL → 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9
CIJFER  → 0 | NIETNUL
```

## Exit-ticket

1. (T1) Doel 1. Elke afleiding met alleen goede regels, bijvoorbeeld `SOM ⇒ CIJFER + SOM ⇒ 2 + SOM ⇒ 2 + CIJFER ⇒ 2 + 5`. Fout: de leerling stopt terwijl er nog een hoofdletterwoord staat, of past twee regels in één stap toe.
2. (R) Doel 2. Een nonterminal moet nog vervangen worden (hoofdletters). Een terminal blijft staan; een woord bestaat alleen uit terminals. Veelgemaakte fout: de twee omdraaien, of alleen "hoofdletters" zeggen zonder dat het nog vervangen moet worden.
3. (T2) Doel 3. Voeg `SOM → CIJFER - SOM` toe aan de regel voor SOM: `SOM → CIJFER | CIJFER + SOM | CIJFER - SOM`. Veelgemaakte fout: alleen `CIJFER → -` schrijven, waardoor het minteken op een cijferplek komt en niet tussen twee getallen.

## Controlemomenten in de les

| Moment | Goed | Fout betekent |
| --- | --- | --- |
| Voorkennis (slide 2) | B (`5 = x`) | D: SyntaxError en NameError door elkaar |
| Controle 1 (slide 10) | A (SOM en CIJFER) | C: vergeet dat een nonterminal rechts van de pijl ook kan staan |
| Controle 2 (slide 12) | D (`SOM → CIJFER`) | A: wil nog een plus; B: probeert een terminal te vervangen |
| Controle 3 (slide 14) | C (oneindig veel) | A, B, D: stoppen bij een vast aantal cijfers |
| Controle 4 (slide 15) | een letter A, B of C, dan twee cijfers | A7, D12, 12A |
| Controle 5 (slide 16) | B (`LETTER → ...`) | C: letters bij de cijfers gezet |

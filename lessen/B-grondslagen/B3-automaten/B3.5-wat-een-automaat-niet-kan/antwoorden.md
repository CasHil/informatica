# Antwoorden B3.5: Wat een eindige automaat niet kan

Alle code is met Python 3.13 uitgevoerd en alle uitkomsten zijn nagerekend. Dat geen automaat met hoogstens vier toestanden a<sup>n</sup>b<sup>n</sup> herkent, is ook met een programma nagegaan door alle automaten met zoveel toestanden te proberen.

## Opdracht 1

**b.** (T2)

1. Bijvoorbeeld: het lege woord, `(`, `((`, `(((`.
2. De staart `))`. Dan is `(())` goed en `((())` fout (er blijft één haakje open). De staart `)))` is ook een goed antwoord op "welke staart verraadt het": die maakt `(((` goed en `((` fout.
3. De automaat is na `((` en na `(((` in dezelfde toestand en leest dezelfde staart `))`. Hij komt dan in dezelfde toestand uit en geeft dus hetzelfde antwoord, maar één woord is goed en het andere fout.

**c.** (T2) De staart `)`. Dan is `()` goed en `((()` fout.

**d.** (I) Met k toestanden zijn er altijd k + 1 voorvoegsels (a<sup>0</sup> tot en met a<sup>k</sup>), dus altijd twee in dezelfde toestand, hoe groot k ook is. De rest van het argument verandert niet.

## Opdracht 2

| | taal | kan het? | reden |
| --- | --- | --- | --- |
| a (T1) | hoogstens 3 a's | ja | Er is een grens (3): vier toestanden (0, 1, 2 of 3 a's gezien). Een vierde a heeft geen pijl. |
| b (T2) | evenveel a's als b's | nee | Het aantal a's kan elk getal zijn, dus er is geen grens. Hetzelfde argument als bij a<sup>n</sup>b<sup>n</sup>: a<sup>i</sup> en a<sup>j</sup> samen, staart b<sup>i</sup>. |
| c (T1) | begint met aa, eindigt op bb | ja | Alleen het begin (de eerste twee symbolen) en de laatste twee symbolen tellen; dat is een vaste, kleine hoeveelheid. |
| d (T2) | precies 1000 symbolen | ja | Er is een grens: 1000. Dat zijn ruim 1000 toestanden, veel maar eindig. |
| e (I) | omgekeerd gelijk (palindroom) | nee | Je moet de eerste helft onthouden om de tweede helft te vergelijken, en die kan elke lengte hebben. Argument: a<sup>i</sup>b en a<sup>j</sup>b met dezelfde toestand; de staart a<sup>i</sup> maakt a<sup>i</sup>ba<sup>i</sup> een palindroom en a<sup>j</sup>ba<sup>i</sup> niet. |

Veelgemaakte fout bij d: "te groot". 1000 is een eindig getal, een automaat met 1001 toestanden bestaat. Het gaat niet om hoe groot, maar om of er een grens is.

## Opdracht 3

**a.** (T1) 7 toestanden: q0, q1, q2, q3 en r0, r1, r2. q2 betekent: ik heb twee a's gezien. r1 betekent: ik moet nog één b zien. q0 en r0 zijn eindtoestanden (het lege woord en het complete woord).

**b.** (T2) Voor n tot en met 10: 21 toestanden (q0 tot en met q10, en r0 tot en met r9). Voor n tot en met k: 2k + 1.

**c.** (I) Voor n tot en met 1 000 000: ja, met 2 000 001 toestanden. Dat is een gigantische automaat, maar eindig. Voor elke n: nee, je zou oneindig veel toestanden nodig hebben.

## Opdracht 4

**a.** (T2)

0. Nee. Achter a<sup>i</sup> past nog b<sup>i</sup>, en het woord a<sup>i</sup>b<sup>i</sup> moet hij accepteren. Zat hij al vast, dan was dat woord afgewezen. Elk voorvoegsel eindigt dus in een van de k toestanden.
1. k + 1 voorvoegsels.
2. Er zijn k toestanden, dus twee voorvoegsels eindigen in dezelfde toestand.
3. a<sup>i</sup>b<sup>i</sup> hoort bij de taal; a<sup>j</sup>b<sup>i</sup> hoort er niet bij (j is niet gelijk aan i).
4. Dezelfde toestand, dezelfde staart b<sup>i</sup>: dus hetzelfde antwoord (allebei geaccepteerd of allebei afgewezen).
5. Een tegenspraak; er bestaat geen eindige automaat voor a<sup>n</sup>b<sup>n</sup>.

**b.** (I) Dezelfde voorvoegsels a<sup>0</sup>, ..., a<sup>k</sup>; staart b<sup>i</sup>. a<sup>i</sup>b<sup>i</sup> heeft evenveel a's als b's, a<sup>j</sup>b<sup>i</sup> niet.

**c.** (I) Ook hier eindigen twee van de voorvoegsels a<sup>0</sup> tot en met a<sup>k</sup> in dezelfde toestand. Maar nu is er een automaat waarbij dat geen kwaad kan: als de twee voorvoegsels allebei een even of allebei een oneven aantal a's hebben, bijvoorbeeld a<sup>i</sup> en a<sup>i+2</sup>, is er geen staart die het ene woord goed en het andere fout maakt. Voor elke staart horen ze hetzelfde antwoord te krijgen. Er is dus geen tegenspraak; het argument loopt vast bij stap 3. Dat past bij de automaat met twee toestanden: de toestand onthoudt alleen even of oneven, en dat is genoeg. (Eindigen een even en een oneven voorvoegsel samen, dan is die automaat wel fout: de lege staart verraadt het.)

## Opdracht 5

**a.** (T1)

| aanroep | uitkomst |
| --- | --- |
| `klopt("(())")` | True |
| `klopt("()()")` | True |
| `klopt("())(")` | False |
| `klopt("(()")` | False |
| `klopt("")` | True |

**b.** (T1) `True`. `aantal` wordt 1000 onderweg.

**c.** (I) De variabele `aantal`: die kan elk getal bewaren, ook 1000 of een miljoen. Een eindige automaat heeft alleen zijn toestand, en dat zijn er een vast aantal. (Ook goed: het getal kan groeien, het aantal toestanden niet.)

## Opdracht 6

**a.** (T1)

| rest voor | cijfer 0 | cijfer 1 |
| --- | --- | --- |
| r0 | r0 | r1 |
| r1 | r2 | r0 |
| r2 | r1 | r2 |

**b.** (T1) 110: r0, r1, r0, r0 (accepteert; 6 is deelbaar door 3). 101: r0, r1, r2, r2 (afgewezen; 5 niet).

**c.** (I) Voor de deelbaarheid door 3 telt alleen de rest. Elk volgend cijfer verandert de rest volgens de regel (2 × r + d) mod 3, en de rest is altijd 0, 1 of 2, hoe lang het getal ook is. Dat is een grens, dus past het in een eindige automaat.

## Exit-ticket

1. (R) Doel 1. Alleen zijn toestand. Hij weet niet wat er vóór die toestand gelezen is, behalve wat de toestand zelf onthoudt. Veelgemaakte fouten: "het hele woord" of "hoeveel symbolen hij gelezen heeft".
2. (I) Doel 3. "Precies 50 a's": ja, met 51 toestanden, want er is een grens. "Evenveel a's als b's": nee, want het getal heeft geen grens en een eindige automaat heeft een eindig aantal toestanden. Veelgemaakte fout: "precies 50 a's kan niet, want 50 is te groot". Een leerling die "te groot" noemt in plaats van "geen grens", krijgt in B4.5 een extra voorbeeld.
3. Eigen antwoord, geen label.

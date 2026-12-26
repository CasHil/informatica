# Antwoorden B4.4: Reguliere expressies: tekst zoeken met een patroon

Alle patronen zijn met `re.fullmatch` in Python 3.15 getest en alle uitkomsten zijn nagerekend. De automaten van de slides zijn met een programma vergeleken met hun patroon, voor alle woorden tot en met zeven tekens.

## Opdracht 1

**a.** (T1) AB: ja. ABC: nee, want er staan drie letters, en het patroon vraagt er precies twee. ab: nee, want `[A-Z]` is alleen een hoofdletter. Veelgemaakte fout: ja bij ABC (denken dat er meer letters mogen).

**b.** (T1) `[A-Z][A-Z]?`. Het vraagteken maakt de tweede letter nul of één keer: A en AB passen, ABC en ab niet. Veelgemaakte fout: `[A-Z]+` of `[A-Z]*`; dan past ook ABC.

**c.** (T2) `[1-9][0-9][0-9][0-9] ?[A-Z][A-Z]`

Veelgemaakte fouten:

- `[1-9][0-9]+ ?[A-Z][A-Z]`: dan past ook 12345 AB, want de plus staat voor één of meer.
- spatie vergeten: dan past 1234 AB niet. Met ` ?` mag de spatie er zijn of niet.
- `[A-z]` in plaats van `[A-Z]`: dan passen ook kleine letters (en een paar andere tekens).

Korter kan ook, met `{3}` en `{2}` (het getal tussen accolades zegt hoe vaak): `[1-9][0-9]{3} ?[A-Z]{2}`. Dat is niet behandeld; wie het kent, mag het gebruiken.

Voor wie doorvraagt: de echte postcode gebruikt SA, SD en SS niet. Een patroon dat die drie uitsluit, is `[1-9][0-9][0-9][0-9] ?([A-RT-Z][A-Z]|S[BCE-RT-Z])`: de eerste letter is geen S, of het is een S met daarna geen A, D of S. Getest: 1234 SA, 1234 SD en 1234 SS passen niet; 1234 SB, 1234 AS en 1234 ST wel. Dit patroon sluit alleen SA, SD en SS uit. Volgens Wikipedia worden ook de letters F, I, O, Q, U en Y niet gebruikt; controleer beide bij PostNL (postnl.nl) voor je dit aan de klas vertelt.

## Opdracht 2

(T1)

| patroon | woord | past? |
| --- | --- | --- |
| `ab*` | a | ja |
| `ab*` | abb | ja |
| `ab*` | ba | nee |
| `ab*` | b | nee |
| `(ab)+` | abab | ja |
| `(ab)+` | aba | nee |
| `(ab)+` | ab | ja |
| `(ab)+` | (leeg woord) | nee |
| `[a-c][0-9]?` | a | ja |
| `[a-c][0-9]?` | c7 | ja |
| `[a-c][0-9]?` | d3 | nee |
| `[a-c][0-9]?` | a77 | nee |

Waarom: `ab*` is een a met nul of meer b's erachter. `(ab)+` is ab, één of meer keer; aba heeft een a over. `[a-c][0-9]?` is één teken uit a, b, c en eventueel één cijfer; d valt buiten a tot en met c en a77 heeft twee cijfers.

## Opdracht 3

**a.** (T1)

| patroon | woord | uitkomst |
| --- | --- | --- |
| `ab*` | abbb | True |
| `ab*` | ba | False |
| `[0-9]+` | 12a | False |
| `ja\|nee` | nee | True |
| `(ha)+` | hahah | False |
| `a+b+` | aab | True |

**b.** (T2)

| woord | uitkomst |
| --- | --- |
| `1234 AB` | True |
| `1234AB` | True |
| `0123 AB` | False |
| `1234 A` | False |
| `12345 AB` | False |
| `1234 ab` | False |

Een goed patroon geeft deze zes uitkomsten. Wijkt er een af, dan ligt het meestal aan de spatie, aan `[A-Z]` of aan een plus waar een vast aantal cijfers hoort.

**c.** (T2) Eigen antwoord. Bijvoorbeeld: `9999ZZ` en `1000 AA` moeten passen; `1234-AB` en `1234  AB` (twee spaties) niet.

## Opdracht 4

**a.** (T2) `(ha)+!?`. Het uitroepteken met het vraagteken komt achter de groep, niet erin: `(ha!?)+` laat ook ha!ha toe.

**b.** (T2) `[0-9][0-9]?:[0-5][0-9]`. Test: 9:05 en 12:30 passen; 9:5, 123:00, 12:60 en 12:3 niet.

**c.** (T2) `(ja|nee)!*`. Zonder haakjes (`ja|nee!*`) zou het ja zijn of nee met uitroeptekens: dan past ja!! niet.

**d.** (T2) `[0-9]+(,[0-9][0-9])?`. Test: 12, 12,50 en 7,05 passen; 12,5 en ,50 niet.

**e.** (I) `[1-9][0-9]*|0+`. De nonzerodigit wordt `[1-9]`, `digit*` wordt `[0-9]*`, en `"0"+` wordt `0+`: in een patroon staan letterlijke tekens zonder aanhalingstekens. Test: 0, 000, 700 en 7 passen; 007 en 0042 niet. Dat is precies wat Python zelf als getal toelaat.

## Opdracht 5

**a.** (T1) q0 (begintoestand, geen eindtoestand) heeft een pijl a naar q1. q1 is een eindtoestand en heeft een lus voor b. q0 heeft geen pijl voor b.

**b.** (T1) q0 heeft een pijl a naar q1, q1 een pijl b naar q2. q2 is een eindtoestand en heeft een pijl a terug naar q1. Zo past abab: q0, q1, q2, q1, q2.

**c.** (T2) `a(a|b)*b`: een a, dan nul of meer keer a of b, dan een b. Ook goed: `a[ab]*b`. Het patroon beschrijft woorden die met a beginnen en op b eindigen. De automaat: q0 gaat met a naar q1. In q1 (na de eerste a) blijft de automaat bij een a in q1 en gaat hij bij een b naar de eindtoestand q2. In q2 blijft hij bij een b in q2 en gaat hij bij een a terug naar q1.

## Opdracht 6

**a.** (I) `a*b*` (of `a+b+`).

**b.** (I) Bijvoorbeeld aab of abb. Bij `a*b*` past ook a.

**c.** (I) Elk patroon is een automaat (slide 13 en 14). Een eindige automaat heeft een eindig geheugen en kan niet tellen zonder grens (B3.5, duivenhokargument). Dus geen enkel patroon kan a<sup>n</sup>b<sup>n</sup> beschrijven. Daarvoor is iets sterkers nodig, zoals een grammatica (B4.5).

## Exit-ticket

1. (T2) Doel 2. `ab*`. Ook goed: `ab?b?` en `a|ab|abb` (die passen bij precies de drie genoemde woorden; `ab*` past ook bij abbb en langer, en dat mag). Fout: `ab+` (past niet bij a), `a*b*` (past wel bij b, wat niet mag).
2. (T1) Doel 3. Bij `ab*`: q0 heeft een pijl a naar q1; q1 is een eindtoestand met een lus voor b. q0 is geen eindtoestand en heeft geen pijl voor b. Bij `ab?b?` of `a|ab|abb`: q0 gaat met a naar q1, q1 met b naar q2 en q2 met b naar q3; q1, q2 en q3 zijn eindtoestanden. Veelgemaakte fouten: q0 ook als eindtoestand tekenen (dan past het lege woord), of een pijl voor b vanuit q0.
3. Eigen antwoord, geen label.

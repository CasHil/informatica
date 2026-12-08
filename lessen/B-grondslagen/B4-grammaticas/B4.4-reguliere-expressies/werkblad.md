# Werkblad B4.4: Reguliere expressies

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Een patroon past bij een woord als het **hele** woord eraan voldoet. Dit zijn de tekens:

| teken | betekenis | voorbeeld |
| --- | --- | --- |
| letter | die letter, één keer | `ab` past bij ab |
| `?` | 0 of 1 keer wat ervoor staat | `ab?` past bij a en ab |
| `*` | 0 of meer keer wat ervoor staat | `ab*` past bij a, ab, abb |
| `+` | 1 of meer keer wat ervoor staat | `ab+` past bij ab, abb |
| `( )` | een groep als één eenheid | `(ab)+` past bij ab, abab |
| `\|` | of | `ja\|nee` past bij ja en bij nee |
| `[ ]` | één teken uit de rij | `[0-9]` is één cijfer, `[a-c]` is a, b of c |

## Opdracht 1: samen (een postcode)

Een Nederlandse postcode heeft vier cijfers en twee hoofdletters, zoals `1234 AB`. De spatie mag ook ontbreken (`1234AB`). Het eerste cijfer is geen 0. In het echt worden de lettercombinaties SA, SD en SS niet gebruikt. Wij houden het eenvoudig: elke combinatie van twee hoofdletters mag.

**a.** Het eerste cijfer doen we samen: `[1-9]`.

**b.** (schrijven) Schrijf het hele patroon op: ........................................................

## Opdracht 2: patronen lezen

(traceren) Kruis aan of het woord past. Het hele woord moet passen.

| patroon | woord | past? |
| --- | --- | --- |
| `ab*` | a | ja / nee |
| `ab*` | abb | ja / nee |
| `ab*` | ba | ja / nee |
| `ab*` | b | ja / nee |
| `(ab)+` | abab | ja / nee |
| `(ab)+` | aba | ja / nee |
| `(ab)+` | ab | ja / nee |
| `(ab)+` | (leeg woord) | ja / nee |
| `[a-c][0-9]?` | a | ja / nee |
| `[a-c][0-9]?` | c7 | ja / nee |
| `[a-c][0-9]?` | d3 | ja / nee |
| `[a-c][0-9]?` | a77 | ja / nee |

## Opdracht 3: Python (computer)

Typ dit over:

```python
import re

def past(patroon, tekst):
    return re.fullmatch(patroon, tekst) is not None
```

**a.** (traceren) Voorspel eerst, draai dan. Gebruik voor elke regel een print, zoals `print(past("ab*", "abbb"))`.

| patroon | woord | mijn voorspelling | uitkomst |
| --- | --- | --- | --- |
| `ab*` | abbb | | |
| `ab*` | ba | | |
| `[0-9]+` | 12a | | |
| `ja\|nee` | nee | | |
| `(ha)+` | hahah | | |
| `a+b+` | aab | | |

**b.** (traceren) Test je postcodepatroon van opdracht 1b op deze woorden. Voorspel eerst.

| woord | mijn voorspelling | uitkomst |
| --- | --- | --- |
| `1234 AB` | | |
| `1234AB` | | |
| `0123 AB` | | |
| `1234 A` | | |
| `12345 AB` | | |
| `1234 ab` | | |

Verzin zelf nog twee woorden die bij je patroon moeten passen, en twee die er niet bij mogen passen. Klopt het?

## Opdracht 4: patronen schrijven

Schrijf een patroon bij elke beschrijving. Test het met `past`.

**a.** (schrijven) Een of meer keer `ha`, en eventueel een uitroepteken erachter: ha, haha!, hahaha. Patroon: ..............................

**b.** (schrijven) Een tijd zoals `9:05` of `12:30`: één of twee cijfers, een dubbele punt, en twee cijfers voor de minuten (tussen 00 en 59; de uren controleer je niet). Patroon: ..............................

**c.** (schrijven) `ja` of `nee`, gevolgd door nul of meer uitroeptekens. Patroon: ..............................

**d.** (schrijven) Een geldbedrag: één of meer cijfers, en eventueel een komma met precies twee cijfers erachter (12, 12,50 en 7,05 passen; 12,5 en ,50 niet). Patroon: ..............................

**e.** (schrijven, extra) In B4.3 stond de regel voor een geheel getal in Python: `decinteger ::= nonzerodigit digit* | "0"+`. Schrijf die regel als patroon. Test: 0, 000 en 700 passen, 007 niet. Patroon: ..............................

## Opdracht 5: patroon en automaat

**a.** Teken de automaat bij `ab*` en bij `(ab)+`. Geef de eindtoestanden een dubbele cirkel. Een pijl die je niet tekent, betekent: afgewezen.

**b.** Welk patroon hoort bij deze automaat? De woorden beginnen met een vaste letter en eindigen op een vaste letter.

![Automaat met q0, q1 en q2: een a, dan a of b, eindigend op b](afb/begint-a-eindigt-b.svg)

Patroon: ..............................  Tip: begin met de pijl van q0 naar q1.

## Opdracht 6: extra (vwo, na B3.5)

**a.** Probeer een patroon te schrijven voor a<sup>n</sup>b<sup>n</sup>: evenveel b's als a's, eerst alle a's en dan alle b's (ab, aabb, aaabbb). Welk patroon komt het dichtst bij? Welk woord past er dan toch bij, terwijl het niet bij a<sup>n</sup>b<sup>n</sup> hoort?

**b.** Leg uit waarom het nooit lukt. Gebruik wat je weet van B3.5 en van de les: een patroon is een automaat.

# Werkblad B4.4: Reguliere expressies: tekst zoeken met een patroon

Naam: ............................................  Klas: ..............

**Dit leer je.** Je beschrijft met een korte regel welke woorden mogen, en Python controleert het.

Een patroon past bij een woord als het **hele** woord eraan voldoet. Dit zijn de tekens:

| teken | betekenis | voorbeeld |
| --- | --- | --- |
| letter | die letter, één keer | `ab` past bij ab |
| `?` | 0 of 1 keer wat ervoor staat | `ab?` past bij a en ab |
| `*` | 0 of meer keer wat ervoor staat | `ab*` past bij a, ab, abb |
| `+` | 1 of meer keer wat ervoor staat | `ab+` past bij ab, abb |
| `( )` | een groep als één geheel | `(ab)+` past bij ab, abab |
| `\|` | of | `ja\|nee` past bij ja en bij nee |
| `[ ]` | één teken uit de rij | `[0-9]` is één cijfer, `[a-c]` is a, b of c |

## Opdracht 1: voorspel, pas aan en schrijf een postcodepatroon

**a.** Voorspel of het patroon `[A-Z][A-Z]` bij deze woorden past.

| woord | past? |
| --- | --- |
| AB | ja / nee |
| ABC | ja / nee |
| ab | ja / nee |

**b.** Pas het patroon aan, zodat ook A past. ABC en ab mogen niet passen. ........................

Een Nederlandse postcode heeft vier cijfers en twee hoofdletters, zoals `1234 AB`. De spatie mag ook ontbreken: `1234AB`. Het eerste cijfer is geen 0, dus het patroon begint met `[1-9]`. Elke combinatie van twee hoofdletters mag.

**c.** Schrijf het hele patroon op. ........................................................

## Opdracht 2: past het woord?

Omcirkel ja of nee. Het hele woord moet passen.

| patroon | woord | past? |
| --- | --- | --- |
| `ab*` | a | ja / nee |
| `ab*` | abb | ja / nee |
| `ab*` | ba | ja / nee |
| `ab*` | b | ja / nee |
| `(ab)+` | abab | ja / nee |
| `(ab)+` | aba | ja / nee |
| `(ab)+` | ab | ja / nee |
| `(ab)+` | het lege woord | ja / nee |
| `[a-c][0-9]?` | a | ja / nee |
| `[a-c][0-9]?` | c7 | ja / nee |
| `[a-c][0-9]?` | d3 | ja / nee |
| `[a-c][0-9]?` | a77 | ja / nee |

## Opdracht 3: test patronen in Python

Hiervoor heb je een computer met Python nodig. Typ dit over:

```python
import re

def past(patroon, tekst):
    return re.fullmatch(patroon, tekst) is not None
```

**a.** Voorspel eerst wat `past` geeft. Draai daarna, bijvoorbeeld met `print(past("ab*", "abbb"))`.

| patroon | woord | mijn voorspelling | uitkomst |
| --- | --- | --- | --- |
| `ab*` | abbb | | |
| `ab*` | ba | | |
| `[0-9]+` | 12a | | |
| `ja\|nee` | nee | | |
| `(ha)+` | hahah | | |
| `a+b+` | aab | | |

**b.** Test je postcodepatroon uit opdracht 1c. Voorspel eerst.

| woord | mijn voorspelling | uitkomst |
| --- | --- | --- |
| `1234 AB` | | |
| `1234AB` | | |
| `0123 AB` | | |
| `1234 A` | | |
| `12345 AB` | | |
| `1234 ab` | | |

**c.** Bedenk twee woorden die bij je postcodepatroon moeten passen en twee die er niet bij mogen passen. Test ze. Klopt je patroon?

..................................................................................

## Opdracht 4: pas een patroon aan en schrijf patronen

Schrijf bij elke beschrijving een patroon. Test het met `past` als je een computer hebt.

**a.** Dit patroon past bij ha, haha en hahaha: `(ha)+`. Pas het aan, zodat er eventueel een uitroepteken achter mag: ha, haha!, hahaha.

..............................

**b.** Een tijd zoals `9:05` of `12:30`: één of twee cijfers, een dubbele punt, en twee cijfers voor de minuten, van 00 tot en met 59. De uren hoef je niet te controleren.

..............................

**c.** `ja` of `nee`, met nul of meer uitroeptekens erachter.

..............................

**d.** Een geldbedrag: één of meer cijfers, met eventueel een komma en precies twee cijfers erachter. 12, 12,50 en 7,05 passen; 12,5 en ,50 niet.

..............................

**e. (extra)** In de vorige les stond de regel voor een geheel getal in Python: `decinteger ::= nonzerodigit digit* | "0"+`. Schrijf die regel als patroon. 0, 000 en 700 moeten passen, 007 niet.

..............................

## Opdracht 5: patroon en automaat

Teken de automaten op de achterkant. Geef eindtoestanden een dubbele cirkel. Een pijl die je niet tekent, betekent: afgewezen.

**a.** Teken de automaat bij `ab*`.

**b.** Teken de automaat bij `(ab)+`. Tip: na ab mag er weer een a komen. Naar welke toestand gaat die pijl?

**c.** Welk patroon hoort bij deze automaat? Begin bij de pijl van q0 naar q1. Tip: schrijf eerst drie woorden op die hij accepteert. Hoe beginnen ze, hoe eindigen ze en wat mag ertussen?

![Automaat met q0, q1 en q2: een a, dan a of b, eindigend op b](afb/begint-a-eindigt-b.svg)

..............................

## Opdracht 6: evenveel a's als b's (vwo, extra)

De taal a<sup>n</sup>b<sup>n</sup> bestaat uit eerst een aantal a's en dan evenveel b's: ab, aabb, aaabbb, …

**a.** Welk patroon komt het dichtst bij deze taal? ..............................

**b.** Noem een woord dat bij je patroon past, maar niet bij a<sup>n</sup>b<sup>n</sup> hoort. ..................

**c.** Leg uit waarom geen enkel patroon precies a<sup>n</sup>b<sup>n</sup> beschrijft. Gebruik wat je weet uit de les over tellen met een automaat (B3.5).

..................................................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Tel hoeveel tekens `[A-Z][A-Z]` vraagt.
- **Opdracht 1, hint 2.** Bij b mag de tweede letter wegblijven. Welk teken zet je daarvoor achter iets?
- **Opdracht 1, hint 3.** Bij c: na `[1-9]` komen nog drie cijfers. Zet er drie keer `[0-9]` achter.
- **Opdracht 2, hint 1.** Zoek eerst het teken `?`, `*` of `+`. Wat staat er vlak voor?
- **Opdracht 2, hint 2.** Zeg het patroon hardop: `ab*` is een a, dan nul of meer b's.
- **Opdracht 3, hint 1.** Controleer of je de aanhalingstekens om het patroon en om het woord hebt gezet.
- **Opdracht 3, hint 2.** Klopt je postcodepatroon niet? Kijk bij welk woord het fout gaat, en welk stuk daarbij hoort.
- **Opdracht 4, hint 1.** Knip de beschrijving in stukken. Maak voor elk stuk een eigen patroontje.
- **Opdracht 4, hint 2.** Mag een heel stuk wegblijven of terugkomen? Zet er haakjes om.
- **Opdracht 4, hint 3.** Bij b: het eerste cijfer van de minuten is 0 tot en met 5.
- **Opdracht 5, hint 1.** Teken eerst q0 met de beginpijl. Elke letter die moet komen, is een pijl naar een volgende cirkel.
- **Opdracht 5, hint 2.** Herhaling is een lus of een pijl terug. In welke toestand mag het woord stoppen?
- **Opdracht 6, hint 1.** Een ster onthoudt niet hoe vaak. Wat moet je onthouden bij deze taal?

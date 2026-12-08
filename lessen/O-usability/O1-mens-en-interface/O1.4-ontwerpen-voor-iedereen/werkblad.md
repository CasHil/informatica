# Werkblad O1.4: Ontwerpen voor iedereen

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

De vier groepen: **zien**, **horen**, **bewegen**, **denken**. De regel van vandaag: zeg nooit alleen met kleur wat iets betekent. Gewone tekst heeft een contrast van minstens **4,5 : 1**, grote tekst (vanaf ongeveer 24 px) minstens **3 : 1**.

## Opdracht 1: groep en aanpassing (samen met slide 15)

Schrijf per geval één groep (zien, horen, bewegen of denken) en één aanpassing.

| Geval | Groep | Aanpassing |
| --- | --- | --- |
| 1. Een video met spraak, zonder ondertitels | | |
| 2. Een knop van 14 px in de hoek van het scherm | | |
| 3. Een grafiek met drie lijnen die alleen door kleur verschillen | | |

## Opdracht 2a: haalt het de grens? (havo)

De contrastverhouding staat er al bij. Zet een kruisje bij ja of nee.

| | Tekst op achtergrond | Verhouding | Gewone tekst (4,5 : 1) | Grote tekst (3 : 1) |
| --- | --- | --- | --- | --- |
| a | zwart op wit | 21,0 : 1 | ja / nee | ja / nee |
| b | #767676 op wit | 4,54 : 1 | ja / nee | ja / nee |
| c | #777777 op wit | 4,48 : 1 | ja / nee | ja / nee |
| d | #888888 op wit | 3,54 : 1 | ja / nee | ja / nee |
| e | donkergroen #3F6A4B op crème #F5EFE0 | 5,42 : 1 | ja / nee | ja / nee |
| f | zonnebloemgeel #F2B705 op wit | 1,82 : 1 | ja / nee | ja / nee |

**Vraag:** welke rij is het verraderlijkst, omdat je het niet ziet maar het getal wel? Leg uit in één zin.

...............................................................................................

**Vraag:** wat doe je met rij f als de tekst toch geel moet blijven? (Tip: je mag de achtergrond ook veranderen. Geel #F2B705 op donkergroen #1E3A2B heeft 6,81 : 1.)

...............................................................................................

## Opdracht 2b: zelf uitrekenen (vwo)

De formule van WCAG. Een kleur heeft drie kanalen R, G en B tussen 0 en 255.

1. Per kanaal: deel door 255. Noem dit `x`.
2. Is `x` hoogstens 0,04045? Dan is het gelineariseerde kanaal `x / 12,92`. Anders is het `((x + 0,055) / 1,055)` tot de macht 2,4.
3. De helderheid is `L = 0,2126 · R + 0,7152 · G + 0,0722 · B` met de gelineariseerde kanalen.
4. De verhouding is `(L_licht + 0,05) / (L_donker + 0,05)`, met de lichtste helderheid boven.

Bij een grijs zijn R, G en B gelijk, dus L is gelijk aan het ene gelineariseerde kanaal (de gewichten tellen op tot 1). Wit heeft L = 1.

**a.** Reken #777777 (119 per kanaal) op wit uit. Vul in.

| stap | uitkomst |
| --- | --- |
| x = 119 / 255 | |
| (x + 0,055) / 1,055 | |
| L = dat getal tot de macht 2,4 | |
| verhouding = 1,05 / (L + 0,05) | |

**b.** Doe hetzelfde voor #767676 (118 per kanaal). Welke van de twee haalt 4,5 : 1?

...............................................................................................

**c.** Waarom is het lastig om een donkerder grijs te kiezen "op het oog" als je alleen maar 4,5 : 1 wilt halen?

...............................................................................................

## Opdracht 3: een aanmeldscherm verbeteren

Een schoolapp heeft dit aanmeldscherm. Er zijn vijf problemen.

1. Het veld "Gebruikersnaam" heeft een hint in lichtgrijs (#BBBBBB) op wit.
2. Bij een verkeerd wachtwoord wordt het veld rood, en er gebeurt verder niets.
3. De knop "Inloggen" is 14 px hoog en staat in de hoek.
4. De uitleg is een video zonder ondertitels.
5. Een kaartje toont "wel" of "niet" aangemeld met een groene of rode cirkel.

Werk minstens **drie** problemen uit (vwo: minstens vier). Zet per probleem: welke groep, welke aanpassing, en wie het nog meer helpt (een tijdelijke of situatiegebonden beperking).

| Nr | Groep | Aanpassing | Wie helpt het ook? |
| --- | --- | --- | --- |
| | | | |
| | | | |
| | | | |
| | | | |
| | | | |

Voorbeeldregel: *Probleem 1: zien, tekst donkerder maken tot minstens 4,5 : 1, helpt wie in de zon kijkt.*

## Opdracht 4: Python (vwo huiswerk, havo extra)

Je schrijft de berekening van opdracht 2b als functie. Zet dit in Python en maak af.

```python
def lineair(c):
    x = c / 255
    if x <= 0.04045:
        return x / 12.92
    return ((x + 0.055) / 1.055) ** 2.4

def helderheid(kleur):
    r = int(kleur[1:3], 16)
    g = int(kleur[3:5], 16)
    b = int(kleur[5:7], 16)
    # maak af: de gewogen som van lineair(r), lineair(g) en lineair(b)

def contrast(a, b):
    # maak af: lichtste en donkerste helderheid, dan de verhouding

def haalt_aa(tekst, achtergrond, groot=False):
    # maak af: geef True als het contrast minstens 4,5 is (3 bij grote tekst)
```

`int(kleur[1:3], 16)` leest twee tekens van een kleurcode als hexadecimaal getal.

**a.** (schrijven) Maak de drie functies af.

**b.** (traceren) Test met `contrast("#767676", "#FFFFFF")` en `contrast("#000000", "#FFFFFF")`. Wat horen er uit te komen? (Zie opdracht 2.)

**c.** (schrijven) Schrijf een lus die de grijzen `#000000` tot en met `#FFFFFF` af loopt (R = G = B van 0 tot en met 255) en het lichtste grijs print dat nog 4,5 : 1 op wit haalt.

## Opdracht 5: de wet (huiswerk havo, extra vwo)

Lees dit fragment.

> Overheidsorganisaties in Nederland moeten hun websites en mobiele apps toegankelijk maken. Dat staat in het Besluit digitale toegankelijkheid overheid (eerst het Tijdelijk besluit, Staatsblad 2018, 141). Het besluit verwijst naar een Europese norm, EN 301 549, die voor het web op de WCAG leunt. Nieuwe websites vanaf 23 september 2018 moesten voor 23 september 2019 voldoen, bestaande websites voor 23 september 2020 en mobiele apps voor 23 juni 2021.

**a.** Voor wie geldt dit besluit? Voor jouw favoriete webwinkel ook?

...............................................................................................

**b.** Zoek op rijksoverheid.nl of digitoegankelijk.nl: welke (EU-)regel geldt sinds 28 juni 2025 voor onder andere webwinkels? Noteer de naam en waar je het las.

...............................................................................................

**c.** Waarom schrijft de wet een getal als 4,5 : 1 voor in plaats van "goed leesbaar"?

...............................................................................................

**d.** Zoek de website van je school of gemeente op. Kijk naar het contrast van één stuk tekst met een kleurkiezer of de contrastmeter van je browser. Haalt het 4,5 : 1?

...............................................................................................

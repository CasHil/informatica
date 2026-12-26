# Werkblad O1.4: Toegankelijk ontwerpen voor iedereen

Naam: ............................................  Klas: ..............

**Dit leer je.** Je maakt een scherm bruikbaar voor veel meer mensen, ook als iemand iets niet goed kan.

> **De regels van vandaag.** Zeg nooit alleen met kleur wat iets betekent. Gewone tekst heeft een contrast van minstens **4,5 : 1**, grote tekst (vanaf ongeveer 24 px) minstens **3 : 1**. Beperkingen horen bij vier groepen: **zien**, **horen**, **bewegen** en **denken**.

## Opdracht 1: groep en aanpassing

Vul de tabel in. Schrijf bij elk geval één groep en één aanpassing.

| geval | groep | aanpassing |
| --- | --- | --- |
| 1. Een video met spraak, zonder ondertitels | | |
| 2. Een knop van 14 px in de hoek van het scherm | | |
| 3. Een grafiek met drie lijnen die alleen in kleur verschillen | | |

## Opdracht 2: haalt het de grens? (havo)

**a.** Omcirkel in elke rij ja of nee.

| rij | tekst op achtergrond | verhouding | gewone tekst (4,5 : 1) | grote tekst (3 : 1) |
| --- | --- | --- | --- | --- |
| 1 | zwart op wit | 21,0 : 1 | ja / nee | ja / nee |
| 2 | #767676 op wit | 4,54 : 1 | ja / nee | ja / nee |
| 3 | #777777 op wit | 4,48 : 1 | ja / nee | ja / nee |
| 4 | #888888 op wit | 3,54 : 1 | ja / nee | ja / nee |
| 5 | donkergroen #3F6A4B op crème #F5EFE0 | 5,42 : 1 | ja / nee | ja / nee |
| 6 | zonnebloemgeel #F2B705 op wit | 1,82 : 1 | ja / nee | ja / nee |

**b.** Welke rij haalt de grens voor gewone tekst net niet? Op het oog lijkt hij op rij 2. Hoe weet je het toch?

...............................................................................................

**c.** De letters van rij 6 moeten geel blijven. Wat verander je, zodat de tekst de grens haalt?

...............................................................................................

## Opdracht 3: zelf uitrekenen (vwo)

> **Zo reken je de contrastverhouding uit.** Een kleur heeft drie kanalen R, G en B van 0 tot en met 255. Bij een grijs zijn ze gelijk, en dan is L gelijk aan de uitkomst van stap 2. Wit heeft L = 1.
>
> 1. Deel het kanaal door 255. Noem dat x.
> 2. Is x hoogstens 0,04045, reken dan x / 12,92. Anders: ((x + 0,055) / 1,055) tot de macht 2,4.
> 3. De helderheid is L = 0,2126 · R + 0,7152 · G + 0,0722 · B, met de uitkomsten van stap 2.
> 4. De verhouding is (L van de lichtste + 0,05) / (L van de donkerste + 0,05).

**a.** Reken de verhouding uit van #777777 (119 per kanaal) op wit. Vul de tabel in.

| stap | uitkomst |
| --- | --- |
| x = 119 / 255 | |
| (x + 0,055) / 1,055 | |
| L = dat getal tot de macht 2,4 | |
| verhouding = 1,05 / (L + 0,05) | |

**b.** Reken hetzelfde uit voor #767676 (118 per kanaal). Welke van de twee haalt 4,5 : 1?

...............................................................................................

**c.** Waarom kun je een grijs dat net 4,5 : 1 haalt, niet op het oog kiezen?

...............................................................................................

## Opdracht 4: een aanmeldscherm verbeteren

Het aanmeldscherm van een schoolapp heeft vijf problemen:

1. Het veld "Gebruikersnaam" heeft voorbeeldtekst in lichtgrijs (#BBBBBB) op wit.
2. Bij een verkeerd wachtwoord wordt het veld rood. Verder gebeurt er niets.
3. De knop "Inloggen" is 14 px hoog en staat in de hoek.
4. De uitleg is een video zonder ondertitels.
5. Een kaartje laat met een groene of rode cirkel zien of je bent aangemeld.

Probleem 1 staat al als voorbeeld in de tabel. Vul de tabel in voor minstens twee andere problemen (vwo: drie andere). In de laatste kolom schrijf je wie de aanpassing ook helpt, bijvoorbeeld iemand die in de zon zit of haast heeft.

| nr | groep | aanpassing | wie helpt het ook? |
| --- | --- | --- | --- |
| 1 | zien | tekst donkerder, tot minstens 4,5 : 1 | wie in de zon kijkt |
| | | | |
| | | | |
| | | | |
| | | | |

## Opdracht 5: contrast in Python (vwo)

Je zet de berekening van opdracht 3 om in Python. `int(kleur[1:3], 16)` leest twee tekens van een kleurcode als hexadecimaal getal.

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
    pass

def haalt_aa(tekst, achtergrond, groot=False):
    # maak af: geef True als het contrast minstens 4,5 is (3 bij grote tekst)
    pass
```

**a.** Voorspel eerst wat `int("#767676"[1:3], 16)` en `lineair(255)` teruggeven. Voer daarna de bovenste functie uit en vergelijk met je voorspelling.

**b.** Maak de drie functies `helderheid`, `contrast` en `haalt_aa` af. Test je code met `contrast("#767676", "#FFFFFF")` en `contrast("#000000", "#FFFFFF")`, en controleer met opdracht 2.

**c.** Schrijf een lus die alle grijzen van `#000000` tot en met `#FFFFFF` afloopt (R = G = B van 0 tot en met 255). Print het lichtste grijs dat op wit nog 4,5 : 1 haalt.

## Opdracht 6: wat zegt de wet?

Lees dit fragment.

> Overheidsorganisaties in Nederland moeten hun websites en mobiele apps toegankelijk maken. Dat staat in het Besluit digitale toegankelijkheid overheid (eerst het Tijdelijk besluit, Staatsblad 2018, 141). Het besluit verwijst naar een Europese norm, EN 301 549, die voor het web gebruikmaakt van de WCAG (internationale regels voor toegankelijke websites). Nieuwe websites vanaf 23 september 2018 moesten voor 23 september 2019 voldoen, bestaande websites voor 23 september 2020 en mobiele apps voor 23 juni 2021.

**a.** Voor wie geldt dit besluit? Geldt het ook voor je favoriete webwinkel?

...............................................................................................

**b.** Zoek op rijksoverheid.nl of digitoegankelijk.nl welke Europese regel sinds 28 juni 2025 onder andere voor webwinkels geldt.

Naam van de regel: .............................................

Gelezen op: .....................................................

**c.** Waarom staat er in de regels een getal als 4,5 : 1, en niet gewoon "goed leesbaar"?

...............................................................................................

**d.** Kies een stuk tekst op de website van je school of gemeente. Klik op een computer in Chrome of Edge met rechts op de tekst en kies Inspecteren. Klik bij `color` op het gekleurde vierkantje. Daar staat de contrastverhouding (Contrast ratio). Haalt die 4,5 : 1?

...............................................................................................

## Opdracht 7: kan helpen ook hinderen? (extra)

**a.** Bestaat er een aanpassing die de ene gebruiker helpt en een andere in de weg zit? Geef een voorbeeld.

...............................................................................................

**b.** Hoe ontwerp je het zo dat allebei tevreden zijn?

...............................................................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Vraag bij elk geval: wat kan iemand hier niet waarnemen of niet doen?
- **Opdracht 2, hint 1.** Vergelijk het getal in de rij met de grens boven de kolom.
- **Opdracht 2, hint 2.** Bij c: contrast gaat over twee kleuren. Kijk in de tabel welke twee.
- **Opdracht 3, hint 1.** Volg de stappen uit het kader van boven naar beneden. Rond pas aan het eind af.
- **Opdracht 3, hint 2.** Bij c: vergelijk je twee uitkomsten en de twee getallen waarmee je begon.
- **Opdracht 4, hint 1.** Vraag bij elk probleem: wie merkt hier niets van wat het scherm wil zeggen?
- **Opdracht 4, hint 2.** Kijk naar de voorbeeldrij in de tabel en doe het zo voor probleem 2.
- **Opdracht 5, hint 1.** Kijk in opdracht 3 welke stap elke functie doet.
- **Opdracht 5, hint 2.** Begin met `helderheid`: roep `lineair` drie keer aan en gebruik de drie gewichten.
- **Opdracht 6, hint 1.** Onderstreep in het fragment welke organisaties genoemd worden.
- **Opdracht 6, hint 2.** Bij c: stel dat twee mensen het oneens zijn over "goed leesbaar". Hoe beslis je dat?
- **Opdracht 7, hint 1.** Ga de aanpassingen van vandaag langs. Stel je bij elke een heel andere gebruiker of plek voor.

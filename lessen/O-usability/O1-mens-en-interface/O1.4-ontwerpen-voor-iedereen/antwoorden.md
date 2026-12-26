# Antwoorden O1.4: Toegankelijk ontwerpen voor iedereen

Alle getallen zijn nagerekend met de Python-code van opdracht 5.

## Opdracht 1

| geval | groep | aanpassing (voorbeelden) |
| --- | --- | --- |
| 1 | horen | ondertitels, of een tekstversie |
| 2 | bewegen | een grotere knop (minstens 24 px) op een plek die makkelijk te raken is |
| 3 | zien | een andere lijnvorm (gestippeld, doorgetrokken), of een label bij elke lijn |

Veelgemaakte fout: "horen" of "denken" bij geval 3. Het gaat om een grafiek die je moet zien. Ook "denken" bij geval 2 is fout: het gaat om raken.

## Opdracht 2 (havo)

**a.**

| rij | gewone tekst | grote tekst |
| --- | --- | --- |
| 1 | ja | ja |
| 2 | ja | ja |
| 3 | nee | ja |
| 4 | nee | ja |
| 5 | ja | ja |
| 6 | nee | nee |

Veelgemaakte fout: "rij 4 haalt het", omdat 3,54 groter is dan 3. Gewone tekst moet 4,5 halen; alleen grote tekst mag 3.

**b.** Rij 3 (4,48 : 1). Die ziet er bijna hetzelfde uit als rij 2 (4,54 : 1), maar haalt de grens voor gewone tekst net niet. Ook rij 2 is lastig: op de crème achtergrond van de slides (#FBF7EC) haalt #767676 maar 4,24 : 1.

**c.** Verander de achtergrond, bijvoorbeeld naar donkergroen: geel op #1E3A2B heeft 6,81 : 1 en haalt de grens ruim.

## Opdracht 3 (vwo)

**a.**

| stap | uitkomst |
| --- | --- |
| x = 119 / 255 | 0,4667 |
| (x + 0,055) / 1,055 | 0,4945 |
| L = dat getal tot de macht 2,4 | 0,1845 |
| verhouding = 1,05 / (L + 0,05) | 4,48 : 1 |

**b.** #767676: x = 118 / 255 = 0,4627; (x + 0,055) / 1,055 = 0,4908; L = 0,1812; verhouding = 1,05 / 0,2312 = 4,54 : 1. Alleen #767676 haalt 4,5 : 1.

**c.** De grens ligt tussen twee grijzen die je op het oog niet uit elkaar houdt: 118 en 119 van de 255. Een getal is dan eerlijker dan je gevoel.

## Opdracht 4

Andere antwoorden zijn goed als de groep klopt en de aanpassing het probleem echt oplost.

| nr | groep | aanpassing | wie helpt het ook? |
| --- | --- | --- | --- |
| 1 | zien | De hint donkerder maken, tot minstens 4,5 : 1 (bijvoorbeeld #595959, 7,0 : 1), of een vast label boven het veld | Wie in de zon kijkt, of zonder bril |
| 2 | zien (en denken) | Tekst bij het veld ("Wachtwoord klopt niet. Probeer het opnieuw.") met een symbool, naast het rode randje | Iedereen die haast heeft en niet snapt wat er mis is |
| 3 | bewegen | Een grotere knop, minstens 24 px en liefst 44 px, niet in de hoek | Wie met één hand tikt, of in de trein |
| 4 | horen | Ondertitels en een tekstversie | Wie het geluid niet aan kan zetten |
| 5 | zien | "Aangemeld" of "Niet aangemeld" in woorden naast de cirkel, of een andere vorm | Wie op een grijs scherm kijkt, of een zwart-witprint leest |

Veelgemaakte fout: een aanpassing die alleen de kleur verandert, zoals een feller rood. Het verschil moet ook zonder kleur te zien zijn.

## Opdracht 5 (vwo)

**a.** `int("#767676"[1:3], 16)` geeft `118` (hetzelfde getal als bij opdracht 3b), en `lineair(255)` geeft `1.0`.

**b.**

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
    return 0.2126 * lineair(r) + 0.7152 * lineair(g) + 0.0722 * lineair(b)

def contrast(a, b):
    lichtst = max(helderheid(a), helderheid(b))
    donkerst = min(helderheid(a), helderheid(b))
    return (lichtst + 0.05) / (donkerst + 0.05)

def haalt_aa(tekst, achtergrond, groot=False):
    grens = 3 if groot else 4.5
    return contrast(tekst, achtergrond) >= grens
```

Uitvoer: `contrast("#767676", "#FFFFFF")` geeft ongeveer `4.54`, `contrast("#000000", "#FFFFFF")` geeft `21.0`.

**c.**

```python
beste = None
for v in range(256):
    kleur = "#%02X%02X%02X" % (v, v, v)
    if haalt_aa(kleur, "#FFFFFF"):
        beste = kleur   # de lus gaat van donker naar licht, dus de laatste is de lichtste
print(beste)
```

Uitvoer: `#767676`.

Veelgemaakte fout: het `#` meenemen, bijvoorbeeld `int(kleur[0:2], 16)`. Dan geeft `int("#7", 16)` een fout: `ValueError: invalid literal for int() with base 16: '#7'`.

## Opdracht 6

**a.** Voor overheidsorganisaties, zoals gemeenten en ministeries. Niet voor een gewone webwinkel. Scholen vallen er in principe niet onder, behalve voor belangrijke online diensten zoals digitaal aanmelden; voor onderwijs geldt daarnaast de Wgbh/cz. Bron: Besluit digitale toegankelijkheid overheid (BWBR0040936) en digitoegankelijk.nl.

**b.** De Europese richtlijn toegankelijkheidsvoorschriften voor producten en diensten, Richtlijn (EU) 2019/882 (in het Engels: European Accessibility Act). Nederland heeft die ingevoerd met de Implementatiewet toegankelijkheidsvoorschriften producten en diensten (Staatsblad 2024, 87), die sinds 28 juni 2025 geldt. De leerling schrijft ook op waar die het las.

**c.** Een getal kun je controleren. "Goed leesbaar" is een mening; met 4,5 : 1 komt iedereen op hetzelfde uit.

**d.** Eigen antwoord, met de gemeten verhouding erbij.

## Opdracht 7 (extra)

**a.** Bijvoorbeeld: ondertitels bedekken een stuk van het beeld. Grote knoppen nemen ruimte in, dus je moet vaker scrollen. Een geluid bij een fout stoort anderen in een stil lokaal.

**b.** Laat de gebruiker kiezen: ondertitels aan of uit, geluid aan of uit, grotere tekst als instelling.

## Exit-ticket

1. Doel 1. Werken de M-kegeltjes niet, dan geven rood en groen bij het L-kegeltje hetzelfde signaal. Het verschil tussen L en M, dat de hersenen vergelijken, ontbreekt. Een antwoord met "kegeltjes" en "vergelijken" is goed. Veelgemaakte antwoorden: "die ziet geen kleur" en "die ogen zijn kapot".
2. Doel 2. Voor gewone tekst niet, die moet 4,5 : 1 halen. Voor grote tekst wel, die mag 3 : 1. Veelgemaakt antwoord: "ja, 4,2 is groter dan 3", zonder te letten op gewone of grote tekst.
3. Doel 3. Bijvoorbeeld een grotere knop: die helpt ook wie in de trein staat of een arm in het gips heeft. Veelgemaakte fout: een aanpassing zonder te zeggen wie er nog meer iets aan heeft.

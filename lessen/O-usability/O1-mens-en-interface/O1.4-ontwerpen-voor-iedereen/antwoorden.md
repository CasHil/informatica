# Antwoorden O1.4: Ontwerpen voor iedereen

Alle getallen zijn nagerekend met de Python-code van opdracht 4.

## Opdracht 1

(T1) Per geval de groep en een aanpassing.

| Geval | Groep | Aanpassing (voorbeelden) |
| --- | --- | --- |
| 1 | horen | ondertitels; een tekstversie |
| 2 | bewegen | een grotere knop (minstens 24 px), op een plek die makkelijk te raken is |
| 3 | zien | een andere lijnvorm (gestippeld, doorgetrokken), een label bij elke lijn |

Veelgemaakte fout: bij geval 3 "horen" of "denken". De grafiek is een visuele boodschap; wie het niet kan zien, heeft de aanpassing nodig. Bij geval 2 mag ook "denken" niet; het gaat om raken.

## Opdracht 2a

(T1) Per rij ja of nee.

| | Gewone tekst | Grote tekst |
| --- | --- | --- |
| a | ja | ja |
| b | ja | ja |
| c | nee | ja |
| d | nee | ja |
| e | ja | ja |
| f | nee | nee |

**Verraderlijkst:** (T2) c (4,48 : 1). Het ziet er bijna hetzelfde uit als b (4,54 : 1), maar het haalt de grens voor gewone tekst net niet. Ook b is lastig: op de crèmeachtergrond van het deck (#FBF7EC) haalt #767676 maar 4,24 : 1.

**Rij f:** (T2) de tekst donkerder maken, of de achtergrond veranderen. Geel op donkergroen heeft 6,81 : 1 en haalt het ruim.

Veelgemaakte fout: "d haalt het" omdat het getal groter dan 3 is. Gewone tekst vraagt 4,5; alleen grote tekst vraagt 3.

## Opdracht 2b

**a.** (T1) #777777 op wit:

| stap | uitkomst |
| --- | --- |
| x = 119 / 255 | 0,4667 |
| (x + 0,055) / 1,055 | 0,4945 |
| L = dat getal tot de macht 2,4 | 0,1845 |
| verhouding = 1,05 / (L + 0,05) | 4,48 : 1 |

**b.** (T1) #767676: x = 118 / 255 = 0,4627; (x + 0,055) / 1,055 = 0,4908; L = 0,1812; verhouding = 1,05 / 0,2312 = 4,54 : 1. Alleen #767676 haalt 4,5 : 1.

**c.** (I) De grens ligt tussen twee grijzen die je op het oog niet kunt onderscheiden (118 en 119 van 255). Een getal is dan eerlijker dan een gevoel.

## Opdracht 3

(T2) Per probleem de groep, de aanpassing en wie het ook helpt.

Een goede uitwerking per probleem (andere antwoorden zijn goed als de groep klopt en de aanpassing het probleem echt oplost):

| Nr | Groep | Aanpassing | Wie helpt het ook? |
| --- | --- | --- | --- |
| 1 | zien | Hint donkerder maken, minstens 4,5 : 1 (bijvoorbeeld #595959, 7,0 : 1), of een vast label boven het veld | Wie in de zon kijkt, of zonder bril |
| 2 | zien (en denken) | Tekst bij het veld ("Wachtwoord klopt niet. Probeer opnieuw.") met een symbool, naast het rode randje | Iedereen die haast heeft en niet snapt wat er mis is |
| 3 | bewegen | Een grotere knop, minstens 24 px, liefst 44 px, en niet in de hoek | Wie met één hand tikt, of in de trein |
| 4 | horen | Ondertitels en een tekstversie | Wie het geluid niet aan kan zetten |
| 5 | zien | "Aangemeld" of "Niet aangemeld" in woorden naast de cirkel, of een andere vorm | Wie op een grijs scherm kijkt, of een zwart-wit print leest |

Veelgemaakte fout: een aanpassing die alleen de kleur verandert (feller rood). Het verschil moet ook buiten de kleur staan.

## Opdracht 4

**a.** (T2)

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

**b.** (T1) `contrast("#767676", "#FFFFFF")` geeft ongeveer 4.54, `contrast("#000000", "#FFFFFF")` geeft 21.0.

**c.** (T2)

```python
beste = None
for v in range(256):
    kleur = "#%02X%02X%02X" % (v, v, v)
    if haalt_aa(kleur, "#FFFFFF"):
        beste = kleur   # de lus gaat van donker naar licht, dus de laatste is de lichtste
print(beste)
```

Uitvoer: `#767676`.

Veelgemaakte fout: `kleur[1:3]` vergeten, zodat `int("#7", 16)` een fout geeft (ValueError: invalid literal for int() with base 16). Wie het `#` meeneemt, krijgt ook een verschoven kleur.

## Opdracht 5

**a.** (T1) Voor overheidsorganisaties (gemeenten, ministeries en andere overheidsinstellingen), niet voor een gewone webwinkel. Scholen vallen in beginsel niet onder dit besluit, behalve voor essentiële online administratieve functies (zoals digitaal aanmelden); voor onderwijs geldt daarnaast wel de Wgbh/cz. Bron: Besluit digitale toegankelijkheid overheid (BWBR0040936) en Digitoegankelijk.nl.

**b.** (T1) De Europese richtlijn toegankelijkheidsvoorschriften voor producten en diensten, Richtlijn (EU) 2019/882 (in het Engels European Accessibility Act). In Nederland is die omgezet in de Implementatiewet toegankelijkheidsvoorschriften producten en diensten (Staatsblad 2024, 87; in werking sinds 28 juni 2025). De leerling noteert wat hij op rijksoverheid.nl of digitoegankelijk.nl las. Bron: Implementatiewet toegankelijkheidsvoorschriften producten en diensten (Stb. 2024, 87) en Richtlijn (EU) 2019/882.

**c.** (I) Een getal is te controleren. "Goed leesbaar" is een mening; met 4,5 : 1 kan iedereen hetzelfde vaststellen.

**d.** (T2) Eigen antwoord, met de gemeten verhouding erbij.

## Exit-ticket

1. (R) Doel 1. Bij iemand zonder werkende M-kegeltjes geven rood en groen bij het L-kegeltje hetzelfde signaal. Het verschil dat de hersenen vergelijken (L tegen M), ontbreekt. (Een antwoord met "kegeltjes" en "vergelijken" is goed.) Veelgemaakte antwoorden: "die ziet geen kleur" en "zijn ogen zijn kapot".
2. (T1) Doel 2. Voor gewone tekst niet, die moet 4,5 : 1 halen. Voor grote tekst wel, die mag 3 : 1. Veelgemaakt antwoord: "ja, 3,54 is groter dan 3" (zonder te kijken naar gewone of grote tekst).
3. (T1) Doel 3. Bijvoorbeeld: ondertitels, ze helpen ook wie in een stille of lawaaiige ruimte kijkt. Veelgemaakt antwoord: een aanpassing zonder te zeggen wie het ook helpt.

## Wat bij de controlemomenten hoort

| Moment | Goed | Toelichting |
| --- | --- | --- |
| 1 (slide 7) | B | Het verschil komt via tekst of vorm |
| 2 (slide 9) | A | 4,48 is net onder 4,5 |
| 3 (slide 12) | C | In een stille of lawaaiige ruimte hoor je niets |
| 4 (slide 14) | D | Donkerder tot minstens 4,5 : 1 |
| 5 (slide 15) | zie opdracht 1 | Groep klopt, aanpassing lost het probleem op |

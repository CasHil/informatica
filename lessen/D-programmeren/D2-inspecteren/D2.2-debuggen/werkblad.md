# Werkblad D2.2: Fouten zoeken

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Tussen haakjes staat wat je doet: traceren (de code naspelen of narekenen), uitleggen (in woorden zeggen wat er aan de hand is) of schrijven (zelf iets opschrijven of herstellen).

Een denkfout zoek je in vijf vaste stappen:

1. **Naspelen.** Laat de fout opnieuw gebeuren met een kleine invoer die je zelf kiest. Schrijf op wat je verwacht en wat je krijgt.
2. **Inperken.** Zet een print halverwege. Klopt hij, dan zit de fout eronder. Klopt hij niet, dan zit de fout erboven.
3. **Vermoeden.** Schrijf in één zin op wat er volgens jou mis is, met het woord "want".
4. **Herstellen.** Verander één ding. Haal je prints weg.
5. **Opnieuw testen.** Dezelfde invoer, en daarna een tweede invoer.

## Ontdekken: drie keer kapot

Dit programma werkt. Het print `Som: 21` en `Gemiddelde: 7.0`.

```python
cijfers = [7, 5, 9]
totaal = 0
for cijfer in cijfers:
    totaal = totaal + cijfer
print("Som:", totaal)
print("Gemiddelde:", totaal / len(cijfers))
```

In elke versie hieronder is één regel veranderd. De rest is gelijk.

| versie | regel | wat er nu staat |
| --- | --- | --- |
| 1 | 3 | `for cijfer in cijfers` |
| 2 | 6 | `print("Gemiddelde:", totaal / len(cijfres))` |
| 3 | 4 | `    totaal = cijfer` |

**a.** (traceren) Voorspel per versie wat er gebeurt. Voer niets uit.

| versie | komt `Som:` op het scherm? | komt er een foutmelding? | klopt de uitkomst? |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |
| 3 | | | |

**b.** (traceren) Wat print versie 3 precies? Spoor de lus in het klad.

**c.** (uitleggen) Bij welke versie begint de computer niet eens aan regel 1?

**d.** (uitleggen) Welke van de drie fouten vind je het gevaarlijkst? Schrijf op waarom.

## Opdracht 1: samen een denkfout zoeken

De eis: je koopt een paar artikelen, en het duurste artikel krijg je voor de helft van de prijs.

```python
def korting_prijs(prijzen):
    totaal = 0
    for prijs in prijzen:
        totaal = totaal + prijs
    duurste = prijzen[0]
    for prijs in prijzen:
        if prijs > duurste:
            duurste = prijs
    korting = duurste / 2
    return totaal - duurste

print(korting_prijs([10, 30, 20]))
```

Het programma print `30`. Er komt geen foutmelding.

**a.** (traceren) Naspelen. Reken met de hand uit wat het programma had moeten printen voor de prijzen 10, 30 en 20.

Verwacht: ........  Gekregen: `30`

**b.** (traceren) Inperken. Noor heeft drie prints gezet. Schrijf bij elke print wat je verwacht, en of de print klopt.

| print | laat zien | wat ik verwacht | klopt het? |
| --- | --- | --- | --- |
| `print(totaal)` na regel 4 | `60` | | |
| `print(duurste)` na regel 8 | `30` | | |
| `print(korting)` na regel 9 | `15.0` | | |

**c.** (uitleggen) Welke regels zijn nu bewezen goed? Op welke regel moet de fout dus zitten?

**d.** (uitleggen) Vermoeden. Schrijf één zin met "want".

**e.** (schrijven) Herstellen en opnieuw testen. Schrijf de verbeterde regel op. Reken daarna na wat het verbeterde programma print voor `[10, 30, 20]` en voor `[40, 10]`.

## Opdracht 2: welke soort fout? (havo)

**a.** (uitleggen) Schrijf bij elke situatie S (syntaxfout), U (uitvoeringsfout) of D (denkfout).

| | situatie | soort |
| --- | --- | --- |
| 1 | Je klikt op uitvoeren. Er draait geen enkele regel. Melding: `SyntaxError: '(' was never closed` | |
| 2 | Het programma vraagt drie getallen. Bij het tweede typ je `vijf`. Melding: `ValueError: invalid literal for int() with base 10: 'vijf'` | |
| 3 | Het programma rekent 21% btw bij een prijs van 100 euro. Het print `21`. Er komt geen melding | |
| 4 | Er draait geen enkele regel. Melding: `IndentationError: expected an indented block after 'if' statement on line 1` | |
| 5 | Het programma moet tellen van 1 tot en met 10. Het blijft eindeloos `1` printen. Er komt geen melding | |
| 6 | Het programma print drie namen en stopt dan. Melding: `IndexError: list index out of range` | |

**b.** (uitleggen) Bij welke situaties heb je de vijf stappen met prints nodig? Leg uit waarom juist bij die.

**c.** (traceren) Bij situatie 3: wat had het programma moeten printen?

## Opdracht 3: een foutmelding lezen (havo en vwo; e en f zijn huiswerk)

```python
def zoek_prijs(prijzen, product):
    return prijzen[product]

def toon_bon(prijzen, mandje):
    for product in mandje:
        print(product, zoek_prijs(prijzen, product))

prijzen = {"brood": 2.5, "kaas": 6.0}
toon_bon(prijzen, ["brood", "melk"])
```

Dit komt er op het scherm. (Onder sommige regels van de melding staan op je eigen scherm nog streepjes en dakjes. Die zijn hier weggelaten.)

```text
brood 2.5
Traceback (most recent call last):
  File "bon.py", line 9, in <module>
    toon_bon(prijzen, ["brood", "melk"])
  File "bon.py", line 6, in toon_bon
    print(product, zoek_prijs(prijzen, product))
  File "bon.py", line 2, in zoek_prijs
    return prijzen[product]
KeyError: 'melk'
```

**a.** (uitleggen) Welke soort fout is dit? Waaraan zie je dat het programma wel gestart is?

**b.** (uitleggen) Lees de laatste regel. Wat ging er mis, in gewone woorden?

**c.** (traceren) Op welke regel ging het programma stuk, en in welke functie?

**d.** (traceren) Welke regel riep die functie aan? En welke regel riep die functie weer aan?

**e.** (uitleggen) Is regel 2 een foute regel? Waar zit volgens jou de oorzaak?

**f.** (schrijven) Herstel het programma op één manier. Schrijf op wat je verandert.

## Opdracht 4: zelf een denkfout opsporen (vwo; havo a tot en met c als huiswerk)

Je hebt een computer nodig. De eis: het programma telt hoeveel cijfers voldoende zijn (5,5 of hoger) en print welk percentage dat is.

```python
def tel_voldoendes(cijfers):
    aantal = 0
    for cijfer in cijfers:
        if cijfer > 5.5:
            aantal = aantal + 1
        return aantal

def percentage(deel, geheel):
    return deel / geheel * 100

cijfers = [7, 4, 8, 6]
voldoendes = tel_voldoendes(cijfers)
print(voldoendes, "voldoendes")
print(percentage(voldoendes, len(cijfers)), "procent")
```

**a.** (traceren) Naspelen. Reken eerst met de hand uit wat het programma moet printen. Voer het daarna uit.

| | verwacht | gekregen |
| --- | --- | --- |
| eerste regel van de uitvoer | | |
| tweede regel van de uitvoer | | |

**b.** (traceren) Inperken. Houd een logboek bij. Elke regel van het logboek is één print.

| waar zet ik de print? | wat verwacht ik? | wat krijg ik? | wat weet ik nu? |
| --- | --- | --- | --- |
| | | | |
| | | | |
| | | | |

Tip voor de eerste regel van je logboek: de uitvoer zelf is al een print. Zit de fout in `tel_voldoendes` of in `percentage`?

**c.** (schrijven) Schrijf je vermoeden op met "want". Herstel de fout, haal je prints weg en test opnieuw met dezelfde cijfers.

**d.** (schrijven) (vwo) Test het herstelde programma met `cijfers = [5.5, 6, 3]`. Reken eerst uit wat je verwacht. Wat krijg je? Zoek en herstel de tweede fout.

**e.** (uitleggen) (vwo) Waarom liet de test met `[7, 4, 8, 6]` de tweede fout niet zien?

## Opdracht 5: drie fouten in één programma (vwo huiswerk, havo extra)

In dit programma zit van elke soort één fout. Het moet printen: `Gemiddeld: -3.5` en `Warmste: -1`.

```python
def gemiddelde(getallen):
    totaal = 0
    for getal in getallen
        totaal = totaal + getal
    return totaal / len(getal)

def warmste(getallen):
    hoogste = 0
    for getal in getallen:
        if getal > hoogste:
            hoogste = getal
    return hoogste

temperaturen = [-4, -1, -7, -2]
print("Gemiddeld:", gemiddelde(temperaturen))
print("Warmste:", warmste(temperaturen))
```

**a.** (schrijven) Typ het programma over en voer het uit. Herstel de fouten één voor één, in de volgorde waarin je ze tegenkomt. Vul de tabel in.

| nummer | soort fout | hoe merkte je hem? | regel | wat heb je veranderd? |
| --- | --- | --- | --- | --- |
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |

**b.** (uitleggen) Waarom kom je de drie soorten altijd in deze volgorde tegen?

**c.** (uitleggen) De derde fout zie je niet bij de lijst `[18, 21, 16, 25]`. Leg uit waarom niet.

## Opdracht 6: extra

Neem het werkende programma van Ontdekken. Verstop er één denkfout in: verander één teken of één getal, zo dat er geen foutmelding komt. Geef het aan je buur.

Je buur spoort de fout op met de vijf stappen en schrijft het logboek op. Hoeveel prints had je buur nodig?

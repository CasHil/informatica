# Werkblad D2.2: Debuggen: fouten in code vinden

Naam: ............................................  Klas: ..............

**Dit leer je.** Je zoekt stap voor stap waar een programma fout gaat.

Schrijf je antwoorden in de tabellen, en de rest in je schrift.

> **Zo zoek je een denkfout.**
>
> 1. **Naspelen.** Laat de fout opnieuw gebeuren met een kleine invoer die je zelf kiest. Schrijf op wat je verwacht en wat je krijgt.
> 2. **Inperken.** Zet een print halverwege. Klopt hij, dan zit de fout eronder. Klopt hij niet, dan zit de fout erboven.
> 3. **Vermoeden.** Schrijf in één zin op wat er volgens jou mis is, met het woord "want".
> 4. **Herstellen.** Verander één ding. Hielp het niet, zet het dan terug. Klopt het wel, haal dan je prints weg.
> 5. **Opnieuw testen.** Dezelfde invoer, en daarna een tweede invoer.

## Ontdekken: wanneer merk je de fout?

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

**a.** Voorspel per versie wat er gebeurt. Voer niets uit.

| versie | komt `Som:` op het scherm? | komt er een foutmelding? | klopt de uitkomst? |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |
| 3 | | | |

**b.** Wat print versie 3 precies? Spoor de lus in het klad.

**c.** Bij welke versie begint de computer niet eens aan regel 1?

**d.** Welke van de drie fouten vind je het gevaarlijkst? Leg uit waarom.

## Opdracht 1: zoek samen de denkfout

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

**a.** Naspelen. Reken met de hand uit wat het programma had moeten printen voor de prijzen 10, 30 en 20.

Verwacht: ........  Gekregen: `30`

**b.** Inperken. Noor heeft drie prints gezet. Vul eerst bij elke print in wat je verwacht. Daarna schrijft je docent op het bord wat de print laat zien. Klopt het?

| print | wat ik verwacht | laat zien | klopt het? |
| --- | --- | --- | --- |
| `print(totaal)` na de lus, vóór regel 5 | | | |
| `print(duurste)` na de lus, vóór regel 9 | | | |
| `print(korting)` na regel 9 | | | |

**c.** Welke regels streep je weg? Op welke regel zoek je dus verder?

**d.** Vermoeden. Schrijf op wat er mis is, in één zin met "want".

**e.** Herstellen. Schrijf de verbeterde regel op.

**f.** Opnieuw testen. Wat print het verbeterde programma voor `[10, 30, 20]`? En voor `[40, 10]`?

## Opdracht 2: welke soort fout is het? (havo)

**a.** Schrijf bij elke situatie S (syntaxfout), U (uitvoeringsfout) of D (denkfout).

| | situatie | soort |
| --- | --- | --- |
| 1 | Je klikt op uitvoeren. Er draait geen enkele regel. Melding: `SyntaxError: '(' was never closed` | |
| 2 | Het programma vraagt drie getallen. Bij het tweede typ je `vijf`. Melding: `ValueError: invalid literal for int() with base 10: 'vijf'` | |
| 3 | Het programma moet de prijs inclusief 21% btw uitrekenen. Bij een prijs van 100 euro print het `21`. Er komt geen melding | |
| 4 | Er draait geen enkele regel. Melding: `IndentationError: expected an indented block after 'if' statement on line 1` | |
| 5 | Het programma moet tellen van 1 tot en met 10. Het blijft eindeloos `1` printen. Er komt geen melding | |
| 6 | Het programma print drie namen en stopt dan. Melding: `IndexError: list index out of range` | |

**b.** Bij welke situaties heb je de vijf stappen met prints nodig? Leg uit waarom juist bij die.

**c.** Wat had het programma bij situatie 3 moeten printen?

## Opdracht 3: lees de foutmelding

```python
def zoek_prijs(prijzen, product):
    return prijzen[product]

def toon_bon(prijzen, mandje):
    for product in mandje:
        print(product, zoek_prijs(prijzen, product))

prijzen = {"brood": 2.5, "kaas": 6.0}
toon_bon(prijzen, ["brood", "melk"])
```

Dit komt er op het scherm. Op je eigen scherm staan onder sommige regels nog streepjes en dakjes; die zijn hier weggelaten.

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

**a.** Welke soort fout is dit? Waaraan zie je dat het programma wel gestart is?

**b.** Lees de laatste regel. Wat ging er mis, in gewone woorden?

**c.** Op welke regel ging het programma stuk, en in welke functie?

**d.** Welke regel riep die functie aan? En welke regel riep die functie weer aan?

**e.** Is regel 2 een foute regel? Waar zit volgens jou de oorzaak?

**f.** Herstel het programma. Schrijf op wat je verandert.

## Opdracht 4: zoek zelf een denkfout

Hiervoor heb je een computer nodig. Je docent zet het bestand `voldoendes.py` voor je klaar. Heb je het niet, bijvoorbeeld thuis? Typ de code hieronder dan precies zo over in een nieuw bestand met die naam. De eis: het programma telt hoeveel cijfers voldoende zijn (5,5 of hoger) en print welk percentage dat is.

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

**a.** Naspelen. Reken eerst met de hand uit wat het programma moet printen. Voer het daarna uit en vul de tabel in.

| | verwacht | gekregen |
| --- | --- | --- |
| eerste regel van de uitvoer | | |
| tweede regel van de uitvoer | | |

**b.** Inperken. Zet prints en houd een logboek bij: elke rij van de tabel is één print.

| waar zet ik de print? | wat verwacht ik? | wat krijg ik? | wat weet ik nu? |
| --- | --- | --- | --- |
| | | | |
| | | | |
| | | | |

Tip: de uitvoer zelf is al een print. Zit de fout in `tel_voldoendes` of in `percentage`?

**c.** Vermoeden. Schrijf op wat er mis is, in één zin met "want".

**d.** Herstel de fout en haal je prints weg. Wat print het programma nu met dezelfde cijfers?

**e.** (vwo) Test het herstelde programma met `cijfers = [5.5, 6, 3]`. Wat verwacht je, en wat krijg je?

**f.** (vwo) Er zit nog een fout in. Herstel hem. Welke regel verander je?

**g.** (vwo) Waarom liet de test met `[7, 4, 8, 6]` de tweede fout niet zien?

## Opdracht 5: herstel drie fouten (vwo)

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

**a.** Typ het programma over en voer het uit. Herstel de fouten één voor één, in de volgorde waarin je ze tegenkomt. Vul de tabel in.

| nummer | soort fout | hoe merkte je hem? | regel | wat heb je veranderd? |
| --- | --- | --- | --- | --- |
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |

**b.** Waarom kwam je de fouten in dit programma in deze volgorde tegen?

**c.** De derde fout zie je niet bij de lijst `[18, 21, 16, 25]`. Leg uit waarom niet.

## Opdracht 6: verstop een fout voor je buur (extra)

Neem het werkende programma van Ontdekken. Verander één teken of één getal, zo dat er een denkfout in zit maar geen foutmelding komt. Geef het aan je buur.

Je buur zoekt de fout met de vijf stappen en houdt een logboek bij. Hoeveel prints had je buur nodig?

Kun je ook een fout verstoppen die je bij `[7, 5, 9]` niet ziet? Je mag nu ook een heel stuk van een regel veranderen. Met welke lijst zie je hem wel?

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Ontdekken, hint 1.** Vergelijk elke nieuwe regel teken voor teken met het werkende programma.
- **Ontdekken, hint 2.** Vraag je per versie af: snapt Python de regel wel? En bestaat elke naam?
- **Opdracht 1, hint 1.** Reken bij a alleen met de eis: tel alles op en haal de helft van het duurste eraf.
- **Opdracht 1, hint 2.** Kloppen alle drie de prints? Kijk dan naar de regel die nog niet is nagekeken.
- **Opdracht 2, hint 1.** Kijk eerst of er een regel heeft gedraaid. Kijk daarna of er een melding is.
- **Opdracht 3, hint 1.** Begin bij de onderste regel van de melding en lees naar boven.
- **Opdracht 3, hint 2.** Bij e: welke producten staan in `prijzen`, en welke in het mandje?
- **Opdracht 4, hint 1.** Hoe vaak draait de lus? Zet een `print` als eerste regel in de lus.
- **Opdracht 4, hint 2.** Komt je print minder vaak dan je verwacht? Kijk welke regels bij de lus horen.
- **Opdracht 4, hint 3.** Bij f: welk cijfer uit de lijst van e had mee moeten tellen? Spoor de lus alleen voor dat cijfer.
- **Opdracht 5, hint 1.** Voer het programma uit. Herstel alleen wat de melding noemt en voer het opnieuw uit.
- **Opdracht 5, hint 2.** Bij de derde fout: reken `warmste` na. Met welk getal begint `hoogste`?
- **Opdracht 6, hint 1.** Kies een regel die rekent. Welke kleine verandering geeft toch een getal?

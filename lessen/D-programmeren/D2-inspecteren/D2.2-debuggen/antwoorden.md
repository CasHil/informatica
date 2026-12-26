# Antwoorden D2.2: Debuggen: fouten in code vinden

Alle programma's zijn uitgevoerd met Python 3.11, 3.12 en 3.13. De foutmeldingen zijn die van deze versies. In de meldingen met meerdere blokken zijn de regels met streepjes en dakjes weggelaten: die verschillen per versie (zie het lesplan, Materiaal).

## Ontdekken

**a.** (T1)

| versie | komt `Som:` op het scherm? | komt er een foutmelding? | klopt de uitkomst? |
| --- | --- | --- | --- |
| 1 | nee | ja | er is geen uitkomst |
| 2 | ja, `Som: 21` | ja, daarna | de som klopt, het gemiddelde komt er niet |
| 3 | ja, `Som: 9` | nee | nee |

Wat er precies op het scherm komt:

Versie 1:

```text
  File "cijfers.py", line 3
    for cijfer in cijfers
                         ^
SyntaxError: expected ':'
```

Versie 2:

```text
Som: 21
Traceback (most recent call last):
  File "cijfers.py", line 6, in <module>
    print("Gemiddelde:", totaal / len(cijfres))
                                      ^^^^^^^
NameError: name 'cijfres' is not defined. Did you mean: 'cijfers'?
```

Versie 3:

```text
Som: 9
Gemiddelde: 3.0
```

**b.** (T1) `Som: 9` en `Gemiddelde: 3.0`. `totaal` wordt elke ronde overschreven: 7, dan 5, dan 9. Na de lus zit het laatste cijfer erin. 9 gedeeld door 3 is 3.0.

**c.** (T1) Versie 1. Python leest eerst het hele programma. Klopt één regel niet, dan wordt er niets uitgevoerd.

**d.** (I) Eigen antwoord met een reden. Het antwoord waar de les naartoe werkt: versie 3. Bij 1 en 2 zegt Python dat er iets mis is en op welke regel. Bij 3 krijg je een antwoord dat er gewoon uitziet. Je merkt het alleen als je zelf weet wat eruit moet komen.

## Opdracht 1

**a.** (T1) 10 + 30 + 20 = 60. Het duurste artikel is 30, de helft daarvan is 15. Verwacht: 60 − 15 = `45.0`. Gekregen: `30`.

**b.** (T1)

| print | wat ik verwacht | laat zien | klopt het? |
| --- | --- | --- | --- |
| `print(totaal)` na de lus, vóór regel 5 | 60 | `60` | ja |
| `print(duurste)` na de lus, vóór regel 9 | 30 | `30` | ja |
| `print(korting)` na regel 9 | 15.0 | `15.0` | ja |

**c.** (T1) Regel 1 tot en met 9: bij deze invoer kloppen ze. Alleen regel 10 is over: daar zit de fout.

**d.** (T1) Bijvoorbeeld: "Regel 10 trekt de hele prijs van het duurste artikel af, want er staat `duurste` waar `korting` moet staan. Daardoor is het duurste artikel gratis."

**e.** (T1) `    return totaal - korting`

**f.** (T1) Voor `[10, 30, 20]` print het programma nu `45.0`. Voor `[40, 10]`: totaal 50, het duurste is 40, de korting 20, dus `30.0`.

Veelgemaakte fouten:

- Bij a de verwachte uitkomst overnemen van het programma (30). Verwacht reken je zelf uit, uit de eis.
- Regel 9 aanwijzen: dat is de regel waar het woord korting staat, maar de print erna klopte.
- `korting` herstellen door regel 9 te veranderen in `korting = duurste`. Dan klopt de naam niet meer en blijft de uitkomst fout.

## Opdracht 2

**a.** (T1)

| | soort | waarom |
| --- | --- | --- |
| 1 | S | geen regel draait; Python begrijpt het programma niet |
| 2 | U | het programma was gestart en stopt onderweg met een melding |
| 3 | D | geen melding, verkeerde uitkomst |
| 4 | S | een fout in het inspringen is ook een syntaxfout: geen regel draait |
| 5 | D | geen melding; het programma doet wat er staat, en dat is niet wat de schrijver bedoelde |
| 6 | U | drie namen zijn al geprint, daarna stopt het met een melding |

**b.** (T2) Bij 3 en 5. Daar is geen melding die een regelnummer geeft: je moet zelf zoeken waar het misgaat. Bij 1, 2, 4 en 6 begin je bij de melding.

**c.** (T1) `121` (of `121.0`): 100 plus 21% van 100.

## Opdracht 3

**a.** (T1) Een uitvoeringsfout. Er staat `brood 2.5` boven de melding: de eerste ronde van de lus is gewoon uitgevoerd.

**b.** (T1) De sleutel `'melk'` staat niet in de dictionary. Er is geen prijs voor melk.

**c.** (T1) Op regel 2, in de functie `zoek_prijs` (het onderste blok).

**d.** (T1) Regel 6, in `toon_bon`. Die functie is aangeroepen op regel 9, in het hoofdprogramma (`<module>`).

**e.** (T2) Nee, regel 2 is een goede regel: hij zoekt een prijs op. De oorzaak zit in de gegevens van regel 8 en 9: in het mandje zit een product waar geen prijs voor is. Wie zegt dat `zoek_prijs` eerst had moeten controleren of het product bestaat, heeft ook een punt.

**f.** (T2) Twee goede manieren:

- De prijs toevoegen: `prijzen = {"brood": 2.5, "kaas": 6.0, "melk": 1.2}`.
- Eerst vragen of de sleutel bestaat (D1.16), bijvoorbeeld in `toon_bon`:

  ```python
  for product in mandje:
      if product in prijzen:
          print(product, zoek_prijs(prijzen, product))
      else:
          print(product, "heeft geen prijs")
  ```

## Opdracht 4

**a.** (T1) Van de cijfers 7, 4, 8 en 6 zijn er drie voldoende. Drie van de vier is 75 procent.

| | verwacht | gekregen |
| --- | --- | --- |
| eerste regel | `3 voldoendes` | `1 voldoendes` |
| tweede regel | `75.0 procent` | `25.0 procent` |

**b.** (T2) Voorbeeld van een logboek:

| waar zet ik de print? | wat verwacht ik? | wat krijg ik? | wat weet ik nu? |
| --- | --- | --- | --- |
| de uitvoer zelf: `print(voldoendes, ...)` | 3 | 1 | `tel_voldoendes` geeft al het verkeerde getal. 1 van de 4 is wel 25 procent: `percentage` is goed |
| `print(cijfer, aantal)` als eerste regel in de lus | vier regels: `7 0`, `4 1`, `8 1`, `6 2` | één regel: `7 0` | de lus doet maar één ronde |

**c.** (T2) Bijvoorbeeld: "De functie stopt na het eerste cijfer, want `return` staat ingesprongen in de lus."

**d.** (T2) Zet `return aantal` één stap terug, gelijk met `for`:

```python
def tel_voldoendes(cijfers):
    aantal = 0
    for cijfer in cijfers:
        if cijfer > 5.5:
            aantal = aantal + 1
    return aantal
```

Met `[7, 4, 8, 6]` print het programma nu `3 voldoendes` en `75.0 procent`.

**e.** (I) Verwacht: een 5,5 is voldoende, dus `2 voldoendes` en `66.66666666666666 procent`. Gekregen: `1 voldoendes` en `33.33333333333333 procent`.

**f.** (I) Regel 4: `cijfer > 5.5` moet `cijfer >= 5.5` zijn. Daarna: `2 voldoendes` en `66.66666666666666 procent`.

**g.** (I) In `[7, 4, 8, 6]` zit geen 5,5. Voor alle andere cijfers geven `>` en `>=` hetzelfde antwoord. De fout zit precies op de grens, en die was niet getest. Volgende les (D2.3) gaat over het kiezen van zulke invoer.

Veelgemaakte fouten:

- Bij b meteen de code gaan lezen en niets printen. Het logboek is de opdracht.
- Bij d ook de `>` veranderen "omdat die er verdacht uitziet". Eén ding tegelijk: anders weet je niet welke verandering hielp.

## Opdracht 5

**a.** (T2)

| nummer | soort fout | hoe merkte je hem? | regel | wat heb je veranderd? |
| --- | --- | --- | --- | --- |
| 1 | syntaxfout | het programma start niet: `SyntaxError: expected ':'` | 3 | een dubbele punt achter `for getal in getallen` |
| 2 | uitvoeringsfout | het stopt bij de eerste print: `TypeError: object of type 'int' has no len()` | 5 | `len(getal)` wordt `len(getallen)` |
| 3 | denkfout | geen melding, maar `Warmste: 0` in plaats van `-1` | 8 | `hoogste = 0` wordt `hoogste = getallen[0]` |

De melding bij fout 2 heeft twee blokken: regel 15 (de aanroep) en regel 5 (waar het stukging).

**b.** (I) Een syntaxfout houdt altijd het hele programma tegen: de andere twee krijg je pas te zien als hij weg is. In dit programma stopt de uitvoeringsfout het al bij de eerste `print`, dus de verkeerde uitkomst van `warmste` zie je pas daarna.

**c.** (I) Bij positieve getallen is elk getal groter dan 0. Het eerste getal vervangt de 0 dus meteen, en de uitkomst klopt (25). Alleen als alle getallen negatief zijn, blijft de 0 staan.

## Opdracht 6

(I) Eigen werk. Goede verstopplekken: de startwaarde van `totaal`, het teken in `totaal + cijfer`, of het teken in `totaal / len(cijfers)`. Let bij het nabespreken op het logboek: is er bij elke print vooraf een verwachting opgeschreven?

Ja, een fout kan bij `[7, 5, 9]` onzichtbaar zijn. Verander `len(cijfers)` in `3`: het gemiddelde blijft `7.0`. Bij `[6, 8]` komt er `4.666666666666667` in plaats van `7.0`.

## Controlevragen op de slides

| Slide | Vraag | Antwoord |
| --- | --- | --- |
| 2 | Waar kijk je het eerst? | A: regel 3, een naam is verkeerd getypt |
| 8 | Welke soort fout? | B: uitvoeringsfout (`TypeError: '>=' not supported between instances of 'str' and 'int'`, op regel 2) |
| 10 | Op welke regel ging het stuk? | D: regel 4 |
| 12 | De print halverwege klopt | C: onder de print |
| 13 | Regel van de fout in `korting_prijs` | 10 |

Bij slide 11: het herstelde `eindcijfer` geeft `7.0` voor `[6, 4, 8]` en `8.0` voor `[8, 2, 6, 10]`.

## Exit-ticket

Het programma bij de melding op slide 15:

```python
def maak_namen(spelers):
    namen = []
    for speler in spelers:
        namen.append(speler["naam"])
    return namen

def toon_score(spelers):
    namen = maak_namen(spelers)
    print(namen[3])

spelers = [{"naam": "Sam"}, {"naam": "Noor"}, {"naam": "Daan"}]
toon_score(spelers)
```

1. (T1, doel 1) Een uitvoeringsfout. Het programma was gestart: de melding noemt de aanroepen die al bezig waren. Veelgemaakte fout: "syntaxfout, want er is een melding".
2. (T1, doel 2) Regel 9, in `toon_score` (het onderste blok). Regel 12 is de aanroep die erheen leidde. Veelgemaakte fout: "regel 12" (het eerste regelnummer van boven).
3. (T2, doel 3) Naspelen: de fout opnieuw maken met een kleine, vaste invoer waarvan je de uitkomst zelf kunt uitrekenen. Daarna inperken met een print halverwege. Veelgemaakte fouten: "de code doorlezen" of "iets veranderen en kijken of het werkt".

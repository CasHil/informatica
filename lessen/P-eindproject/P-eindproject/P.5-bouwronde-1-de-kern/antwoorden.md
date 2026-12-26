# Antwoorden P.5: Eindproject 5: de kern bouwen

De code is uitgevoerd met Python 3.13. Het voorbeeld is de aanwezigheidslijst voor Noor, trainer van een jeugdteam; M1 is het percentage aanwezig per speler tonen.

## Opdracht 1: drie vakjes

(I) Er is geen goed of fout; het antwoord is een gesprek. De dunste lijn is de kolom van één eis (bijvoorbeeld M1: scherm, logica en gegevens). Een groep die een rij koos (bijvoorbeeld alle gegevens) heeft na ronde 1 niets dat een gebruiker kan proberen. Vraag: "Wat kan Noor na ronde 1 proberen?" en laat de groep zelf bedenken of de keuze past.

## Opdracht 2: stand-up

(T1) Voorbeeld van drie goede zinnen:

1. "Vorige les heb ik `percentage()` afgemaakt en getest met twee spelers."
2. "Nu maak ik `toon_percentages()` voor het scherm."
3. "Ik loop vast op de proefgegevens: Yara heeft de lijst nog niet gedeeld."

Niet goed: "Het ging goed", "ik werk aan het scherm" (geen vorige les, geen blokkade), "ik heb niks gedaan" (zegt niet wat er wel is en wat je tegenhoudt).

## Opdracht 3: de dunste lijn

(T2) Voorbeeld voor de aanwezigheidslijst, eis M1, acceptatiecriterium "Mila met 8 van 10 trainingen toont 80%":

| Onderdeel | Functie of onderdeel | Eigenaar | Voorlopige versie | Echt klaar als |
| --- | --- | --- | --- | --- |
| Scherm | `toon_percentages(spelers)` | Sam | print de naam en wat `percentage` teruggeeft | elke regel toont naam en percentage met `%` |
| Logica | `percentage(speler)` | Lotte | `return 0` | 8 van 10 geeft 80 en 5 van 10 geeft 50 |
| Gegevens | proefspelers in `gegevens.py` | Yara | een lijst met twee spelers | elke speler heeft naam, aanwezig en trainingen |
| Test | `tests.py` | Daan | geen | de twee `assert`-regels slagen |

Waar je op let: de dunste lijn is één eis, geen onderdeel; elke rij heeft één eigenaar; de voorlopige versie geeft iets terug van de soort die de functiekaart belooft (D1.19: een getal, geen `None`); het klaar-als is te controleren.

## Opdracht 4: het delen

(T1) In een terminal, na één keer `git clone <adres>`:

```
git pull
(werken)
git add .
git commit -m "Percentage per speler geeft 80 bij 8 van 10"
git push
```

- Weigert het delen (`! [rejected] main -> main (fetch first)`), dan was iemand je voor. Haal op met `git pull`, voer het programma uit, deel opnieuw. Raakten jullie niet hetzelfde bestand, dan lukt het zonder meer.
- Opent `git pull` een editor met een voorgestelde boodschap (een samenvoeging), dan sla je op en sluit je hem. Dat is geen fout.
- Een melding over een conflict betekent dat twee mensen dezelfde regels veranderden. Niet zelf oplossen; roep de docent.
- Foutmelding "divergent branches": op de computer staat `git config --global pull.rebase false` nog niet (zie lesplan, Materiaal).

## Opdracht 5: het geraamte

(T2) Het geraamte van de aanwezigheidslijst, vier bestanden. Uitvoer van `python3 hoofd.py`:

```
Mila 0%
Joep 0%
```

Het draait van begin tot eind; alleen `percentage` is nog voorlopig.

a. (T1) Voorspelling en uitvoer zijn gelijk: `Mila 0%` en `Joep 0%`. Een leerling die `80%` voorspelt, ziet de voorlopige versie over het hoofd.

b. (T1) Met `return 50` print `hoofd.py`:

```
Mila 50%
Joep 50%
```

Beide spelers krijgen 50, want de voorlopige versie kijkt niet naar de speler. Dat is wat een voorlopige versie is: het scherm draait al, de berekening volgt later.

c. (T2) Een eigen geraamte: elk onderdeel een bestand, `hoofd.py` draait zonder foutmelding en de voorlopige versies geven iets terug van de soort die de functiekaart belooft. De test uit opdracht 6 geeft dan:

```
Traceback (most recent call last):
  File "tests.py", line 4, in <module>
    assert logica.percentage(gegevens.spelers[0]) == 80
           ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
AssertionError
```

De laatste regel (`AssertionError`) is in elke versie van Python 3 gelijk; de regel met de pijltjes `^^^^` staat pas vanaf Python 3.11 in de melding.

Veelgemaakte fouten:

- `NameError: name 'logica' is not defined`: de `import logica` ontbreekt in het bestand waar je `logica.percentage` gebruikt. Elk bestand importeert wat het zelf gebruikt.
- `ModuleNotFoundError: No module named 'logica'`: het bestand staat niet in dezelfde map, of heet anders (let op `Logica.py`).
- `AttributeError: module 'logica' has no attribute 'percentage'`: de functie heet anders of staat in een ander bestand.
- Een voorlopige versie met `print` in plaats van `return`: `percentage` geeft dan `None`, en `str(None) + "%"` geeft `None%` op het scherm. Dit komt uit D1.11.

## Opdracht 6: de eigen functie echt maken

(T2) Voor `percentage` in het voorbeeld, na het echt maken:

```python
def percentage(speler):
    deel = speler["aanwezig"] / speler["trainingen"]
    return round(100 * deel)
```

| Test (invoer) | Verwacht | Gekregen | Klopt? |
| --- | --- | --- | --- |
| Mila: 8 van 10 | 80 | 80 | ja |
| Joep: 5 van 10 | 50 | 50 | ja |

Uitvoer van `python3 hoofd.py` (alle onderdelen echt):

```
Mila 80%
Joep 50%
```

Uitvoer van `python3 tests.py`:

```
Alle tests geslaagd
```

Goede boodschappen: "Percentage per speler geeft 80 bij 8 van 10", "Scherm toont naam en percentage". Niet goed: `update`, `fix`, `klaar`.

Niet in deze les: een speler zonder trainingen (0 van 0) geeft `ZeroDivisionError`. Dat is een randgeval voor P.6; wie het nu tegenkomt, schrijft het als bug op het bord.

## Opdracht 7: is de kern klaar?

(T1) Voorbeeld: criterium "Mila met 8 van 10 trainingen toont 80%". Daan voert `hoofd.py` uit, ziet `Mila 80%` en `Joep 50%`, en leest het criterium: het slaagt. Het bord: de taken van M1 staan in Klaar. Een groep die zelf controleert wat zij zelf bouwde, doet het niet goed; de controle is voor iemand anders.

**Waar je op let bij het afteken-punt:**

1. Het criterium slaagt op de gedeelde versie na ophalen. Slaagt het niet, dan zoekt de groep het zoekgebied en teken je niet af.
2. Elke leerling heeft minstens één commit met een boodschap die zegt wat er nu werkt. Een leerling zonder commit: terug naar het bord, welke taak had hij? Hij doet deze nu, de groep helpt.
3. De taken van ronde 1 staan in Klaar, of in Bezig met een reden.
4. De regelvraag: wijs een regel aan in een functie die een ander typte. Een goed antwoord noemt wat de regel doet in woorden ("hier deelt hij aanwezig door trainingen") en koppelt aan de functiekaart.

## Opdracht 8 (vwo)

**a.** (T2) Voor het voorbeeld: `hoofd.py` importeert `gegevens` en `scherm`; `scherm.py` importeert `logica`; `logica.py` en `gegevens.py` importeren niets; `tests.py` importeert `gegevens` en `logica`.

**b.** (T2) Ja: scherm roept logica aan, logica leest wat het krijgt, gegevens staan los. Het is dezelfde gedachte als bij de onderdelen van E1: elk onderdeel kent alleen het onderdeel onder zich.

**c.** (I) Python laat het toe (in het voorbeeld werkt het nog, omdat `logica.py` de functies van `scherm.py` niet gebruikt bij het inladen), maar de logica hangt dan af van het scherm. Je kunt `logica.py` niet testen of hergebruiken zonder het scherm; als je later een ander scherm maakt (bijvoorbeeld een webpagina), moet je ook de logica veranderen. En bij `from scherm import ...` in beide bestanden krijg je een foutmelding over een circulaire import. Elk antwoord dat "testen" of "ander scherm" noemt, is goed.

## Extra: groen, maar toch kapot?

(I) Ja. De tests van opdracht 6 roepen alleen `percentage` aan. Haal je in `scherm.py` `+ "%"` weg, of print je `s["aanwezig"]` in plaats van het percentage, dan slagen ze nog. De gebruiker ziet `Mila 80` of `Mila 8`. Controleren: iemand leest het scherm naast het criterium, zoals in opdracht 7.

## Exit-ticket

1. (T2) Doel 1. Eén eis (bijvoorbeeld M1), de onderdelen die hij raakt (scherm, logica, gegevens) en wat nog voorlopig is. Veelgemaakte fouten: "de logica" (een onderdeel) of "alle moet-eisen" (te breed).
2. (I) Doel 2. Nee. De kern is klaar als het criterium slaagt. De groep zoekt het zoekgebied: wat is nieuw sinds het laatst werkte? Zo nodig de vijf stappen van D2.2: naspelen, inperken, vermoeden, herstellen, opnieuw testen. Veelgemaakte fouten: "ja, want het werkt bij mij" (zelf gecontroleerd) en "nee, nog even mooier maken" (verwart af met mooi).
3. (T1) Doel 3. Drie zinnen: vorige les, nu, blokkade. Zie opdracht 2. Veelgemaakte fouten: "het gaat goed" (geen inhoud) en "ik werk aan het scherm" (geen vorige les, geen blokkade).
4. Wat snap je nog niet? Geen doel; noteer wat vaker voorkomt.

## Na de les

| Wat | Waar je het ziet | Wat je doet in P.6 |
| --- | --- | --- |
| Groep zonder kern | Afteken-punt niet gehaald | Eerst naar die groep, in de eerste minuten na de stand-up |
| Dunste lijn is een rij | Briefje, vraag 1 | Eén vraag: "Wat kan jullie gebruiker nu proberen?" |
| Een leerling zonder commit | Geschiedenis bij het afteken-punt | Bord bekijken: welke taak had hij? |
| Boodschappen als `update` | Geschiedenis | Eén voorbeeld voorlezen aan het begin van P.6 |
| Randgeval (0 trainingen) tegengekomen | Bord, bug-kaart | De ontdekking van P.6 begint hiermee |
| Leerling die in P.4 "weggooien" zei of geen terugdraaiing had | Briefje van P.4, geschiedenis | Eén keer terugdraaien in de eigen oefenmap, een minuut tijdens deel 2 |

## Materiaalcontrole

- Het geraamte van de aanwezigheidslijst (vier bestanden), de uitvoer met voorlopige en met echte `percentage`, en de test zijn uitgevoerd met Python 3.13.
- De delen-opdrachten (`clone`, `pull`, `push`) en de weigering met `rejected` zijn in een proefopstelling met twee computers en een gedeelde repository uitgevoerd; de melding hierboven komt daaruit. De knoppen en menu's verschillen per programma en staan hier niet.

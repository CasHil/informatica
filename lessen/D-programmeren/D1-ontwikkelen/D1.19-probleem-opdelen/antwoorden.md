# Antwoorden D1.19: Een groot probleem opdelen

Alle code is uitgevoerd met Python 3.13. Bij opdelen bestaat niet één goed antwoord: de uitwerkingen hieronder zijn voorbeelden. Let bij het nakijken op de punten die erbij staan.

## Ontdekken: de quiz

Klussen die leerlingen vaak opschrijven: vragen stellen, het antwoord nakijken, punten tellen, de uitslag laten zien. De boom van slide 4:

- stel alle vragen (te groot, wordt: stel één vraag, en dat steeds opnieuw);
- bepaal het oordeel;
- toon de uitslag.

Een goede klus begint met een werkwoord en zegt wat er moet gebeuren, niet hoe. "Maak een variabele score" is een regel code, geen klus.

## Opdracht 1

**a.** (T1) Reken het gemiddelde uit, tel de onvoldoendes, bepaal of Sam over is. Andere woorden zijn goed als elke deeltaak één ding doet. "Laat het rapport zien" als vierde deeltaak is ook goed; in deze uitwerking zijn dat de regels met `print` in het hoofdprogramma.

**b.** (T1)

| naam van de functie | erin (parameters) | eruit (return) |
| --- | --- | --- |
| `gemiddelde` | de lijst met cijfers | het gemiddelde (een getal) |
| `tel_onvoldoendes` | de lijst met cijfers | het aantal onvoldoendes (een heel getal) |
| `is_over` | het gemiddelde en het aantal onvoldoendes | `True` of `False` |

Veelgemaakte fout: bij "eruit" schrijven dat de functie iets print. Een functie die zijn uitkomst print, kun je niet verder gebruiken: `is_over` heeft het gemiddelde nodig als waarde.

Ook goed bij `is_over`: de lijst met cijfers erin. De functie moet dan zelf het gemiddelde en de onvoldoendes uitrekenen, door de andere twee functies aan te roepen.

**c.** (T1)

```python
cijfers = [6.5, 4.5, 7.0, 5.0, 8.0]
gem = gemiddelde(cijfers)
onvoldoendes = tel_onvoldoendes(cijfers)
print("Gemiddelde:", gem)
print("Onvoldoendes:", onvoldoendes)
if is_over(gem, onvoldoendes):
    print("Over")
else:
    print("Niet over")
```

Voor het wisbordje (controle 4): `gem = gemiddelde(cijfers)`.

Veelgemaakte fouten: `if is_over(gem, onvoldoendes) == "True":` (`True` is iets anders dan de tekst `"True"`: de vergelijking is altijd `False` en het programma zegt altijd "Niet over"), `if is_over:` (zonder haakjes en argumenten wordt de functie niet aangeroepen, en de voorwaarde is dan altijd waar).

## Opdracht 2

**a.** (T1)

```text
Gemiddelde: 0
Onvoldoendes: 0
```

Het programma draait, met de voorlopige uitkomsten.

**b.** (T1)

1. `7.0` (6 + 8 = 14, gedeeld door 2). Een leerling die 7 schrijft, heeft het goed gerekend; Python laat 7.0 zien omdat `/` altijd een kommagetal geeft (D1.4).
2. Eén mogelijke oplossing:

   ```python
   def gemiddelde(cijfers):
       totaal = 0
       for cijfer in cijfers:
           totaal = totaal + cijfer
       return totaal / len(cijfers)
   ```

3. De test print `7.0`.
4. `Gemiddelde: 6.2` (6,5 + 4,5 + 7,0 + 5,0 + 8,0 = 31,0, gedeeld door 5).

Veelgemaakte fouten: `return` ingesprongen in de lus zetten (de functie stopt dan na het eerste cijfer: de test geeft 3.0 en het programma print `Gemiddelde: 1.3`); `print` in plaats van `return` (het hoofdprogramma print dan `Gemiddelde: None`); delen door 5 in plaats van door `len(cijfers)` (de test met twee cijfers geeft dan 2.8).

**c.** (T1)

1. `2`. 5,5 zelf is geen onvoldoende: de eis is lager dan 5,5.
2. Eén mogelijke oplossing:

   ```python
   def tel_onvoldoendes(cijfers):
       aantal = 0
       for cijfer in cijfers:
           if cijfer < 5.5:
               aantal = aantal + 1
       return aantal
   ```

3. De test print `2`.
4. Het hele programma:

   ```text
   Gemiddelde: 6.2
   Onvoldoendes: 2
   ```

Veelgemaakte fout: `<=` in plaats van `<`. De test met 5.5 erin vangt die fout: hij geeft dan 3.

**d.** (I) Minstens vijf keer: het geraamte, twee keer bij `gemiddelde` (los en het geheel), twee keer bij `tel_onvoldoendes`. Na elke uitvoering weet je dat alles tot daar werkt. Gaat er iets mis, dan zit de fout in het kleine stuk dat je sinds de vorige keer hebt veranderd.

## Opdracht 3

**a.** (T1) Naam: `is_over`. Erin: het gemiddelde en het aantal onvoldoendes. Eruit: `True` of `False`.

**b.** (T1)

```python
def is_over(gem, onvoldoendes):
    return True
```

Uitvoer:

```text
Gemiddelde: 6.2
Onvoldoendes: 2
Over
```

**c.** (T1)

| test | verwacht |
| --- | --- |
| `is_over(6.2, 2)` | `True` |
| `is_over(6.0, 2)` | `True` (6 of hoger: precies 6 telt mee) |
| `is_over(5.9, 0)` | `False` (gemiddelde te laag) |
| `is_over(7.5, 3)` | `False` (te veel onvoldoendes) |

**d.** (T2) Eén mogelijke oplossing:

```python
def is_over(gem, onvoldoendes):
    if gem >= 6 and onvoldoendes <= 2:
        return True
    else:
        return False
```

Korter, en ook goed: `return gem >= 6 and onvoldoendes <= 2`. De vergelijking is zelf al `True` of `False`.

De vier tests geven `True`, `True`, `False`, `False`. Het hele programma print `Over`: Sam heeft gemiddeld 6,2 en 2 onvoldoendes.

Veelgemaakte fouten: `gem > 6` (de tweede test geeft dan `False`), `or` in plaats van `and` (de derde en vierde test geven dan `True`).

## Opdracht 4

**a.** (T2) Eén mogelijke boom:

- wachtwoordtest
  - vraag het wachtwoord
  - bepaal de sterkte (te groot)
    - kijk of het lang genoeg is
    - kijk of er een cijfer in zit
  - toon de sterkte

**b.** (T2)

| naam | erin | eruit |
| --- | --- | --- |
| `bepaal_sterkte` | het wachtwoord (een tekst) | "sterk", "matig" of "zwak" |
| `is_lang_genoeg` | het wachtwoord | `True` of `False` |
| `heeft_cijfer` | het wachtwoord | `True` of `False` |

Het wachtwoord vragen en de sterkte tonen zijn elk één regel. Die blijven in het hoofdprogramma.

Let op: de twee kleine functies geven `True` of `False` terug, geen punten. Punten tellen is de klus van `bepaal_sterkte`. Een opdeling waarin de kleine functies 0 of 1 teruggeven, werkt ook.

**c.** (T2)

```python
wachtwoord = input("Kies een wachtwoord: ")
sterkte = bepaal_sterkte(wachtwoord)
print("Dit wachtwoord is", sterkte)
```

**d.** (T2)

```python
def is_lang_genoeg(wachtwoord):
    return True

def heeft_cijfer(wachtwoord):
    return True

def bepaal_sterkte(wachtwoord):
    return "nog niet af"
```

Met de invoer `kaas` print het programma `Dit wachtwoord is nog niet af`.

**e.** (T2)

```python
def is_lang_genoeg(wachtwoord):
    return len(wachtwoord) >= 8
```

`print(is_lang_genoeg("kaas"))` geeft `False`, `print(is_lang_genoeg("regenboog"))` geeft `True`.

**f.** (T2) Eén mogelijke uitwerking:

```python
def heeft_cijfer(wachtwoord):
    for teken in wachtwoord:
        if teken in "0123456789":
            return True
    return False

def bepaal_sterkte(wachtwoord):
    punten = 0
    if is_lang_genoeg(wachtwoord):
        punten = punten + 1
    if heeft_cijfer(wachtwoord):
        punten = punten + 1
    if punten == 2:
        return "sterk"
    elif punten == 1:
        return "matig"
    else:
        return "zwak"
```

Tests: `bepaal_sterkte("kaas")` geeft `zwak`, `bepaal_sterkte("kaas4")` geeft `matig`, `bepaal_sterkte("regenboog")` geeft `matig`, `bepaal_sterkte("regenboog12")` geeft `sterk`.

## Opdracht 5

**a.** (I) Twee van deze drie:

- De functie doet drie dingen (vragen, rekenen, printen). Je hebt "en" nodig om te zeggen wat hij doet.
- Je kunt hem niet los testen met getallen waarvan je de uitkomst weet: je moet elke keer cijfers intypen en op het scherm kijken.
- Het gemiddelde komt niet terug als waarde. `is_over` kan er niets mee, en je kunt de functie niet gebruiken voor cijfers die uit een lijst of een bestand komen.

**b.** (I) Het is geen probleem zolang je aan het bouwen bent en weet dat de uitkomst voorlopig is: het doel is dat het programma draait. Het is wel een probleem als je vergeet de functie af te maken: het programma lijkt te werken, maar geeft een fout antwoord. Wat helpt: een uitkomst kiezen die opvalt (zoals de tekst "nog niet af"), een commentaarregel `# VOORLOPIG` erbij zetten, of de tests van tevoren opschrijven: een test met de verwachte uitkomst `False` mislukt zolang de functie voorlopig is.

**c.** (I) `is_over(5.9, 0)` en `is_over(7.5, 3)`: met `or` geven die allebei `True`, terwijl `False` verwacht is. Een test waarbij beide voorwaarden waar zijn, kan het verschil tussen `and` en `or` niet zien. Kies tests die verschillende gevallen raken: alles goed, alleen het ene fout, alleen het andere fout, en de grens (precies 6).

## Opdracht 6

(T2) De voorlopige versies:

```python
def stel_vraag(vraag):
    return True

def speel_quiz(vragen):
    return 0

def geef_oordeel(score, aantal):
    return "nog niet af"
```

Daarmee print het programma `Score: 0 van 3` en `nog niet af`.

Het hele programma:

```python
def stel_vraag(vraag):
    antwoord = input(vraag["tekst"] + " ")
    return antwoord == vraag["antwoord"]

def speel_quiz(vragen):
    score = 0
    for vraag in vragen:
        if stel_vraag(vraag):
            score = score + 1
    return score

def geef_oordeel(score, aantal):
    if score == aantal:
        return "Alles goed!"
    elif score >= aantal / 2:
        return "Voldoende"
    else:
        return "Nog even oefenen"

vragen = [
    {"tekst": "Hoeveel bits zitten er in een byte?", "antwoord": "8"},
    {"tekst": "Welk woord start een functie?", "antwoord": "def"},
    {"tekst": "Hoeveel is 7 // 2?", "antwoord": "3"},
]
score = speel_quiz(vragen)
oordeel = geef_oordeel(score, len(vragen))
print("Score:", score, "van", len(vragen))
print(oordeel)
```

Met de antwoorden `8`, `def` en `4` print het programma `Score: 2 van 3` en `Voldoende`.

Losse tests van `geef_oordeel`: `geef_oordeel(3, 3)` geeft `Alles goed!`, `geef_oordeel(2, 3)` geeft `Voldoende`, `geef_oordeel(1, 3)` en `geef_oordeel(0, 3)` geven `Nog even oefenen`.

Let op: het antwoord moet precies gelijk zijn. `Def` of `8 ` (met een spatie) telt als fout. Dat mag hier.

## Controlemomenten in de les

| Moment | Antwoord |
| --- | --- |
| Voorkennis (slide 2) | B: `nieuw = korting(20)` |
| 1 (slide 8) | A: de score en het aantal vragen |
| 2 (slide 10) | A: `return "nog niet af"` |
| 3 (slide 12) | B: één functie afmaken en los testen |
| 4 (slide 13) | drie deeltaken, en `gem = gemiddelde(cijfers)` |

## Exit-ticket

1. (T1) Doel 1. Voorbeeld: tel de prijzen op, vergelijk het totaal met je geld, toon de uitkomst. Goed als er drie deeltaken staan die elk één ding doen en met een werkwoord beginnen. "Vraag de prijzen" als deeltaak is ook goed.
2. (T1) Doel 2. Voorbeeld: `tel_op`. Erin: de lijst met prijzen. Eruit: het totaal (een getal). Of: `is_genoeg`. Erin: het totaal en je geld. Eruit: `True` of `False`. Let op of er bij "eruit" een waarde staat en geen `print`. Veelgemaakte fouten: bij "eruit" een `print` noemen, of bij "erin" niets noemen.
3. (R) Doel 3. Dan kun je het hoofdprogramma meteen uitvoeren (anders krijg je een `NameError`), en kun je daarna één functie tegelijk afmaken en testen terwijl de rest blijft werken. Veelgemaakte fouten: "dan hoef je minder te typen" of "dan is de functie sneller" (het gaat om een programma dat vanaf het begin draait).
4. Eigen antwoord. Sorteer hierop voor de start van de volgende les.

# Werkblad D1.19: Een groot programma opdelen in functies

Naam: ............................................  Klas: ..............

**Dit leer je.** Je knipt een groot programma in kleine stukken die je één voor één bouwt.

> **Zo bouw je een groot programma.**
>
> 1. Deel het probleem op in deeltaken. Elke deeltaak begint met een werkwoord en doet één ding.
> 2. Leg je deeltaken naast de opdracht: hoort bij elke eis een deeltaak?
> 3. Schrijf bij elke deeltaak een functiekaart: de naam, wat erin gaat en wat eruit komt.
> 4. Schrijf eerst het hoofdprogramma: de regels buiten de functies, die ze aanroepen.
> 5. Geef elke functie een voorlopige versie. Dan kun je het programma meteen uitvoeren. Dit heet een geraamte.
> 6. Maak één functie tegelijk af. Gaat er iets mis, dan zit de fout in de functie die je het laatst hebt veranderd.

| naam | erin (parameters) | eruit (return) |
| --- | --- | --- |
| `geef_oordeel` | de score en het aantal vragen | een tekst |

```python
def geef_oordeel(score, aantal):    # voorlopige versie: goede naam, goede parameters,
    return "nog niet af"            # en iets van de goede soort terug

print(geef_oordeel(3, 3))           # los testen: straks moet hier "Alles goed!" uitkomen
```

> **Een functie met ja of nee als antwoord.** `True` en `False` zijn waarden, net als `8` of `"Sam"`. Schrijf ze met een hoofdletter en zonder aanhalingstekens. Een functie kan ze teruggeven, en de aanroep zet je dan achter `if`.

```python
def is_volwassen(leeftijd):
    if leeftijd >= 18:
        return True
    else:
        return False

if is_volwassen(20):
    print("Je mag naar binnen")
```

## Opdracht 1: het cijferrapport opdelen

Sam heeft vijf cijfers in een lijst. Het programma moet drie dingen laten zien:

- het gemiddelde van de cijfers;
- het aantal onvoldoendes (een cijfer lager dan 5,5);
- of Sam over is. Sam is over bij een gemiddelde van 6 of hoger en hoogstens 2 onvoldoendes.

**a.** Deel het probleem op. Schrijf in elk vakje één deeltaak, beginnend met een werkwoord.

| | Het cijferrapport | |
| --- | --- | --- |
| deeltaak 1 | deeltaak 2 | deeltaak 3 |
| ............................ | ............................ | ............................ |

**b.** Vul de functiekaarten in.

| naam van de functie | erin (parameters) | eruit (return) |
| --- | --- | --- |
| `gemiddelde` | | |
| `tel_onvoldoendes` | | |
| `is_over` | | |

**c.** Vul het hoofdprogramma aan. Doe alsof de functies al bestaan.

```python
cijfers = [6.5, 4.5, 7.0, 5.0, 8.0]
gem = ..............................................
onvoldoendes = .....................................
print("Gemiddelde:", gem)
print("Onvoldoendes:", onvoldoendes)
if ................................................:
    print("Over")
else:
    print("Niet over")
```

## Opdracht 2: het rapport stap voor stap bouwen

Doe dit op de computer. `is_over` komt pas in opdracht 3.

**a.** Dit geraamte heeft alleen voorlopige versies. Schrijf eerst op wat het volgens jou op het scherm zet: ........................ Typ het daarna over, voer het uit en vergelijk.

```python
def gemiddelde(cijfers):
    return 0

def tel_onvoldoendes(cijfers):
    return 0

cijfers = [6.5, 4.5, 7.0, 5.0, 8.0]
gem = gemiddelde(cijfers)
onvoldoendes = tel_onvoldoendes(cijfers)
print("Gemiddelde:", gem)
print("Onvoldoendes:", onvoldoendes)
```

**b.** Maak `gemiddelde` af. Volg deze stappen:

1. Wat moet `gemiddelde([6, 8])` teruggeven? ..............
2. Vervang `return 0` door code die de cijfers optelt en deelt door het aantal.
3. Zet tijdelijk `print(gemiddelde([6, 8]))` onderaan en voer uit. Klopt het met stap 1?
4. Voer het hele programma uit. Wat staat er achter `Gemiddelde:`? ..............

Heb je `gemiddelde` al gemaakt in D1.14 (opdracht 5a)? Dan mag je die functie gebruiken. Test hem wel.

**c.** Maak `tel_onvoldoendes` af, met dezelfde stappen:

1. Wat moet `tel_onvoldoendes([5.5, 5.4, 3])` teruggeven? ..............
2. Schrijf code die elk cijfer telt dat lager is dan 5.5.
3. Test de functie los met `print(tel_onvoldoendes([5.5, 5.4, 3]))`.
4. Voer het hele programma uit. Wat komt er op het scherm?

**d.** Haal de twee testregels weg. Leg uit waarom je beter vaak uitvoert dan één keer aan het eind.

............................................................................

............................................................................

## Opdracht 3: is Sam over?

Breid het programma van opdracht 2 uit met de derde deeltaak.

**a.** Schrijf een voorlopige versie van `is_over` die altijd `True` teruggeeft. Zet onderaan het hoofdprogramma de `if` en `else` uit opdracht 1c. Schrijf op wat er op het scherm komt: ........................

**b.** Wat moet `is_over` teruggeven? Vul de tabel in. Sam is over bij een gemiddelde van 6 of hoger en hoogstens 2 onvoldoendes.

| test | verwacht: `True` of `False`? |
| --- | --- |
| `is_over(6.2, 2)` | |
| `is_over(6.0, 2)` | |
| `is_over(5.9, 0)` | |
| `is_over(7.5, 3)` | |

**c.** Maak `is_over` af en test de functie los met de vier tests uit b. Schrijf op of Sam over is: ............

Weet je nog uit D1.6? Moeten twee voorwaarden allebei waar zijn, dan zet je er `and` tussen.

## Opdracht 4: een wachtwoordtest opdelen (vwo)

Een programma vraagt om een wachtwoord en zegt hoe sterk het is:

- het wachtwoord krijgt een punt als het minstens 8 tekens heeft;
- het krijgt een punt als er een cijfer in zit;
- 2 punten is "sterk", 1 punt is "matig", 0 punten is "zwak".

**a.** Teken een boom met twee lagen: bovenaan "wachtwoordtest", eronder de deeltaken. Eén deeltaak is nog te groot: deel die verder op. Teken hier:

&nbsp;

&nbsp;

&nbsp;

**b.** Vul een functiekaart in voor elke deeltaak die een functie wordt.

| naam van de functie | erin | eruit |
| --- | --- | --- |
| | | |
| | | |
| | | |

**c.** Schrijf hier het hoofdprogramma, in hoogstens drie regels.

............................................................................

............................................................................

............................................................................

**d.** Schrijf van elke functie een voorlopige versie. Let op wat eruit moet komen: een tekst, een getal, of `True` of `False`.

............................................................................

............................................................................

............................................................................

............................................................................

............................................................................

............................................................................

............................................................................

............................................................................

Heb je tijd over? Maak dan e en f op de computer.

**e.** Typ c en d over en voer uit. Maak de functie af die kijkt of het wachtwoord lang genoeg is, en test hem los met `"kaas"` en `"regenboog"`.

**f.** Maak ook de andere functies af. Voor het cijfer: loop door de tekens en kijk of een teken in `"0123456789"` zit.

## Opdracht 5: wat maakt een deeltaak goed? (vwo)

**a.** Een klasgenoot heeft voor het rapport één functie gemaakt: `vraag_cijfers_en_print_gemiddelde()`. De functie vraagt de cijfers met `input`, rekent het gemiddelde uit en print het. Schrijf twee nadelen op, vergeleken met `gemiddelde(cijfers)` uit opdracht 2.

............................................................................

............................................................................

**b.** De voorlopige versie van `is_over` geeft altijd `True` terug, dus het programma zegt bij iedereen "Over". Schrijf op hoe je voorkomt dat je zo'n voorlopige versie vergeet.

............................................................................

............................................................................

**c.** Een klasgenoot schrijft `is_over` met `or` in plaats van `and`, en test alleen met `is_over(6.2, 2)`. De test slaagt. Schrijf op welke test uit opdracht 3b de fout wel laat zien: ........................

## Opdracht 6: de quiz bouwen (extra)

Bouw de quiz uit de les, van boven naar beneden. Dit is het hoofdprogramma:

```python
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

De functiekaarten:

| naam | erin | eruit |
| --- | --- | --- |
| `speel_quiz` | de lijst met vragen | de score (een getal) |
| `stel_vraag` | één vraag (een dictionary) | `True` als het antwoord goed is, anders `False` |
| `geef_oordeel` | de score en het aantal vragen | "Alles goed!", "Voldoende" (de helft of meer goed) of "Nog even oefenen" |

**a.** Begin met drie voorlopige versies en maak dan één functie tegelijk af. Vervang daarna de vragen door je eigen vragen.

**b.** Een vraag die je fout had, moet na de laatste vraag nog één keer komen. Verander alleen `speel_quiz`. Leg uit waarom de andere twee functies gelijk kunnen blijven.

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Kijk naar de drie punten boven a. Welk werkwoord past bij elk punt?
- **Opdracht 1, hint 2.** Bij b: wat moet `gemiddelde` weten om te kunnen rekenen?
- **Opdracht 1, hint 3.** Bij c: vang de uitkomst op, zoals in de regel met `gem`.
- **Opdracht 2, hint 1.** Krijg je een fout of een vreemd getal? Kijk in het stuk dat je het laatst hebt veranderd.
- **Opdracht 2, hint 2.** Bij b: zet vóór de lus `totaal = 0`. Wat doe je in de lus?
- **Opdracht 2, hint 3.** Bij c: begin met `aantal = 0` en zet een `if` in de lus.
- **Opdracht 3, hint 1.** Er zijn twee eisen. Moet Sam aan allebei voldoen, of is één genoeg?
- **Opdracht 3, hint 2.** Begin met `if gem >= 6`. Voeg daarna de eis voor de onvoldoendes toe.
- **Opdracht 4, hint 1.** Welke deeltaak bestaat uit twee controles?
- **Opdracht 4, hint 2.** De eerste deeltaak is: het wachtwoord vragen. Wat moet het programma daarna nog doen?
- **Opdracht 5, hint 1.** Bij a: hoe zou je deze functie testen? Wat moet je dan steeds doen?
- **Opdracht 5, hint 2.** Bij c: wanneer geven `or` en `and` een ander antwoord?
- **Opdracht 6, hint 1.** Begin met `stel_vraag`. `vraag["tekst"]` is de vraag die je met `input` stelt.
- **Opdracht 6, hint 2.** Bij b: maak in `speel_quiz` een lege lijst `fout`. Wanneer zet je daar een vraag in?

# Werkblad D1.19: Een groot programma opdelen in functies

Naam: ............................................  Klas: ..............

> **Zo bouw je een groot programma.** Deel het probleem op in deeltaken: elke deeltaak begint met een werkwoord en doet één ding. Schrijf bij elke deeltaak een functiekaart: de naam, wat erin gaat en wat eruit komt. Schrijf dan eerst het hoofdprogramma (de regels buiten de functies, die ze aanroepen), geef elke functie een voorlopige versie, en maak daarna één functie tegelijk af.

| naam | erin (parameters) | eruit (return) |
| --- | --- | --- |
| `geef_oordeel` | de score en het aantal vragen | een tekst |

```python
def geef_oordeel(score, aantal):    # voorlopige versie: goede naam, goede parameters,
    return "nog niet af"            # en iets van de goede soort terug

print(geef_oordeel(3, 3))           # los testen: straks moet hier "Alles goed!" uitkomen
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

**a.** Dit geraamte heeft alleen voorlopige versies. Voorspel eerst wat het op het scherm zet. Typ het daarna over, voer het uit en vergelijk.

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

**c.** Maak `tel_onvoldoendes` af, met dezelfde stappen:

1. Wat moet `tel_onvoldoendes([5.5, 5.4, 3])` teruggeven? ..............
2. Schrijf code die elk cijfer telt dat lager is dan 5.5.
3. Test de functie los met `print(tel_onvoldoendes([5.5, 5.4, 3]))`.
4. Voer het hele programma uit. Wat komt er op het scherm?

**d.** Haal de twee testregels weg. Waarom is het handig om je programma zo vaak uit te voeren, in plaats van één keer aan het eind?

## Opdracht 3: is Sam over?

Breid het programma van opdracht 2 uit met de derde deeltaak.

**a.** Schrijf een voorlopige versie van `is_over` die altijd `True` teruggeeft. Zet onderaan het hoofdprogramma de `if` en `else` uit opdracht 1c. Wat komt er op het scherm?

**b.** Wat moet `is_over` teruggeven? Vul de tabel in. Sam is over bij een gemiddelde van 6 of hoger en hoogstens 2 onvoldoendes.

| test | verwacht: `True` of `False`? |
| --- | --- |
| `is_over(6.2, 2)` | |
| `is_over(6.0, 2)` | |
| `is_over(5.9, 0)` | |
| `is_over(7.5, 3)` | |

**c.** Maak `is_over` af en test de functie los met de vier tests uit b. Is Sam over?

## Opdracht 4: een wachtwoordtest opdelen (vwo)

Een programma vraagt om een wachtwoord en zegt hoe sterk het is:

- het wachtwoord krijgt een punt als het minstens 8 tekens heeft;
- het krijgt een punt als er een cijfer in zit;
- 2 punten is "sterk", 1 punt is "matig", 0 punten is "zwak".

**a.** Teken een boom met twee lagen: bovenaan "wachtwoordtest", eronder de deeltaken. Eén deeltaak is nog te groot: deel die verder op.

**b.** Maak een functiekaart voor elke deeltaak die een functie wordt.

**c.** Schrijf het hoofdprogramma, in hoogstens drie regels.

**d.** Schrijf van elke functie een voorlopige versie. Let op wat eruit moet komen: een tekst, een getal, of `True` of `False`.

Heb je tijd over? Maak dan e en f op de computer.

**e.** Typ c en d over en voer uit. Maak de functie af die kijkt of het wachtwoord lang genoeg is, en test hem los met `"kaas"` en `"regenboog"`.

**f.** Maak ook de andere functies af. Voor het cijfer: loop door de tekens en kijk of een teken in `"0123456789"` zit.

## Opdracht 5: wat maakt een deeltaak goed? (vwo)

**a.** Een klasgenoot heeft voor het rapport één functie gemaakt: `vraag_cijfers_en_print_gemiddelde()`. De functie vraagt de cijfers met `input`, rekent het gemiddelde uit en print het. Noem twee nadelen vergeleken met `gemiddelde(cijfers)` uit opdracht 2.

**b.** De voorlopige versie van `is_over` geeft altijd `True` terug, dus het programma zegt bij iedereen "Over". Hoe voorkom je dat je zo'n voorlopige versie vergeet?

**c.** Een klasgenoot schrijft `is_over` met `or` in plaats van `and`, en test alleen met `is_over(6.2, 2)`. De test slaagt. Welke test uit opdracht 3b laat de fout wel zien?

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

Begin met drie voorlopige versies, en maak dan één functie tegelijk af. Vervang daarna de vragen door je eigen vragen.

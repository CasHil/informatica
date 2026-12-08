# Werkblad D1.19: Een groot probleem opdelen

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## Dit heb je nodig

- **Opdelen:** hak een groot probleem in **deeltaken**. Elke deeltaak begint met een werkwoord en doet één ding. Is een deeltaak nog te groot, dan deel je hem verder op.
- **Functiekaart:** schrijf bij elke functie drie dingen op voordat je code typt.

  | naam | erin (parameters) | eruit (return) |
  | --- | --- | --- |
  | `geef_oordeel` | de score en het aantal vragen | een tekst |

- **Van boven naar beneden bouwen:**
  1. Schrijf eerst het hoofdprogramma, alsof de functies al bestaan.
  2. Geef elke functie een **voorlopige versie**: de goede naam, de goede parameters en één regel die iets teruggeeft van de goede soort.
  3. Maak één functie af, test hem los, en voer daarna het hele programma uit. Dan pas de volgende.

```python
def geef_oordeel(score, aantal):    # voorlopige versie
    return "nog niet af"

print(geef_oordeel(3, 3))           # los testen: ik verwacht straks "Alles goed!"
```

## Opdracht 1: samen, het cijferrapport

Sam heeft vijf cijfers in een lijst staan. Sam wil een programma dat drie dingen laat zien:

- het gemiddelde van de cijfers;
- het aantal onvoldoendes (een cijfer lager dan 5,5);
- of Sam over is. Sam is over bij een gemiddelde van 6 of hoger en hoogstens 2 onvoldoendes.

**a.** (schrijven) Deel het probleem op. Schrijf in elk vakje één deeltaak. Begin met een werkwoord.

| | Het cijferrapport | |
| --- | --- | --- |
| deeltaak 1 | deeltaak 2 | deeltaak 3 |
| ............................ | ............................ | ............................ |

**b.** (schrijven) Maak bij elke deeltaak een functiekaart.

| naam van de functie | erin (parameters) | eruit (return) |
| --- | --- | --- |
| `gemiddelde` | | |
| `tel_onvoldoendes` | | |
| `is_over` | | |

**c.** (schrijven) Schrijf het hoofdprogramma. De functies bestaan nog niet: doe alsof. De eerste regel staat er al.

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

## Opdracht 2: bouw het rapport stap voor stap (havo en vwo)

Je bouwt het rapport op de computer. `is_over` laat je nog even weg; die komt in opdracht 3.

**a.** (traceren) Typ dit geraamte over en voer het uit. Wat komt er op het scherm?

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

**b.** (schrijven) Maak `gemiddelde` af.

1. Schrijf eerst op wat je verwacht: wat moet `gemiddelde([6, 8])` teruggeven? ..............
2. Vervang `return 0` door de echte code. Tel alle cijfers op met een lus en deel door het aantal cijfers.
3. Test de functie los. Zet deze regel tijdelijk onderaan je programma: `print(gemiddelde([6, 8]))`. Klopt de uitkomst met wat je verwachtte?
4. Voer het hele programma uit. Wat staat er nu achter `Gemiddelde:`? ..............

**c.** (schrijven) Maak `tel_onvoldoendes` af, op dezelfde manier.

1. Wat moet `tel_onvoldoendes([5.5, 5.4, 3])` teruggeven? ..............
2. Schrijf de code: loop door de lijst en tel elk cijfer dat lager is dan 5.5.
3. Test de functie los met `print(tel_onvoldoendes([5.5, 5.4, 3]))`.
4. Voer het hele programma uit. Wat komt er op het scherm?

**d.** (uitleggen) Haal de twee testregels weer weg. Hoe vaak heb je in deze opdracht je programma uitgevoerd? Waarom is dat handiger dan één keer aan het eind?

## Opdracht 3: is Sam over? (huiswerk, havo en vwo)

Je breidt het programma van opdracht 2 uit met de derde deeltaak.

**a.** (schrijven) Neem de functiekaart van `is_over` over uit opdracht 1b.

**b.** (schrijven) Schrijf een voorlopige versie van `is_over` die altijd `True` teruggeeft. Zet de functie bij de andere functies. Voeg onderaan het hoofdprogramma de `if` en `else` uit opdracht 1c toe. Voer uit. Wat komt er op het scherm?

**c.** (traceren) Vul de verwachte uitkomst in voordat je verder bouwt. Sam is over bij een gemiddelde van 6 of hoger en hoogstens 2 onvoldoendes.

| test | verwacht: `True` of `False`? |
| --- | --- |
| `is_over(6.2, 2)` | |
| `is_over(6.0, 2)` | |
| `is_over(5.9, 0)` | |
| `is_over(7.5, 3)` | |

**d.** (schrijven) Maak `is_over` af. Test de functie los met de vier tests uit c. Voer daarna het hele programma uit. Is Sam over?

## Opdracht 4: zelf opdelen (vwo; havo extra)

Je maakt het ontwerp van een wachtwoordtest. Het programma vraagt om een wachtwoord en zegt hoe sterk het is:

- het wachtwoord krijgt een punt als het minstens 8 tekens heeft;
- het krijgt een punt als er een cijfer in zit;
- 2 punten is "sterk", 1 punt is "matig", 0 punten is "zwak".

**a.** (schrijven) Teken een boom met twee lagen. Bovenaan staat "wachtwoordtest". Eén deeltaak is nog te groot: deel die verder op.

**b.** (schrijven) Maak een functiekaart voor elke deeltaak die een functie wordt. Welke deeltaak laat je in het hoofdprogramma?

**c.** (schrijven) Schrijf het hoofdprogramma. Het is hoogstens drie regels.

**d.** (schrijven) Schrijf van elke functie een voorlopige versie. Let op wat eruit moet komen: een tekst, een getal of `True`/`False`.

**e.** (schrijven, extra, op de computer) Typ c en d over en voer uit. Maak daarna de functie af die kijkt of het wachtwoord lang genoeg is, en test hem los met `"kaas"` en `"regenboog"`.

**f.** (schrijven, extra) Maak ook de andere functies af. Tip voor het cijfer: loop door de tekens van het wachtwoord en kijk of een teken in `"0123456789"` zit.

## Opdracht 5: wat maakt een deeltaak goed? (vwo, huiswerk)

**a.** (uitleggen) Een klasgenoot heeft voor het rapport één functie gemaakt: `vraag_cijfers_en_print_gemiddelde()`. De functie vraagt de cijfers met `input`, rekent het gemiddelde uit en print het. Noem twee nadelen vergeleken met `gemiddelde(cijfers)` uit opdracht 2.

**b.** (uitleggen) De voorlopige versie van `is_over` geeft altijd `True` terug. Het programma zegt dan bij iedereen "Over". Wanneer is dat geen probleem, en wanneer wel? Bedenk iets waarmee je voorkomt dat je een voorlopige versie vergeet.

**c.** (uitleggen) Een klasgenoot schrijft `is_over` met `or` in plaats van `and`, en test alleen met `is_over(6.2, 2)`. De test slaagt. Welke test uit opdracht 3c laat de fout wel zien? Wat leert dit je over het kiezen van tests?

## Opdracht 6: extra, de quiz uit de les

(schrijven) Bouw de quiz uit de les, van boven naar beneden. Dit is het hoofdprogramma:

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

Begin met drie voorlopige versies. Maak dan één functie tegelijk af en test hem los. Vervang daarna de vragen door je eigen vragen.

# Werkblad G2.3: Het stopprobleem

Naam: ______________________  Klas: __________

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## Opdracht 0: het 3n+1-programma (in de les, tweetallen)

```python
n = 6
stappen = 0
while n != 1:
    if n % 2 == 0:
        n = n // 2
    else:
        n = 3 * n + 1
    stappen = stappen + 1
```

**0a.** (traceren) Doe het programma met de hand voor n = 6. Schrijf elk getal op dat n krijgt. Hoeveel stappen?

**0b.** (traceren) Kies zelf een n van 1 tot 20. Welke n? Hoeveel stappen? Wie in de klas heeft de meeste?

**0c.** (uitleggen) Je laat het programma lopen voor een heel groot getal en het is na een uur nog bezig. Wat weet je dan?

## Opdracht 1: makkelijk, te traag of onmogelijk? (in de les, samen)

Schrijf M (makkelijk), T (te traag) of O (onmogelijk).

| Vraag | M, T of O? |
| --- | --- |
| Staat er `while True` in dit programma? | |
| Wat is de kortste route langs 40 steden? | |
| Gaat dit programma ooit eeuwig door? (voor elk programma) | |

## Opdracht 2: stopt het? (in de les)

Kijk naar elk programma. Het stopt, het stopt nooit, of niemand weet het.

| | Programma | Stopt het? |
| --- | --- | --- |
| a | `for i in range(10): print(i)` | |
| b | `while True: print("hoi")` | |
| c | `n = 12`, dan `while n != 0: n = n - 3` | |
| d | `n = 10`, dan `while n != 0: n = n - 3` | |
| e | Het 3n+1-programma met n = 7 | |
| f | Het 3n+1-programma, voor elk getal dat iemand invult | |

**2g.** (uitleggen) Voor a tot en met e kun je het zeggen. Betekent dat dat een programma `stopt` bestaat dat het voor elk programma kan? Leg uit in één zin.

## Opdracht 3: het bewijs invullen (in de les)

Woorden: *tegenspraak, eeuwig door, stopt, bestaat niet, aanname, dwars(dwars)*.

We nemen aan dat het programma ________ bestaat. Dan kunnen we `dwars` schrijven: als `stopt(p, p)` True zegt, gaat `dwars(p)` ________. Zegt het False, dan stopt `dwars(p)` meteen.

We geven `dwars` zichzelf als invoer: ________. Stel dat `stopt` True zegt. Dan gaat dwars(dwars) eeuwig door. Maar `stopt` zei dat hij stopt: een ________. Stel dat `stopt` False zegt. Dan stopt dwars(dwars) meteen. Maar `stopt` zei dat hij eeuwig doorgaat: weer een ________.

Beide antwoorden kunnen niet. De enige ________ was dat `stopt` bestaat. Dus `stopt` ________.

## Opdracht 4: een bugzoeker die alles vindt (havo; vwo thuis)

Een bedrijf belooft: "Onze tool controleert van elk programma of er een eeuwige lus in zit."

**4a.** (uitleggen) Waarom kan dat niet waar zijn voor alle programma's? Gebruik het stopprobleem.

**4b.** (uitleggen) Noem één ding dat zo'n tool wel kan.

**4c (huiswerk).** (uitleggen) Een tool zegt "waarschuwing: misschien een eeuwige lus" bij een programma dat in werkelijkheid altijd stopt. Is dat een tegenspraak met het stopprobleem? Leg uit.

## Opdracht 5: wat als? (vwo)

**5a.** (uitleggen) Iemand schrijft `dwars2`. Het doet het omgekeerde van `dwars`: als `stopt(p, p)` True zegt, stopt `dwars2(p)` meteen; zegt het False, dan gaat `dwars2(p)` eeuwig door. Geeft `dwars2(dwars2)` ook een tegenspraak? Waarom wel of niet?

**5b.** (uitleggen) Iemand zegt: "Laat `stopt` ook 'weet ik niet' mogen zeggen." Bestaat zo'n `stopt2` dan wel? Heeft hij dan nut? Leg uit.

**5c (huiswerk).** (uitleggen) In het bewijs krijgt `dwars` zichzelf als invoer. Waarom mag dat bij een Turingmachine (G2.1 en G2.2)? Waarom staat een machine als tekst op een band?

## Opdracht 6: Python (huiswerk, computer)

**6a.** (schrijven) Schrijf een functie `stappen(n)` die het 3n+1-programma uitvoert en het aantal stappen teruggeeft. Controleer met `stappen(6)` (8) en `stappen(27)` (111).

**6b.** (schrijven) Zoek met een lus het getal van 1 tot en met 99 met de meeste stappen. Welk getal? Hoeveel stappen?

**6c (extra).** (schrijven) Schrijf `stopt_misschien(n, maximum)`. De functie geeft `True` als het programma binnen `maximum` stappen bij 1 komt en anders `None` ("weet ik niet"). Wat geeft `stopt_misschien(27, 50)`? En `stopt_misschien(27, 200)`? Wat zegt dit over een uur wachten?

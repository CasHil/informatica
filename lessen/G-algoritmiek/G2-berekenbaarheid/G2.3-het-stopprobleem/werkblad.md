# Werkblad G2.3: Het stopprobleem: wat geen computer kan

Naam: ______________________  Klas: __________

## Opdracht 1: het 3n+1-programma

Is n even (`n % 2 == 0`), dan deelt het programma n door 2 (`//` is delen zonder komma). Is n oneven, dan wordt het 3n + 1.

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

**a.** Voer het programma met de hand uit voor n = 6. Schrijf elk getal op dat n krijgt.

**b.** Hoeveel stappen zijn het?

**c.** Kies zelf een n van 1 tot en met 20. Hoeveel stappen kost jouw n?

**d.** Je laat het programma lopen met een heel groot getal. Na een uur is het nog bezig. Wat weet je dan?

## Opdracht 2: makkelijk, te traag of onmogelijk?

Makkelijk: een programma doet het snel. Te traag: het kan, maar duurt veel te lang. Onmogelijk: geen enkel programma kan het.

**a.** Schrijf M (makkelijk), T (te traag) of O (onmogelijk).

| Vraag | M, T of O? |
| --- | --- |
| Staat er `while True` in dit programma? | |
| Wat is de kortste route langs 40 steden? | |
| Gaat dit programma ooit eeuwig door? (voor elk programma) | |

## Opdracht 3: stopt het?

**a.** Schrijf bij elk programma: stopt, stopt nooit of niemand weet het.

| | Programma | Stopt het? |
| --- | --- | --- |
| 1 | `for i in range(10): print(i)` | |
| 2 | `while True: print("hoi")` | |
| 3 | `n = 12`, dan `while n != 0: n = n - 3` | |
| 4 | `n = 10`, dan `while n != 0: n = n - 3` | |
| 5 | Het 3n+1-programma met n = 7 | |
| 6 | Het 3n+1-programma, voor elk getal dat iemand invult | |

**b.** Bij programma 1 tot en met 5 kun je het zeggen. Betekent dat dat er een programma `stopt` bestaat dat het voor elk programma kan? Leg het uit in één zin.

## Opdracht 4: het bewijs invullen

Stel dat er een programma `stopt(p, i)` bestaat dat True geeft als programma p met invoer i ooit stopt, en anders False. Het bewijs laat zien dat dat niet kan.

**a.** Vul de open plekken in. Elk woord gebruik je één keer, behalve *tegenspraak* (twee keer).

Woorden: *tegenspraak*, *eeuwig door*, *stopt*, *bestaat niet*, *aanname*, *dwars(dwars)*.

We nemen aan dat het programma ________ bestaat. Dan kunnen we `dwars` schrijven: als `stopt(p, p)` True zegt, gaat `dwars(p)` ________. Zegt het False, dan stopt `dwars(p)` meteen.

We geven `dwars` zichzelf als invoer: ________. Stel dat `stopt` True zegt. Dan gaat dwars(dwars) eeuwig door. Maar `stopt` zei dat hij stopt: een ________. Stel dat `stopt` False zegt. Dan stopt dwars(dwars) meteen. Maar `stopt` zei dat hij eeuwig doorgaat: weer een ________.

Beide antwoorden kunnen niet. De enige ________ was dat `stopt` bestaat. Dus `stopt` ________.

## Opdracht 5: een bugzoeker die alles vindt (havo)

Een bedrijf belooft: "Onze tool controleert van elk programma of er een eeuwige lus in zit."

**a.** Waarom kan dat niet voor alle programma's waar zijn? Gebruik het stopprobleem.

**b.** Noem één ding dat zo'n tool wel kan.

**c.** Een tool zegt "waarschuwing: misschien een eeuwige lus" bij een programma dat in werkelijkheid altijd stopt. Is dat in strijd met het stopprobleem? Leg uit.

## Opdracht 6: wat als? (vwo)

**a.** `dwars2` doet het omgekeerde van `dwars`. Zegt `stopt(p, p)` True, dan stopt `dwars2(p)` meteen. Zegt het False, dan gaat `dwars2(p)` eeuwig door. Geeft `dwars2(dwars2)` ook een tegenspraak? Leg uit.

**b.** Iemand zegt: "Laat `stopt` ook 'weet ik niet' mogen zeggen." Kan zo'n `stopt2` bestaan? Leg uit.

**c.** Wanneer heeft zo'n `stopt2` nut?

**d.** In het bewijs krijgt `dwars` zichzelf als invoer. Waarom kan dat ook bij een Turingmachine? Denk aan de regels op papier uit de vorige lessen.

## Opdracht 7: 3n+1 in Python

**a.** Pas de 3n+1-code uit opdracht 1 aan tot een functie `stappen(n)` die het aantal stappen teruggeeft. Controleer: `stappen(6)` moet 8 zijn en `stappen(27)` moet 111 zijn.

**b.** Zoek met een lus het getal van 1 tot en met 99 met de meeste stappen. Welk getal is het, en hoeveel stappen kost het?

**c.** Schrijf `stopt_misschien(n, maximum)`. De functie geeft `True` als het programma binnen `maximum` stappen bij 1 is, en anders `None` ("weet ik niet"). Wat geven `stopt_misschien(27, 50)` en `stopt_misschien(27, 200)`?

**d.** Wat zegt je antwoord bij c over een uur wachten?

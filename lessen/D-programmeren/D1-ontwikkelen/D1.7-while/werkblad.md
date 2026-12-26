# Werkblad D1.7: Herhalen met while

Naam: ............................................  Klas: ..............

**Dit leer je.** Je laat de computer iets herhalen zolang dat nodig is, zonder het steeds over te typen.

> **Zo werkt een while-lus.** Een lus herhaalt een blok. Elke keer dat het blok draait, heet een ronde. De computer stelt de vraag van de voorwaarde vóór elke ronde, ook vóór de eerste. Na het blok springt hij terug naar de vraag. Alleen daar kan de lus stoppen. Verandert het antwoord halverwege het blok, dan maakt de computer het blok eerst af. Een lus die telt, heet een tellus. Die heeft een start, een voorwaarde en een stap.

```python
teller = 3              # start
while teller > 0:       # voorwaarde: zolang dit waar is, ga je door
    print(teller)       # het blok: alles wat inspringt, wordt herhaald
    teller = teller - 1 # stap: zonder deze regel stopt de lus nooit
print("Start!")         # hier gaat het programma verder als de lus klaar is
```

Blijft je programma hangen? Stop het met de stopknop van je editor of met Ctrl + C.

## Opdracht 1: na hoeveel weken heeft Noor 100 euro?

Noor heeft 50 euro en spaart 15 euro per week. Na hoeveel weken heeft ze minstens 100 euro?

```python
saldo = 50
weken = 0
while saldo < 100:
    saldo = saldo + 15
    weken = weken + 1
print(weken)
```

Vul de spoortabel in: één regel voor elke keer dat de computer de vraag stelt. Is het antwoord "waar", schrijf dan op wat er na het blok in de vakjes zit. Vraag 1 doen we samen.

| vraag nr. | de vraag: `saldo < 100`? | `saldo` na het blok | `weken` na het blok |
| --- | --- | --- | --- |
| start | | 50 | 0 |
| 1 | 50 < 100: waar | | |
| 2 | | | |
| 3 | | | |
| 4 | | | |
| 5 | | | |
| 6 | | | |

Je hebt niet alle regels nodig. Zet een streep door de regels die overblijven.

Het programma print: ........

## Opdracht 2: volg de lus met een spoortabel (havo)

```python
n = 10
while n > 0:
    print(n)
    n = n - 3
print("klaar")
```

**a.** Vul de spoortabel in. Vraag 1 is al ingevuld.

| vraag nr. | de vraag: `n > 0`? | uitvoer | `n` na het blok |
| --- | --- | --- | --- |
| start | | | 10 |
| 1 | 10 > 0: waar | 10 | 7 |
| 2 | | | |
| 3 | | | |
| 4 | | | |
| 5 | | | |

**b.** Wat staat er op het scherm als het programma klaar is? Schrijf alle regels op.

**c.** Schrijf op hoe vaak de vraag is gesteld en hoe vaak het blok is uitgevoerd.

## Opdracht 3: schrijf tellussen

**a.** Schrijf eerst op wat er volgens jou op het scherm komt. Typ het programma daarna over en controleer.

```python
teller = 5
while teller > 0:
    print(teller)
    teller = teller - 1
print("Start!")
```

**b.** Laat het programma aftellen vanaf 100. Schrijf op hoeveel regels je moest veranderen.

**c.** Schrijf een programma dat optelt: 1, 2, 3, tot en met 20. Vul eerst in:

- start: ........................
- voorwaarde: ........................
- stap: ........................

**d.** Schrijf een programma dat de tafel van 7 print: 7, 14, 21, tot en met 70.

## Opdracht 4: zoek de fout in de lus

Voer deze programma's niet uit. Beantwoord bij elk programma drie vragen: wat komt er op het scherm, wat is er mis en hoe herstel je het?

**a.** De schrijver wil 1 tot en met 5 printen.

```python
teller = 1
while teller <= 5:
    print(teller)
```

op het scherm: ....................................................

wat is er mis: ....................................................

zo herstel je het: ................................................

**b.** De schrijver wil aftellen van 10 naar 1.

```python
teller = 10
while teller > 0:
    print(teller)
    teller = teller + 1
```

op het scherm: ....................................................

wat is er mis: ....................................................

zo herstel je het: ................................................

**c.** De schrijver wil 0 tot en met 5 printen.

```python
teller = 0
while teller > 5:
    print(teller)
    teller = teller + 1
print("klaar")
```

op het scherm: ....................................................

wat is er mis: ....................................................

zo herstel je het: ................................................

**d.** De schrijver wil 1 tot en met 5 printen.

```python
teller = 1
while teller <= 5:
    print(teller)
teller = teller + 1
```

op het scherm: ....................................................

wat is er mis: ....................................................

zo herstel je het: ................................................

**e.** (vwo) De schrijver wil de oneven getallen onder de 10 printen.

```python
i = 1
while i != 10:
    print(i)
    i = i + 2
```

op het scherm: ....................................................

wat is er mis: ....................................................

zo herstel je het: ................................................

## Opdracht 5: blijf vragen tot het wachtwoord klopt

Een lus hoeft niet te tellen. Dit programma blijft om een wachtwoord vragen:

```python
wachtwoord = input("Wachtwoord? ")
while wachtwoord != "sesam":
    print("Fout.")
    wachtwoord = input("Wachtwoord? ")
print("Welkom!")
```

**a.** Je typt `open`, daarna `Sesam` en daarna `sesam`. Wat staat er op het scherm? Voorspel het en controleer het daarna op de computer.

**b.** Waarom staat de regel met `input` er twee keer in? Leg uit in een of twee zinnen.

**c.** Laat het programma tellen hoe vaak je een wachtwoord hebt ingetypt. Aan het eind print het bijvoorbeeld: `Welkom! Je had 3 pogingen nodig.`

Test met `open`, `abc` en `sesam`: er moet 3 uitkomen. Klopt het niet? Kijk bij welk getal je begint te tellen.

## Opdracht 6: wanneer is je spaargeld verdubbeld? (vwo)

Je zet 1000 euro op een spaarrekening. Elk jaar komt er 3% rente bij. Dat reken je uit met `saldo = saldo * 1.03`.

**a.** Schrijf een programma dat uitrekent na hoeveel jaar je saldo minstens 2000 euro is.

**b.** Begin met 500 euro. Duurt het korter, langer of even lang voordat je minstens 1000 euro hebt? Voorspel het en probeer het daarna.

**c.** Leg uit wat je bij b ziet.

**d.** De bank verlaagt de rente naar 0%. Wat doet je programma dan? Leg het uit zonder het te proberen.

**e.** Bij opdracht 3c zie je aan de code hoeveel rondes de lus maakt. Waarom zie je dat hier niet? Kun je het met machten toch uitrekenen?

## Opdracht 7: de rij van 3n + 1 (extra)

Kies een heel getal groter dan 1. Is het even, deel het dan door 2. Is het oneven, doe het dan keer 3 en tel er 1 bij op. Herhaal dat tot je bij 1 uitkomt.

Voorbeeld met 6: 6, 3, 10, 5, 16, 8, 4, 2, 1. Dat zijn 8 stappen.

**a.** Schrijf een programma dat een getal vraagt, de rij print en aan het eind zegt hoeveel stappen het waren. Even of oneven controleer je met `% 2`. Delen doe je met `//`, zodat het een heel getal blijft.

**b.** Hoeveel stappen kost het getal 27?

Niemand heeft ooit een getal gevonden waarbij deze lus niet stopt. Niemand heeft ook kunnen bewijzen dat zo'n getal niet bestaat.

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Kijk bij elke vraag eerst wat er nu in `saldo` zit.
- **Opdracht 1, hint 2.** In ronde 1 is `50 < 100` waar. Tel dan 15 bij `saldo` op en 1 bij `weken`.
- **Opdracht 2, hint 1.** Neem de laatste `n` uit de regel erboven. Is die groter dan 0?
- **Opdracht 2, hint 2.** In vraag 2 is `n` 7. Dat is groter dan 0, dus print je 7 en reken je 7 - 3 uit.
- **Opdracht 3, hint 1.** Kijk naar de drie onderdelen. Waar begin je, tot wanneer ga je door, wat verandert er?
- **Opdracht 3, hint 2.** Bij c begin je met `teller = 1`. Moet 20 nog wel of niet meer door de lus?
- **Opdracht 3, hint 3.** Bij d: de eerste regel is `getal = 7`. Hoeveel komt er elke ronde bij?
- **Opdracht 4, hint 1.** Speel de computer voor twee of drie rondes. Wat verandert er?
- **Opdracht 4, hint 2.** Kijk per programma naar drie dingen: de stap, de richting van de stap en de voorwaarde.
- **Opdracht 5, hint 1.** Wat moet er in het vakje zitten voordat de vraag voor het eerst wordt gesteld?
- **Opdracht 5, hint 2.** Is `Sesam` dezelfde tekst als `sesam`? Kijk naar de hoofdletter.
- **Opdracht 5, hint 3.** Bij c: maak vóór de lus een vakje `pogingen`. Hoe vaak is er dan al gevraagd?
- **Opdracht 6, hint 1.** Kijk naar opdracht 1. Welk vakje telt daar de rondes?
- **Opdracht 6, hint 2.** Begin met `saldo = 1000` en `jaren = 0`. Zolang wat waar is, ga je door?
- **Opdracht 7, hint 1.** In de lus staat een `if`. Welke vraag stel je over het getal?
- **Opdracht 7, hint 2.** Begin met `while n != 1:`. In het blok komt `if n % 2 == 0:`.

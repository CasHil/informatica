# Werkblad D1.7: Herhalen met while

Naam: ............................................  Klas: ..............

> **Zo werkt een while-lus.** Een lus herhaalt een blok; elke keer dat het blok draait, heet een ronde. Een lus die telt, met een start, een voorwaarde en een stap, heet een tellus. De computer stelt de vraag van de voorwaarde vóór elke ronde, ook vóór de eerste. Na het blok springt hij terug naar de vraag.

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

**c.** Hoe vaak is de vraag gesteld? En hoe vaak is het blok uitgevoerd?

## Opdracht 3: schrijf tellussen

**a.** Wat komt er op het scherm? Voorspel het, typ het programma over en controleer.

```python
teller = 5
while teller > 0:
    print(teller)
    teller = teller - 1
print("Start!")
```

**b.** Laat het programma aftellen vanaf 100. Hoeveel regels moest je veranderen?

**c.** Schrijf een programma dat optelt: 1, 2, 3, tot en met 20. Vul eerst in:

- start: ........................
- voorwaarde: ........................
- stap: ........................

**d.** Schrijf een programma dat de tafel van 7 print: 7, 14, 21, tot en met 70.

## Opdracht 4: zoek de fout in de lus

Voer deze programma's niet uit. Vul bij elk programma de drie regels in.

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

**b.** Waarom staat de regel met `input` er twee keer in?

**c.** Laat het programma tellen hoe vaak je een wachtwoord hebt ingetypt. Aan het eind print het bijvoorbeeld: `Welkom! Je had 3 pogingen nodig.`

## Opdracht 6: wanneer is je spaargeld verdubbeld? (vwo)

Je zet 1000 euro op een spaarrekening. Elk jaar komt er 3% rente bij. Dat reken je uit met `saldo = saldo * 1.03`.

**a.** Schrijf een programma dat uitrekent na hoeveel jaar je saldo minstens 2000 euro is.

**b.** Begin met 500 euro. Duurt het korter, langer of even lang voordat je minstens 1000 euro hebt? Voorspel het en probeer het daarna.

**c.** Leg uit wat je bij b ziet.

**d.** De bank verlaagt de rente naar 0%. Wat doet je programma dan? Leg het uit zonder het te proberen.

**e.** Waarom kun je bij deze opdracht niet vooraf zeggen hoeveel rondes de lus maakt?

## Opdracht 7: de rij van 3n + 1 (extra)

Kies een heel getal groter dan 1. Is het even, deel het dan door 2. Is het oneven, doe het dan keer 3 en tel er 1 bij op. Herhaal dat tot je bij 1 uitkomt.

Voorbeeld met 6: 6, 3, 10, 5, 16, 8, 4, 2, 1. Dat zijn 8 stappen.

**a.** Schrijf een programma dat een getal vraagt, de rij print en aan het eind zegt hoeveel stappen het waren. Even of oneven controleer je met `% 2`. Delen doe je met `//`, zodat het een heel getal blijft.

**b.** Hoeveel stappen kost het getal 27?

Niemand heeft ooit een getal gevonden waarbij deze lus niet stopt. Niemand heeft ook kunnen bewijzen dat zo'n getal niet bestaat.

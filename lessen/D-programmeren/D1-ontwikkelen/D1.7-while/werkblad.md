# Werkblad D1.7: Herhalen met while

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Dit heb je nodig:

```python
teller = 3              # start
while teller > 0:       # voorwaarde: zolang dit waar is, ga je door
    print(teller)       # het blok: alles wat inspringt, wordt herhaald
    teller = teller - 1 # stap: zonder deze regel stopt de lus nooit
print("Start!")         # hier gaat het programma verder als de lus klaar is
```

- De computer stelt de vraag van de voorwaarde **voor elke ronde**, ook voor de eerste.
- Na het blok springt hij terug naar de vraag.
- Blijft je programma hangen? Stop het met de stopknop van je editor of met Ctrl + C.

## Opdracht 1: samen, een spoortabel invullen (traceren)

Noor heeft 50 euro. Ze spaart 15 euro per week. Na hoeveel weken heeft ze minstens 100 euro?

```python
saldo = 50
weken = 0
while saldo < 100:
    saldo = saldo + 15
    weken = weken + 1
print(weken)
```

Speel de computer. Elke regel van de tabel is één keer dat de computer de vraag stelt. Is het antwoord "waar", vul dan in wat er na het blok in de vakjes zit. Ronde 1 doen we samen.

| ronde | de vraag: `saldo < 100`? | `saldo` na het blok | `weken` na het blok |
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

## Opdracht 2: een spoortabel alleen (havo)

```python
n = 10
while n > 0:
    print(n)
    n = n - 3
print("klaar")
```

**a.** (traceren) Vul de spoortabel in. Ronde 1 is al ingevuld.

| ronde | de vraag: `n > 0`? | uitvoer | `n` na het blok |
| --- | --- | --- | --- |
| start | | | 10 |
| 1 | 10 > 0: waar | 10 | 7 |
| 2 | | | |
| 3 | | | |
| 4 | | | |
| 5 | | | |

**b.** (traceren) Wat staat er op het scherm als het programma klaar is? Schrijf alle regels op.

**c.** (traceren) Hoe vaak is de vraag gesteld? En hoe vaak is het blok uitgevoerd?

## Opdracht 3: tellussen schrijven (havo en vwo, computer)

**a.** (traceren) Typ het aftelprogramma over, voorspel de uitvoer en voer het uit.

```python
teller = 5
while teller > 0:
    print(teller)
    teller = teller - 1
print("Start!")
```

**b.** (schrijven) Laat het programma aftellen vanaf 100. Hoeveel regels moest je veranderen?

**c.** (schrijven) Schrijf een nieuw programma dat **optelt**: 1, 2, 3, tot en met 20. Schrijf eerst op:

- start: ........................
- voorwaarde: ........................
- stap: ........................

**d.** (schrijven) Schrijf een programma dat de tafel van 7 print: 7, 14, 21, tot en met 70.

## Opdracht 4: lussen die niet doen wat de schrijver wil (havo: a tot en met d, vwo: alles)

Voer deze programma's **niet** uit. Schrijf bij elk programma op wat er op het scherm komt, wat er mis is, en hoe je het herstelt.

**a.** (uitleggen) De schrijver wil 1 tot en met 5 printen.

```python
teller = 1
while teller <= 5:
    print(teller)
```

**b.** (uitleggen) De schrijver wil aftellen van 10 naar 1.

```python
teller = 10
while teller > 0:
    print(teller)
    teller = teller + 1
```

**c.** (uitleggen) De schrijver wil 0 tot en met 5 printen.

```python
teller = 0
while teller > 5:
    print(teller)
    teller = teller + 1
print("klaar")
```

**d.** (uitleggen) De schrijver wil 1 tot en met 5 printen.

```python
teller = 1
while teller <= 5:
    print(teller)
teller = teller + 1
```

**e.** (vwo, uitleggen) De schrijver wil de oneven getallen onder de 10 printen.

```python
i = 1
while i != 10:
    print(i)
    i = i + 2
```

## Opdracht 5: blijf vragen tot het klopt (vwo in de les, havo huiswerk, computer)

Een lus hoeft niet te tellen. Dit programma blijft om een wachtwoord vragen:

```python
wachtwoord = input("Wachtwoord? ")
while wachtwoord != "sesam":
    print("Fout.")
    wachtwoord = input("Wachtwoord? ")
print("Welkom!")
```

**a.** (traceren) Voorspel eerst. Je typt `open`, daarna `Sesam` en daarna `sesam`. Wat staat er op het scherm?

**b.** (uitleggen) Typ het programma over en controleer je voorspelling. Waarom staat de regel met `input` er twee keer in?

**c.** (schrijven) Pas het programma aan zodat het telt hoe vaak je een wachtwoord hebt ingetypt. Aan het eind print het bijvoorbeeld: `Welkom! Je had 3 pogingen nodig.`

## Opdracht 6: wanneer is je spaargeld verdubbeld? (vwo, computer)

Je zet 1000 euro op een spaarrekening. Elk jaar komt er 3% rente bij. Dat reken je uit met `saldo = saldo * 1.03`.

**a.** (schrijven) Schrijf een programma dat uitrekent na hoeveel jaar je saldo minstens 2000 euro is.

**b.** (uitleggen) Begin nu met 500 euro en zoek uit wanneer je minstens 1000 euro hebt. Voorspel eerst: duurt het korter, langer of even lang? Leg uit wat je ziet.

**c.** (uitleggen) De bank verlaagt de rente naar 0%. Wat doet jouw programma dan? Leg uit waarom, zonder het te proberen.

**d.** (uitleggen) Waarom kun je bij deze opdracht niet vooraf zeggen hoeveel rondes de lus maakt?

## Opdracht 7: extra, de rij van 3n + 1

Kies een heel getal groter dan 1. Is het even, deel het dan door 2. Is het oneven, doe het dan keer 3 en tel er 1 bij op. Herhaal dat tot je bij 1 uitkomt.

Voorbeeld met 6: 6, 3, 10, 5, 16, 8, 4, 2, 1. Dat zijn 8 stappen.

**a.** (schrijven) Schrijf een programma dat een getal vraagt, de rij print en aan het eind zegt hoeveel stappen het waren. Even of oneven controleer je met `% 2`. Delen doe je met `//`, zodat het een heel getal blijft.

**b.** (traceren) Hoeveel stappen kost het getal 27?

Niemand heeft ooit een getal gevonden waarbij deze lus niet stopt. Niemand heeft ook kunnen bewijzen dat zo'n getal niet bestaat.

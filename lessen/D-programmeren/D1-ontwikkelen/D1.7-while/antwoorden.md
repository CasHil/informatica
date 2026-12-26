# Antwoorden D1.7: Herhalen met while

Alle programma's zijn uitgevoerd met Python 3.15. De uitvoer staat erbij.

## Opdracht 1

(T1)

| vraag nr. | de vraag: `saldo < 100`? | `saldo` na het blok | `weken` na het blok |
| --- | --- | --- | --- |
| start | | 50 | 0 |
| 1 | 50 < 100: waar | 65 | 1 |
| 2 | 65 < 100: waar | 80 | 2 |
| 3 | 80 < 100: waar | 95 | 3 |
| 4 | 95 < 100: waar | 110 | 4 |
| 5 | 110 < 100: niet waar | de lus stopt | |

Regel 6 blijft leeg. Het programma print: **4**.

Veelgemaakte fouten:

- 3: gestopt bij 95. De vraag is `saldo < 100`, en 95 is kleiner dan 100. Er komt dus nog een ronde.
- 3: midden in het blok gestopt zodra `saldo` 110 is. De computer maakt het blok eerst af, dus er komt nog 1 bij `weken`.
- 5: de vraag die "niet waar" oplevert, is meegeteld als ronde. Na die vraag wordt het blok niet uitgevoerd, dus het is geen ronde.
- 110: dat is het saldo. Het programma print `weken`.

Let op: het saldo komt uit op 110, niet op 100. De lus stopt niet op het moment dat het saldo over de 100 gaat. Hij stopt pas als de vraag opnieuw gesteld wordt.

## Opdracht 2

**a.** (T1)

| vraag nr. | de vraag: `n > 0`? | uitvoer | `n` na het blok |
| --- | --- | --- | --- |
| start | | | 10 |
| 1 | 10 > 0: waar | 10 | 7 |
| 2 | 7 > 0: waar | 7 | 4 |
| 3 | 4 > 0: waar | 4 | 1 |
| 4 | 1 > 0: waar | 1 | -2 |
| 5 | -2 > 0: niet waar | de lus stopt | |

**b.** (T1)

```text
10
7
4
1
klaar
```

**c.** (T2) De vraag is 5 keer gesteld, het blok is 4 keer uitgevoerd. De vraag wordt altijd één keer vaker gesteld: de laatste keer is het antwoord "niet waar".

Veelgemaakte fout: stoppen bij n = 1 omdat "er geen 3 meer af kan". De computer kijkt alleen naar de vraag: 1 is groter dan 0, dus er komt nog een ronde. Daarna zit er -2 in `n`.

## Opdracht 3

**a.** (T1) Uitvoer: `5`, `4`, `3`, `2`, `1` en `Start!`, elk op een eigen regel.

**b.** (T1) Eén regel: `teller = 5` wordt `teller = 100`. Het programma blijft vijf regels lang. Dat is het antwoord op de vraag van het begin van de les: 5 regels in plaats van 101.

**c.** (T2) Start: `teller = 1`. Voorwaarde: `teller <= 20`. Stap: `teller = teller + 1`.

```python
teller = 1
while teller <= 20:
    print(teller)
    teller = teller + 1
```

Ook goed: `teller < 21`. Veelgemaakte fout: `teller < 20`, dan stopt de rij bij 19.

**d.** (T2)

```python
getal = 7
while getal <= 70:
    print(getal)
    getal = getal + 7
```

Uitvoer: 7, 14, 21, 28, 35, 42, 49, 56, 63, 70. Ook goed: een teller van 1 tot en met 10 en `print(teller * 7)`.

## Opdracht 4

**a.** (T2) Het scherm loopt vol met het getal 1. De stap ontbreekt, dus `teller` blijft 1 en `1 <= 5` blijft waar. Herstel: zet `teller = teller + 1` als laatste regel in het blok.

**b.** (T2) Op het scherm komt 10, 11, 12 en zo verder, zonder einde. De stap gaat de verkeerde kant op: `teller` wordt steeds groter en blijft dus groter dan 0. Herstel: `teller = teller - 1`.

**c.** (T2) Op het scherm komt alleen `klaar`. De vraag wordt ook voor de eerste ronde gesteld: `0 > 5` is niet waar, dus het blok wordt nul keer uitgevoerd. Herstel: `while teller <= 5:`.

Een lus die nul rondes maakt, is geen fout van Python. Soms is het precies wat je wilt.

**d.** (T2) Het scherm loopt vol met het getal 1. De stap staat er wel, maar hij springt niet in. Hij hoort daardoor niet bij het blok en komt pas aan de beurt als de lus klaar is. Dat gebeurt nooit. Herstel: laat `teller = teller + 1` inspringen.

**e.** (I) Op het scherm komt 1, 3, 5, 7, 9, 11, 13 en zo verder, zonder einde. `i` is nooit precies 10: hij springt van 9 naar 11. `i != 10` blijft dus altijd waar. Herstel: `while i < 10:`.

Les voor later: gebruik bij een tellus liever `<` of `<=` dan `!=`. Dan stopt de lus ook als je net over de grens stapt.

## Opdracht 5

**a.** (T1)

```text
Wachtwoord? open
Fout.
Wachtwoord? Sesam
Fout.
Wachtwoord? sesam
Welkom!
```

`Sesam` met een hoofdletter is een andere tekst dan `sesam`.

**b.** (I) De eerste `input` zorgt dat het vakje `wachtwoord` bestaat voordat de vraag voor het eerst gesteld wordt. Dat is de start. De tweede `input` staat in het blok en is de stap: hij verandert het vakje, zodat het antwoord op de vraag kan veranderen. Zonder de tweede `input` blijft het programma eindeloos `Fout.` printen.

**c.** (T2)

```python
wachtwoord = input("Wachtwoord? ")
pogingen = 1
while wachtwoord != "sesam":
    print("Fout.")
    wachtwoord = input("Wachtwoord? ")
    pogingen = pogingen + 1
print("Welkom! Je had", pogingen, "pogingen nodig.")
```

Met de invoer `open`, `abc`, `sesam` print het programma aan het eind `Welkom! Je had 3 pogingen nodig.`

`pogingen` begint op 1, omdat er vóór de lus al één keer is gevraagd. Veelgemaakte fout: beginnen op 0, dan is de uitkomst één te laag.

## Opdracht 6

**a.** (T2)

```python
saldo = 1000
jaren = 0
while saldo < 2000:
    saldo = saldo * 1.03
    jaren = jaren + 1
print("Na", jaren, "jaar heb je", saldo, "euro.")
```

Uitvoer: `Na 24 jaar heb je 2032.794106460404 euro.` Het antwoord is **24 jaar**.

**b.** (T2) Even lang: ook 24 jaar. Het programma eindigt met ongeveer 1016,40 euro.

**c.** (I) Elk jaar wordt het saldo 1,03 keer zo groot, wat het beginbedrag ook is. Verdubbelen hangt alleen af van het percentage.

**d.** (I) Het programma stopt nooit. `saldo * 1.00` is gelijk aan `saldo`, dus het vakje verandert niet en `saldo < 2000` blijft waar. Er staat wel een stap in het blok, maar die verandert niets aan het antwoord op de vraag.

**e.** (I) Bij een tellus zie je het aantal rondes aan start, voorwaarde en stap. Hier staat het niet in de code: de lus stopt als het saldo hoog genoeg is. Met machten kun je het toch uitrekenen. 1,03 tot de macht 23 is ongeveer 1,97 en 1,03 tot de macht 24 ongeveer 2,03. Dus zijn het 24 rondes.

## Opdracht 7

**a.** (I)

```python
n = int(input("Kies een heel getal groter dan 1: "))
stappen = 0
print(n)
while n != 1:
    if n % 2 == 0:
        n = n // 2
    else:
        n = 3 * n + 1
    print(n)
    stappen = stappen + 1
print("Dat waren", stappen, "stappen.")
```

Met 6 print het programma 6, 3, 10, 5, 16, 8, 4, 2, 1 en `Dat waren 8 stappen.`

**b.** (T1) 111 stappen. Onderweg komt de rij tot 9232.

## Slide 2, 8, 10 en 12

- Slide 2: A. Uitvoer `3` en `2`.
- Slide 8: A. Uitvoer `1`, `2`, `3`.
- Slide 10: B, `getal <= 10`.
- Slide 12: C, het programma stopt nooit (10, 11, 12 en zo verder).

## Exit-ticket

1. (T1) `16`. `n` wordt 2, 4, 8 en 16. Bij 16 is `16 < 10` niet waar en stopt de lus. De `print` staat buiten het blok en wordt één keer uitgevoerd. Wie 8 antwoordt, denkt dat de lus stopt voordat `n` te groot wordt.
2. (T1) Bijvoorbeeld:

   ```python
   getal = 10
   while getal <= 50:
       print(getal)
       getal = getal + 10
   ```

   Let op de drie onderdelen: start, voorwaarde en stap. Ook goed: `getal < 51` of `getal < 60`. Veelgemaakte fouten: `getal < 50` (de 50 ontbreekt), de stap vergeten (de lus stopt nooit) en `getal = 0` als start (dan begint de rij bij 0).
3. (T2) De lus stopt nooit: het programma blijft hetzelfde getal printen. Daan stopt het programma met de stopknop van de editor of met Ctrl + C. Daarna zet hij `teller = teller - 1` in het blok. Veelgemaakte fouten: "de computer geeft een foutmelding" (er is geen fout, de lus blijft gewoon doorgaan) en alleen zeggen wat er gebeurt, niet wat Daan doet.
4. Eigen antwoord. Gebruik deze antwoorden voor de start van D1.8.

# Werkblad N2.6: Zo werkt RSA

Naam: ............................................  Klas: ..............

Regels voor dit werkblad: A is 1, B is 2, tot en met Z is 26. Het slot is `pow(m, e, n)`. De sleutel is `pow(c, d, n)`. Je mag een rekenmachine gebruiken.

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## Opdracht 1: een sleutel maken

Een sleutel maak je van twee priemgetallen p en q. Je rekent: `n = p * q` en `phi = (p - 1) * (q - 1)`. Dan kies je e (zonder gemeenschappelijke deler met phi) en zoek je d met `e * d % phi == 1`.

**a.** Ik doe voor: p = 3, q = 11. Dan is n = ........ en phi = ........

**b.** Wij doen samen: e = 3. Zoek d. Vul de tabel in tot de rest 1 is.

| d | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 3 × d | | | | | | | |
| rest bij 20 | | | | | | | |

d = ........

**c.** Nu jij: p = 3, q = 23 en e = 3. Bereken n, phi en d. Schrijf je tussenstappen op.

n = ........  phi = ........  d = ........

**d.** (huiswerk) Met n = 33, e = 3 en d = 7: versleutel m = 5 (de E). Ontsleutel daarna het resultaat met een rekenmachine of met `pow` in Python. Welk getal krijg je?

## Opdracht 2: het programma

Typ of kopieer dit programma in je editor (Thonny of een andere). Twee hulpfuncties zijn nieuw: `ord("A")` geeft het nummer van een letter in Python (65 voor de A) en `chr(65)` geeft bij dat nummer de letter terug. Met `ord(letter) - 64` wordt A dus 1, B wordt 2 en zo verder.

```python
n = 55
e = 3
d = 27

def versleutel(woord):
    uit = []
    for letter in woord:
        m = ord(letter) - 64
        uit.append(pow(m, e, n))
    return uit

def ontsleutel(lijst):
    woord = ""
    for c in lijst:
        m = pow(c, d, n)
        woord = woord + chr(m + 64)
    return woord

print(versleutel("HI"))
```

**a. (traceren)** Voorspel wat het programma laat zien. Voer het dan uit. Klopt het met slide 9?

Mijn voorspelling: ........................  Uitvoer: ........................

**b. (traceren)** Sam stuurt je dit bericht: `[31, 20, 15, 11]`. Ontsleutel het met het programma. Wat staat er?

**c. (huiswerk, uitleggen)** Test of het slot voor elk getal van 0 tot en met 54 terugkomt. Voeg dit toe en voer het uit:

```python
fouten = 0
for m in range(n):
    c = pow(m, e, n)
    if pow(c, d, n) != m:
        fouten = fouten + 1
print(fouten)
```

Wat laat het zien? Verander daarna d in 26. Wat laat het nu zien, en wat zegt dat over d?

**d. (huiswerk, uitleggen)** Voer `print(versleutel("HALLO"))` uit. Wat valt je op bij de twee L's? Waarom is dat voor een aanvaller handig?

## Opdracht 3: je eigen sleutel (huiswerk)

Kies p = 7 en q = 11.

**a.** Bereken n en phi.

**b. (schrijven)** Kies e = 7. Controleer dat 7 geen deler gemeen heeft met phi. Zoek d met een lus in Python (zoals op slide 11).

**c. (uitleggen)** Waarom mag e = 5 hier niet? Denk aan `e * d % phi`: welke resten kun je krijgen als e een deler van phi is?

**d.** Versleutel de T (20) met je eigen sleutel en ontsleutel het weer.

## Opdracht 4: de aanvaller (verdieping in de les: a en b)

Daan heeft het open slot n = 143, e = 7 gepubliceerd. Je onderschept dit bericht: `[104, 115, 47, 132]`. Je kent d niet.

**a. (schrijven)** Vul de functie aan en voer hem uit voor 143.

```python
def ontbind(n):
    for p in range(2, n):
        if ........:
            return p, n // p
```

p = ........  q = ........

**b. (schrijven)** Bereken phi, en zoek d met een lus voor e = 7 (zoals op slide 11).

phi = ........  d = ........

**c.** Ontsleutel het bericht met n = 143 en jouw d. Gebruik de functie `ontsleutel` uit opdracht 2, met aangepaste n en d. Wat staat er?

**d. (huiswerk, schrijven)** Meet hoe lang `ontbind` doet voor n = 10000019 * 10000079. Zet dit bovenaan: `import time`, en rond de aanroep: `start = time.perf_counter()` en `print(time.perf_counter() - start)`. Schat daarna hoe lang het zou duren bij priemgetallen van 20 cijfers. Elke twee cijfers erbij maakt het ongeveer honderd keer zoveel werk.

## Opdracht 5: zonder d lezen (verdieping, huiswerk)

Je onderschept `[17, 1, 23, 23, 20]` met n = 55 en e = 3. Je kent d niet, maar je kent de open sleutel. Je kunt alle 26 letters zelf versleutelen.

**a.** Maak een tabel in Python:

```python
tabel = {}
for m in range(1, 27):
    tabel[pow(m, e, n)] = chr(m + 64)
```

**b. (traceren)** Zet het bericht om met de tabel. Wat staat er?

**c. (uitleggen)** Waarom werkt dit, en wat zou je anders doen om het onmogelijk te maken?

## Opdracht 6: een handtekening (extra)

Draai het om: Sam versleutelt een getal met zijn private sleutel d. Iedereen met e kan controleren dat het van hem komt. In N2.3 was dit een doosje: dit is hoe het met getallen gaat.

**a.** Neem n = 55, e = 3, d = 27 en m = 8. Bereken `s = pow(8, 27, 55)`. Controleer `pow(s, 3, 55)`. Wat komt eruit?

**b.** Waarom kan alleen Sam s maken, terwijl iedereen het kan controleren?

## Exit-ticket

1. Waarom mag iedereen n en e kennen?

2. n = 33, e = 3. Versleutel m = 4.

3. p = 5, q = 13, e = 5. Is d = 29 goed? Laat zien hoe je het weet.

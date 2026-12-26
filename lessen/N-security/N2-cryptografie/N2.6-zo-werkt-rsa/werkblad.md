# Werkblad N2.6: Hoe RSA-versleuteling werkt

Naam: ............................................  Klas: ..............

**Dit leer je.** Je maakt zelf een geheimschrift met twee sleutels, alleen door te rekenen.

> **Regels voor dit werkblad**
>
> A is 1, B is 2, tot en met Z is 26. Het slot is `pow(m, e, n)`. De sleutel is `pow(c, d, n)`. `pow(m, e, n)` is hetzelfde als `m ** e % n`. Hierin is m het getal van je letter en c het versleutelde getal. Je mag een rekenmachine gebruiken.

## Opdracht 1: Maak een sleutel

Een sleutel maak je van twee priemgetallen p en q. Je rekent: `n = p * q` en `phi = (p - 1) * (q - 1)`. Dan kies je e (e en phi hebben geen gemeenschappelijke deler, behalve 1) en zoek je d met `e * d % phi == 1`.

**a.** Neem p = 3 en q = 11. Bereken n en phi.

n = ........  phi = ........

**b.** Neem e = 3. Vul de tabel in tot de rest 1 is. Bij d = 1 is 3 × d gelijk aan 3, met rest 3.

| d | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 3 × d | | | | | | | | | |
| rest na delen door 20 | | | | | | | | | |

d = ........

**c.** Neem p = 3, q = 23 en e = 3. Bereken n, phi en d. Schrijf je tussenstappen op.

n = ........  phi = ........  d = ........

**d.** Neem n = 33, e = 3 en d = 7. Versleutel m = 5 (de E). c = ........

**e.** Ontsleutel het getal dat je bij d kreeg. Gebruik `pow` in Python. Welk getal krijg je? ........

## Opdracht 2: Voer het programma uit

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

**a.** Voorspel wat het programma laat zien. Voer het daarna uit.

Mijn voorspelling: ........................  Uitvoer: ........................

**b.** Volg de lus van `versleutel("HI")`. De eerste ronde staat erin. Vul de tweede ronde in.

| ronde | letter | m | `pow(m, e, n)` | `uit` na deze ronde |
| --- | --- | --- | --- | --- |
| 1 | H | 8 | 17 | [17] |
| 2 | I | | | |

**c.** Sam stuurt je dit bericht: `[31, 20, 15, 11]`. Ontsleutel het met `ontsleutel` uit het programma. Wat staat er?

**d.** Test of het slot voor elk getal van 0 tot en met 54 terugkomt. Voeg dit toe en voer het uit:

```python
fouten = 0
for m in range(n):
    c = pow(m, e, n)
    if pow(c, d, n) != m:
        fouten = fouten + 1
print(fouten)
```

Welk getal laat de test zien? ........

**e.** Verander d in 26 en voer de test opnieuw uit. Welk getal laat hij nu zien? ........

**f.** Welke d werkt zeker? Schrijf de regel op waaraan d moet voldoen: ........................

**g.** Voer `print(versleutel("HALLO"))` uit. Wat valt je op bij de twee L's?

**h.** Leg uit waarom dat handig is voor een aanvaller.

## Opdracht 3: Maak je eigen sleutel

Kies p = 7 en q = 11.

**a.** Bereken n en phi.

**b.** Kies e = 7. Controleer dat 7 geen deler gemeen heeft met phi.

**c.** Zoek d met een lus in Python.

**d.** Leg uit waarom e = 5 hier niet mag. Denk aan `e * d % phi`: welke resten kun je krijgen als e een deler van phi is?

**e.** Versleutel de T (20) met je eigen sleutel en ontsleutel het weer.

## Opdracht 4: Kraak de sleutel als aanvaller (verdieping)

Ontbinden is een getal schrijven als product van priemgetallen. Daan heeft het open slot n = 143, e = 7 gepubliceerd. Je onderschept dit bericht: `[104, 115, 47, 132]`. Je kent d niet.

**a.** Vul de functie aan en voer hem uit voor 143.

```python
def ontbind(n):
    for p in range(2, n):
        if ........:
            return p, n // p
```

p = ........  q = ........

**b.** Bereken phi.

phi = ........

**c.** Zoek d met een lus voor e = 7.

d = ........

**d.** Ontsleutel het bericht met n = 143 en jouw d. Gebruik de functie `ontsleutel` uit opdracht 2, met aangepaste n en d. Wat staat er?

**e.** Meet hoe lang `ontbind` doet over n = 10000019 * 10000079. Zet `import time` bovenaan, `start = time.perf_counter()` vóór de aanroep en `print(time.perf_counter() - start)` erna.

**f.** Schat hoe lang het zou duren bij priemgetallen van 20 cijfers. Elke twee cijfers per priemgetal erbij maakt het ongeveer honderd keer zoveel werk.

## Opdracht 5: Lees een bericht zonder d (verdieping)

Je onderschept `[1, 26, 26, 15, 23]` met n = 55 en e = 3. Je kent d niet, maar je kent de open sleutel. Je kunt alle 26 letters zelf versleutelen.

**a.** Maak een tabel in Python:

```python
tabel = {}
for m in range(1, 27):
    tabel[pow(m, e, n)] = chr(m + 64)
```

**b.** Zoek elk getal van het bericht op in `tabel`. Wat staat er?

**c.** Leg uit waarom dit werkt.

**d.** Wat zou je anders doen om dit onmogelijk te maken?

## Opdracht 6: Zet een handtekening (extra)

Draai het om: Sam versleutelt een getal met zijn private sleutel d. Iedereen met e kan controleren dat het van hem komt. In de les over handtekeningen sloot Sam een hash af met zijn private sleutel; hier doe je dat met getallen.

**a.** Neem n = 55, e = 3, d = 27 en m = 8. Bereken `s = pow(8, 27, 55)` en daarna `pow(s, 3, 55)`. Wat komt eruit?

**b.** Waarom kan alleen Sam s maken, terwijl iedereen het kan controleren?

**c.** Kan Eve zonder d toch een paar m en s maken dat bij de controle klopt? Bedenk hoe, en probeer het. Leg uit waarom Sam daarom niet het bericht zelf ondertekent, maar de hash.

## Exit-ticket

1. Waarom mag iedereen n en e kennen?

2. n = 33, e = 3. Versleutel m = 4.

3. p = 5, q = 13, e = 5. Is d = 29 goed? Laat zien hoe je het weet.

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Schrijf bij elke stap de regel uit de inleiding over, met jouw getallen erin.
- **Opdracht 1, hint 2.** Bij b en c: welke rest wil je overhouden?
- **Opdracht 1, hint 3.** Bij d: wat doet het slot uit het kader met jouw m? Werk eerst de macht uit, dan de rest.
- **Opdracht 2, hint 1.** Bij a en b: wat is het nummer van de H in het alfabet, en van de I?
- **Opdracht 2, hint 2.** Bij c: welke functie uit het programma draait het slot terug, en wat geef je haar mee?
- **Opdracht 2, hint 3.** Bij h: kijk terug naar het briefje dat je kon kraken door letters te tellen.
- **Opdracht 3, hint 1.** Bij c: wanneer moet je lus stoppen, en wat verandert er elke ronde?
- **Opdracht 3, hint 2.** Bij d: reken `5 * d % 60` uit voor een paar waarden van d. Wat valt op?
- **Opdracht 4, hint 1.** Bij a: wanneer is p een deler van n? Denk aan `%`.
- **Opdracht 4, hint 2.** Bij c: gebruik de lus van opdracht 3, met jouw phi.
- **Opdracht 4, hint 3.** Bij f: tel hoeveel keer je er twee cijfers bij doet van 8 naar 20 cijfers.
- **Opdracht 5, hint 1.** Bij c: welke dingen weet de aanvaller, en wat kan hij daarmee zelf uitrekenen?
- **Opdracht 5, hint 2.** Bij d: hoe groot wordt de tabel als je niet per letter versleutelt?
- **Opdracht 6, hint 1.** Bij b: welk getal heb je nodig om s te maken, en wie heeft dat?
- **Opdracht 6, hint 2.** Bij c: begin eens niet met m, maar kies eerst s.

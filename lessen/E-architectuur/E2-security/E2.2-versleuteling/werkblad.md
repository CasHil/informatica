# Werkblad E2.2: Versleuteling

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Alfabetstrook, met de plek van elke letter (A is plek 0):

| A | B | C | D | E | F | G | H | I | J | K | L | M | N | O | P | Q | R | S | T | U | V | W | X | Y | Z |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 |

Versleutelen met sleutel 3: schuif elke letter 3 plekken vooruit (na Z begin je weer bij A). Ontsleutelen: schuif dezelfde plekken terug. Spaties blijven staan.

## Opdracht 0: ontdekken

**a.** Kies een woord van hoogstens zes letters (geen echte naam of wachtwoord). Versleutel het met sleutel 3. Ruil met je buurman of buurvrouw en ontsleutel zijn of haar briefje.

Mijn woord: ........................  Versleuteld: ........................

**b.** De juf onderschept dit briefje. Niemand weet de sleutel. Lees het.

`DL LALU WPGGH IPQ ZHT`

Welke sleutel was het? ........  Wat staat er? ................................

**c.** Hoe heb je het gevonden? Schrijf in één zin je aanpak.

## Opdracht 1: samen

**a.** Ontsleutel `RTWLJS` met sleutel 5. ................................

**b.** Versleutel `GEHEIM` met sleutel 3. ................................

**c.** Ontsleutel `OSQ REEV HI OERXMRI` met sleutel 4. ................................

## Opdracht 2: een briefje kraken (havo)

Dit briefje is gemaakt met een onbekende sleutel:

`FN INCCNW MN YANBNWCJCRN NNW MJP NNAMNA`

**a.** Welke letter komt in het briefje het vaakst voor? Welke letter komt in het Nederlands het vaakst voor? Hoeveel plekken schuiven die op?

**b.** Ontsleutel het briefje. Welke sleutel was het?

**c.** Wat gebeurt er als de verstuurder de spaties weglaat? Wordt het kraken moeilijker of niet? Leg uit in één zin.

**d.** (extra) Bedenk een zin van hoogstens 12 letters, versleutel hem met een sleutel naar keuze en laat je buurman of buurvrouw hem kraken. Hoeveel pogingen had die nodig?

## Opdracht 3: HTTP en HTTPS (havo in de les, vwo huiswerk)

Je logt op een site in met het verzonnen wachtwoord `zomer`. Op open wifi zit een meeluisteraar.

**a.** Wat ziet de meeluisteraar?

| | Wat ziet de meeluisteraar? |
| --- | --- |
| de site gebruikt HTTP | |
| de site gebruikt HTTPS | |

**b.** Waar gebeurt het versleutelen en ontsleutelen: in de toepassingslaag, in de logische laag of in de fysieke laag? In welke laag zit de meeluisteraar?

**c.** Zoek in de bedreigingen van E2.1 (afluisteren, diefstal of verlies, overbelasting, misbruik van een fout) de bedreiging waar HTTPS tegen helpt. Welke eigenschap beschermt het?

**d.** (huiswerk) Een laptop is gestolen. De schijf is versleuteld en de dief heeft de sleutel niet. Welke eigenschap blijft in stand? Welke eigenschap is wel geraakt voor de eigenaar?

## Opdracht 4: een sleutel afspreken met getallen (vwo)

Daan en Yara spreken openlijk af: p = 23 en g = 5. Daan kiest geheim getal 8, Yara kiest geheim getal 5. "x mod 23" is de rest bij deling door 23 (in Python: `x % 23`). Gebruik je rekenmachine.

**a.** Daan rekent A = 5^8 mod 23 en stuurt A naar Yara. Yara rekent B = 5^5 mod 23 en stuurt B naar Daan. Bereken A en B.

Tip: reken in stappen en neem na elke stap de rest. Voorbeeld: 5^2 = 25, rest 2. Dus 5^4 = 2 · 2 = 4, rest 4. Zo houd je kleine getallen.

**b.** Daan rekent B^8 mod 23, Yara rekent A^5 mod 23. Wat komt er uit? Wat valt je op?

**c.** (huiswerk) Een meeluisteraar ziet p, g, A en B, maar niet 8 of 5. Vind het geheim van Daan door 5^1, 5^2, ... mod 23 uit te rekenen tot je A tegenkomt. Hoeveel pogingen heb je nodig?

**d.** (huiswerk) In het echt is p een getal van meer dan 600 cijfers. Waarom werkt de methode van opdracht 4c dan niet meer?

## Opdracht 5: Caesar in Python (huiswerk, computer, havo en vwo)

```python
ALFABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"

def versleutel(tekst, sleutel):
    uit = ""
    for letter in tekst:
        plek = ALFABET.find(letter)
        if plek == -1:
            uit = uit + letter
        else:
            uit = uit + ALFABET[(plek + sleutel) % 26]
    return uit
```

`ALFABET.find(letter)` geeft de plek van de letter in het alfabet, of -1 als hij er niet in staat (bijvoorbeeld een spatie). `% 26` zorgt dat je na Z weer bij A begint.

**a.** (traceren) Voorspel wat `print(versleutel("GEHEIM", 3))` geeft. Typ de code over en controleer.

**b.** (traceren) Ontsleutelen is versleutelen met 26 min de sleutel. Ontsleutel `JHKHLP` (sleutel 3) met je functie.

**c.** (schrijven) Schrijf een `for`-lus die alle sleutels van 1 tot en met 25 probeert op `FN INCCNW MN YANBNWCJCRN NNW MJP NNAMNA` en elke uitkomst met de sleutel print. Bij welke sleutel staat er Nederlands?

**d.** (schrijven) Gebruik alleen een zelfverzonnen zin. Schrijf nooit een echt wachtwoord in je programma.

## Opdracht 6: hoeveel sleutels? (extra, havo en vwo)

Een computer probeert 1 biljoen (10^12) sleutels per seconde. Vul in; je mag Python gebruiken (`2**56`).

| Sleutellengte | Aantal sleutels | Tijd om ze allemaal te proberen |
| --- | --- | --- |
| 8 bit | 2^8 = | |
| 32 bit | 2^32 = | |
| 56 bit | 2^56 = | |
| 128 bit | 2^128 = | |

Eén bit erbij: hoeveel keer zoveel sleutels, dus hoeveel keer zoveel tijd?

## Wat snap je nog niet?

Schrijf één vraag op voor het begin van de volgende les.

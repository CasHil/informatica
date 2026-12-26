# Werkblad E2.2: Versleuteling: berichten geheimhouden

Naam: ............................................  Klas: ..............

**Dit leer je.** Je maakt berichten onleesbaar voor anderen en ontdekt wat het slotje in je browser doet.

Het alfabet, met onder elke letter de plek (A is plek 0):

| A | B | C | D | E | F | G | H | I | J | K | L | M | N | O | P | Q | R | S | T | U | V | W | X | Y | Z |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 |

> **Zo werkt de Caesar-code.** Versleutelen met sleutel 3: schuif elke letter 3 plekken vooruit. Na Z begin je weer bij A. Ontsleutelen: schuif evenveel plekken terug. Spaties blijven staan.

## Opdracht 0: kraak een geheim briefje

**a.** Kies een woord van hoogstens zes letters, geen naam of wachtwoord. Versleutel het met sleutel 3. Ruil daarna met je buur en ontsleutel het briefje van je buur.

Mijn woord: ........................  Versleuteld: ........................

Het woord van mijn buur: ........................

**b.** De juf onderschept dit briefje. Niemand weet de sleutel. Wat staat er?

`DL LALU WPGGH IPQ ZHT`

Welke sleutel was het? ........  Wat staat er? ................................

**c.** Hoe heb je het gevonden? Schrijf je aanpak op in één zin.

.................................................................................................

## Opdracht 1: versleutel en ontsleutel

**a.** Ontsleutel `RTWLJS` met sleutel 5. ................................

**b.** Versleutel `GEHEIM` met sleutel 3. ................................

**c.** Ontsleutel `OSQ REEV HI OERXMRI` met sleutel 4. ................................

## Opdracht 2: een briefje kraken (havo)

Dit briefje is gemaakt met een onbekende sleutel:

`FN INCCNW MN YANBNWCJCRN NNW MJP NNAMNA`

**a.** Vul in.

De letter die in het briefje het vaakst voorkomt: ........

De letter die in het Nederlands het vaakst voorkomt: ........

Aantal plekken van de ene naar de andere: ........

**b.** Ontsleutel het briefje. Welke sleutel was het?

Sleutel: ........  Bericht: ................................................

**c.** Stel, de verstuurder laat de spaties weg. Wordt het kraken dan moeilijker? Leg uit in één zin.

.................................................................................................

**d. (extra)** Versleutel een zin van hoogstens 12 letters met een sleutel naar keuze. Laat je buur hem kraken. Hoeveel pogingen had je buur nodig?

## Opdracht 3: HTTP en HTTPS

Je logt op open wifi in op een site, met het wachtwoord `zomer`. Iemand luistert mee.

**a.** Wat ziet de meeluisteraar? Vul de tabel in.

| | Wat ziet de meeluisteraar? |
| --- | --- |
| de site gebruikt HTTP | |
| de site gebruikt HTTPS | |

**b.** In welke laag gebeurt het versleutelen en ontsleutelen? En in welke laag zit de meeluisteraar?

.................................................................................................

**c.** Tegen welke bedreiging uit de vorige les helpt HTTPS: afluisteren, diefstal of verlies, overbelasting of misbruik van een fout? Welke eigenschap beschermt het?

.................................................................................................

**d.** Een laptop is gestolen. De schijf is versleuteld en de dief heeft de sleutel niet. Welke eigenschap blijft beschermd? En welke is voor de eigenaar wel geraakt?

.................................................................................................

**e.** Bo zegt: "Er staat een slotje, dus deze winkel is te vertrouwen." Wat klopt daar niet aan?

.................................................................................................

## Opdracht 4: een sleutel afspreken met getallen (vwo)

Daan en Yara spreken openlijk af: p = 23 en g = 5. Daan kiest het geheime getal 8, Yara het geheime getal 5. "x mod 23" is de rest bij deling door 23 (in Python: `x % 23`). 5^8 betekent 5 tot de macht 8, dus 8 keer 5 met elkaar vermenigvuldigd. Je mag een rekenmachine gebruiken.

> **Zo houd je de getallen klein.** Reken in stappen en neem na elke stap de rest. 5^2 = 25, rest 2. Dus 5^4 = 2 · 2 = 4.

**a.** Daan rekent A = 5^8 mod 23 en stuurt A naar Yara. Yara rekent B = 5^5 mod 23 en stuurt B naar Daan. Bereken A en B.

A = ............  B = ............

**b.** Daan rekent B^8 mod 23, Yara rekent A^5 mod 23. Bereken allebei. Waarom komen ze op hetzelfde uit?

**c.** Een meeluisteraar ziet p, g, A en B, maar niet 8 of 5. Reken 5^1, 5^2, … mod 23 uit tot je A tegenkomt. Hoeveel pogingen heb je nodig om het geheim van Daan te vinden?

**d.** In het echt heeft p meer dan 600 cijfers. Waarom werkt de aanpak van 4c dan niet meer?

## Opdracht 5: de Caesar-code in Python

Je hebt een computer nodig. Zet nooit een echt wachtwoord in je programma.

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

`ALFABET.find(letter)` geeft de plek van de letter, of -1 als het geen letter is (bijvoorbeeld een spatie). Door `% 26` begin je na Z weer bij A.

**a.** Wat print `print(versleutel("GEHEIM", 3))`? Schrijf eerst je voorspelling op. Typ de code daarna over en controleer.

**b.** Ontsleutelen is terugschuiven. Maak een kopie van de functie met de naam `ontsleutel` en verander één teken in de regel met `% 26`. Ontsleutel daarmee `JHKHLP` (sleutel 3).

**c.** Schrijf een `for`-lus die alle sleutels van 1 tot en met 25 probeert op `FN INCCNW MN YANBNWCJCRN NNW MJP NNAMNA`. Print bij elke sleutel de uitkomst. Bij welke sleutel staat er Nederlands?

## Opdracht 6: hoeveel sleutels? (extra)

Een computer probeert 1 biljoen (10^12) sleutels per seconde.

**a.** Vul de tabel in. Je mag Python gebruiken (`2**56`).

| sleutellengte | aantal sleutels | tijd om ze allemaal te proberen |
| --- | --- | --- |
| 8 bit | 2^8 = | |
| 32 bit | 2^32 = | |
| 56 bit | 2^56 = | |
| 128 bit | 2^128 = | |

**b.** Een sleutel krijgt één bit erbij. Hoeveel keer zoveel tijd kost het dan om alle sleutels te proberen?

**c.** Schuif nu elke letter een eigen aantal plekken op, door toeval gekozen. Iemand probeert alle mogelijke reeksen. Kan hij zo het bericht vinden? Leg uit. Bedenk ook waarom niet iedereen dit gebruikt.

## Wat snap je nog niet?

Schrijf één vraag op voor het begin van de volgende les.

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 0, hint 1.** Welke letter komt in het briefje vaak voor?
- **Opdracht 0, hint 2.** In het Nederlands komt de E het vaakst voor. Welke letter in het briefje zou dat kunnen zijn?
- **Opdracht 1, hint 1.** Ga je versleutelen of ontsleutelen? Kies of je vooruit of terug schuift.
- **Opdracht 1, hint 2.** Neem de plek van de letter uit de tabel en tel de sleutel erbij of eraf.
- **Opdracht 2, hint 1.** Tel eerst hoe vaak elke letter in het briefje staat.
- **Opdracht 2, hint 2.** Tel in het alfabet van E tot de letter die je het vaakst zag.
- **Opdracht 3, hint 1.** Kijk per rij wat iemand kan lezen die een pakketje onderschept. Wat doet de S erbij?
- **Opdracht 3, hint 2.** Bij b: wie zet het bericht om in onleesbare tekens? En waar zit de meeluisteraar?
- **Opdracht 3, hint 3.** Bij e: tussen wie beschermt HTTPS je bericht? Wat zegt dat over de winkel zelf?
- **Opdracht 4, hint 1.** Reken niet alles in één keer. Gebruik de tip in het kader.
- **Opdracht 4, hint 2.** Bij a: 5^4 is rest 4. Kwadrateer dat voor 5^8.
- **Opdracht 4, hint 3.** Bij b: A is zelf een macht van 5. Schrijf A^5 eens zo op.
- **Opdracht 5, hint 1.** Bij b: welke kant schuif je op als je ontsleutelt?
- **Opdracht 5, hint 2.** Bij c: `range(1, 26)` geeft de getallen 1 tot en met 25.
- **Opdracht 5, hint 3.** Bij c: begin met `for sleutel in range(1, 26):` en roep in de lus `ontsleutel` aan.
- **Opdracht 6, hint 1.** Bij b: vergelijk 2^3 met 2^4.
- **Opdracht 6, hint 2.** Bij c: versleuteld staat er `QXT`. Welke woorden van drie letters kunnen dat zijn geweest?

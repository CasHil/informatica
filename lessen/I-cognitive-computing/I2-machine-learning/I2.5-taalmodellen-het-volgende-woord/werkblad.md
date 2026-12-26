# Werkblad I2.5: Hoe een chatbot tekst schrijft

Naam: ............................................  Klas: ..............

**Dit leer je.** Je ontdekt hoe een chatbot aan zijn zinnen komt en waarom hij soms onzin schrijft.

Bij alle opdrachten gebruik je deze tekst. Deze negen zinnen zijn de trainingsdata van je model. Elke zin eindigt met een punt, en de punt telt als woord.

```text
de kat zit op de mat .
de hond zit op de bank .
de kat eet de vis .
de hond eet het brood .
de kat slaapt op de bank .
de hond slaapt op de mat .
het kind eet het brood .
het kind zit op de bank .
de kat zit op de mat .
```

> **Zo lees je een kans.** Na **het** komt 2 keer brood en 2 keer kind: samen 4 keer. De kans op brood is dan 2 van 4.

## Opdracht 1: wat volgt er op een woord?

**a.** Welke woorden volgen op **eet**? Vul de tabel in.

| woord na **eet** | hoe vaak | kans |
| --- | --- | --- |
| | | |
| | | |

Samen: ........ keer.

**b.** Vul de tabellen in voor **slaapt** en voor **kind**.

| woord na **slaapt** | hoe vaak | kans |
| --- | --- | --- |
| | | |
| | | |

| woord na **kind** | hoe vaak | kans |
| --- | --- | --- |
| | | |
| | | |

## Opdracht 2: de kans op een hele zin

> **Zo reken je de kans op een zin.** Het model bouwt een zin woord voor woord. Vermenigvuldig de kansen van alle stappen. Het beginwoord kies je zelf.

Voorbeeld: de stappen van **de kat slaapt op de mat .**

| stap | kans |
| --- | --- |
| na de komt kat | 4 van 14 |
| na kat komt slaapt | 1 van 4 |
| na slaapt komt op | 2 van 2 |
| na op komt de | 6 van 6 |
| na de komt mat | 3 van 14 |
| na mat komt een punt | 3 van 3 |

Samen: 4/14 × 1/4 × 1 × 1 × 3/14 × 1 = 3/196, ongeveer 1,5 procent.

**a.** Reken de kans uit op **het kind eet de vis .** Begin bij "het" en schrijf de stappen op zoals in het voorbeeld.

| stap | kans |
| --- | --- |
| | |
| | |
| | |
| | |
| | |

Samen: ........................................

**b.** De zin van vraag a staat niet in de tekst. Kan het model hem toch maken? Leg uit.

.....................................................................................................

**c.** (vwo) Reken ook de kans uit op **de hond eet het brood .** Schrijf op of die groter of kleiner is dan bij a.

.....................................................................................................

## Opdracht 3: altijd het vaakste woord

Het model kiest nu elke keer het woord dat het vaakst volgde. Volgen twee woorden even vaak, dan kiest het model het woord dat eerst komt in het alfabet.

**a.** Begin bij **hond**. Schrijf de zin op die het model maakt.

.....................................................................................................

**b.** Begin nu bij **slaapt**. Schrijf tien woorden op.

.....................................................................................................

**c.** De ene zin stopt, de andere niet. Hoe komt dat?

.....................................................................................................

## Opdracht 4: de telling in Python

Je hebt een computer met Python nodig.

```python
tekst = """de kat zit op de mat .
de hond zit op de bank .
de kat eet de vis .
de hond eet het brood .
de kat slaapt op de bank .
de hond slaapt op de mat .
het kind eet het brood .
het kind zit op de bank .
de kat zit op de mat ."""

woorden = tekst.split()

def wat_volgt(woorden, woord):
    teller = {}
    for i in range(len(woorden) - 1):
        if woorden[i] == woord:
            volgend = woorden[i + 1]
            if volgend not in teller:
                teller[volgend] = 0
            teller[volgend] = teller[volgend] + 1
    return teller

print(wat_volgt(woorden, "de"))
```

**a.** Voorspel wat `wat_volgt(woorden, "kind")` teruggeeft. Controleer het daarna met de computer.

Voorspelling: ........................................

**b.** Zoek uit wat `wat_volgt(woorden, "mat")` teruggeeft. Schrijf op wat dat voor de zin betekent.

.....................................................................................................

Zet deze code onder de functie. Nu bouwt het programma zelf zinnen.

> **Nieuwe Python.** `random.choices` kiest een woord; wat vaker volgde, heeft meer kans. `" ".join(zin)` plakt de woorden aan elkaar met een spatie ertussen.

```python
import random

def kies_volgende(teller):
    return random.choices(list(teller), weights=list(teller.values()))[0]

def maak_zin(woorden, begin):
    zin = [begin]
    woord = begin
    while woord != "." and len(zin) < 20:
        woord = kies_volgende(wat_volgt(woorden, woord))
        zin.append(woord)
    return " ".join(zin)

print(maak_zin(woorden, "de"))
```

**c.** Draai het programma een paar keer. Schrijf drie zinnen op.

1. ........................................
2. ........................................
3. ........................................

**d.** Zet een kruisje bij je zinnen die niet in de tekst staan.

**e.** Is elke zin die het programma maakt goed Nederlands? Leg uit.

.....................................................................................................

**f.** (extra) Vervang de tekst door een eigen tekst van minstens acht zinnen. Draai tien keer en tel de goede zinnen.

## Opdracht 5: twee woorden als context (vwo)

Tot nu toe keek het model naar één woord (de context: het stuk tekst waar het model op let). Nu kijkt het naar de laatste **twee** woorden.

> **Uit de vorige les.** Een model **overfit** als het te precies op de trainingsdata past. Dan is het slecht op nieuwe voorbeelden.

**a.** Het model bouwt "de kat eet de …". Schrijf op welke woorden kunnen volgen als het alleen naar "de" kijkt. Schrijf dan op welke als het naar "eet de" kijkt.

Alleen "de": ........................  "eet de": ........................

**b.** Reken met één woord als context de kans uit op **de kat eet de bank .** en op **de kat eet de vis .**

.....................................................................................................

**c.** Schrijf op welke zin het model waarschijnlijker vindt. Is dat de zin die klopt?

.....................................................................................................

**d.** In de tekst staan 20 verschillende paren woorden waarop nog een woord volgt. Bij 16 paren volgt altijd hetzelfde woord. Leg uit wat er gebeurt met twee woorden als context. Gebruik het woord **overfitten**.

.....................................................................................................

**e.** Schrijf op wat je nodig hebt om met twee woorden toch nieuwe, goede zinnen te bouwen.

.....................................................................................................

## Opdracht 6: klopt dit over chatbots?

Vul bij elke stelling in: klopt, klopt niet of klopt half. Leg het uit in één zin.

| stelling | klopt? | waarom? |
| --- | --- | --- |
| Een chatbot zoekt het antwoord op in een grote database. | | |
| Een chatbot weet dat zijn antwoord waar is. | | |
| Stel je dezelfde vraag twee keer, dan kan het antwoord verschillen. | | |
| Een groter taalmodel maakt geen fouten meer. | | |

## Opdracht 7: hoeveel zinnen kan het model maken? (extra)

Gebruik weer het model dat naar één woord kijkt.

**a.** Schrijf een zin van minstens tien woorden die het model kan maken, met **de** vooraan en een punt aan het eind.

.....................................................................................................

**b.** Hoeveel verschillende zinnen kan het model maken die met **de** beginnen en op een punt eindigen? Leg uit.

.....................................................................................................

**c.** Elk rondje "kat zit op de" maakt de zin vier woorden langer. Hoeveel keer zo klein wordt de kans op de zin bij elk extra rondje?

.....................................................................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Zoek elke zin met dat woord. Welk woord staat er direct achter?
- **Opdracht 1, hint 2.** "eet" staat in drie zinnen. Tel per woord erachter hoe vaak je het ziet.
- **Opdracht 2, hint 1.** Schrijf eerst de stappen op: na het komt kind, na kind komt eet, enzovoort.
- **Opdracht 2, hint 2.** Na het komt 2 van de 4 keer kind. Vul dat in bij de eerste stap.
- **Opdracht 3, hint 1.** Kijk bij elk woord alleen in de tabel van dat woord. Welk woord volgde het vaakst?
- **Opdracht 3, hint 2.** Na hond komen eet, slaapt en zit even vaak voor. Welk woord komt eerst in het alfabet?
- **Opdracht 4, hint 1.** Zoek in de tekst elke keer dat "kind" staat. Wat staat erachter?
- **Opdracht 5, hint 1.** Zoek in de tekst elke plek waar "eet de" staat.
- **Opdracht 5, hint 2.** Vraag d: als er maar één keuze is, waar komt de zin dan vandaan?
- **Opdracht 6, hint 1.** Denk aan de zin die het model bouwde en die nergens stond.
- **Opdracht 7, hint 1.** Kijk nog eens naar je antwoord bij opdracht 3. Moet je daar altijd kat kiezen?
- **Opdracht 7, hint 2.** Na "op de" mag je weer kat kiezen, of iets anders. Hoe vaak mag dat?

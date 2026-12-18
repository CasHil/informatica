# Werkblad I2.5: Taalmodellen, het volgende woord voorspellen

Naam: ............................................  Klas: ..............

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

**b.** Deze zin staat niet in de tekst. Kan het model hem toch maken? Leg uit.

**c.** (vwo) Reken ook de kans uit op **de hond eet het brood .** Is die groter of kleiner dan bij a?

## Opdracht 3: altijd het vaakste woord

Het model kiest nu elke keer het woord dat het vaakst volgde. Volgen twee woorden even vaak, dan kiest het model het woord dat eerst komt in het alfabet.

**a.** Begin bij **de**. Schrijf de eerste tien woorden op die het model kiest.

**b.** Wat valt je op aan de zin?

**c.** Begin nu bij **het**. Welke zin maakt het model?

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

**a.** Wat geeft `wat_volgt(woorden, "kind")` terug? Schrijf eerst je voorspelling op. Controleer het daarna met de computer.

**b.** Wat geeft `wat_volgt(woorden, "mat")` terug? Wat betekent dat voor de zin?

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

**d.** Welke van je drie zinnen staan niet in de tekst?

**e.** Is elke zin die het programma maakt goed Nederlands? Leg uit.

**f.** (extra) Vervang de tekst door een eigen tekst van minstens acht zinnen. Hoe vaak maakt het programma een goede zin?

## Opdracht 5: twee woorden als context (vwo)

Tot nu toe keek het model naar één woord (de context: het stuk tekst waar het model op let). Nu kijkt het naar de laatste **twee** woorden.

**a.** Het model bouwt "de kat eet de …". Welke woorden kunnen volgen als het alleen naar "de" kijkt? En als het naar "eet de" kijkt?

**b.** Reken met één woord als context de kans uit op **de kat eet de bank .** en op **de kat eet de vis .**

**c.** Welke van de twee zinnen vindt het model waarschijnlijker? Is dat de zin die klopt?

**d.** In de tekst staan 20 verschillende paren van twee woorden waarop nog een woord volgt. Bij 16 daarvan volgt altijd hetzelfde woord. Wat gebeurt er met twee woorden als context? Gebruik het woord **overfitten**.

**e.** Wat heb je nodig om met twee woorden als context toch nieuwe, goede zinnen te bouwen?

## Opdracht 6: klopt dit over chatbots?

Vul bij elke stelling in: klopt, klopt niet of klopt half. Leg het uit in één zin.

| stelling | klopt? | waarom? |
| --- | --- | --- |
| Een chatbot zoekt het antwoord op in een grote database. | | |
| Een chatbot weet dat zijn antwoord waar is. | | |
| Stel je dezelfde vraag twee keer, dan kan het antwoord verschillen. | | |
| Een groter taalmodel maakt geen fouten meer. | | |

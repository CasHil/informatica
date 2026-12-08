# Werkblad I2.5: Taalmodellen, het volgende woord voorspellen

Naam: ............................................  Klas: ..............

Bij alle opdrachten gebruik je deze tekst. Elke zin eindigt met een punt, en dat punt telt als woord. Deze negen zinnen zijn de trainingsdata van je model.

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

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Zo lees je een kans: "3 van 14" betekent dat dit woord 3 keer volgde, van de 14 keer dat er na het woord iets stond.

## Opdracht 1: de tabel maken (samen)

**a.** Welke woorden volgen in de tekst op **eet**? Vul de tabel in. Wij doen dit samen; "het" is al ingevuld als voorbeeld.

Voorbeeld, na **het**: brood 2, kind 2, samen 4. Kans op brood: 2 van 4.

| woord na **eet** | hoe vaak | kans |
| --- | --- | --- |
| | | |
| | | |

Samen: ........ keer.

**b.** Doe het zelf voor **slaapt** en voor **kind**.

| woord na **slaapt** | hoe vaak | kans |
| --- | --- | --- |
| | | |

| woord na **kind** | hoe vaak | kans |
| --- | --- | --- |
| | | |
| | | |

## Opdracht 2: de kans op een hele zin

Een zin bouwen gaat woord voor woord. De kans op de hele zin vind je door de kansen van elke stap met elkaar te vermenigvuldigen. Hier staan de stappen van "de kat slaapt op de mat", de zin van de les:

| stap | kans |
| --- | --- |
| begin bij de | (we kiezen het beginwoord zelf) |
| na de komt kat | 4 van 14 |
| na kat komt slaapt | 1 van 4 |
| na slaapt komt op | 2 van 2 |
| na op komt de | 6 van 6 |
| na de komt mat | 3 van 14 |
| na mat komt een punt | 3 van 3 |

Samen: 4/14 × 1/4 × 1 × 1 × 3/14 = 3/196, ongeveer 1,5 procent.

**a.** Zet de stappen van **het kind eet de vis** onder elkaar, net als hierboven (begin bij "het"), en reken de kans uit op de hele zin.

**b.** Is dit een zin die in de tekst staat? Is hij daarom onmogelijk voor het model?

**c.** (vwo) Doe hetzelfde voor **de hond eet het brood**. Die zin staat wel in de tekst. Is de kans groter of kleiner dan bij a?

## Opdracht 3: altijd het vaakste woord

Een model kiest nu elke keer het woord dat het vaakst volgde. Zijn er twee woorden even vaak, dan neemt het model het woord dat eerst in het alfabet komt.

**a.** Begin bij **de**. Schrijf de eerste tien woorden op die het model kiest.

**b.** Wat valt je op aan de zin?

**c.** Begin nu bij **het**. Wat gebeurt er?

## Opdracht 4: dezelfde telling in Python (huiswerk, computer)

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

**a.** (traceren) Voorspel eerst wat `wat_volgt(woorden, "kind")` teruggeeft. Draai daarna de code en kijk of je gelijk had.

**b.** (uitleggen) Wat geeft `wat_volgt(woorden, "mat")`? Wat betekent dat in de zin?

**c.** (uitleggen) Nu laat je het programma zinnen bouwen. Zet dit onder de functie. Draai het een paar keer en zet drie zinnen op papier.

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

Welke van je drie zinnen stond in de tekst? Welke niet? Klopt de zin altijd, als je hem als Nederlands leest?

**d.** (uitleggen, sneller klaar) Vervang de tekst door een eigen tekst van minstens acht zinnen. Hoe vaak komt er een zin uit die klopt?

## Opdracht 5: twee woorden als context (vwo)

Tot nu keek het model naar één woord. Nu kijkt het naar de laatste **twee** woorden.

**a.** Het model bouwt "de kat eet de …". Welke woorden kunnen er volgen als het alleen naar "de" kijkt? En als het naar "eet de" kijkt?

**b.** Reken de kans uit op "de kat eet de bank" en op "de kat eet de vis", beide met het model dat één woord als context gebruikt. Welke zin vindt het model waarschijnlijker? Is dat de zin die klopt?

**c.** In de tekst zijn 20 verschillende paren van twee woorden die als context werken. Bij 16 daarvan volgt altijd hetzelfde woord. Wat doet het model met twee woorden als context op deze tekst, vergeleken met één woord? Gebruik het woord "overfitten" uit les I2.4 en noem de trainingsdata.

**d.** Wat heb je nodig om met twee woorden toch betere zinnen te bouwen?

## Opdracht 6: wat betekent "voorspellen"? (huiswerk, vwo; havo als er tijd is)

Zet achter elke stelling of hij **klopt**, **niet klopt** of **half klopt**, en leg het uit in één zin.

1. "Een chatbot zoekt het antwoord op in een grote database."
2. "Een chatbot weet dat zijn antwoord waar is."
3. "Als je dezelfde vraag twee keer stelt, kan het antwoord verschillen."
4. "Een groter taalmodel maakt geen fouten meer."

# Werkblad N2.2: Versleutelen met twee sleutels

Naam: ............................................  Klas: ..............

**Dit leer je.** Je zoekt uit hoeveel sleutels mensen nodig hebben voor geheime berichten.

> **De vier vragen bij elke keuze**
>
> 1. Hoeveel mensen zijn het?
> 2. Kennen ze elkaar? Kunnen ze een sleutel afspreken?
> 3. Hoeveel gegevens zijn het?
> 4. Wat is de grens van mijn keuze? (Wat lost de keuze niet op?)

## Opdracht 1: Kies een sleutel voor twee situaties

**a.** Twee vriendinnen zien elkaar elke dag op school en delen één map met foto's. Wat kiezen ze: gedeelde sleutel, sleutelpaar of hybride? Schrijf de keuze, een reden en een grens op. De drie woorden staan uitgelegd in het kader boven opdracht 4.

Keuze: ............................  Reden: ...............................................................

Grens: ...............................................................

**b.** Een school heeft 660 mensen (leerlingen en docenten). Iedereen mag iedereen een bericht sturen. Reken uit hoeveel sleutels de school nodig heeft. Gebruik `n × (n − 1) : 2` voor de gedeelde sleutels.

Gedeelde sleutels, een per tweetal: ...............   Sleutelparen: ...............

**c.** Wat kiest de school? Schrijf de keuze en een reden op.

...............................................................

## Opdracht 2: Tel de sleutels

**a.** Vul de tabel in. Elke nieuwe persoon heeft een sleutel nodig met iedereen die er al is.

| mensen | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| gedeelde sleutels, een per tweetal | 1 | 3 | | | | | |
| sleutelparen, een per persoon | 2 | 3 | | | | | |

**b.** De groep groeit van 7 naar 8 mensen. Hoeveel gedeelde sleutels komen erbij? Leg uit waarom het er zoveel zijn.

...............................................................

**c.** Reken het aantal gedeelde sleutels uit met `n × (n − 1) : 2`. Je mag een rekenmachine gebruiken.

| mensen | gedeelde sleutels |
| --- | --- |
| 12 | |
| 25 | |
| 60 | |

**d.** (vwo) Een klas heeft 30 mensen, een school 300 (10 keer zoveel). Reken voor beide het aantal gedeelde sleutels uit. Hoeveel keer zoveel is dat bij de school?

...............................................................

**e.** (vwo) Het aantal sleutelparen wordt 10 keer zoveel, het aantal gedeelde sleutels ongeveer 100 keer. Leg uit hoe dat komt.

...............................................................

## Opdracht 3: Zoek in de kluislijst

Hieronder staat de kluislijst van een sportschool: 40 namen met een kluisnummer. De lijst staat op naam, van A tot Z.

| naam | nr | naam | nr | naam | nr | naam | nr |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Aaron | 266 | Finn | 360 | Mees | 318 | Roos | 124 |
| Anouk | 178 | Gijs | 210 | Mila | 131 | Saar | 386 |
| Bas | 303 | Hanna | 120 | Milan | 390 | Sam | 169 |
| Bo | 125 | Ivo | 145 | Naomi | 164 | Sanne | 249 |
| Bram | 138 | Jasper | 323 | Niek | 215 | Tess | 174 |
| Cato | 375 | Jet | 315 | Noor | 132 | Teun | 377 |
| Daan | 149 | Kees | 136 | Olaf | 396 | Uma | 161 |
| Dewi | 288 | Lars | 224 | Pien | 304 | Wout | 393 |
| Eva | 399 | Lotte | 147 | Quinn | 126 | Yara | 258 |
| Fenna | 130 | Lynn | 383 | Rens | 214 | Zoë | 387 |

Lees per kolom van boven naar beneden: de lijst loopt van A tot Z door vier kolommen. Zoek in die volgorde.

**a.** Doe de zoekwedstrijd met je buur, 3 minuten. Noteer de uitkomsten.

| ronde | persoon A | persoon B |
| --- | --- | --- |
| 1 | zoekt het kluisnummer van Mees | zoekt de naam bij nummer 258 |
| 2 | zoekt de naam bij nummer 393 | zoekt het kluisnummer van Pien |

Uitkomsten ronde 1: ............................  Uitkomsten ronde 2: ............................

**b.** Schrijf op hoeveel stappen je ongeveer deed bij "naam naar nummer" en bij "nummer naar naam".

...............................................................

**c.** Vul in hoeveel stappen het bij 40 namen hoogstens kost.

| zoeken | manier | stappen hoogstens |
| --- | --- | --- |
| naam naar nummer | halveren (binair zoeken) | |
| nummer naar naam | alles doorlopen (lineair zoeken) | |

**d.** Dezelfde lijst heeft nu een miljoen namen. Vul in hoeveel stappen het hoogstens kost.

| zoeken | manier | stappen hoogstens |
| --- | --- | --- |
| naam naar nummer | halveren | |
| nummer naar naam | alles doorlopen | |
| nummer naar naam | halveren in een tweede lijst, gesorteerd op nummer | |

**e.** Vul in met: makkelijk, heel veel werk, valdeur. "Naam naar nummer" is de kant die ........................ is. "Nummer naar naam" is ............................. voor wie de tweede lijst niet heeft. De tweede lijst is de ............................, het geheim van de eigenaar.

> **Woorden van vandaag**
>
> | Woord | Wat het betekent |
> | --- | --- |
> | gedeelde sleutel | één sleutel die twee mensen allebei hebben; hij versleutelt en ontsleutelt (ook wel symmetrisch) |
> | sleutelpaar | een open slot (publieke sleutel) en een eigen sleutel (private sleutel); samen horen ze bij één persoon (ook wel asymmetrisch) |
> | valdeur | een bewerking die heen makkelijk is en terug heel moeilijk, behalve voor wie het geheim kent |
> | hybride | eerst een sleutelpaar om een sleutel af te spreken, daarna die gedeelde sleutel voor alle gegevens |

## Opdracht 4: Kies en verantwoord

Kies bij elke situatie: gedeelde sleutel, sleutelpaar of hybride. Gebruik de vier vragen. Schrijf bij elke keuze een reden met een getal of een feit, en een grens. Op vwo noem je bij elke keuze ook een getal.

| situatie | keuze | reden | grens |
| --- | --- | --- | --- |
| **i.** Twee neven delen elke zondag samen een bestand en zien elkaar altijd | | | |
| **ii.** Jij stuurt je adres aan een webwinkel die je nooit eerder zag | | | |
| **iii.** Een ziekenhuis met 2000 medewerkers wil onderling berichten versleutelen | | | |
| **iv.** Je kijkt een film van 2 GB van een onbekende server | | | |

**a.** Vul de tabel in voor situatie i en iii.

**b.** Vul de tabel in voor situatie ii en iv.

## Opdracht 5: Tel de sleutels in Python

Je hebt een computer met Python nodig, bijvoorbeeld Thonny.

```python
def aantal_sleutels(n):
    return n * (n - 1) // 2

print(aantal_sleutels(5))
```

**a.** Voorspel de uitvoer. Typ de code daarna over en controleer.

**b.** Wat is `n * (n - 1)` als `n` 5 is, en wat doet `// 2` daarna?

**c.** Verander de aanroep zodat het programma het aantal gedeelde sleutels voor 12 en voor 660 mensen print. Klopt dat met opdracht 2c en 1b?

**d.** Schrijf een `for`-lus die voor 2 tot en met 10 mensen een regel print, zoals `5 mensen: 10 sleutels`.

**e.** Schrijf een `while`-lus die zoekt bij hoeveel mensen het aantal gedeelde sleutels voor het eerst groter is dan 1000.

**f.** (vwo) Pas de lus aan voor het eerste aantal mensen met meer dan een miljoen gedeelde sleutels.

## Opdracht 6: Bouw de valdeur in Python (vwo, extra)

```python
kluizen = {"Bas": 303, "Mees": 318, "Pien": 304, "Sam": 169, "Wout": 393, "Yara": 258}

def naam_bij_nummer(nummer):
    stappen = 0
    for naam in kluizen:
        stappen = stappen + 1
        if kluizen[naam] == nummer:
            return naam, stappen
    return None, stappen

print(kluizen["Sam"])
print(naam_bij_nummer(393))
```

**a.** Voorspel de uitvoer van beide `print`-regels. Typ de code daarna over en controleer.

**b.** Welke kant is makkelijk, en welke kant kost stappen?

**c.** Maak de tweede lijst, de valdeur. Begin met een lege dictionary `omgekeerd = {}` en vul die met een `for`-lus, zodat `omgekeerd[393]` de naam geeft.

**d.** Hoeveel stappen kost nummer naar naam nu?

**e.** Het maken van `omgekeerd` kost één keer alle namen doorlopen. Waarom lukt dat bij een echt slot niet, terwijl het hier wel lukt?

## Exit-ticket (op een briefje)

1. Twintig mensen: hoeveel gedeelde sleutels, hoeveel sleutelparen?
2. Waarom mag een open slot openbaar zijn?
3. Jij en je zus delen elke avond een groot bestand aan de keukentafel. Welke keuze, en waarom?
4. Wat snap je nog niet helemaal?

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Loop de vier vragen één voor één langs.
- **Opdracht 1, hint 2.** Bij b: met hoeveel anderen moet één persoon een sleutel afspreken?
- **Opdracht 1, hint 3.** Bij b: reken eerst `660 × 659` uit. Wat heb je nu dubbel geteld?
- **Opdracht 2, hint 1.** Bij a en b: teken mensen als punten en sleutels als lijnen. Zet er steeds één punt bij.
- **Opdracht 2, hint 2.** Bij c: reken voor de eerste rij `12 × 11` uit en ga dan verder.
- **Opdracht 2, hint 3.** Bij e: wat gebeurt er met het aantal anderen voor één persoon?
- **Opdracht 3, hint 1.** Op welke volgorde staat de lijst? Bij welke zoekvraag heb je daar iets aan?
- **Opdracht 3, hint 2.** Bij c: verdubbel steeds, 1, 2, 4, 8, tot je boven 40 komt. Tel hoe vaak je verdubbelt.
- **Opdracht 3, hint 3.** Bij d: doe hetzelfde tot je boven een miljoen komt. Een rekenmachine helpt.
- **Opdracht 4, hint 1.** Kunnen deze mensen vooraf samen iets afspreken?
- **Opdracht 4, hint 2.** Gaat het om weinig of om heel veel gegevens?
- **Opdracht 4, hint 3.** Schrijf eerst bij elke situatie het antwoord op vraag 1, 2 en 3.
- **Opdracht 5, hint 1.** Bij b: `//` deelt en laat de rest weg.
- **Opdracht 5, hint 2.** Bij d: begin met `for n in range(2, 11):`.
- **Opdracht 5, hint 3.** Bij e: zolang wat waar is, moet er nog een mens bij?
- **Opdracht 6, hint 1.** Bij a: in welke volgorde loopt de `for`-lus de namen langs?
- **Opdracht 6, hint 2.** Bij c: wat komt tussen de blokhaken van `omgekeerd`, en wat staat rechts van `=`?
- **Opdracht 6, hint 3.** Bij e: hoe groot zou zo'n lijst voor een echt slot moeten zijn?

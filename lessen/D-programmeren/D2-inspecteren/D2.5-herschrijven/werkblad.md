# Werkblad D2.5: Herschrijven

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

**Herschrijven** is de code veranderen zonder dat het gedrag verandert. De tests blijven dezelfde, en ze moeten na elke stap allemaal slagen. Zo herschrijf je:

1. **Het vangnet.** Bewaar een kopie. Voer alle tests uit: alles moet slagen. Is alles wat je gaat aanraken getest, ook bij de rand? Zo niet, schrijf eerst een test erbij.
2. **Eén kleine stap.** Bijvoorbeeld: een nieuwe functie met eigen tests, of één plek die de nieuwe functie gaat aanroepen.
3. **Alle tests.** Groen: zet de volgende stap. Rood: draai je laatste stap terug (Ctrl+Z) en doe hem opnieuw.
4. **Tests verander je niet.** Moet er een test veranderen, dan is het geen herschrijven maar een wens (D2.4).

## Het programma van Daan

Daan heeft het programma van Sam uitgebreid met de wensen van vorige les. Alle tests slagen. Dit is `zwembad2.py`.

```text
 1  # Kassa van zwembad De Plons. Gemaakt door Sam, uitgebreid door Daan.
 2
 3  def prijs(leeftijd, heeft_pas):
 4      bedrag = 6
 5      if leeftijd < 12:
 6          bedrag = 4
 7      if leeftijd >= 65:
 8          bedrag = 5
 9      if heeft_pas:
10          bedrag = bedrag - 1
11      if leeftijd < 4:
12          bedrag = 0
13      return bedrag
14
15  def totaal(groep):
16      som = 0
17      for persoon in groep:
18          som = som + prijs(persoon["leeftijd"], persoon["pas"])
19      if len(groep) >= 5:
20          som = som - 3
21      return som
22
23  def tk(groep):
24      n = 0
25      for p in groep:
26          if p["leeftijd"] < 12:
27              n = n + 1
28      return n
29
30  def bon(groep):
31      print("Zwembad De Plons")
32      if len(groep) > 12:
33          print("Grote groep: meld je bij de balie")
34      for persoon in groep:
35          if persoon["leeftijd"] < 12:
36              soort = "kind"
37          elif persoon["leeftijd"] >= 65:
38              soort = "senior"
39          else:
40              soort = "volwassene"
41          print(persoon["naam"], soort, prijs(persoon["leeftijd"], persoon["pas"]))
42      print("Aantal kinderen:", tk(groep))
43      print("Totaal:", totaal(groep))
44
45  familie = [
46      {"naam": "Noor", "leeftijd": 41, "pas": True},
47      {"naam": "Daan", "leeftijd": 9, "pas": False},
48      {"naam": "Yara", "leeftijd": 2, "pas": False},
49      {"naam": "Lies", "leeftijd": 70, "pas": False},
50  ]
51
52  # De tests
53  assert prijs(30, False) == 6
54  assert prijs(8, False) == 4
55  assert prijs(12, False) == 6
56  assert prijs(8, True) == 3
57  assert prijs(3, True) == 0
58  assert prijs(64, False) == 6
59  assert prijs(65, False) == 5
60  assert prijs(70, True) == 4
61  assert totaal([]) == 0
62  assert totaal(familie) == 14
63  assert tk(familie) == 2
64  print("Alle tests geslaagd")
65
66  # Hoofdprogramma
67  bon(familie)
```

## Ontdekken: de kindergrens gaat naar 13

Het zwembad verandert de regel: kinderen tot 13 jaar betalen 4 euro.

**a.** (traceren) Welke regels van het programma verander je? (De test op regel 55 telt niet mee.)

............................................................................................

**b.** (uitleggen) Na de demo. Noor veranderde twee regels en alle tests slaagden. Welke regel vergat ze, en waarom merkte geen test het?

............................................................................................

**c.** (uitleggen) Daan veranderde vier regels. Welke regel had hij moeten laten staan? Waarom?

............................................................................................

## Opdracht 1: samen, is dit een senior?

De vraag "is dit een senior?" staat twee keer in het programma: op regel 7 en op regel 37.

**a.** (schrijven) Schrijf de functie `is_senior(leeftijd)`. Erin een leeftijd, eruit `True` of `False`.

```text
def is_senior(leeftijd):
    ...........................................
```

**b.** (schrijven) Schrijf twee tests als `assert`: een paar randgevallen.

............................................................................................

............................................................................................

**c.** (schrijven) Schrijf regel 7 en regel 37 op zoals ze worden.

Regel 7: ............................................................

Regel 37: ...........................................................

**d.** (schrijven) Zet de stappen in volgorde. Schrijf na elke stap die iets verandert "alle tests".

| | stap |
| --- | --- |
| 1 | Kopie bewaren en alle tests uitvoeren |
| 2 | |
| 3 | |
| 4 | |

## Opdracht 2: herschrijf op de computer (havo en vwo)

Open `zwembad2.py`. Sla een kopie op als `zwembad2_herschreven.py` en werk in de kopie.

Houd een logboek bij: één rij per stap. Vul na elke stap in of alle tests slaagden.

| stap | wat ik veranderde | alle tests groen? |
| --- | --- | --- |
| 0 | niets, alleen uitgevoerd | |
| 1 | test `tk(twaalf) == 0` erbij | |
| 2 | functie `is_kind` met twee tests | |
| 3 | | |
| 4 | | |
| 5 | | |
| 6 | functie `is_senior` met twee tests | |
| 7 | | |
| 8 | | |

**a.** (schrijven) Stap 1: zet onder de lijst `familie` een groep met alleen een kind van 12, en een test erbij:

```python
twaalf = [{"naam": "Ben", "leeftijd": 12, "pas": False}]
```

```python
assert tk(twaalf) == 0
```

**b.** (schrijven) Stap 2 tot en met 5: `is_kind`, zoals op het bord. Eerst de functie met twee tests, dan één plek per stap.

**c.** (schrijven) Stap 6 tot en met 8: `is_senior`, zoals in opdracht 1.

**d.** (traceren) Vergelijk de bon onderaan met de bon van het begin. Is er iets veranderd? ............

**e.** (uitleggen) Ging er een stap rood? Wat had je gedaan, en wat deed je toen?

............................................................................................

## Opdracht 3: namen en constanten (huiswerk: havo 3a tot en met 3c, vwo alles)

Je werkt verder in je kopie. Na elke stap: alle tests.

**a.** (schrijven) Geef de functie `tk` een naam die zegt wat hij doet. Op hoeveel plekken moet de naam veranderen? Vergeet de tests niet.

............................................................................................

**b.** (schrijven) Geef `n` en `p` in die functie een naam die zegt wat erin zit.

............................................................................................

**c.** (uitleggen) Er staan nog getallen met een betekenis in het programma (D1.20). Noor stelt voor: zet bovenaan `KINDERGRENS = 12` en gebruik die ook op regel 32, want daar staat ook 12. Waarom is dat geen goed idee? Welke naam geef jij de 12 op regel 32?

............................................................................................

**d.** (schrijven) Maak de constanten voor de kindergrens, de seniorengrens en de grote groep. Eén constante per stap.

**e.** (traceren) Loop de vijf vragen van D1.20 na. Welke vraag is nog niet in orde?

............................................................................................

## Opdracht 4: een dubbele aanroep (vwo: 4a in de les, de rest huiswerk; havo extra)

Op regel 18 en regel 41 staat precies hetzelfde stuk: `prijs(persoon["leeftijd"], persoon["pas"])`.

**a.** (schrijven) Schrijf een functie `prijs_van(persoon)` die de prijs van één persoon teruggeeft. Schrijf er een test bij met de eerste persoon van `familie`. Wat verwacht je?

............................................................................................

**b.** (schrijven) Laat regel 18 en regel 41 de nieuwe functie aanroepen. Hoeveel stappen zijn dat? Voer ze uit, met de tests.

**c.** (uitleggen) Daan zegt: "Dan maak ik ook een functie voor `bedrag = bedrag - 1`, en een voor `print("Zwembad De Plons")`." Is dat een goed idee? Schrijf op wanneer een nieuwe functie het programma beter maakt, en wanneer niet.

............................................................................................

............................................................................................

## Opdracht 5: de wens, nu in één regel (havo en vwo, huiswerk)

Neem je herschreven programma. Bouw nu de wens van het begin: kinderen tot 13 jaar betalen 4 euro.

**a.** (traceren) Welke regel verander je? ........................................

**b.** (schrijven) Welke tests veranderen mee? Schrijf ze op zoals ze worden.

............................................................................................

**c.** (uitleggen) Is dit herschrijven? Waarom (niet)?

............................................................................................

## Opdracht 6: extra, je eigen programma

Open je practicumprogramma (D1.22 tot en met D1.25). (schrijven) Zoek één stuk code dat op twee of meer plekken staat. Herschrijf het in stappen, met tests ervoor en erna. Schrijf in een logboek zoals bij opdracht 2 wat je deed. Volgende les beoordeelt een ander tweetal je programma.

## Exit-ticket

Op het briefje dat je bij de deur inlevert.

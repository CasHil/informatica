# Werkblad D2.5: Code herschrijven zonder dat het gedrag verandert

Naam: ............................................  Klas: ..............

**Dit leer je.** Je maakt je code beter zonder dat het programma iets anders gaat doen.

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

## Ontdekken: verschuif de kindergrens naar 13

Het zwembad verandert de regel: kinderen tot 13 jaar betalen 4 euro.

**a.** Welke regels van het programma verander je? (De test op regel 55 telt niet mee.)

............................................................................................

**b.** Noor veranderde regel 5 en regel 35, en alle tests slaagden. Welke regel vergat ze? En waarom merkte geen test het?

............................................................................................

**c.** Daan veranderde regel 5, 26, 32 en 35. Welke regel had hij moeten laten staan, en waarom?

............................................................................................

## Opdracht 1: schrijf samen de functie is_senior

> **Zo herschrijf je.** Herschrijven is de code veranderen zonder dat het gedrag verandert. De tests blijven hetzelfde.
>
> 1. **Het vangnet.** Je tests. Bewaar een kopie en voer alle tests uit. Is alles wat je gaat aanraken getest, ook bij de rand? Zo niet, schrijf eerst een test erbij.
> 2. **Eén kleine stap.** Bijvoorbeeld een nieuwe functie met eigen tests, of één plek die de nieuwe functie gaat aanroepen.
> 3. **Alle tests.** Slagen ze allemaal, zet dan de volgende stap. Gaat er een mis, draai je laatste stap terug (Ctrl+Z) en doe hem opnieuw. Geen enkele test roept `bon` aan: verander je iets in `bon`, vergelijk dan ook de bon met die van het begin.
> 4. **Wat een test verwacht, verander je niet.** Krijgt een functie een andere naam, dan verander je in de test alleen die naam. Moet een verwachte uitkomst veranderen, dan is het geen herschrijven maar een wens.

De vraag "is dit een senior?" staat twee keer in het programma: op regel 7 en op regel 37.

**a.** Schrijf de functie `is_senior(leeftijd)`. Erin een leeftijd, eruit `True` of `False`.

```text
def is_senior(leeftijd):
    ...........................................
```

**b.** Schrijf twee tests als `assert`: een paar randgevallen.

............................................................................................

............................................................................................

**c.** Schrijf regel 7 en regel 37 op zoals ze worden.

Regel 7: ............................................................

Regel 37: ...........................................................

**d.** Vul stap 2 tot en met 4 in. Elke stap is één verandering, daarna voer je alle tests uit.

| | stap |
| --- | --- |
| 1 | Kopie bewaren en alle tests uitvoeren |
| 2 | |
| 3 | |
| 4 | |

## Opdracht 2: herschrijf op de computer

Open `zwembad2.py`. Sla een kopie op als `zwembad2_herschreven.py` en werk in de kopie.

Houd een logboek bij: één rij per stap. Vul na elke stap in of alle tests slagen.

| stap | wat ik veranderde | slagen alle tests? |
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

**a.** Stap 1: zet onder de lijst `familie` een groep met alleen een kind van 12, en zet de test erbij:

```python
twaalf = [{"naam": "Ben", "leeftijd": 12, "pas": False}]
```

```python
assert tk(twaalf) == 0
```

**b.** Stap 2 tot en met 5: zet de functie `is_kind(leeftijd)` boven `prijs` en schrijf er twee tests bij. Laat daarna `is_kind` aanroepen in `prijs` (regel 5), in `tk` (regel 26) en in `bon` (regel 35), één plek per stap. In je editor zijn de nummers opgeschoven: zoek op `< 12`.

**c.** Stap 6 tot en met 8: doe hetzelfde met `is_senior`, zoals in opdracht 1.

**d.** Vergelijk de bon onderaan met de bon van het begin. Is er iets veranderd? ............

**e.** Ging er na een stap een test mis? Wat had je gedaan, en wat deed je toen?

............................................................................................

## Opdracht 3: kies betere namen en constanten

Je werkt verder in je kopie. Na elke stap: alle tests.

**a.** Geef de functie `tk` een naam die zegt wat hij doet. Op hoeveel plekken moet de naam veranderen? Vergeet de tests niet.

............................................................................................

**b.** Geef `n` en `p` in die functie een naam die zegt wat erin zit.

............................................................................................

**c.** Noor stelt voor: zet bovenaan `KINDERGRENS = 12` en gebruik die ook op regel 32, want daar staat ook 12. Waarom is dat geen goed idee? Welke naam geef jij de 12 op regel 32?

............................................................................................

**d.** (vwo) Maak de constanten voor de kindergrens, de seniorengrens en de grote groep. Eén constante per stap.

**e.** (vwo) Controleer vijf dingen: namen, constanten, commentaar, opbouw en dezelfde uitvoer. Wat is nog niet in orde?

............................................................................................

## Opdracht 4: haal een dubbele aanroep weg (vwo)

Op regel 18 en regel 41 staat precies hetzelfde stuk: `prijs(persoon["leeftijd"], persoon["pas"])`.

Sla een kopie op als `zwembad2_prijs_van.py`, werk in die kopie en voer eerst alle tests uit.

**a.** Schrijf een functie `prijs_van(persoon)` die de prijs van één persoon teruggeeft.

............................................................................................

**b.** Schrijf er een test bij met de eerste persoon van `familie`. Wat verwacht je?

............................................................................................

**c.** Laat regel 18 en regel 41 de nieuwe functie aanroepen, met de tests na elke stap. Hoeveel stappen waren dat? ........

**d.** Daan zegt: "Dan maak ik ook een functie voor `bedrag = bedrag - 1`, en een voor `print("Zwembad De Plons")`." Is dat een goed idee? Leg uit wanneer een nieuwe functie het programma beter maakt.

............................................................................................

............................................................................................

## Opdracht 5: bouw de wens in één regel

Neem je herschreven programma. Bouw nu de wens van het begin: kinderen tot 13 jaar betalen 4 euro.

**a.** Welke regel verander je? ........................................

**b.** Welke tests veranderen mee? Schrijf ze op zoals ze worden.

............................................................................................

**c.** Is dit herschrijven? Leg uit.

............................................................................................

## Opdracht 6: herschrijf je eigen programma (extra)

Open je programma van het practicum. Zoek een stuk code dat op twee of meer plekken staat, en herschrijf het in stappen, met tests ervoor en erna. Houd een logboek bij zoals bij opdracht 2. Volgende les beoordeelt een ander tweetal je programma. Zet je nieuwe versie daarom op de computer op school.

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Kijk naar regel 7. Welke vergelijking staat daar?
- **Opdracht 1, hint 2.** Bij a: de regel in je functie begint met `return leeftijd`.
- **Opdracht 1, hint 3.** Bij c: op regel 37 zit de leeftijd in `persoon`. Geef alleen de leeftijd mee.
- **Opdracht 2, hint 1.** Volg de rijen van het logboek. Regel 5 komt pas bij stap 3, als `is_kind` bestaat.
- **Opdracht 2, hint 2.** Krijg je een `TypeError`? Kijk wat je aan `is_kind` meegeeft.
- **Opdracht 3, hint 1.** Zoek met Ctrl+F naar `tk(`.
- **Opdracht 3, hint 2.** Bij c: wat telt de 12 op regel 32, jaren of mensen?
- **Opdracht 4, hint 1.** Wat gaat er in de nieuwe functie: een leeftijd of een hele persoon?
- **Opdracht 4, hint 2.** De functie heeft één regel onder `def`. Die begint met `return prijs(`.
- **Opdracht 5, hint 1.** Waar staat de kindergrens nu nog? Zoek je functie `is_kind`.
- **Opdracht 6, hint 1.** Zoek in je programma twee stukken die bijna hetzelfde zijn.

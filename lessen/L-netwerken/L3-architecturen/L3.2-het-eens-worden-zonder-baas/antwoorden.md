# Antwoorden L3.2: Hoe computers het eens worden zonder baas

Alle getallen komen uit `consensus.py` met `zaad=1` en 10000 keer draaien. Een andere uitkomst is er alleen als een leerling het zaad of het aantal keren verandert; dan klopt "ongeveer" nog steeds, met een paar tienden verschil.

## Referentieoplossing

```python
def meerderheid(n):
    return n // 2 + 1


def kan_besluiten(n, uitgevallen):
    levend = n - uitgevallen
    return levend >= meerderheid(n)
```

## Opdracht 1

**a.** (T1) Zie de referentieoplossing.

**b.** (T1) `meerderheid(4)` is 3 (4 // 2 + 1 = 3).

**c.** (T1) Zie de referentieoplossing.

**d.** (T1) `kan_besluiten(5, 3)` geeft `False`: er werken 2 knopen en een meerderheid van 5 is 3.

**e.** (T1)

| drempel | dubbel verkocht | een koper | niemand |
| --- | --- | --- | --- |
| 2 | 62,6% | 37,4% | 0,0% |
| 3 | 0,0% | 100,0% | 0,0% |

Controle 5: dubbel verkocht bij drempel 2 is ongeveer 63%, bij drempel 3 is het 0%.

**f.** (T2) `meerderheid(4)` geeft nu 2: precies de helft. Twee groepen van 2 passen in 4 knopen, dus ze kunnen allebei winnen.

**g.** (T2) Ongeveer 37% (37,1%): de kaart is dan vaak dubbel verkocht. De helft is geen meerderheid.

Veelgemaakte fouten:

- `return` vergeten: `TypeError: '>=' not supported between instances of 'int' and 'NoneType'` (zelfde tekst in alle versies vanaf Python 3.8).
- `meerderheid(levend)` in plaats van `meerderheid(n)`: dan klopt `kan_besluiten(5, 3)` ineens (2 van 2 is genoeg). Dit is precies de fout van het netwerk dat in tweeën breekt (opdracht 4b en 4c).
- `n / 2 + 1` in plaats van `n // 2 + 1`: voor oneven n een kommagetal (bij n = 5 is het 3,5 in plaats van 3).

## Opdracht 2

**a.** (T1)

```python
for n in range(3, 10):
    print(n, meerderheid(n), n - meerderheid(n))
```

| n | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| meerderheid | 2 | 3 | 3 | 4 | 4 | 5 | 5 |
| hoogstens uit | 1 | 1 | 2 | 2 | 3 | 3 | 4 |

**b.** (I) Bij een even aantal knopen mogen er net zoveel uitvallen als bij het oneven getal eronder: 3 en 4 knopen verdragen allebei één uitvaller, 5 en 6 allebei twee, 7 en 8 allebei drie.

**c.** (I) Een vierde knoop bij drie kost een computer, onderhoud en meer ja's (3 in plaats van 2), en levert geen extra uitvalbescherming op. Daarom gebruiken systemen meestal een oneven aantal.

## Opdracht 3

**a.** (T1)

| drempel | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- |
| dubbel verkocht | 93,8% | 62,6% | 0,0% | 0,0% | 0,0% |
| een koper | 6,2% | 37,4% | 100,0% | 37,4% | 6,2% |
| niemand | 0,0% | 0,0% | 0,0% | 62,6% | 93,8% |

**b.** (T1)

| uitval | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- |
| dubbel verkocht | 0,0% | 0,0% | 0,0% | 0,0% |
| een koper | 100,0% | 62,9% | 24,3% | 0,0% |
| niemand | 0,0% | 37,1% | 75,7% | 100,0% |

**c.** (I) Drempel 3 is het laagste getal waarbij nooit dubbel wordt verkocht (0,0%) en tegelijk geen kaart blijft liggen (niemand 0,0%).

**d.** (I) Drempel 4 en 5 zijn ook veilig, maar dan kopen Sam en Noor samen vaak niets: bij 4 is dat 62,6% van de runs, bij 5 zelfs 93,8%. Een hogere drempel verkoopt dus geen kaarten dubbel, maar hij kost beschikbaarheid. Goed antwoord noemt beide getallen.

**e.** (I) `kan_besluiten` zegt alleen dat er genoeg knopen werken om een meerderheid te halen als ze het eens zijn. Als er 4 knopen werken en die zijn 2 om 2 verdeeld tussen Sam en Noor, heeft niemand 3. Dat is een patstelling.

**f.** (I) Sam en Noor moeten opnieuw proberen, met een nieuwe poging waarbij ze elkaar niet meer precies tegelijk vragen (zie opdracht 5).

## Opdracht 4

**a.** (T2) Niets: 3 en 4 servers verdragen allebei één uitvaller. De vierde kost geld en onderhoud, en vraagt 3 ja's in plaats van 2. Met vijf servers kunnen er twee uitvallen.

**b.** (T2) Links 3 knopen: een meerderheid van 5 is 3, dus links kan besluiten. Rechts 2 knopen: kan niet besluiten.

**c.** (T2) Sam (links) kan de kaart krijgen; Noor (rechts) hoort "wacht". Telt elke kant alleen zijn eigen knopen, dan denken beide kanten dat ze een meerderheid hebben en verkopen ze de kaart allebei: dubbel verkocht. Daarom telt de meerderheid van álle knopen.

**d.** (T2) Bij 2 en 2 heeft geen van beide kanten de 3 die nodig is: niemand kan besluiten, het systeem staat stil tot de verbinding terug is.

**e.** (T2) Bij een even aantal kan een breuk in het midden alles stilleggen; bij oneven is er altijd één kant met een meerderheid (bij een tweedeling).

## Opdracht 5 (verdieping)

**a.** (T1)

| n | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | --- | --- | --- | --- | --- | --- |
| patstelling (%) | 0,0 | 49,8 | 0,0 | 36,8 | 0,0 | 30,5 |
| gemiddeld aantal rondes | 1,00 | 1,99 | 1,00 | 1,59 | 1,00 | 1,44 |

**b.** (I) Bij oneven n is er nooit een patstelling met twee kandidaten; bij even n wel, en die kans wordt kleiner naarmate n groter wordt.

**c.** (I) Reden: twee kandidaten stemmen op zichzelf; de overige n - 2 knopen verdelen zich over de twee. Bij oneven n is n - 2 oneven, dus de stemmen kunnen nooit gelijk zijn: een kandidaat heeft er altijd minstens 1 + (n - 1) / 2 = (n + 1) / 2, en dat is precies een meerderheid. Bij even n kunnen de overige stemmen gelijk verdeeld zijn, en dan heeft elke kandidaat n / 2: geen meerderheid.

**d.** (I) `pat_kans(5, 3)` geeft ongeveer 67,0% patstelling en gemiddeld 3,01 rondes. Met meer kandidaten wordt de stemming vaker verdeeld.

**e.** (I) Als knopen een willekeurige tijd wachten voor ze zich kandidaat stellen, is er meestal maar één kandidaat tegelijk: dan is er geen concurrentie en dus geen patstelling. Dat is wat Raft doet.

## Opdracht 6 (extra)

**a.** (T2)

| W | R | R + W | veilig? |
| --- | --- | --- | --- |
| 3 | 3 | 6 | ja |
| 4 | 2 | 6 | ja |
| 2 | 3 | 5 | nee |
| 3 | 2 | 5 | nee |
| 1 | 5 | 6 | ja |
| 2 | 4 | 6 | ja |

**b.** (I) R + W > n.

**c.** (I) Dan passen de groep die schrijft en de groep die leest nooit naast elkaar in n knopen (samen zijn ze groter dan het geheel), net als bij slide 9: ze delen minstens één knoop. Die knoop kent de laatste schrijfactie, dus de lezer ziet hem. Bij R + W = n passen ze net naast elkaar: de lezer kan de nieuwste schrijfactie missen. Denk aan de resolver van L2.2: een onthouden adres is een kopie die kan verouderen.

**d.** (T2) Hij leest vaak en schrijft zelden, dus kiest hij een kleine leesgroep en een grote schrijfgroep: W = 4 met R = 2, of W = 5 met R = 1. Let op: W = 4 met R = 1 is niet veilig, want 4 + 1 = 5 en dat is niet groter dan n.

**e.** (T2) Kosten: bij W = 5 moet elke schrijfactie alle vijf knopen halen, dus één uitgevallen knoop legt het schrijven stil (hij vraagt beschikbaarheid in ruil voor snel lezen). W = 4 en R = 2 verdraagt één uitvaller bij het schrijven.

## Exit-ticket

1. (I, doel 1) Twee meerderheden delen altijd een knoop, en die knoop zegt maar één keer ja: dus kunnen er niet twee verschillende besluiten slagen. Bij de helft passen twee groepen naast elkaar. Veelgemaakte fouten: "een meerderheid is eerlijker", "dan zijn de meeste knopen blij" of "dan is het sneller". Die leerling mist de gedeelde knoop.
2. (T1, doel 2) Meerderheid van 7 is 4; er mogen er 7 min 4, dus 3 uitvallen. Veelgemaakte fouten: 3 en 4 omgedraaid, of 3 als meerderheid (de helft afgerond) met 4 uitvallers.
3. (T2, doel 3) Nee: 3 werkende knopen is minder dan de meerderheid van 6, namelijk 4. Er wordt niets besloten; de kaart blijft vrij tot er weer genoeg knopen werken. Liever geen besluit dan een fout besluit. Veelgemaakte fouten: "ja, want 3 is de helft van 6" of "nee, het systeem is kapot".
4. Open vraag, geen label. Sorteer op vraag 1.

# Antwoorden B2.1: Rij of keten

Telregels: een vakje of knoop bekijken is 1 stap, een element naar een ander vakje zetten is 1 stap, een nieuwe knoop maken of een wijzer aanpassen is 1 stap.

## Opdracht 1

**a.** (T1) Rij: **1** (je springt naar vakje 3). Keten: **4** (Sam, Noor, Daan, Eva bekijken).

Veelgemaakte fout: 3 bij de keten. De leerling telt de wijzers (drie pijlen) en vergeet de knoop zelf.

**b.** (T1) Rij: **6** (Lars, Eva, Daan, Noor en Sam schuiven op: vijf stappen, dan Yara neerzetten: één stap). Keten: **2** (een nieuwe knoop voor Yara met een wijzer naar Sam: één stap, de kop verwijst naar Yara: één stap).

De keten erna: `kop → Yara → Sam → Noor → Daan → Eva → Lars → ×`. Sam, Noor, Daan, Eva en Lars zijn niet aangeraakt.

**c.** (T2) Rij: **1** (er is nog een leeg vakje achteraan: Mo neerzetten). Keten: **7** (vijf knopen bekijken om bij Lars te komen, een nieuwe knoop voor Mo maken, de wijzer van Lars aanpassen: 5 + 1 + 1).

Veelgemaakte fout: 2 bij de keten. De leerling vergeet dat je het einde eerst moet vinden, omdat je alleen de kop kent. Een antwoord van 5 of 6: de leerling bekijkt de knopen wel, maar vergeet de nieuwe knoop of de wijzer van Lars.

**d.** (T2) Eerst de wijzer van de nieuwe knoop Mo naar Lars, daarna de wijzer van Eva naar Mo. Andersom ben je Lars kwijt (slide 13). Keten: **6** (Sam, Noor, Daan en Eva bekijken: 4, een nieuwe knoop met zijn wijzer naar Lars: 1, de wijzer van Eva aanpassen: 1). Rij: **2** (alleen Lars schuift een vakje op: 1, Mo in vakje 4 neerzetten: 1).

## Opdracht 2

**a.** (T1)

| taak | rij, n = 1000 | rij, n = 2000 | keten, n = 1000 | keten, n = 2000 |
| --- | --- | --- | --- | --- |
| het laatste element opvragen (index n − 1) | 1 | 1 | 1000 | 2000 |
| voorin invoegen | 1001 | 2001 | 2 | 2 |
| achteraan toevoegen | 1 | 1 | 1002 | 2002 |

Uitleg: keten laatste element: de n knopen van de kop tot en met de laatste bekijken. Rij voorin: n verplaatsen en één neerzetten. Keten achteraan: n knopen bekijken, een nieuwe knoop maken en de wijzer van de laatste aanpassen (n + 2).

**b.** (T1)

| taak | rij | keten |
| --- | --- | --- |
| het laatste element opvragen | blijft gelijk | twee keer zoveel |
| voorin invoegen | twee keer zoveel | blijft gelijk |
| achteraan toevoegen | blijft gelijk | twee keer zoveel |

Opmerking voor de docent: de rij en de keten zijn elkaars spiegelbeeld. Wat de ene in één of twee stappen doet, kost de andere n stappen. Invoegen in het midden kost bij allebei ongeveer n gedeeld door 2 stappen: daar is geen winnaar.

## Opdracht 3

**a.** (T2) De rij. Opvragen van nummer 3000 is 1 stap (index 2999 of 3000, maakt niet uit). In een keten zijn dat 3000 of 3001 stappen. Dat er zelden een nummer bij komt, speelt geen rol.

**b.** (I) De keten. Een nieuwe regel voorin kost 2 stappen, in een rij 100 001 stappen (100 000 verplaatsen en één neerzetten), elke seconde opnieuw. De tien bovenste regels lezen kost bij een keten 10 stappen, bij een rij ook 10 (10 keer 1).

Een goed antwoord mag ook zijn: "een rij met de nieuwste regel achteraan". Dan kost invoegen 1 stap en lees je de laatste tien. Dat is geen keten, maar een slimme manier om de rij te gebruiken. Complimenteer de leerling hiermee en zeg dat dit in B2.2 terugkomt: de stapel op een lijst zet het nieuwste ook achteraan. Een antwoord "rij" zonder die slimmigheid is fout: dan kost elke regel 100 001 stappen.

**c.** (I) Geen groot verschil, dus kies de rij. Midden invoegen in een rij van 8 kost hoogstens 8 stappen. In een keten moet je eerst zoeken (maximaal 8 knopen) en daarna twee wijzers aanpassen: hoogstens 10. Omdat niemand ooit op nummer opvraagt, heeft de keten ook geen voordeel. De rij is eenvoudiger (elegant): minder om fout te doen, geen volgorde van wijzers om te onthouden.

Een leerling die de keten kiest, mag dat ook, als de reden klopt: "wie aan de beurt is, heb je al gevonden, dus een speler erachter zetten kost alleen een nieuwe knoop en één wijzer: 2 stappen, zonder opschuiven". Fout is: "de keten, want invoegen kost altijd 2 stappen" (het zoeken is vergeten).

Punten om op te letten: de leerling noemt stappen, en ziet dat bij 8 spelers het verschil klein is.

## Opdracht 4

**a.** (T1)

| na lus | plek | naam in dat vakje |
| --- | --- | --- |
| 0 (begin) | 0 | Yara |
| 1 | 4 | Noor |
| 2 | 3 | Sam |
| 3 | 1 | Daan |

`pak(geheugen, kop, 3)` geeft **"Daan"** terug. De keten: `kop → Yara → Noor → Sam → Daan → Eva → ×`. Let op: Noor staat in vakje 4 van `geheugen`, maar is de tweede knoop in de keten.

Veelgemaakte fout: `"Sam"` (de leerling leest `geheugen[3]` direct) of `"Eva"` (de leerling loopt een lus te veel).

**b.** (T2)

1. **4**. Vijf knopen, de laatste heeft index 4.
2. Python geeft `TypeError: list indices must be integers or slices, not NoneType` (de laatste regel van de melding). Na vier keer `plek = geheugen[plek]["volgende"]` staat `plek` op vakje 2 (Eva). De vijfde keer geeft `geheugen[2]["volgende"]` de waarde `None`. Daarna probeert `geheugen[None]` een vakje te pakken met `None` als nummer. Dat kan niet. Er is geen vijfde knoop: de index is te groot voor de keten (hetzelfde als `IndexError` bij een lijst).
3. Alleen het nieuwe vakje (index 5) is erbij gekomen. Geen enkele bestaande dictionary is veranderd. De waarde van `kop` is veranderd. Het kost 2 stappen: een nieuwe knoop maken (de `append`) en de kop aanpassen.

## Opdracht 5

**a.** (T2)

```python
def voorin(geheugen, kop, naam):
    geheugen.append({"naam": naam, "volgende": kop})
    return len(geheugen) - 1
```

Bij de test: `Mo Yara`. De nieuwe knoop staat achteraan in de lijst `geheugen` (vakje 5) en wijst naar de oude kop (0). De functie geeft het vakjesnummer van de nieuwe knoop terug: dat is de nieuwe kop. Veelgemaakte fout: `return kop` (geeft de oude kop terug) of een functie die `kop` verandert zonder het terug te geven: `kop` is een lokale naam (D1.12).

Opmerking: `geheugen.append(...)` verandert de lijst die je meegeeft ook buiten de functie. Dat is het naamkaartje-idee uit D1.13: `geheugen` in de functie en erbuiten wijzen naar dezelfde lijst.

**b.** (T2)

```python
def lengte(geheugen, kop):
    teller = 0
    plek = kop
    while plek is not None:
        teller = teller + 1
        plek = geheugen[plek]["volgende"]
    return teller
```

Bij de lijst uit opdracht 4 geeft dit 5 (en 6 na `voorin`). `while plek != None:` werkt ook; `is not None` is de gewone schrijfwijze in Python. Het kost n stappen: je moet elke knoop bekijken. Dat is de reden dat `len(lijst)` bij een rij één stap kost (Python onthoudt het aantal) en bij een keten n stappen.

**c.** (I) Eén mogelijkheid:

```python
class Knoop:
    def __init__(self, naam, volgende):
        self.naam = naam
        self.volgende = volgende

kop = Knoop("Sam", Knoop("Noor", Knoop("Daan", None)))

def pak(kop, index):
    knoop = kop
    for stap in range(index):
        knoop = knoop.volgende
    return knoop.naam
```

`pak(kop, 2)` geeft `"Daan"`. De wijzer is hier het attribuut `volgende`: het wijst direct naar de volgende `Knoop`, een vakjesnummer is niet meer nodig. De klasse maakt de keten elegant, maar het aantal stappen blijft hetzelfde.

## Opdracht 6

**a.** (T1) Begin: 1 vakje, 0 elementen.

| toevoeging | rij vol? | kopiëren | nieuwe grootte |
| --- | --- | --- | --- |
| 1 | nee | 0 | 1 |
| 2 | ja (1 van 1) | 1 | 2 |
| 3 | ja (2 van 2) | 2 | 4 |
| 4 | nee | 0 | 4 |
| 5 | ja (4 van 4) | 4 | 8 |
| 6, 7, 8 | nee | 0 | 8 |

Er wordt gekopieerd bij toevoeging 2, 3 en 5: 1 + 2 + 4 = **7** elementen.

**b.** (T2) 8 toevoegingen: 8 neerzetten + 7 kopiëren = **15** stappen. 16 toevoegingen: er komt bij toevoeging 9 een kopieeractie van 8 bij: 7 + 8 = 15 kopieën, 16 + 15 = **31** stappen. Gedeeld door het aantal toevoegingen: 15 / 8 = 1,9 en 31 / 16 = 1,9: vrijwel hetzelfde, minder dan 2.

**c.** (I) Het kopiëren wordt steeds zeldzamer: de rij wordt elke keer twee keer zo groot, dus er zijn steeds meer toevoegingen tot de volgende keer. Het totale aantal kopieën blijft kleiner dan twee keer n, dus gemiddeld per toevoeging minder dan 3 stappen (voor elke n, ook als je net na een verdubbeling stopt: bij 1025 toevoegingen zijn het 1025 + 2047 = 3072 stappen, minder dan 3 × 1025). Het gemiddelde per toevoeging groeit dus niet als n groter wordt. Daarom heet `append` "ongeveer één stap". Python maakt de rij in werkelijkheid telkens ongeveer een achtste groter in plaats van twee keer zo groot. Dan wordt er vaker gekopieerd, maar het gemiddelde per toevoeging blijft een vast getal: het idee is hetzelfde.

## Opdracht 7

**a.** (T2) `append`: twee keer zoveel tijd (een vast aantal stappen per element, dus twee keer zoveel elementen is twee keer zoveel werk). `insert(0, ...)`: vier keer zoveel (elke `insert` kost n stappen, en er zijn n inserts: n keer n, dus bij twee keer zoveel n vier keer zoveel).

**b.** (T1) Voorbeelduitvoer (de getallen verschillen per computer): voor n = 25 000, 50 000 en 100 000 komt `append` op ongeveer 0,001, 0,001 en 0,002 seconden (verhouding ongeveer 2, maar bij zulke korte tijden schommelt dat sterk), en `insert(0, ...)` op ongeveer 0,04, 0,19 en 0,8 seconden (verhouding ongeveer 4). Reken ruim: de tijd schommelt, vooral bij `append`.

**c.** (T2) Een Python-lijst is een rij (array). Een nieuw element voorin zetten betekent dat alle elementen één vakje opschuiven. `append` zet alleen iets in het eerste lege vakje achteraan.

## Exit-ticket

1. (T1) Doel 1. `kop → Yara → Sam → Noor → ×`. Een nieuwe knoop Yara met een wijzer naar Sam, en de kop wijst naar Yara. Sam en Noor veranderen niet. (Een tekening zonder nieuwe pijl van Yara naar Sam telt niet.) Veelgemaakte fouten: Yara tussen Sam en Noor tekenen, of de kop laten wijzen naar Sam.
2. (T1) Doel 2. Rij: 501 stappen (500 opschuiven en Yara neerzetten). Keten: 2 stappen (nieuwe knoop, kop aanpassen). Veelgemaakte fouten: rij 2 en keten 501 (de twee structuren omgedraaid), rij 500 (het neerzetten niet meegeteld), of alleen een getal zonder te zeggen of het de rij of de keten is.
3. (I) Doel 3. De rij. Opvragen met index 300 is één stap. In een keten zijn dat 301 stappen (de knopen met index 0 tot en met 300). Veelgemaakte fouten: de keten kiezen "want er schuift niets" (dat telt bij invoegen, en hier wordt niet ingevoegd), of de rij kiezen zonder stappen te noemen.

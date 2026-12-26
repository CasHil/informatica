# Antwoorden B2.4: De juiste datastructuur kiezen

Kostentabel (n = 10 000, geteld met de telregels van B2.1 en B2.3; ergste geval voor rij en keten, de zoekboom in balans heeft 14 niveaus):

| Bewerking | Rij | Keten | Boom |
| --- | --- | --- | --- |
| Zoeken op waarde | 10 000 | 10 000 | 14 |
| Opvragen op index | 1 | 10 000 | kan niet |
| Toevoegen, plek maakt niet uit | 1 | 2 | 15 |
| Voorin invoegen | 10 001 | 2 | kan niet |

Tupel en record staan niet in de tabel: een gegeven opvragen kost 1 stap, toevoegen kan niet.

## Opdracht 1

**a.** (T1)

| Geval | Vorm | Vaakste bewerking | Structuur |
| --- | --- | --- | --- |
| Webwinkel | veel producten met een naam | zoeken op waarde | Zoekboom in balans |
| Eén leerling | één ding, elk gegeven met een naam | een gegeven opvragen | Record |
| Toernooi met 8 teams | veel dingen met een volgorde | doorlopen, niets toevoegen | Rij (8 is klein, volgorde telt) |

**b.** (T1) Rij: 20 000 × 10 000 = 200 000 000 stappen; zoekboom in balans 20 000 × 14 = 280 000 stappen.

Bij de leerling kan een tupel ook, want het aantal gegevens ligt vast. Het record wint op elegantie: bij `leerling["cijfer"]` staat wat je opvraagt, bij een tupel moet je onthouden dat het cijfer op plek 2 staat. Beide goed als de leerling dat zegt.

## Opdracht 2

**a.** (T1) Rij: 2000 × 1 + 5 × 10 000 = 52 000. Keten: 2000 × 2 + 5 × 10 000 = 54 000. Boom: 2000 × 15 + 5 × 14 = 30 000 + 70 = 30 070. **Boom** wint.

**b.** (T1) Rij: 3000 × 10 001 + 100 × 1 = 30 003 000 + 100 = 30 003 100. Keten: 3000 × 2 + 100 × 10 000 = 6000 + 1 000 000 = 1 006 000. Boom: kan niet (geen voorkant, geen index). **Keten** wint, met ongeveer 30 keer zo weinig stappen.

**c.** (T2) Rij: 10 000 × 1 + 20 × 1 = 10 020. Keten: 10 000 × 10 000 + 20 × 2 = 100 000 040. Boom: kan niet (opvragen op index). **Rij** wint.

Veelgemaakte fouten: een "kan niet" invullen als een groot getal; het aantal keer niet met de stappen vermenigvuldigen; het laagste en het hoogste totaal verwisselen; bij de rij 10 000 nemen voor voorin invoegen (het neerzetten vergeten: de winnaar blijft dan gelijk, het totaal scheelt een paar duizend); bij de boom 14 nemen voor toevoegen in plaats van 15 (de nieuwe knoop maken vergeten: de winnaar blijft gelijk).

## Opdracht 3

(T1)

| Situatie | Vorm | Structuur | Waarom |
| --- | --- | --- | --- |
| a. Mappen op een schijf | hiërarchie | boom | een map bevat mappen, die weer mappen bevatten |
| b. Plek op de kaart | een vast paar gegevens | tupel | altijd twee getallen, op een vaste plek, en ze veranderen niet |
| c. Eén leerling | één ding met benoemde gegevens | record | naam, klas en cijfer hebben elk een eigen veldnaam |
| d. Top 10 | vaste volgorde | rij | de plek is de rang |
| e. Logboek, nieuwste voorin | veel dingen, voorin invoegen | keten | voorin invoegen kost 2 stappen, bij een rij 10 001 |
| f. Telefoonboek | veel gegevens, vaak zoeken, er komt steeds bij | boom (zoekboom in balans) | zoeken kost 14 stappen, bij een rij 10 000 |

Bij b mag een record met de velden `breedte` en `lengte` ook, zolang de leerling zegt dat het aantal gegevens vast ligt. Bij d noemt een goede leerling dat de top 10 ook als keten kan; voor 10 elementen maakt dat niets uit en de rij is korter.

## Opdracht 4

**a.** (T1)

```python
sam_rij = ["Sam", "4a", 7]
sam_tupel = ("Sam", "4a", 7)
sam_record = {"naam": "Sam", "klas": "4a", "cijfer": 7}
```

**b.** (T1) Rij: `sam_rij[2]`. Tupel: `sam_tupel[2]`. Record: `sam_record["cijfer"]`.

**c.** (I) Het record: de veldnaam staat erbij. Bij de rij en het tupel moet je onthouden dat het cijfer op plek 2 staat.

**d.** (I) Dan geeft `sam_rij[2]` de klas in plaats van het cijfer. Bij het record kan dat niet misgaan, want je vraagt op naam.

**e.** (I) Een foutmelding: `TypeError: 'tuple' object does not support item assignment`. Een tupel kun je niet veranderen. Dat is handig voor gegevens die vast moeten blijven, zoals een plek op een kaart.

**f.** (T2)

1. `top3 = ["Zomerlied", "Nachtrit", "Regenboog"]`: rij, want de volgorde is de rang.
2. `plek = (4, 7)`: tupel, want altijd twee getallen op een vaste plek, die niet veranderen.
3. Een boom van knopen, bijvoorbeeld:

```python
documenten = {
    "naam": "Documenten",
    "mappen": [
        {"naam": "Foto's", "mappen": []},
        {"naam": "School", "mappen": [
            {"naam": "Informatica", "mappen": []},
            {"naam": "Wiskunde", "mappen": []},
        ]},
    ],
}
print(documenten["mappen"][1]["mappen"][1]["naam"])
```

Boom, want een map bevat mappen. Elke knoop is een record met een naam en een rij mappen. De laatste regel is de extra vraag en print `Wiskunde`. Namen van nummers en mappen mogen anders zijn; de vorm moet kloppen.

## Opdracht 5

**a.** (T2) Gesorteerde rij: 1000 × 14 + 10 × 10 015 = 14 000 + 100 150 = 114 150. Scheve zoekboom: 1000 × 10 000 + 10 × 10 001 = 10 000 000 + 100 010 = 10 100 010.

**b.** (T2) Boom in balans 14 150, gesorteerde rij 114 150, rij 10 000 010, keten 10 000 020, scheve boom 10 100 010. De scheve boom is de slechtste van allemaal: hij is een keten geworden, zoeken kost net zoveel als in een gewone rij en toevoegen kost zelfs meer. Bij de gesorteerde rij kost het toevoegen meer dan al het zoeken samen; de boom in balans is in allebei snel.

**c.** (I) Gewone rij: z × 10 000 + t × 1. Gesorteerde rij: z × 14 + t × 10 015. De gesorteerde rij wint als 14z + 10 015t < 10 000z + t, dus als 10 014t < 9986z, dus als z groter is dan ongeveer 1,003 × t. Kort: de gesorteerde rij wint zodra je iets vaker zoekt dan toevoegt. Een leerling die "als je vaker zoekt dan toevoegt" schrijft, heeft het.

**d.** (T1) 1 is de wortel, 2 hangt rechts van 1, 3 rechts van 2, 4 rechts van 3, 5 rechts van 4: een keten naar rechts.

**e.** (T1) 5 stappen: alle knopen.

**f.** (I) De zwakke plek van de zoekboom: hij is alleen snel als hij in balans is, en komt de invoer al gesorteerd binnen, dan wordt hij een keten en zoeken kost weer hoogstens n stappen (B2.3). Vermijden: de getallen in een gemengde volgorde invoegen (bijvoorbeeld 3, 1, 4, 2, 5), of de boom opnieuw in balans bouwen.

## Opdracht 6

(I)

Voorbeelden (n = 10 000). Rij wint: een afspeellijst, 5000 × opvragen op index en 10 × toevoegen: rij 5010, keten 50 000 020, boom kan niet. Keten wint: laatst geopend, 10 000 × voorin invoegen: keten 20 000, rij 100 010 000, boom kan niet. Boom wint: een telefoonboek, 1000 × zoeken en 10 × toevoegen: boom 14 150, rij 10 000 010, keten 10 000 020. Ook andere mixen zijn goed als de rekensom klopt en de winnaar het laagste totaal heeft.

De keten wint van de boom als je heel veel vaker toevoegt dan zoekt (meer dan ongeveer 770 keer). Voorbeeld: 1 keer zoeken en 1000 keer toevoegen: keten 12 000, boom 15 014. De rij wint dan ook van de keten: 11 000 stappen. Een goed antwoord noemt een voorbeeld met de rekensom.

## Exit-ticket

1. (T1, doel 1) Rij: 5000 × 10 001 + 5 × 1 = 50 005 005. Keten: 5000 × 2 + 5 × 10 000 = 60 000. De keten. Veelgemaakte fouten: de rij kiezen omdat opvragen op index 1 stap kost, zonder te rekenen; het aantal keer niet met de stappen vermenigvuldigen.
2. (T2, doel 2) Een record (één ding, elk gegeven met een eigen naam: straat, huisnummer, plaats). Een tupel mag ook, als de leerling zegt dat het aantal gegevens vast ligt; de veldnamen van het record maken duidelijk wat wat is. Veelgemaakte fouten: een rij (dat kan, maar dan staan de namen er niet bij) of een boom (er is geen hiërarchie).
3. (I, doel 3) Bij 10 elementen merk je het verschil in stappen niet. Dan kies je de elegantste structuur voor de vorm: een rij. Veelgemaakte fouten: "de boom is altijd het snelst" of een antwoord zonder reden.
4. Wat snap je nog niet helemaal? (geen label)

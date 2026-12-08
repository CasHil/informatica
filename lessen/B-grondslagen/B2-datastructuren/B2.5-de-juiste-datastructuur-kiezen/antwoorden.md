# Antwoorden B2.5: De juiste datastructuur kiezen

Kostentabel (n = 10 000, geteld met de telregels van B2.1; ergste geval voor lijst en keten, het gewone geval voor de dictionary):

| Bewerking | Lijst | Keten | Dictionary |
| --- | --- | --- | --- |
| Zoeken op naam | 10 000 | 10 000 | 1 |
| Opvragen op index | 1 | 10 000 | kan niet |
| Toevoegen, plek maakt niet uit | 1 | 2 | 1 |
| Voorin invoegen | 10 001 | 2 | kan niet |

## Opdracht 1

(T1)

| Geval | Vorm | Vaakste bewerking | Structuur |
| --- | --- | --- | --- |
| Webwinkel | naam met waarde (productnummer met product) | zoeken op naam | Dictionary |
| Telefoon | laatste erop, eerste eraf | erop en eraf aan dezelfde kant | Stapel |
| Toernooi met 8 teams | een rij met volgorde | doorlopen, niets weghalen | Lijst (8 is klein, volgorde telt) |

Webwinkel: lijst 20 000 × 10 000 = 200 000 000 stappen; dictionary 20 000 × 1 = 20 000 stappen.

Telefoon: de vorm is een stapel. In Python bouw je die op een lijst met `append` en `pop()` aan het eind, allebei 1 stap (B2.2). Een keten kan het ook: voorin erbij en voorin eraf, elk 2 stappen. Beide zijn goed; het woord "stapel" is de keuze op vorm, de lijst of de keten is de bouw.

## Opdracht 2

**a.** (T1) Lijst: 2000 × 1 + 5 × 10 000 = 52 000. Keten: 2000 × 2 + 5 × 10 000 = 54 000. Dictionary: 2000 × 1 + 5 × 1 = 2005. **Dictionary** wint.

**b.** (T1) Lijst: 3000 × 10 001 + 100 × 1 = 30 003 000 + 100 = 30 003 100. Keten: 3000 × 2 + 100 × 10 000 = 6000 + 1 000 000 = 1 006 000. Dictionary: kan niet (geen voorkant, geen index). **Keten** wint, met ongeveer 30 keer zo weinig stappen.

**c.** (T2) Lijst: 10 000 × 1 + 20 × 1 = 10 020. Keten: 10 000 × 10 000 + 20 × 2 = 100 000 040. Dictionary: kan niet (opvragen op index). **Lijst** wint.

Veelgemaakte fouten: een "kan niet" invullen als een groot getal; het aantal keer niet met de stappen vermenigvuldigen; het laagste en het hoogste totaal verwisselen; bij de lijst 10 000 nemen voor voorin invoegen (het neerzetten vergeten: de winnaar blijft dan gelijk, het totaal scheelt een paar duizend).

## Opdracht 3

(T1)

| Situatie | Vorm | Structuur | Waarom |
| --- | --- | --- | --- |
| a. Mappen op een schijf | hiërarchie | boom | een map bevat mappen, die weer mappen bevatten |
| b. Vriendschappen | netwerk | graaf | wie hangt met wie samen, ook in kringen |
| c. Printopdrachten | eerste erin, eerste eruit | wachtrij | wie het eerst komt, wordt het eerst afgehandeld |
| d. Ongedaan maken | laatste erin, eerste eruit | stapel | je maakt altijd de laatste actie ongedaan |
| e. Woordenboek | naam met waarde | dictionary | zoeken op woord, niet op plek |
| f. Top 10 | vaste volgorde | lijst | de plek is de rang |

Bij c en d noemt een goede leerling dat je voor een wachtrij en een stapel in Python meestal een lijst gebruikt. Dat is goed, mits ze de vorm noemen.

## Opdracht 4

**a.** (T1)

```python
dagen = ["maandag", "dinsdag", "woensdag"]
lessen = [["informatica", "wiskunde"], ["Nederlands"], ["gym", "informatica"]]

rooster = {
    "maandag": ["informatica", "wiskunde"],
    "dinsdag": ["Nederlands"],
    "woensdag": ["gym", "informatica"],
}
```

**b.** (I) Twee lijsten: zoek eerst de plek van `"dinsdag"` in `dagen` (met een lus, 1 tot 3 stappen), daarna `lessen[plek]`. Dictionary: `rooster["dinsdag"]`, 1 stap. Beide geven `["Nederlands"]`. De dictionary is korter. Wisselen twee dagen van plaats in alleen `dagen`, dan kloppen de lessen er niet meer bij: de koppeling zit in de plek, niet in de naam. Bij de dictionary kan dat niet.

**c.** (T2)

1. `top3 = ["Zomerlied", "Nachtrit", "Regenboog"]`: lijst, want de volgorde is de rang.
2. `cijfers = {"Sam": 7, "Noor": 9, "Daan": 6}`: dictionary, zoeken op naam. Voor drie leerlingen scheelt het geen stappen; de dictionary wint op elegantie (naam en cijfer horen bij elkaar).
3. `net = {"Utrecht": ["Amersfoort", "Arnhem", "Gouda"], "Amersfoort": ["Utrecht"], "Arnhem": ["Utrecht"], "Gouda": ["Utrecht"]}`: graaf als dictionary van lijsten (B2.4).

Namen van nummers en steden mogen anders zijn.

## Opdracht 5

**a.** (T2) Gesorteerde lijst: 1000 × 14 + 10 × 10 015 = 14 000 + 100 150 = 114 150. Zoekboom in balans: 1000 × 14 + 10 × 15 = 14 000 + 150 = 14 150. Op volgorde: dictionary 1010, zoekboom 14 150, gesorteerde lijst 114 150, lijst 10 000 010, keten 10 000 020. De gesorteerde lijst en de zoekboom zijn veel beter dan de gewone lijst en slechter dan de dictionary. Bij de gesorteerde lijst kost het toevoegen meer dan al het zoeken samen; de zoekboom is in allebei snel.

**b.** (I) Gewone lijst: z × 10 000 + t × 1. Gesorteerde lijst: z × 14 + t × 10 015. De gesorteerde lijst wint als 14z + 10 015t < 10 000z + t, dus als 10 014t < 9986z, dus als z groter is dan ongeveer 1,003 × t. Kort: de gesorteerde lijst wint zodra je iets vaker zoekt dan toevoegt. Een leerling die "als je vaker zoekt dan toevoegt" schrijft, heeft het.

**c.** (I) Een gesorteerde lijst en een zoekboom houden de sleutels op volgorde. Dat levert iets op wat een dictionary niet kan: alle namen van K tot en met M ophalen, de eerste tien alfabetisch, of de eerstvolgende naam na "Mees". Een dictionary zoekt alleen op de exacte sleutel. De zwakke plek van de zoekboom: hij is alleen snel als hij in balans is. Voeg je de namen op volgorde in, dan wordt hij scheef: een keten, en zoeken kost weer hoogstens 10 000 stappen (B2.3).

## Opdracht 6

(I)

Voorbeelden (n = 10 000). Lijst wint: een afspeellijst, 5000 × opvragen op index en 10 × toevoegen: lijst 5010, keten 50 000 020, dictionary kan niet. Keten wint: laatst geopend, 10 000 × voorin invoegen: keten 20 000, lijst 100 010 000, dictionary kan niet. Dictionary wint: een telefoonboek, 1000 × zoeken en 10 × toevoegen: dictionary 1010, lijst 10 000 010, keten 10 000 020. Ook andere mixen zijn goed als de rekensom klopt en de winnaar het laagste totaal heeft.

## Exit-ticket

1. (T1, doel 1) Lijst: 5000 × 10 001 + 5 × 1 = 50 005 005. Keten: 5000 × 2 + 5 × 10 000 = 60 000. De keten. Veelgemaakte fouten: de lijst kiezen omdat opvragen op index 1 stap kost, zonder te rekenen; het aantal keer niet met de stappen vermenigvuldigen.
2. (T2, doel 2) Een graaf (haltes zijn knopen, verbindingen zijn kanten). Veelgemaakte fouten: een boom (een busnet heeft kringen en een halte is op meer manieren te bereiken) of een lijst (de haltes op volgorde).
3. (I, doel 3) Bij 10 elementen merk je het verschil in stappen niet. Dan kies je de elegantste structuur voor de vorm: een lijst. Veelgemaakte fouten: "de dictionary is altijd het snelst" of een antwoord zonder reden.
4. Wat snap je nog niet helemaal? (geen label)

# Werkblad O1.3: Snel de juiste knop raken: de wetten van Fitts en Hick

Naam: ............................................  Klas: ..............

**Dit leer je.** Je voorspelt hoe snel iemand een knop raakt en hoe lang kiezen duurt.

Je hebt een rekenmachine en een liniaal nodig.

## Opdracht 1: de tikproef

Op het tikblad (de docent deelt het uit) staan vier borden. Je tikt tien seconden om en om in de twee vlakken van een bord, met je pen. Een ander telt de stippen. Brede vlakken zijn 30 mm, smalle 5 mm. Dichtbij is 60 mm tussen de middens, ver is 180 mm.

| bord | breedte W | afstand D | D : W | mijn voorspelling (1 = snelst, 4 = traagst) | stippen in tien seconden | werkelijke plaats |
| --- | --- | --- | --- | --- | --- | --- |
| 1 breed, dichtbij | 30 | 60 | | | | |
| 2 smal, dichtbij | 5 | 60 | | | | |
| 3 breed, ver | 30 | 180 | | | | |
| 4 smal, ver | 5 | 180 | | | | |

**a.** Doe dit na de tikproef. Deel D door W en vul de kolom D : W in.

**b.** Past D : W bij de volgorde van je stippen? Schrijf in één zin wat je ziet.

...............................................................................................

> **Afstand en breedte.** D is de afstand van de plek waar je begint tot het midden van het doel. W is de breedte van het doel in de richting waarin je beweegt. Allebei in mm. Hoe groter D : W, hoe moeilijker het doel. Vwo rekent ook met de moeilijkheid ID = log2(D/W + 1). Wat log2 is, staat bij opdracht 4.

## Opdracht 2: vijf knoppen

| knop | D (mm) | W (mm) | D : W | ID (vwo) |
| --- | --- | --- | --- | --- |
| Opslaan | 40 | 30 | | |
| Annuleren | 150 | 12 | | |
| Zoeken | 90 | 45 | | |
| Sluiten | 200 | 8 | | |
| Verder | 30 | 30 | | |

**a.** Vul de tabel in. Vwo vult ook de kolom ID in.

**b.** Zet de vijf knoppen op volgorde, van makkelijk naar moeilijk te raken.

...............................................................................................

**c.** "Sluiten" is 8 mm breed en staat 200 mm ver. Noem twee manieren om hem makkelijker te raken te maken. Schrijf bij elke manier wat er met D : W gebeurt.

...............................................................................................

## Opdracht 3: een bestelformulier verbeteren

De knop "Bestellen" staat onderaan een formulier. Hij is 14 mm breed en staat 220 mm van het laatste invulveld. De knop "Annuleren" staat er vlak naast en is even breed.

**a.** Bereken D : W van "Bestellen".

...............................................................................................

**b.** Kies een nieuwe plek en breedte voor "Bestellen" (in mm). Bereken D : W opnieuw.

...............................................................................................

**c.** Op een computer wil je de knop "Menu" makkelijk kunnen raken. Waar op het scherm zet je hem? Leg uit waarom.

...............................................................................................

**d.** Een vuistregel voor interfaces gaat over het voorkomen van fouten. Waarom is het gevaarlijk dat "Bestellen" en "Annuleren" vlak naast elkaar staan en even groot zijn?

...............................................................................................

**e.** Wat verander je daarom aan de twee knoppen?

...............................................................................................

## Opdracht 4: kiezen

De keuzetijd bij n opties is T = 0,2 + 0,15 × log2(n) seconden. Die getallen zijn voorbeeldwaarden.

> **log2.** log2(n) is hoe vaak je n kunt halveren tot je bij 1 bent, net als bij binair zoeken. Dus log2(128) = 7, want 128, 64, 32, 16, 8, 4, 2, 1. Kom je niet precies op 1 uit, gebruik dan je rekenmachine: log2(n) = log(n) : log(2). Bijvoorbeeld log2(20) = log(20) : log(2), ongeveer 4,32.

**a.** Vul de tabel in.

| aantal opties n | 2 | 4 | 8 | 16 | 32 | 64 |
| --- | --- | --- | --- | --- | --- | --- |
| log2(n) | | | | | | |
| T (s) | | | | | | |

**b.** Hoeveel seconden komen erbij als het aantal opties verdubbelt? Is dat steeds evenveel?

...............................................................................................

**c.** Een menu heeft 16 opties. Ontwerp A is één lijst van 16. Bij ontwerp B kies je eerst uit 4 groepen en daarna uit 4 opties. Bereken voor allebei de keuzetijd.

...............................................................................................

**d.** (vwo) Weet je waar je optie staat, dan wint ontwerp A. Wanneer wint ontwerp B toch? Denk aan opties die je nog niet kent.

...............................................................................................

## Opdracht 5: het model testen (vwo)

Een klas tikte tien seconden op elk bord. Dit zijn de gemiddelde aantallen tikken. MT is de tijd per tik: MT = 10 : (aantal tikken).

| bord | D : W | ID | tikken in 10 s | MT (s) |
| --- | --- | --- | --- | --- |
| 1 | 2 | | 38 | |
| 2 | 12 | | 22 | |
| 3 | 6 | | 28 | |
| 4 | 36 | | 16 | |

**a.** Vul de kolommen ID en MT in.

**b.** Neem bord 1 en 4. Bereken b = (MT4 − MT1) : (ID4 − ID1) en a = MT1 − b × ID1.

...............................................................................................

**c.** Voorspel met MT = a + b × ID de tijd per tik en het aantal tikken van bord 2 en bord 3.

...............................................................................................

**d.** Hoeveel procent zitten je voorspellingen naast de gemeten aantallen?

...............................................................................................

**e.** a is groter dan nul. Wat betekent dat? Denk aan wat er bij een tik nog meer gebeurt dan mikken.

...............................................................................................

## Opdracht 6: je eigen app (extra)

**a.** Kies een knop in een app die je vaak gebruikt. Schat D en W in mm, vanaf de plek waar je duim of muis begint. Bereken D : W.

...............................................................................................

**b.** Bedenk een verandering die D : W kleiner maakt.

...............................................................................................

**c.** Wat kost die verandering? Denk bijvoorbeeld aan minder ruimte voor iets anders.

...............................................................................................

**d.** Bestaat er een knop met een grotere D : W die je toch sneller raakt dan een andere? Leg uit hoe dat kan.

...............................................................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Vergelijk steeds twee borden waarbij maar één ding anders is.
- **Opdracht 2, hint 1.** Schrijf bij elke knop eerst de deling op, dan pas de uitkomst.
- **Opdracht 2, hint 2.** Bij c: welke twee getallen zitten in de deling? Verander er één tegelijk.
- **Opdracht 3, hint 1.** Gebruik bij a dezelfde deling als bij opdracht 2.
- **Opdracht 3, hint 2.** Bij c: wat doet de muis als je hem ver doorschuift naar de zijkant?
- **Opdracht 4, hint 1.** Vul eerst de rij log2 in en reken daarna pas T uit.
- **Opdracht 4, hint 2.** Bij c: ontwerp B bestaat uit twee keer kiezen. Reken elke keer apart.
- **Opdracht 5, hint 1.** Reken eerst alle vier de waarden van ID en MT uit, met drie decimalen.
- **Opdracht 5, hint 2.** Bij b: vul bord 1 en bord 4 in de twee formules in. Eerst b, dan a.
- **Opdracht 6, hint 1.** Meet of schat met je liniaal op het scherm van je telefoon of laptop.
- **Opdracht 6, hint 2.** Bij d: denk aan plekken op het scherm waar je niet voorbij kunt.

# Werkblad O1.3: Mikken en kiezen

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Je hebt een rekenmachine en een liniaal nodig. Afstand (D) en breedte (W) staan steeds in mm. D is de afstand van het begin tot het midden van het doel. W is de breedte van het doel in de richting van de beweging.

## Opdracht 1: de tikproef

De vier borden (zie het tikblad): breed is 30 mm, smal is 5 mm, dichtbij is 60 mm tussen de middens, ver is 180 mm.

| bord | breedte W | afstand D | D : W | mijn voorspelling (plaats 1 tot 4) | stippen in tien seconden | werkelijke plaats |
| --- | --- | --- | --- | --- | --- | --- |
| 1 breed, dichtbij | 30 | 60 | | | | |
| 2 smal, dichtbij | 5 | 60 | | | | |
| 3 breed, ver | 30 | 180 | | | | |
| 4 smal, ver | 5 | 180 | | | | |

**a.** Vul de kolom D : W in.

**b.** Klopt D : W met de volgorde van je stippen? Schrijf in één zin wat je ziet.

## Opdracht 2: vijf knoppen

Welke knop is het makkelijkst, welke het moeilijkst te raken?

| knop | D (mm) | W (mm) | D : W (havo) | ID = log2(D/W + 1) (vwo) |
| --- | --- | --- | --- | --- |
| a. Opslaan | 40 | 30 | | |
| b. Annuleren | 150 | 12 | | |
| c. Zoeken | 90 | 45 | | |
| d. Sluiten | 200 | 8 | | |
| e. Verder | 30 | 30 | | |

**f.** Zet de vijf knoppen van makkelijk naar moeilijk.

**g.** Knop d is 8 mm breed en 200 mm ver. Noem twee manieren om hem makkelijker te maken en zeg bij elke wat er met D : W gebeurt.

## Opdracht 3: een bestelformulier verbeteren

Een bestelformulier heeft de knop "Bestellen" onderaan, 14 mm breed en 220 mm van het laatste invoerveld. Het koppelingtje "Annuleren" staat er vlak naast, even breed.

**a.** Bereken D : W van "Bestellen".

**b.** Bedenk een nieuwe plek en breedte voor "Bestellen" (in mm) en bereken D : W opnieuw.

**c.** Op een computer wil je de knop "Menu" makkelijk raken. Waar zet je hem op het scherm en waarom?

**d.** "Bestellen" en "Annuleren" staan vlak naast elkaar en zijn even groot. Welke vuistregel uit F1.2 (regel 5) zegt dat dit gevaarlijk is, en wat verander je?

## Opdracht 4: kiezen

De keuzetijd bij n opties is T = 0,2 + 0,15 × log2(n) seconden. (Voorbeeldwaarden.)

**a.** Vul in. log2(n) is hoe vaak je n kunt halveren tot je bij 1 uitkomt, zoals bij binair zoeken. Dus log2(8) = 3: 8, 4, 2, 1.

| aantal opties n | 2 | 4 | 8 | 16 | 32 | 64 |
| --- | --- | --- | --- | --- | --- | --- |
| log2(n) | | | | | | |
| T (s) | | | | | | |

**b.** Hoeveel seconden komen er bij als het aantal opties verdubbelt? Is dat steeds hetzelfde?

**c.** Een menu heeft 16 opties. Ontwerp A: één lijst van 16. Ontwerp B: vier groepen van 4, daarna een lijst van 4 (twee keuzes achter elkaar). Bereken de tijd voor beide met de formule.

**d. (vwo)** Als je wel weet waar je optie staat, wint ontwerp A. Wanneer wint ontwerp B toch? Denk aan opties die je niet kent.

## Opdracht 5 (vwo): het model testen

Een klas haalde in tien seconden gemiddeld deze aantallen tikken (verzonnen waarden):

| bord | D : W | ID | tikken in 10 s |
| --- | --- | --- | --- |
| 1 | 2 | | 38 |
| 2 | 12 | | 22 |
| 3 | 6 | | 28 |
| 4 | 36 | | 16 |

**a.** Vul ID in en bereken per bord de tijd per tik: MT = 10 : (aantal tikken).

**b.** Neem de borden 1 en 4. Bereken b = (MT4 − MT1) : (ID4 − ID1) en a = MT1 − b × ID1.

**c.** Voorspel met a en b de tijd en het aantal tikken van bord 2 en bord 3. Hoe ver zit je ernaast, in procenten?

**d.** Wat betekent het dat a groter dan nul is? (Denk aan wat er nog meer in een tik zit dan het mikken.)

## Opdracht 6 (extra): je eigen app

Kies een knop in een app die je vaak gebruikt. Schat D en W (in mm) vanaf waar je duim of cursor begint, bereken D : W, en bedenk één verandering die D : W kleiner maakt. Wat zou die verandering kosten (bijvoorbeeld minder ruimte voor iets anders)?

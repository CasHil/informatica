# Antwoorden R2.2: Eenvoudige regels, ingewikkeld gedrag

## Opdracht 1

**a.** (T1) De L (rij 1 kolom 1, rij 2 kolom 1, rij 2 kolom 2). De dode cel rij 1 kolom 2 heeft 3 levende buren (de drie cellen van de L), dus wordt levend. Elke cel van de L heeft 2 levende buren en blijft leven. Alle andere cellen hebben minder dan 3. Na één generatie: een blok van twee bij twee.

| | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| **1** | | # | # | | | |
| **2** | | # | # | | | |

**4** cellen leven. Een blok verandert daarna niet meer (opdracht 2d).

**b.** (T2) T: rij 1 kolom 1, 2, 3 en rij 2 kolom 2.

Generatie 1 (7 cellen):

| | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| **0** | | | # | | | |
| **1** | | # | # | # | | |
| **2** | | # | # | # | | |

**7** cellen. De cel in rij 0 kolom 2 is dood en heeft in de start 3 levende buren (de drie cellen van rij 1), dus wordt levend. Een leerling die 4 of 5 cellen krijgt, mist de geboortes (rij 0 kolom 2 en rij 2 kolom 1 en 3).

**c.** (T2) Generatie 2 (6 cellen):

| | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| **0** | | # | # | # | | |
| **2** | | # | | # | | |
| **3** | | | # | | | |

(Rij 1 is leeg.) Er leven **6** cellen.

## Opdracht 2

**a.** (R) 5 en 5.

**b.** (T1) Hetzelfde: de vorm en het aantal cellen (5). Anders: de plek. In generatie 4 staat dezelfde vorm één rij lager en één kolom naar rechts (generatie 0 heeft rijen 1 tot en met 3, generatie 4 rijen 2 tot en met 4).

**c.** (T1) De knipper wisselt: drie cellen in een rij worden drie cellen onder elkaar, en terug. Steeds 3 cellen. De knipper verandert elke generatie, maar komt na twee generaties weer terug.

**d.** (T1) Niets: het blok blijft precies hetzelfde, steeds 4 cellen.

**e.** (I) Het zweefvliegtuig. Nee: in de code (en in de drie regels) staat nergens een regel over bewegen. De regels gaan alleen over één cel en zijn buren. Het bewegen komt uit het samenspel van de cellen: dat is emergent gedrag.

## Opdracht 3 (havo)

**a.** (T1)

| generatie | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 14 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| levend | 4 | 7 | 6 | 6 | 8 | 8 | 12 | 12 | 20 | 12 | 12 | 12 |

**b.** (T1) Ja: 7 en 6.

**c.** (T2) Het aantal groeit tot 20 in generatie 8, daalt dan naar 12 en blijft 12. De cellen die overblijven, vormen vaste patronen of patronen die steeds terugkomen. Een leerling die niet meer kan beschrijven dan "het blijft 12" heeft de kern. Daarom staat het rooster op 14 bij 14: in een rooster van 10 bij 10 raakt het patroon vanaf generatie 10 de rand en wijkt de uitkomst af (in generatie 10 en 11 leven er 11 en 9 cellen in plaats van 12).

## Opdracht 4 (vwo)

**a.** (T1) 5, 11, 27, 79 en 121.

**b.** (I) Nee, de uitkomst is precies hetzelfde. Er zit geen toeval in dit model: dezelfde start en dezelfde regels geven altijd dezelfde uitkomst, zonder seed. In de epidemie van R2.1 gaf dezelfde start (zonder seed) een andere uitkomst.

**c.** (I) Nee: de regels zeggen alleen wat één cel doet, en je hebt de hele reeks generaties nodig om te zien wat er op den duur gebeurt. Een korte formule is hier niet uit de regels te halen; je moet de generaties uitrekenen. Het punt: eenvoudige regels voor onderdelen kunnen een geheel geven dat je niet zomaar voorspelt.

**d.** (I) Het patroon breidt zich in 100 generaties ongeveer 50 kolommen en 24 rijen uit; dat past in 30 bij 60. In 10 bij 10 loopt het tegen de rand en tellen cellen buiten het rooster als dood, waardoor de uitkomst verandert.

## Opdracht 5

(T2) Zweefvliegtuig met 4 generaties: 5, 5, 6, 7, 11 cellen. Het patroon beweegt niet meer als eerst, het groeit. Het R-pentomino met 20 generaties: 5, 7, 7, 9, 9, 14, 17, 21, 24, 27, 24, 26, 22, 27, 31, 39, 47, 49, 67, 62, 76 (generatie 0 tot en met 20). De groei gaat veel sneller. Eén kleine verandering in een regel geeft een heel ander gedrag: dat laat zien hoe gevoelig het is voor de regels (een voorproefje van R1.5 voor het vwo).

## Exit-ticket

1. (T1) Dood (1 levende buur is te weinig) (doel 1). Veelgemaakt antwoord: "blijft levend", omdat een levende cel altijd blijft leven.
2. (R) Rij 2, kolom 4: de derde rij en de vijfde kolom, want je telt vanaf 0 (doel 2). Veelgemaakte antwoorden: rij 4, kolom 2 (verwisseld) en "rij 3, kolom 5" (vanaf 1 geteld).
3. (T2) Nergens in de regels: het komt uit het samenspel van veel cellen. Dat heet emergent gedrag (doel 3). Veelgemaakte antwoorden: "in regel 1" of "in een regel voor bewegen", en "het is toeval".
4. Vrij antwoord, geen label.

# Antwoorden R2.2: Eenvoudige regels, ingewikkeld gedrag

Alle getallen komen uit `leven.py`, gedraaid met Python 3.15.

## Opdracht 1

**a.** (T1) Een blok van twee bij twee: **4** cellen.

| | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| **1** | | # | # | | | |
| **2** | | # | # | | | |

(De andere rijen zijn leeg.) De dode cel in rij 1, kolom 2 heeft 3 levende buren en wordt levend. Elke cel van de L heeft 2 levende buren en blijft levend. Alle andere cellen hebben minder dan 3 levende buren. Een blok verandert daarna niet meer (opdracht 2e).

**b.** (T1) **3**: de drie cellen van rij 1. Deze cel wordt dus levend.

**c.** (T2) **7** cellen.

| | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| **0** | | | # | | | |
| **1** | | # | # | # | | |
| **2** | | # | # | # | | |

Wie 4 of 5 cellen krijgt, mist de nieuwe cellen in rij 0, kolom 2 en in rij 2, kolom 1 en 3.

**d.** (T2) **6** cellen.

| | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| **0** | | # | # | # | | |
| **1** | | | | | | |
| **2** | | # | | # | | |
| **3** | | | # | | | |

## Opdracht 2

**a.** (R) 5 en 5.

**b.** (T1) Hetzelfde: de vorm en het aantal cellen (5). Anders: de plek.

**c.** (T1) Eén rij omlaag en één kolom naar rechts. Generatie 0 staat in rij 1 tot en met 3, generatie 4 in rij 2 tot en met 4.

**d.** (T1) De knipper wisselt: drie cellen naast elkaar worden drie cellen onder elkaar, en weer terug. Er leven steeds 3 cellen.

**e.** (T1) Niets: het blok blijft precies hetzelfde, steeds 4 cellen.

**f.** (I) Het zweefvliegtuig. Nergens in de code staat een regel over bewegen: de regels gaan alleen over één cel en haar buren. Het bewegen komt uit het samenspel van de cellen. Dat is emergent gedrag.

## Opdracht 3 (havo)

**a.** (T1)

| generatie | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 14 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **levend** | 4 | 7 | 6 | 6 | 8 | 8 | 12 | 12 | 20 | 12 | 12 | 12 |

**b.** (T1) Ja: 7 en 6.

**c.** (T2) Het groeit tot 20 in generatie 8, daalt naar 12 en blijft daarna 12.

**d.** (T2) Vier knippers van drie cellen, die steeds wisselen tussen naast elkaar en onder elkaar. Daarom blijft het aantal 12. Het rooster is 14 bij 14, omdat het patroon in een rooster van 10 bij 10 vanaf generatie 10 de rand raakt; dan leven er in generatie 10 en 11 maar 11 en 9 cellen.

## Opdracht 4 (vwo)

**a.** (T1)

| generatie | 0 | 10 | 30 | 60 | 100 |
| --- | --- | --- | --- | --- | --- |
| **levend** | 5 | 11 | 27 | 79 | 121 |

**b.** (I) Ja, precies hetzelfde. Dit model heeft geen toeval: dezelfde start en dezelfde regels geven altijd dezelfde uitkomst. Het epidemiemodel gebruikte `random`, dus zonder seed was elke run anders.

**c.** (I) Nee. De regels zeggen alleen wat één cel doet; wat het geheel op den duur doet, zie je pas als je alle generaties uitrekent. Eenvoudige regels voor onderdelen kunnen een geheel geven dat je niet zomaar voorspelt.

**d.** (I) In generatie 100 beslaat het patroon 24 rijen en 50 kolommen; dat past in 30 bij 60. In 10 bij 10 botst het tegen de rand. Cellen buiten het rooster tellen als dood, dus de uitkomst verandert.

## Opdracht 5 (extra)

**a.** (T2) Het zweefvliegtuig beweegt niet meer zoals eerst: het groeit. Het aantal levende cellen in generatie 0 tot en met 4 is 5, 5, 6, 7 en 11.

**b.** (T2) Veel sneller. Generatie 0 tot en met 20: 5, 7, 7, 9, 9, 14, 17, 21, 24, 27, 24, 26, 22, 27, 31, 39, 47, 49, 67, 62, 76. Na 10 generaties zijn het er 24 in plaats van 11. Eén kleine verandering in een regel geeft heel ander gedrag (voor vwo: een voorproefje van gevoeligheid uit R1.5).

**c.** (I) Ja. Bijvoorbeeld een ruit: vier cellen boven, onder, links en rechts van een lege cel. Elke levende cel heeft 2 levende buren en blijft dus leven. Geen dode cel heeft precies 3 levende buren; de lege cel in het midden heeft er 4. Een goed antwoord tekent zo'n patroon en controleert beide: de levende cellen en de dode cellen ernaast.

| | 0 | 1 | 2 |
| --- | --- | --- | --- |
| **0** | | # | |
| **1** | # | | # |
| **2** | | # | |

## Exit-ticket

1. (T1) Dood: 1 levende buur is te weinig (doel 1). Veelgemaakt antwoord: "blijft levend", omdat een levende cel altijd zou blijven leven.
2. (R) Rij 2, kolom 4: de derde rij en de vijfde kolom, want je telt vanaf 0 (doel 2). Veelgemaakte antwoorden: rij 4, kolom 2 (verwisseld) en rij 3, kolom 5 (vanaf 1 geteld).
3. (T2) Uit het samenspel van veel cellen. Geen regel gaat over bewegen. Dat heet emergent gedrag (doel 3). Veelgemaakte antwoorden: "in regel 1", "in een regel voor bewegen" en "het is toeval".
4. Eigen antwoord, zonder label.

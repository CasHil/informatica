# Werkblad B1.5: Twee sorteeralgoritmen vergelijken

Naam: ............................................  Klas: ..............

> **Zo tel je.** Een **vergelijking** is: twee getallen bekijken en zeggen welke groter is. Ook als het antwoord "nee" is, telt het. Een **wissel** is: twee kaarten van plek ruilen. Staat een kaart al goed, dan wissel je niet.

> **De twee algoritmen.**
>
> - **Insertion sort** (sorteren door invoegen): pak elke ronde de volgende kaart en laat hem naar links zakken. Is de buur links groter, dan wissel je. Zo niet, dan ligt de kaart goed en is de ronde klaar. Ronde 1 pakt de tweede kaart.
> - **Selection sort** (sorteren door selectie, uit de vorige les): zoek elke ronde het kleinste getal in het ongesorteerde deel en wissel het met het eerste getal van dat deel.

## Opdracht 1: sorteer met insertion sort

Sorteer **4 7 2 9 5 1** met insertion sort. Ronde 1 vul je samen met de klas in.

| ronde | kaart die je pakt | rij na de ronde | vergelijkingen in deze ronde | wissels in deze ronde |
| --- | --- | --- | --- | --- |
| 1 | 7 | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |

Totaal: ........ vergelijkingen en ........ wissels.

## Opdracht 2: dezelfde rij met selection sort (havo)

**a.** Sorteer dezelfde rij **4 7 2 9 5 1** nu met selection sort.

| ronde | kleinste in het ongesorteerde deel | rij na de ronde | vergelijkingen in deze ronde | wissel? (ja of nee) |
| --- | --- | --- | --- | --- |
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |

Totaal: ........ vergelijkingen en ........ wissels.

**b.** Welk algoritme deed op deze rij de minste vergelijkingen? En de minste wissels?

**c.** Sam zegt: "Selection sort doet op elke rij van 6 getallen evenveel vergelijkingen." Klopt dat? Leg uit waarom.

## Opdracht 3: welk algoritme kies je?

Kies bij a en b selection sort of insertion sort. Leg in één of twee zinnen uit waarom.

**a.** Een klassenlijst van 30 namen staat in alfabetische volgorde. Er komt één nieuwe leerling bij, achteraan de lijst.

**b.** In een magazijn staan 20 zware dozen op een plank, precies in de omgekeerde volgorde. Een etiket lezen (vergelijken) gaat snel, maar een doos verplaatsen (wisselen) is zwaar werk. Hoeveel wissels doet elk algoritme hier?

**c.** Je weet niets over de rij, en alleen het aantal vergelijkingen telt. Is er een algoritme dat nooit meer vergelijkingen doet dan het andere? Welk?

## Opdracht 4: vergelijkingen uitrekenen (vwo)

**a.** Selection sort sorteert 100 getallen. Dat kost 99 + 98 + … + 1 vergelijkingen. Hoeveel zijn dat? Tel ze in paren op: 99 + 1, 98 + 2, enzovoort. Schrijf daarna een formule voor n getallen.

**b.** Insertion sort sorteert 100 getallen. Hoeveel vergelijkingen doet hij in het beste en in het ergste geval? Welke rijen zijn dat?

**c.** Leg uit waarom insertion sort op geen enkele rij meer vergelijkingen doet dan selection sort. Denk aan het grootste aantal vergelijkingen dat insertion sort in ronde 1, 2, 3, … kan doen.

**d.** Leg uit waarom selection sort nooit meer dan n − 1 wissels doet.

## Opdracht 5: tellen met Python

Je krijgt van je docent het bestand `sorteertellen.py`. De functies `selectie_sorteer` en `invoeg_sorteer` tellen precies zoals in de les en geven `(vergelijkingen, wissels)` terug. Het programma sorteert drie rijen van 100 getallen: gesorteerd, omgekeerd en door elkaar. Beide algoritmen krijgen steeds dezelfde rij.

Dit was de tabel uit de les, voor 8 getallen (v = vergelijkingen, w = wissels):

| 8 getallen | selection sort | insertion sort |
| --- | --- | --- |
| gesorteerd | 28 v, 0 w | 7 v, 0 w |
| omgekeerd | 28 v, 4 w | 28 v, 28 w |
| 5 2 7 1 8 3 6 4 | 28 v, 5 w | 18 v, 13 w |

**a.** Vul de tabel in met je voorspelling voor 100 getallen. Een schatting is genoeg: meer of minder dan 100? Meer of minder dan 1000? Vwo rekent het uit met opdracht 4.

| rij van 100 | selection sort: vergelijkingen | selection sort: wissels | insertion sort: vergelijkingen | insertion sort: wissels |
| --- | --- | --- | --- | --- |
| gesorteerd | | | | |
| omgekeerd | | | | |
| door elkaar | | | | |

**b.** Voer het programma uit en schrijf de echte getallen onder je voorspelling. Welke voorspelling klopte niet?

**c.** Voer het programma nog een keer uit. Welke getallen veranderen? Leg uit waarom juist die.

**d.** Bij "door elkaar" doet insertion sort ongeveer de helft van het ergste geval. Leg uit waarom. Denk aan hoe ver een nieuwe kaart gemiddeld zakt.

## Opdracht 6: een rij die bijna goed staat (extra)

Een rij van 100 getallen staat bijna goed: alleen 50 en 51 zijn verwisseld.

**a.** Voorspel voor beide algoritmen het aantal vergelijkingen en wissels.

**b.** Voeg in `maak_rij` een soort `"bijna"` toe die zo'n rij maakt, en zet hem in het lijstje van het hoofdprogramma. Klopte je voorspelling?

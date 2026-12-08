# Werkblad B1.5: Twee sorteeralgoritmen vergelijken

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Zo tellen we in deze les:

- Een **vergelijking** is: twee getallen bekijken en zeggen welke groter is. Ook als het antwoord "nee" is, telt het.
- Een **wissel** is: twee kaarten ruilen van plek. Staat een kaart al goed, dan wissel je niet.

**Insertion sort (sorteren door invoegen):** pak in elke ronde de volgende kaart en laat hem naar links zakken. Vraag steeds: is de buur links groter? Ja: wissel. Nee: de kaart ligt goed, de ronde is klaar. Ronde 1 pakt de tweede kaart.

**Selection sort (sorteren door selectie, uit B1.4):** zoek in elke ronde het kleinste getal in het ongesorteerde deel en wissel het met het eerste getal van dat deel.

## Opdracht 1: samen insertion sort

Sorteer **4 7 2 9 5 1** met insertion sort. Ronde 1 doen we samen.

| ronde | kaart die je pakt | rij na de ronde | vergelijkingen in deze ronde | wissels in deze ronde |
| --- | --- | --- | --- | --- |
| 1 | 7 | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |

Totaal: ........ vergelijkingen en ........ wissels.

## Opdracht 2: selection sort op dezelfde rij (havo)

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

**c.** Sam zegt: "Selection sort doet op elke rij van 6 getallen evenveel vergelijkingen." Klopt dat? Leg uit.

## Opdracht 3: kiezen (havo en vwo)

Kies bij elke situatie selection sort of insertion sort. Leg in één of twee zinnen uit waarom.

**a.** Een klassenlijst van 30 namen staat op alfabet. Er komt één nieuwe leerling bij, achteraan de lijst.

**b.** In een magazijn staan 20 zware dozen op een plank, precies in de omgekeerde volgorde. Een etiket lezen (vergelijken) gaat snel. Een doos verplaatsen (wisselen) is zwaar werk. Hoeveel wissels doet elk algoritme hier?

**c.** Je krijgt een rij waarvan je niets weet, en alleen het aantal vergelijkingen telt. Is er een algoritme dat nooit meer vergelijkingen doet dan het andere?

## Opdracht 4: redeneren (vwo)

**a.** Selection sort sorteert 100 getallen. Hoeveel vergelijkingen zijn dat? Tip: 1 + 2 + … + 99. Tel de getallen in paren op: 99 + 1, 98 + 2, enzovoort. Schrijf daarna een formule voor n getallen.

**b.** Insertion sort sorteert 100 getallen. Hoeveel vergelijkingen zijn er in het beste geval? En in het ergste geval? Welke rijen zijn dat?

**c.** Leg uit waarom insertion sort nooit meer vergelijkingen doet dan selection sort, op welke rij dan ook. Tip: hoeveel vergelijkingen kan insertion sort in ronde 1, 2, 3, … hoogstens doen?

**d.** (huiswerk) En waarom doet selection sort nooit meer dan n − 1 wissels?

## Opdracht 5: tellen met Python (huiswerk, havo en vwo)

Open het bestand `sorteertellen.py`. Je docent heeft het klaargezet. In het bestand staan twee functies, `selectie_sorteer` en `invoeg_sorteer`. Ze tellen precies zoals wij in de les: de vergelijkingen en de wissels. Net als `random.shuffle` veranderen ze de lijst zelf. Ze geven twee getallen terug, zoals in B1.3: `(vergelijkingen, wissels)`.

Onderaan staat het hoofdprogramma. Het sorteert drie rijen van 100 getallen: gesorteerd, omgekeerd en door elkaar. Beide algoritmen krijgen steeds precies dezelfde rij.

Dit was de tabel uit de les, voor 8 getallen (v = vergelijkingen, w = wissels):

| 8 getallen | selection sort | insertion sort |
| --- | --- | --- |
| gesorteerd | 28 v, 0 w | 7 v, 0 w |
| omgekeerd | 28 v, 4 w | 28 v, 28 w |
| 5 2 7 1 8 3 6 4 | 28 v, 5 w | 18 v, 13 w |

**a.** (traceren) Voorspel eerst. Vul de tabel in met wat jij denkt. Een schatting is genoeg: meer of minder dan 100? Meer of minder dan 1000? (Vwo: reken het uit met opdracht 4.)

| rij van 100 | selection sort: vergelijkingen | selection sort: wissels | insertion sort: vergelijkingen | insertion sort: wissels |
| --- | --- | --- | --- | --- |
| gesorteerd | | | | |
| omgekeerd | | | | |
| door elkaar | | | | |

**b.** (traceren) Voer het programma uit en schrijf de echte getallen eronder. Welke voorspelling klopte niet?

**c.** (uitleggen) Voer het programma nog een keer uit. Welke getallen veranderen? Waarom juist die?

**d.** (uitleggen) Bij "door elkaar" doet insertion sort ongeveer de helft van het ergste geval. Kun je bedenken waarom? Tip: hoe ver zakt een nieuwe kaart gemiddeld?

## Opdracht 6: extra

Een rij van 100 getallen staat bijna goed: alleen 50 en 51 zijn verwisseld.

**a.** (traceren) Voorspel voor beide algoritmen het aantal vergelijkingen en wissels.

**b.** (schrijven) Voeg in `maak_rij` een soort `"bijna"` toe die zo'n rij maakt, en zet hem in het lijstje van het hoofdprogramma. Klopte je voorspelling?

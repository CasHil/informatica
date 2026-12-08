# Antwoorden M2.7: Soepel regelen

Alle getallen komen uit `materiaal/regelaar.py` (KP gezet zoals bij de opdracht, 60 minuten).

## Opdracht 1

| | meting | afwijking | 40 maal afwijking | vermogen |
| --- | --- | --- | --- | --- |
| a | 18 | 2 | 80 | 80 |
| b | 19,2 | 0,8 | 32 | 32 |
| c | 16 | 4 | 160 | 100 |
| d | 20 | 0 | 0 | 0 |
| e | 21 | -1 | -40 | 0 |

- f. (T1) Afwijking 1, maal 10 is 10 procent.
- g. (T1) KP 40 vraagt 40 procent, KP 10 vraagt 10. Een grotere KP vraagt bij dezelfde afwijking meer vermogen.

Niveau van a tot en met e: (T1), rij e (T2: de verwarming kan niet koelen).

Veelgemaakte fouten:

- Bij c blijft het bij 160: begrenzen vergeten. De verwarming kan niet meer dan 100 procent.
- Bij e blijft het bij -40: de verwarming kan niet koelen. Onder 0 wordt het 0.
- Bij b een afwijking van -0,8: de leerling rekent meting min doel. Afspraak: afwijking is doel min meting, positief als de kamer te koud is.
- De meting zelf maal KP rekenen (zoals 40 maal 19,2): dat is moment 1, antwoord D.

## Opdracht 2

| KP | hoogste temperatuur | laagste na minuut 20 | afwijking na 60 minuten |
| --- | --- | --- | --- |
| 10 | 18,0 | 17,3 | 2,3 |
| 40 | 20,5 | 18,9 | 0,6 |
| 100 | 21,2 | 19,3 | 0,4 |
| 400 | 21,6 | 19,7 | 0,1 |

- b. (T1) KP 400 (0,1). Een grotere KP geeft een kleinere afwijking.
- c. (T1) KP 400 (hoogste 21,6).
- d. (I) KP 400: de kamer schiet bijna net zoveel door als bij aan/uit (21,9) en het vermogen wisselt snel. Aan/uit is eigenlijk een proportionele regelaar met een heel grote KP: zodra de kamer iets onder 20 zit, vraagt hij al het maximum.
- e. (I) Hoogste temperatuur hoogstens 21,0: KP 10 (18,0) en KP 40 (20,5) mogen, KP 100 (21,2) en KP 400 (21,6) niet. KP 40 is het nauwkeurigst van de twee: afwijking 0,6 tegen 2,3. Dat kost een blijvende afwijking van ruim een halve graad. De afweging: wie weinig doorschieten wil, krijgt een grotere blijvende afwijking.

## Opdracht 3

a. (T1) De tabel:

| kamer | regelaar vraagt | nodig om te blijven | de kamer wordt |
| --- | --- | --- | --- |
| 19,0 | 40 | 27 | warmer |
| 19,2 | 32 | 27,6 | warmer |
| 19,3 | 28 | 27,9 | warmer, bijna evenwicht |
| 19,4 | 24 | 28,2 | koeler |
| 20,0 | 0 | 30 | koeler |

- b. (T1) Bij ongeveer 19,3 graden (vraag en nodig zijn dan gelijk). De blijvende afwijking is ongeveer 0,7 graden. In het programma (na 120 minuten) is het 19,30. Na 60 minuten is het 19,4, omdat de kamer er dan nog naartoe kruipt.
- c. (I) Op 20 graden is de afwijking nul, dus vraagt de regelaar 0 procent. Maar de kamer verliest warmte (30 procent nodig), dus de temperatuur zakt. De regelaar vraagt alleen iets bij een afwijking, dus er blijft een afwijking nodig.

Verdieping:

- d. (I) KP maal e = 3 maal (10 min e), dus KP e = 30 min 3e, dus e (KP + 3) = 30 en **e = 30 / (KP + 3)**. (De 30 is 3 maal het verschil tussen doel en buiten, 3 maal 10.)
- e. (T2) KP 10: e = 30 / 13 = 2,3. In opdracht 2 was de afwijking 2,3.
- f. (T2) 30 / (KP + 3) is hoogstens 0,1 als KP + 3 minstens 300, dus KP minstens 297.
- g. (I) Dan schiet de kamer door (KP 1000: hoogste 21,9, bijna als aan/uit) en schakelt het vermogen steeds tussen 0 en 100. Een afwijking van precies nul kan alleen bij een KP die oneindig groot is, en dat is aan/uit.

Veelgemaakte fout bij d: de leerling stelt vraag gelijk aan 3 maal (20 min 10) (de situatie op het doel). Dan komt er KP e = 30, dus e = 30 / KP. De 3e is vergeten: de kamer is niet op 20.

## Opdracht 4 (extra)

- a. (T2) Afwijking 0,0 (de kamer staat op 20,0). Hoogste temperatuur 21,2.
- b. (I) Zolang de kamer onder 20 zit, wordt `geheugen["som"]` elke minuut groter, dus het gevraagde vermogen wordt steeds groter. Pas als de afwijking nul is, groeit de som niet meer. Daar blijft het vermogen staan dat nodig is. Zo kan de kamer wel precies op 20 blijven.
- c. (I) De temperatuur schiet verder door (21,2 in plaats van 20,5): het geheugen blijft vol zitten met de tekorten van het begin.

Voor de docent: dit onderdeel heet het integrerende deel van een PI-regelaar (P van proportioneel, I van integreren). De leerlingen hoeven de naam niet te kennen.

## Opdracht 5 (micro:bit)

Niet op een echte micro:bit geprobeerd (nakijken); op de computer met `sim_microbit.py` wel gedraaid. Uit de rekenregel in het bestand volgt na 60 minuten: KP 5, 10 en 20 staan onderaan (19 graden of lager), KP 40 en 100 een rij onder het middelste rijtje, KP 400 op het middelste rijtje. Doorschieten: bij KP 100 en 400 komt de bovenste rij even aan bod (21,2 en 21,6 graden), bij KP 40 de rij net boven het midden (20,5).

## Exit-ticket

1. (T1) Doel 1. Afwijking 2, maal 25 is 50 procent. Veelgemaakte foute antwoorden: 25 (alleen KP), 450 (meting maal KP) en 2 (alleen de afwijking).
2. (I) Doel 2. Op het doel is de afwijking 0, dus vraagt de regelaar 0 procent; de kamer verliest warmte, dus de temperatuur zakt weer. Er blijft een afwijking nodig om vermogen te krijgen. Veelgemaakt fout antwoord: "de verwarming is te zwak" of "er zit een fout in het programma".
3. (T2) Doel 3. De blijvende afwijking wordt kleiner, maar de kamer schiet verder door en de regeling lijkt meer op aan/uit. Veelgemaakt fout antwoord: alleen "nauwkeuriger", zonder het doorschieten.

## Wisbordvragen in het deck

| Moment | Vraag | Goed |
| --- | --- | --- |
| 1 | Meting 19,5, KP 40: vermogen | D (20) |
| 2 | Meting 15, KP 40: vermogen | C (100) |
| 3 | KP 10, op 19 graden is 27 nodig | A (hij daalt) |
| 4 | KP wordt 200 | B (kleinere afwijking, meer doorschieten) |

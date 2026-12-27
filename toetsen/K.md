# Toetsvragen K: Computerarchitectuur

## K1.1-1 (T1, havo en vwo)

In een kas gaat de sproeier aan volgens `S = NOT R AND (D OR H)`. R betekent: het regent. D betekent: de grond is droog. H betekent: het is heet. Reken S uit, met tussenstappen:

1. R = 0, D = 0, H = 1
2. R = 1, D = 1, H = 1

### Antwoord

- (1) 1: D OR H = 1, NOT R = 1 en 1 AND 1 = 1. De sproeier gaat aan.
- (1) 2: D OR H = 1, NOT R = 0 en 0 AND 1 = 0. De sproeier blijft uit.

## K1.1-2 (T1, havo en vwo)

Maak de waarheidstabel van `NOT A OR B`, met een tussenkolom voor `NOT A`.

### Antwoord

- (1) Tussenkolom voor (0,0), (0,1), (1,0), (1,1): 1, 1, 0, 0.
- (1) Uitkomst: 1, 1, 0, 1.

## K1.1-3 (R, havo en vwo)

Wanneer is de uitkomst 1 bij AND, bij OR en bij NOT?

### Antwoord

- (1) Twee goed.
- (1) Alle drie goed: bij AND als beide 1 zijn, bij OR als minstens één van beide 1 is, bij NOT als de invoer 0 is.

## K1.1-4 (T2, havo en vwo)

Op een bord staat: "Gratis voor leden of studenten onder de 18." L betekent: je bent lid. S betekent: je bent student. J betekent: je bent onder de 18. Je kunt de zin op twee manieren lezen. Schrijf bij elke manier een formule. Beschrijf daarna één persoon die bij de ene formule gratis naar binnen mag en bij de andere niet.

### Antwoord

- (1) `L OR (S AND J)`: "onder de 18" hoort alleen bij studenten. Zonder haakjes is ook goed, want AND gaat voor OR.
- (1) `(L OR S) AND J`: "onder de 18" hoort bij allebei.
- (1) Een lid van 18 of ouder: bij de eerste formule 1, bij de tweede 0.

## K1.2-1 (T1, havo en vwo)

Vereenvoudig `NOT (NOT a OR NOT b)`. Noem bij elke stap de regel.

### Antwoord

- (1) De Morgan: `NOT NOT a AND NOT NOT b`.
- (1) Dubbele ontkenning, twee keer: `a AND b`.

## K1.2-2 (T2, havo en vwo)

Zijn `a OR (b AND c)` en `(a OR b) AND c` gelijk? Laat het zien met een waarheidstabel. Hoeveel rijen heeft die tabel?

### Antwoord

- (1) 8 rijen.
- (1) Een goede tabel. Ze verschillen bij a = 1, b = 0, c = 0 en bij a = 1, b = 1, c = 0: links komt er 1 uit en rechts 0.
- (1) Niet gelijk: één rij die verschilt, is al genoeg.

## K1.2-3 (I, havo en vwo)

Iemand vergelijkt twee formules met drie variabelen, vult vier rijen in en vindt overal hetzelfde. "Dus ze zijn gelijk." Beoordeel dat. Hoeveel rijen zijn genoeg om te bewijzen dat ze gelijk zijn, en hoeveel om te bewijzen dat ze niet gelijk zijn?

### Antwoord

- (1) Niet bewezen: in de andere vier rijen kan nog een verschil zitten.
- (1) Gelijk: alle 8 rijen. Niet gelijk: één rij met een verschil.

## K2.1-1 (T1, havo en vwo)

Een lamp L brandt volgens `L = (A OR B) AND NOT C`. Welke poorten heb je nodig, en welke draden gaan naar de laatste poort? Reken ook L uit voor A = 1, B = 0 en C = 0.

### Antwoord

- (1) Een OR, een NOT en een AND. Naar de AND gaan de uitgang van de OR en die van de NOT.
- (1) OR geeft 1 en NOT geeft 1, dus L = 1.

## K2.1-2 (T2, havo en vwo)

Een alarm A gaat af als de knop K is ingedrukt, of als het raam open is (R = 1) terwijl er niemand thuis is. T = 1 betekent: er is iemand thuis. Schrijf de formule. Welke poorten heb je nodig? Reken A uit voor K = 0, R = 1, T = 0.

### Antwoord

- (1) `A = K OR (R AND NOT T)`
- (1) Een NOT, een AND en een OR.
- (1) NOT T = 1, R AND 1 = 1, dus A = 1.

## K2.1-3 (R, havo en vwo)

Een poort heeft twee ingangen. De uitgang is alleen 1 als beide ingangen 1 zijn. Welke poort is dit?

- A. AND
- B. OR
- C. NOT

### Antwoord

- (1) A

## K2.2-1 (T1, havo en vwo)

Geef de som en de overdracht:

1. een halve opteller met A = 1 en B = 0
2. een volledige opteller met A = 1, B = 1 en Oin = 1

### Antwoord

- (1) 1: som 1, overdracht 0.
- (1) 2: som 1, overdracht 1, want 1 + 1 + 1 is 11 in het binair.

## K2.2-2 (R, havo en vwo)

Uit welke twee poorten bestaat een halve opteller, en wat maakt elke poort?

### Antwoord

- (1) XOR maakt de som.
- (1) AND maakt de overdracht.

## K2.2-3 (I, havo en vwo)

Iemand bouwt een schakeling voor getallen van vier bits met vier halve optellers. De som 0001 + 0001 gaat fout. Leg uit waarom. Waar mag wel een halve opteller staan?

### Antwoord

- (1) De overdracht van de eerste kolom moet bij de tweede kolom worden opgeteld. Een halve opteller heeft daar geen ingang voor.
- (1) Alleen in de meest rechtse kolom, want daar komt geen overdracht binnen.

## K2.3-1 (T1, havo en vwo)

Een flipflop heeft S (instellen) en R (wissen). In het begin is Q = 0. De standen (S, R) zijn achter elkaar (0, 0), (1, 0), (0, 0), (0, 1). Wat is Q na elke stap?

### Antwoord

- (1) Na stap 1 en 2: 0 en 1.
- (1) Na stap 3 en 4: 1 en 0.

## K2.3-2 (T1, havo en vwo)

Hoeveel flipflops heb je minstens nodig om elk getal van 0 tot en met 50 te kunnen bewaren? Schrijf 77 op in acht flipflops.

### Antwoord

- (1) 6, want 2 tot de macht 6 is 64 en 2 tot de macht 5 is maar 32.
- (1) `01001101`

## K2.3-3 (I, havo en vwo)

Een opteller en een flipflop bestaan allebei uit poorten. Toch onthoudt alleen de flipflop iets. Leg uit hoe dat komt.

### Antwoord

- (1) Bij de flipflop gaat de uitvoer terug naar een ingang: er zit een lus in.
- (1) Bij de opteller hangt de uitvoer alleen af van de invoer van nu.

## K2.4-1 (T1, havo en vwo)

Reken 0101 + 0011 uit met vier volledige optellers. Schrijf per kolom, van rechts naar links, de som en de overdracht op. Wat is de nul-vlag?

### Antwoord

- (1) Van rechts naar links: som 0 en overdracht 1, som 0 en overdracht 1, som 0 en overdracht 1, som 1 en overdracht 0.
- (1) De uitkomst is 1000 en de nul-vlag is 0.

## K2.4-2 (T1, havo en vwo)

Reken 0110 - 0001 uit zoals een rekeneenheid dat doet. Wat gebeurt er met B, wat is Oin en wat komt eruit? De overdracht uit de laatste kolom telt niet mee.

### Antwoord

- (1) B wordt omgedraaid: 1110.
- (1) Oin is 1.
- (1) 0110 + 1110 + 1 geeft 0101, en dat is 5.

## K2.4-3 (T2, havo en vwo)

Een programma wil weten of twee getallen gelijk zijn. De rekeneenheid kan optellen, aftrekken, AND en OR, en heeft een nul-vlag. Hoe doe je het? Laat het zien met 0110 en 0110, en met 0110 en 0111.

### Antwoord

- (1) Trek ze van elkaar af en kijk naar de nul-vlag.
- (1) 0110 - 0110 = 0000, dus de nul-vlag is 1: gelijk.
- (1) 0110 - 0111 = 1111, dus de nul-vlag is 0: niet gelijk.

## K3.1-1 (T1, havo en vwo)

Een machine heeft één rekenvakje, A, en deze instructies. Het getal 0 is `STOP`, nn is een celnummer en ww is een getal.

| getal | instructie | wat gebeurt er |
| --- | --- | --- |
| 1nn | `LAAD n` | A wordt de inhoud van cel n |
| 2nn | `TEL n` | A wordt A plus de inhoud van cel n |
| 3nn | `AFTREK n` | A wordt A min de inhoud van cel n |
| 4nn | `BEWAAR n` | cel n krijgt de inhoud van A |
| 6ww | `LAAD #w` | A wordt het getal w |
| 7ww | `TEL #w` | A wordt A plus het getal w |
| 8ww | `AFTREK #w` | A wordt A min het getal w |

Wat betekenen 112, 804 en 415 in woorden? Schrijf `TEL 17` als getal.

### Antwoord

- (1) `LAAD 12`, `AFTREK #4` en `BEWAAR 15`.
- (1) 217

## K3.1-2 (T1, havo en vwo)

Een machine heeft één rekenvakje, A, en deze instructies. Het getal 0 is `STOP`, nn is een celnummer en ww is een getal.

| getal | instructie | wat gebeurt er |
| --- | --- | --- |
| 1nn | `LAAD n` | A wordt de inhoud van cel n |
| 2nn | `TEL n` | A wordt A plus de inhoud van cel n |
| 4nn | `BEWAAR n` | cel n krijgt de inhoud van A |
| 7ww | `TEL #w` | A wordt A plus het getal w |

In het geheugen staan vanaf cel 0 de getallen 110, 210, 705, 411 en 0. Cel 10 bevat 6. Wat staat er na elke instructie in A? Wat staat er aan het eind in cel 11?

### Antwoord

- (1) 6, 12 en 17. Daarna verandert A niet meer.
- (1) 17

## K3.1-3 (T2, havo en vwo)

Een machine heeft één rekenvakje, A, en deze instructies. Het getal 0 is `STOP`, nn is een celnummer en ww is een getal.

| getal | instructie | wat gebeurt er |
| --- | --- | --- |
| 1nn | `LAAD n` | A wordt de inhoud van cel n |
| 2nn | `TEL n` | A wordt A plus de inhoud van cel n |
| 3nn | `AFTREK n` | A wordt A min de inhoud van cel n |
| 4nn | `BEWAAR n` | cel n krijgt de inhoud van A |
| 6ww | `LAAD #w` | A wordt het getal w |
| 7ww | `TEL #w` | A wordt A plus het getal w |
| 8ww | `AFTREK #w` | A wordt A min het getal w |

Er is geen instructie die het getal in een cel verdubbelt. Schrijf een programma dat het getal in cel 10 verdubbelt en weer in cel 10 zet. Schrijf het ook als getallen.

### Antwoord

- (1) `LAAD 10` en `TEL 10`.
- (1) `BEWAAR 10` en `STOP`.
- (1) 110, 210, 410, 0.

## K3.1-4 (R, havo en vwo)

Een instructie is 207. Welk deel is de opcode en welk deel is de operand?

### Antwoord

- (1) De opcode is 2.
- (1) De operand is 07.

## K3.2-1 (T1, havo en vwo)

Een machine heeft één rekenvakje, A, en deze instructies. Het getal 0 is `STOP`, nn is een celnummer en ww is een getal.

| getal | instructie | wat gebeurt er |
| --- | --- | --- |
| 1nn | `LAAD n` | A wordt de inhoud van cel n |
| 2nn | `TEL n` | A wordt A plus de inhoud van cel n |
| 3nn | `AFTREK n` | A wordt A min de inhoud van cel n |
| 4nn | `BEWAAR n` | cel n krijgt de inhoud van A |
| 6ww | `LAAD #w` | A wordt het getal w |
| 7ww | `TEL #w` | A wordt A plus het getal w |
| 8ww | `AFTREK #w` | A wordt A min het getal w |

In cel 10 staat x en in cel 11 staat y. Schrijf een programma dat 2 · x - y + 3 in cel 12 zet. Test het met x = 5 en y = 4.

### Antwoord

- (1) `LAAD 10`, `TEL 10`, `AFTREK 11`.
- (1) `TEL #3`, `BEWAAR 12`, `STOP`.
- (1) Test: 5, 10, 6, 9. In cel 12 staat 9.

## K3.2-2 (T2, havo en vwo)

`LAAD n` zet de inhoud van cel n in A en `BEWAAR n` zet A in cel n. Een programma moet cel 14 en cel 15 omwisselen: `LAAD 14`, `BEWAAR 15`, `LAAD 15`, `BEWAAR 14`. Cel 14 bevat 8 en cel 15 bevat 3. Wat staat er na afloop in beide cellen? Verbeter het programma.

### Antwoord

- (1) In allebei staat 8: de 3 is overschreven voordat die bewaard was.
- (1) Eerst een van de twee in een tijdelijke cel zetten, bijvoorbeeld `LAAD 15`, `BEWAAR 13`.
- (1) Dan `LAAD 14`, `BEWAAR 15`, `LAAD 13`, `BEWAAR 14`.

## K3.2-3 (T1, havo en vwo)

`LAAD n` zet de inhoud van cel n in A, `TEL n` telt die bij A op en `BEWAAR n` zet A in cel n. Een programma doet `LAAD 10`, `TEL 11`, `LAAD 12`, `BEWAAR 13`. De cellen 10, 11 en 12 bevatten 4, 5 en 6. Wat staat er na afloop in cel 13? Waar is de som van 4 en 5 gebleven?

### Antwoord

- (1) 6
- (1) Die is weg: `LAAD 12` overschrijft wat er in A stond.

## K3.2-4 (I, havo en vwo)

Een programma moet x + y uitrekenen. De maker test het met x = 2 en y = 2 en krijgt 4. "Het klopt." In het programma staat `LAAD 10`, `TEL 10`, `BEWAAR 12`. x staat in cel 10 en y in cel 11. Leg uit waarom de test de fout niet vindt. Geef een betere test.

### Antwoord

- (1) Het programma rekent x + x uit. Bij x = y komt daar hetzelfde uit.
- (1) Een test met verschillende getallen, bijvoorbeeld x = 2 en y = 5: er moet 7 uitkomen, maar er komt 4 uit.

## K3.3-1 (T1, vwo)

`SPRING0 n` betekent: als A nul is, gaat de machine naar cel n. In cel 6 staat 1011 (`SPRING0 11`). Welke cel voert de machine hierna uit als A = 0? En als A = 4?

### Antwoord

- (1) A = 0: cel 11.
- (1) A = 4: cel 7.

## K3.3-2 (T1, vwo)

`LAAD n` zet de inhoud van cel n in A, `TEL n` telt die bij A op en `BEWAAR n` zet A in cel n. `TEL #5` telt 5 bij A op en `AFTREK #1` haalt 1 van A af. `SPRING n` gaat altijd naar cel n en `SPRING0 n` alleen als A nul is. Dit programma telt af. Cel 12 bevat 3 en cel 13 bevat 0.

| cel | instructie |
| --- | --- |
| 0 | `LAAD 12` |
| 1 | `SPRING0 8` |
| 2 | `AFTREK #1` |
| 3 | `BEWAAR 12` |
| 4 | `LAAD 13` |
| 5 | `TEL #5` |
| 6 | `BEWAAR 13` |
| 7 | `SPRING 0` |
| 8 | `STOP` |

Wijs aan waar de test staat, waar het aftellen en waar het werk. Wat staat er na afloop in cel 13?

### Antwoord

- (1) De test staat in cel 0 en 1.
- (1) Het aftellen in cel 2 en 3, het werk in cel 4 tot en met 6.
- (1) 15, want de lus telt er drie keer 5 bij.

## K4.1-1 (T2, havo en vwo)

Kies een chip voor een fitnesshorloge dat een week op één lading werkt, en voor een computer die 's nachts duizenden losse foto's bewerkt. Zeg bij elk iets over het aantal kernen en de klok, met een reden. Wat begrenst de klok van de tweede chip?

### Antwoord

- (1) Horloge: weinig kernen en een lage klok, want de batterij is de grens.
- (1) Computer: veel kernen, want losse foto's kun je verdelen. De klok mag hoger dan bij het horloge, want er is stroom genoeg.
- (1) Warmte: hoe hoger de klok, hoe warmer de chip.

## K4.1-2 (R, havo en vwo)

Waarom kregen chips sinds ongeveer 2005 meer kernen, en geen hogere klok?

### Antwoord

- (1) Een hogere klok maakt de chip te warm.

## K4.1-3 (I, havo en vwo)

Een advertentie zegt: "Deze laptop heeft 16 kernen, dus alles gaat vier keer zo snel als op een laptop met 4 kernen." Beoordeel dat. Noem een taak waarbij het ongeveer klopt en een taak waarbij het niet klopt.

### Antwoord

- (1) Het klopt alleen voor taken die je kunt verdelen in delen die niet op elkaar wachten.
- (1) Klopt ongeveer: bijvoorbeeld veel losse foto's bewerken.
- (1) Klopt niet: bijvoorbeeld een berekening waarin elke stap de uitkomst van de vorige nodig heeft.

## K4.1-4 (I, havo en vwo)

Chip A heeft een instructie `MAAL`. Chip B heeft die niet. Vergelijk de chips: noem een voordeel en een nadeel van `MAAL`. Welke chip kies je voor een rookmelder, en waarom?

### Antwoord

- (1) Voordeel: programma's worden korter. Nadeel: de chip wordt ingewikkelder.
- (1) Chip B: een rookmelder rekent weinig, en een eenvoudige chip is goedkoper en zuiniger. Ook goed: chip A met een reden die bij de taak past.

## K4.2-1 (T1, havo en vwo)

Een schakeling geeft een alarm als precies één van de twee sensoren A en B 1 is. Welke tests schrijf je op voordat je gaat bouwen? Geef bij elke test de uitkomst die je verwacht.

### Antwoord

- (1) Alle vier de standen: (0,0), (0,1), (1,0) en (1,1).
- (1) Verwacht: 0, 1, 1, 0.

## K4.2-2 (I, havo en vwo)

Een leerling bouwt eerst de schakeling, kijkt wat eruit komt en schrijft dat op als "verwachte uitkomst". Alle tests slagen. Leg uit waarom deze test niets bewijst.

### Antwoord

- (1) De verwachte uitkomst komt uit de schakeling zelf, dus de test slaagt altijd, ook als er een fout in zit.
- (1) De verwachte uitkomst moet je vooraf zelf uitrekenen, uit de opdracht.

## K4.3-1 (T1, vwo)

Een processor heeft een pijplijn van drie stappen. Een genomen sprong kost 2 klokslagen extra. Een programma voert 12 instructies uit, waarvan 2 genomen sprongen. Hoeveel klokslagen kost dat met en zonder pijplijn? Waarom kost een genomen sprong extra?

### Antwoord

- (1) Zonder: 3 · 12 = 36.
- (1) Met: 12 + 2 + 2 · 2 = 18.
- (1) De twee instructies na de sprong zijn al opgehaald en moeten worden weggegooid.

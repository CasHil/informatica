# Lesplan C3.1: Dezelfde gegevens, andere vorm

| | |
| --- | --- |
| **Code** | C3.1 |
| **Domein** | C Informatie, subdomein C3 Representeren |
| **Eindtermen** | C3 (gegevens representeren in een geschikte datastructuur en representaties vergelijken) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | C2.1 Welke gegevens zitten er in deze situatie? |
| **Volgende les** | C3.2 Representaties vergelijken |
| **Voorkennis** | een kaart per ding en gegevens op de juiste kaart zetten (C2.1); een lijst met index, `append`, `for` over een lijst (D1.13, D1.14); een dictionary met sleutel en waarde (D1.16); een lijst van dictionaries (D1.17); een tekstbestand met regels (D1.18) |

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. dezelfde gegevens opschrijven in twee representaties (bijvoorbeeld een lijst van dictionaries en een dictionary);
2. van een representatie zeggen welke gegevens erin staan en welke niet, en daarmee welke vragen je ermee niet kunt beantwoorden;
3. met een `for`-lus een representatie omzetten in een andere en voorspellen wat er na de lus staat.

Waarom dit ertoe doet: elke keer dat een programma gegevens opslaat, kiest iemand een vorm. Die keuze bepaalt wat je kwijtraakt en wat je makkelijk kunt vragen. Vorige les zochten we welke gegevens er zijn (C2.1). Nu schrijf je ze op, en zie je dat dezelfde gegevens in verschillende vormen niet hetzelfde kunnen. Dat is de basis voor de keuze in C3.2.

De doelen komen op slide 5, na de ontdekking. Dat is een bewuste keuze: de klas ziet eerst zelf dat twee van de vier vormen de klas weglaten. Daarna krijgt het een naam (representatie).

**Aanname:** C2.1 is de vorige les. De leerlingen kunnen een situatie ontleden in dingen en gegevens en hebben "een kaart per ding" gezien. Die kaart is een dictionary, zoals in D1.17. C4 (getallen, tekst, beeld en geluid in bits) en C5 (tabellen en SQL) zijn andere lessen en bouwt deze les niet voor: ik gebruik hier alleen wat in D1.13 tot en met D1.18 is geleerd. Het woord tabel gebruik ik niet als vakterm, ook al heet een lijst van dictionaries in D1.17 "als een tabel". `split()` (D1.18 vwo, opdracht 6) komt alleen voor in opdracht 5 voor vwo, als gegeven regel.

Woorden in deze les: **representatie** (de vorm waarin gegevens zijn vastgelegd: een lijst, dictionary, lijst van dictionaries of tekstbestand), **bewaren** (ook "erin staan"), **omzetten** (van de ene representatie een andere maken met een lus), **kaart** (één dictionary in een lijst, zoals D1.17). "Verloren gaan" zeg ik voor gegevens die in de nieuwe vorm niet meer staan.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Code met de kaart van een fiets, wisbordjes | Schrijft een letter, steekt het bordje op |
| 0:04 | Ontdekken | 3, 4 | Laat vier vormen zien, klikt de markeringen | Vult in tweetallen ja of nee in, vergelijkt |
| 0:12 | Leerdoelen | 5 | Benoemt de drie doelen en het waarom | Luistert |
| 0:13 | Uitleg stap 1 en controle 1 | 6, 7 | Het woord representatie, vraag over liedjes | Schrijft, steekt op |
| 0:19 | Uitleg stap 2 en controle 2 | 8, 9 | Rijk naar arm kan, terug niet | Voorspelt, schrijft, steekt op |
| 0:25 | Uitleg stap 3, voordoen en controle 3 | 10, 11 | Een lus zet kaarten om | Zegt mee, voorspelt, schrijft, steekt op |
| 0:31 | Begeleide inoefening, controle 4 | 12 | Ik doe a, wij doen b, jij doet c | Werkblad opdracht 2 |
| 0:36 | Zelfstandig werken | 13 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 14, 15 | Exit-ticket, vooruitblik | Vult briefje in |

Tijden: 4 + 8 + 1 + 6 + 6 + 6 + 5 + 10 + 4 = 50 minuten.

Loopt de les uit: sla de voorspelling bij controle 3 over en kort het zelfstandig werken in tot 6 minuten (alleen opdracht 3; opdracht 4 wordt huiswerk). Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 4 minuten.** Eén ophaalvraag uit D1.16 en C2.1: de kaart van fiets 14 als dictionary, `print(fiets["band"])`. Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: C (lek). De waarde bij de sleutel `"band"`, zonder aanhalingstekens in de uitvoer.
- Wie A (14) kiest, pakt de verkeerde waarde.
- Wie B (band) kiest, print de sleutel in plaats van de waarde.
- Wie D (KeyError) kiest, ziet de aanhalingstekens niet als onderdeel van de sleutel. Wijs ze aan.

Dan: "Elke kaart van vorige les is zo'n dictionary. Vandaag: zijn er andere manieren om dezelfde gegevens op te schrijven?"

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4 | Niet elke vorm bewaart alles (zelf ontdekt) | Nog geen namen |
| 1 | 6 | Het woord representatie | Welke vorm beter is (dat is C3.2) |
| 2 | 8 | Van rijk naar arm kan altijd, terug niet | Hoe snel iets te vinden is |
| 3 | 10 | Een lus zet de ene vorm om in de andere | Geen `sum`, geen list comprehension; geen `split` |

**Ontdekken (slide 3 en 4, 8 minuten).**

1. Slide 3 laat vier vormen zien voor dezelfde vier leerlingen (Sam 4B 7,5; Noor 4A 6,0; Daan 4B 5,0; Yara 4A 8,5). Ze staan ook op het werkblad (opdracht 1).
2. In tweetallen, 4 minuten: bij elke vraag en elke vorm schrijf je ja of nee: staat het antwoord erin? Vragen: 1. Welke klas heeft Daan? 2. Welk cijfer heeft Noor? 3. Wie zit in 4A?
3. Klikken, 3 minuten. Klik 1: de klassen, de vormen zonder klas krijgen een label. Klik 2: alles van Noor in alle vormen. Klik 3: de cijfers.
4. Slide 4: een leerling zegt in eigen woorden welke twee vormen de klas missen.

Verwachte uitkomst: vraag 2 kan in alle vier de vormen. Vraag 1 en 3 kunnen alleen in vorm 3 (lijst van dictionaries) en vorm 4 (tekstbestand).

Ik zeg tot slide 6 niets over "representatie" of over welke vorm beter is. Vragen die helpen: "Wat gebeurt er met de klas in vorm 1?" "Zit er een vorm bij die je zou kiezen voor een schoolagenda?"

## Voordoen (hardop denken)

**Slide 10, 4 minuten.** Een lus zet twee kaarten om in een dictionary van naam naar cijfer. Eén klik per denkstap, acht in totaal.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "De lijst met twee kaarten staat al klaar, met de eerste twee kaarten van onze vier. Zo staat het sinds D1.17. Ik maak een lege dictionary: vóór de lus, net als een totaal van 0 in D1.14." |
| 2 | "De lus pakt de eerste kaart: die van Sam." |
| 3 | "Ik pak de naam uit de kaart en bewaar die in `naam`." |
| 4 | "Wat wil ik bewaren? De naam als sleutel, het cijfer als waarde. Dat kies ik. De klas laat ik liggen: ik gebruik hem niet. Dat is mijn keuze, en dus ook mijn verlies." |
| 5 tot en met 7 | "Weer een kaart, weer een naam, weer een laatje. Zo groeit de dictionary." |
| 8 | "Wat laat print zien? Voor ik klik: wat denken jullie?" |

Zeg bij klik 4 hardop dat de vorm wat je wilt bewaren bepaalt. Dit is de koppeling met C1 en C2: welke gegevens heb je nodig voor het doel?

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk geldt: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Liedjes als `{"Zomer": 3.2, "Regen": 2.8}`: wat kun je er niet meer uit halen? | B (de artiest) | 2 | Nog een voorbeeld: vorm 2 van slide 3 heeft geen klas |
| 2 | 9 | Je hebt alleen naam en cijfer. Kun je de klassen terugmaken? | D (nee, ze staan er niet in) | 2 | Terug naar slide 8 en vragen: "Waar staat de klas van Sam?" |
| 3 | 11 | Wat staat er in `klassen` na de lus? | B (de klas van elke leerling) | 3 | De lus hardop met de eerste twee kaarten, met een spoor op het bord |
| 4 | 12 | Opdracht 2c: welke vraag kun je met titel en jaar niet meer beantwoorden? | Wie schreef Maanbrug? of: welke boeken schreef Noor Smit? | 1 en 2 | Opdracht 2b samen nog een keer |

Wat de foute antwoorden betekenen:

- Moment 1, A of C: de leerling leest de dictionary verkeerd. Vraag: "Wat is de sleutel, wat de waarde?"
- Moment 1, D: de leerling denkt dat verlies pas bij het omzetten ontstaat. Het zit al in de vorm.
- Moment 2, A: de leerling ziet een lus als toverkunst. Een lus verwerkt wat er is en maakt geen nieuwe gegevens.
- Moment 2, B: `len()` telt alleen. Moment 2, C: de leerling denkt dat de eerste kaart nog ergens ligt.
- Moment 3, A: de leerling leest `kaart["naam"]` waar `kaart["klas"]` staat. Moment 3, C: de leerling denkt dat een lijst dubbele waarden weglaat. Een lijst houdt ze: `['4B', '4A', '4B', '4A']`.
- Moment 3, D: cijfer in plaats van klas, zelfde leesfout als bij A.

**Begeleide inoefening (slide 12, 5 minuten), werkblad opdracht 2.** Drie boeken met titel, schrijver en jaar (Zomerwind, Noor Smit, 2011; Nachtvuur, Daan Bos, 2019; Maanbrug, Noor Smit, 2015).

- Ik doe a: een lijst van dictionaries. Hardop: "Elk boek is een kaart. Drie sleutels: titel, schrijver, jaar."
- Wij doen b: een dictionary met de titel als sleutel en het jaar als waarde. De klas zegt wat erin komt.
- Jij doet c alleen: welke vraag kun je met b niet meer beantwoorden? Wisbordje, tegelijk omhoog.

## Zelfstandig werken

**Slide 13, 10 minuten.** Alleen starten als moment 4 goed ging. Anders eerst opdracht 2b klassikaal en het zelfstandig werken inkorten.

| Opdracht | Inhoud | Minuten | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 3 | Lussen op papier: wat staat er na de lus? | 4 | in de les | in de les |
| 4 | De uitlening van C2.1 in twee vormen | 6 | in de les | huiswerk |
| 5 | Een tekstbestand inlezen als lijst van dictionaries | 8 | extra | in de les |
| 6 | Je eigen gegevens in vier vormen | 10 | extra | extra |

De norm is papier. Een computer opstarten kost ongeveer drie minuten; wie wil, typt de lussen thuis. Havo: 3 en 4 zijn samen 10 minuten. Vwo: 3 (4 min) en 5 (8 min) zijn 12 minuten; als dat te lang is, is 5d huiswerk.

**Huiswerk:** havo ongeveer 10 minuten (opdracht 6 beginnen), vwo ongeveer 15 minuten (opdracht 4 en 5d).

## Afsluiting (exit-ticket)

**Slide 14, 3 minuten, daarna slide 15.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Wat bewaart een lijst met alleen namen en cijfers niet? (doel 2, antwoord: de klas, of elk ander gegeven dan naam en cijfer)
2. Schrijf Sam (4B, 7,5) als kaart en als dictionary van naam naar cijfer. (doel 1, antwoord: `{"naam": "Sam", "klas": "4B", "cijfer": 7.5}` en `{"Sam": 7.5}`)
3. Waarom kun je de klassen niet terughalen uit een dictionary van naam naar cijfer? (doel 2 en 3, antwoord: bij het omzetten zijn ze weggelaten)

Na de les sorteer ik de briefjes op vraag 3. Bij veel foute antwoorden begin ik C3.2 met een voorbeeld van een armere vorm.

Slide 15 is de vooruitblik: C3.2 vergelijkt de vormen op wat je eruit haalt en hoeveel moeite dat kost.

## Differentiatie havo/vwo

- **Havo:** opdracht 3 en 4. De lus voorspellen, en de uitlening van C2.1 in twee vormen schrijven.
- **Vwo:** opdracht 3 en 5. In opdracht 5 lezen ze een tekstbestand in als lijst van dictionaries, met `split(";")` en `float()` als gegeven regels. Ze zien dat een tekstbestand alles als tekst bewaart ("7.5" is geen 7.5).
- **Sneller klaar (beide):** opdracht 6, de eigen gegevens in alle vier de vormen en een tabel van wat elke vorm bewaart.
- **Meer steun nodig:** opdracht 2a en 2b met de code erbij, en bij opdracht 3 alleen a.

## Misconcepties

| Misconceptie | Hoe je hem herkent | Wat helpt |
| --- | --- | --- |
| De vorm maakt niet uit, gegevens zijn gegevens | Leerling kiest "de kortste" vorm | Slide 3: wat gebeurt er met de klas? |
| Omzetten geeft de gegevens ongewijzigd terug | Antwoord A bij moment 2 | "Waar staat de klas van Sam?" |
| Een lus kan weggelaten gegevens terughalen | Antwoord A bij moment 2 | Een lus verwerkt wat er staat |
| Een lijst laat dubbele waarden weg | Antwoord C bij moment 3 | Het spoor van de lus: vier ronden, vier elementen |
| Een tekstbestand is geen datastructuur | Leerling slaat vorm 4 over | Het bewaart alle drie de gegevens, maar als tekst |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- C3.1` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket. Een computer is niet nodig.
- Slide 3 gebruikt het onderdeel `VormenKaart`: vier vormen naast elkaar, elke klik markeert hetzelfde gegeven in alle vormen. Slide 10 gebruikt de gedeelde `CodeSpoor`.
- Alle namen en cijfers zijn verzonnen. Er staat geen foutmelding in deze les; er is dus geen verschil tussen Python-versies. Python toont een dictionary met enkele aanhalingstekens (`{'Sam': 7.5}`); dat is op slide 10 zo laten staan.

# Lesplan I2.4: Trainen, testen en waarom het misgaat

| | |
| --- | --- |
| **Code** | I2.4 |
| **Domein** | I Cognitive computing, subdomein I2 Kenmerken |
| **Eindtermen** | I2 (de kenmerken van cognitive-computingsystemen uitleggen: leren uit voorbeelden, de rol van trainings- en testdata, en de beperkingen van een getraind model), D1 (een lus met een voorwaarde lezen en uitleggen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | I2.3 Een neuraal netwerk van binnen |
| **Volgende les** | I2.5 Taalmodellen: het volgende woord voorspellen |
| **Voorkennis** | het model met knoppen en de fout uit I2.2 (lijn, kwadraten optellen, de functie `fout(a, b)`); het netwerk met negen knoppen en de zin "alles proberen kan niet meer" uit I2.3; `for` met `range`, `if`, lijsten (D1.8, D1.13); `random.randint` als voorbeeld van een functie uit een bibliotheek (D1.21) |

**Aansluiting op de buurlessen** (nagekeken tegen die lessen): I2.3 eindigt met de slide waarop 7 tot de macht 9 (ruim 40 miljoen) knopstanden staan en de zin dat alles proberen niet meer kan; dat is de ophaalvraag. I2.1 liet de leerlingen een regel en het lerende programma testen op zes nieuwe berichten (zonder die term) en beloofde in opdracht 4c dat "een grens kiezen na het zien van de antwoorden" hier terugkomt: dat is opdracht 5 (vwo, validatiedata), en bij slide 5 zeg ik dat die zes berichten al testdata waren. I2.5 haalt trainingsdata, testdata en overfitten op en gebruikt de woorden zoals hier.

Woorden in deze les: **trainingsdata** en **testdata** (de voorbeelden waarvan het model leert, en die het nooit zag tijdens het leren), **overfitten** (te precies op de trainingsdata gepast, dus slecht op nieuwe voorbeelden), **trainingsronde** (een nieuwe stand van de knoppen proberen en alleen houden als de fout kleiner is), **ruis** (toevallige afwijking in de voorbeelden die niemand kan voorspellen). "Te simpel" (slecht op training én test) noem ik alleen in woorden. De woorden "validatiedata", "gradiënt" en "learning rate" komen niet voor, behalve "validatiedata" in vwo-opdracht 5.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. uitleggen waarom je een model op nieuwe voorbeelden test en de voorbeelden daarvoor splitst in trainingsdata en testdata;
2. aan de fout op training en test overfitten herkennen, een model kiezen en noemen wat helpt (meer voorbeelden, een eenvoudiger model, nooit de testdata trainen);
3. een trainingslus in Python lezen en uitleggen wat een ronde doet: een proef, en houden alleen als de fout kleiner is.

Waarom dit ertoe doet: bijna elk systeem dat leert, kan zo misgaan, van een foto-herkenner tot een taalmodel. Wie weet hoe getest wordt, kan beoordelen of een uitkomst te vertrouwen is. En de trainingslus is hoe de knoppen van echte netwerken worden gezet.

De doelen komen op slide 6, na het Noor-en-Daan-experiment. De klas heeft dan zelf gezien dat Daan op nieuwe leerlingen verliest.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag uit I2.3, wisbordjes | Schrijft een letter, steekt op |
| 0:04 | Ontdekken | 3, 4, 5 | Noor en Daan: eerst voorspellen, dan het experiment | Kiest, voorspelt op het wisbordje, kijkt |
| 0:13 | Leerdoelen | 6 | Noemt de drie doelen en het waarom | Luistert |
| 0:14 | Uitleg stap 1 | 7, 8 | Splitsen in trainen en testen. Controle 1 | Wisbordje |
| 0:17 | Uitleg stap 2 | 9, 10 | Overfitten herkennen. Controle 2 | Wisbordje |
| 0:21 | Uitleg stap 3 | 11, 12 | Meer voorbeelden dichten de kloof. Controle 3 | Voorspelt, wisbordje |
| 0:26 | Begeleide inoefening | 13 | Ik doe, wij doen, jij doet. Controle 4 | Werkblad opdracht 2, wisbordje |
| 0:31 | Uitleg stap 4 | 14, 15, 16, 17 | Trainen in stapjes en de code. Controle 5 en 6 | Voorspelt, volgt de rondes, wisbordje |
| 0:38 | Zelfstandig werken | 18 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 19, 20 | Exit-ticket, vooruitblik | Vult briefje in |

Tijdsom: 4 + 9 + 1 + 3 + 4 + 5 + 5 + 7 + 8 + 4 = 50 minuten.

**Loopt de les uit?** Sla slide 16 en 17 over (de code lezen wordt huiswerk, werkblad opdracht 4 en 6 dekken het) en vat de trainingslus samen met "proef, kleiner? houden, anders weggooien". Dat levert 2 minuten op. Het zelfstandig werken wordt dan 6 minuten: alleen opdracht 1 (havo) of opdracht 4 (vwo). Het exit-ticket vervalt nooit.

## Voorkennis activeren

**Slide 2, 4 minuten.** Eén ophaalvraag uit I2.3: waarom proberen we niet alle knopstanden van het netwerk met negen knoppen? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: A (er zijn er veel te veel).
- Wie B (het netwerk past dan niet) of C (de fout wordt groter) kiest, zoekt het probleem in het netwerk of in de fout. Het gaat om het aantal.
- Wie D (een knop heeft één waarde) kiest, vergeet dat elke knop in I2.3 zeven waarden mocht hebben.

Daarna mondeling: "Een echt netwerk heeft miljoenen knoppen. Alles proberen kan niet. Wat dan?" Dat is stap 4 van vandaag. Eerst het andere probleem: hoe weet je dat een getraind model werkt?

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Goed op wat je kent is niet genoeg (zelf ontdekt) | Nog geen namen |
| 1 | 7, 8 | Trainingsdata en testdata: het model ziet de test nooit tijdens het leren | Geen validatiedata (alleen vwo, opdracht 5) |
| 2 | 9, 10 | Overfitten: veel kleinere fout op training dan op test | Geen wiskunde, geen "te simpel" als term |
| 3 | 11, 12 | Te weinig voorbeelden geeft ook een kloof; meer voorbeelden dichten hem | Niet: meer voorbeelden helpt elk model (Daan blijft slecht) |
| 4 | 14 tot en met 17 | Trainen is stapjes: een proef houden alleen als de fout kleiner is | Geen gradiënten, geen stapgrootte, geen zekerheid dat de beste stand wordt gevonden |

**Ontdekken (slide 3 tot en met 5, 9 minuten).**

1. Slide 3, 1 minuut. Noor en Daan leren van dezelfde acht leerlingen als in I2.2. Noor trekt de beste lijn (uit I2.2: a = 0,7, b = 2,7). Daan onthoudt elk cijfer en geeft voor een nieuwe leerling het cijfer van de dichtstbijzijnde bekende leerling.
2. Slide 4, 6 minuten. Eén klik per stap. Klik 1: Noors lijn (gemiddelde fout per leerling 0,3). Klik 2: Daans trapjes, fout 0,0. "Wie wint?" De meesten zeggen Daan. Stop voor klik 3 en vraag op het wisbordje: "Wie voorspelt vier nieuwe leerlingen straks het best, N of D?" Turf. Klik 3: vier nieuwe leerlingen. Klik 4: de fouten als streepjes. Klik 5: Noor 0,6, Daan 1,6. Laat de klas verwoorden waarom.
3. Slide 5, 2 minuten. Een leerling zegt de ontdekking in eigen woorden, dan de zin op de slide. Dan pas de namen. Brug naar I2.1: de zes nieuwe berichten daar waren al testdata (ze zaten niet bij de tien voorbeelden).

Ik zeg tot slide 5 niets over "overfitten", "trainingsdata" of "testdata".

## Voordoen (hardop denken)

**Slide 14, 4 minuten.** Het voordoen van de trainingsronde. Eerst vraag ik: "Alles proberen kan niet meer. Wat zou jij doen?" Dan één klik per gekozen ronde. Ik zeg elke ronde dezelfde vier zinnen: "Ik draai een beetje aan a en b." "Wat is de fout van deze proef?" "Is die kleiner dan mijn beste?" "Ja: houden. Nee: weggooien."

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Begin: a is 0 en b is 0. De fout is 299." |
| 1 | "Ronde 1. Ik draai een beetje: de gestippelde lijn. De fout is 314,99. Is dat kleiner dan 299? Nee. Weggooien." |
| 2 | "Ronde 2. De fout is 287,57. Kleiner dan 299. Houden: de lijn schuift naar de nieuwe stand." |
| 3 | "Ronde 3. 290,81, niet kleiner dan 287,57. Weggooien." |
| 4 | "Ronde 4. 258,06. Kleiner. Houden." |
| 5 | "Ronde 5. 322,74. Veel groter. Weggooien. Niet elke ronde helpt, en dat hoeft ook niet." |
| 6 | "Ronde 12: de beste fout is nu 187,36." |
| 7 tot 10 | "Na 20, 50, 100 en 200 rondes: de lijn schuift steeds dichter naar de stippen, en na 200 rondes is de fout 2,16. Dat is dezelfde uitkomst als in I2.2, met 200 proeven in plaats van 1281." |

Daarna zeg ik: "Dit werkt ook met miljoenen knoppen: je draait een beetje aan álle knoppen. Echte netwerken gebruiken een slimmere stap dan toeval, maar het idee is hetzelfde."

**Slide 16, 1 minuut.** De code per klik: "Beginstand." "Een toevallig duwtje aan a en b." "Is de proef beter? Dan wordt de proef de nieuwe stand."

## Begeleide inoefening en controle van begrip

Zes controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | 100 voorbeelden: wat doe je? | B (trainen op 80, testen op de rest) | 1 | Terug naar slide 4, klik 5: de testleerlingen waren nieuw |
| 2 | 10 | Welk model leerde uit het hoofd: P (0,0 / 1,8), Q (0,4 / 0,7), R (1,2 / 1,3)? | A (P) | 2 | Alleen naar het verschil per rij kijken: 1,8, 0,3 en 0,1 |
| 3 | 12 | Training 0,0 en test 1,4 bij 2 voorbeelden: wat doe je? | C (meer voorbeelden) | 2 | Slide 11 nog eens, klik 1 en klik 6 |
| 4 | 13 | Welk van de modellen A tot en met D kies je? | D (0,6 / 0,7) | 2 | De verschillen samen uitrekenen, daarna kiezen op de laagste testfout |
| 5 | 15 | De proef geeft een grotere fout: wat nu? | B (de proef gaat weg, de oude stand blijft) | 3 | Slide 14, klik 1 en 2 vergelijken |
| 6 | 17 | Wat doet `random.uniform(-0.1, 0.1)`? | D (een toevallig getal tussen −0,1 en 0,1) | 3 | De regel uitspreken: "a plus een klein toevallig getal" |

**Begeleide inoefening (slide 13, 5 minuten), werkblad opdracht 2.** Vier modellen (A: 2,5 / 2,6; B: 0,0 / 2,1; C: 0,4 / 1,5; D: 0,6 / 0,7).

- Ik doe: model B. "Op de training perfect, op de test 2,1. Verschil 2,1. Dat is overfitten." Ik schrijf het erbij.
- Wij doen: model A. "Slecht op training en test, verschil klein: te simpel."
- Jij doet: model C en D in tweetallen (2 minuten) op het werkblad, daarna moment 4: ieder schrijft de letter van het model dat hij kiest.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A of C: de leerling test op voorbeelden die het model al kende (Daan). Antwoord D: geen model om te testen.
- Moment 2, antwoord B: de leerling ziet de laagste testfout van Q, het beste model, maar niet de vraag. Antwoord C: een model dat op beide slecht scoort is te simpel, niet uit het hoofd geleerd.
- Moment 3, antwoord A: kijkt alleen naar de trainingsfout. Antwoord B: wil de testdata meetrainen, dan is de test niet meer nieuw.
- Moment 4, antwoord B: kijkt alleen naar de trainingsfout. Antwoord A: kijkt naar het kleine verschil, niet naar hoe groot de fout is.
- Moment 5, antwoord A: houdt elke proef, dan wordt de fout niet gegarandeerd kleiner. Antwoord C: de lus loopt altijd alle rondes.
- Moment 6, antwoord C: ziet niet dat de functie alleen een getal geeft.

## Zelfstandig werken

**Slide 18, 8 minuten.** Alleen starten als moment 4 en 5 goed gingen. Anders eerst opdracht 2 klassikaal nakijken.

| Opdracht | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- |
| 1 | Daan voorspelt vier nieuwe leerlingen | in de les | huiswerk | 5 |
| 2 | Welk model kies je (begeleid) | in de les gedaan | in de les gedaan | al gedaan |
| 3 | De data verdelen en lekken | in de les | extra | 3 |
| 4 | De trainingslus met de hand | huiswerk | in de les | 4 |
| 5 | Eerlijk testen en validatiedata | extra | in de les | 4 |
| 6 | Python: de kloof in de grafiek zelf maken | huiswerk | huiswerk | 20 tot 25 met opstarten van de computer |

Havo: 5 + 3 = 8 minuten in de les. Vwo: 4 + 4 = 8 minuten in de les.

**Huiswerk.** Havo: opdracht 4 (ongeveer 5 minuten) en opdracht 6a en 6b (ongeveer 20 minuten, inclusief opstarten van de computer). Vwo: opdracht 1 (5 minuten) en opdracht 6, ook 6c en 6d (ongeveer 25 minuten).

Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Opdracht 1 tot en met 5 kunnen op papier; opdracht 6 heeft een computer met Python nodig.

## Afsluiting (exit-ticket)

**Slide 19, 4 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Waarom test je een model op nieuwe voorbeelden? Antwoord: anders weet je alleen hoe goed het model is op wat het al kent. (doel 1)
2. Training 0,0 en test 2,0. Wat is dat en wat doe je eraan? Antwoord: overfitten; meer en gevarieerdere voorbeelden verzamelen of een eenvoudiger model kiezen. (doel 2)
3. Een proef geeft een grotere fout. Wat gebeurt er? Antwoord: de proef wordt weggegooid, de oude knoppen blijven. (doel 3)

Na de les sorteer ik de briefjes op vraag 2. Wie alleen "meer data" of alleen "simpeler" noemt, heeft één goed antwoord; wie "langer trainen" zegt, begrijpt het probleem nog niet. Slide 20 is de vooruitblik: ook een taalmodel heeft knoppen die getraind en getest worden, met veel tekst.

## Differentiatie havo/vwo

- **Havo:** rekent Daans fout op de nieuwe leerlingen uit (opdracht 1), vergelijkt vier modellen (opdracht 2) en bedenkt wat er mis kan met de verdeling van data (opdracht 3). De trainingslus met de hand (opdracht 4) is huiswerk.
- **Vwo:** werkt de trainingslus met de hand uit (opdracht 4) en redeneert over eerlijk testen met een derde groep (opdracht 5: validatiedata). Thuis berekent het vwo de gemiddelde grafiek zelf (6c, 6d).
- **Sneller klaar (beide):** opdracht 6 of, voor havo, opdracht 5.
- **Meer steun nodig:** opdracht 1, alleen de eerste twee rijen, met de drie regels uit het voordoen: dichtstbijzijnde, verschil, kwadraat.

## Misconcepties

| Misconceptie | Hoe je hem herkent | Wat helpt |
| --- | --- | --- |
| Een fout van 0 op de training is het beste | Antwoord B bij moment 4 | Slide 4 klik 2 en 5: Daan scoort 0 en verliest |
| Je mag de testdata meetrainen als je weinig data hebt | Antwoord B bij moment 3 | Open boek-toets: de test meet dan niets meer |
| Meer data lost elke fout op | Zegt "meer data" bij elke vraag | Daan blijft slecht met meer data, alleen de lijn profiteert (slide 11 noemt de ruis) |
| Trainen is zoeken naar de perfecte stand | Zegt "tot de fout nul is" | Slide 11: er is ruis, de ondergrens ligt bij 0,33 |
| Een model dat beter scoort begrijpt het beter | Zegt "Noor snapt het" | Ook Noor "snapt" niets: een lijn met twee knoppen |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- I2.4` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Computers met Python voor opdracht 6 (mag huiswerk zijn). Alles werkt met gewoon Python, zonder extra bibliotheken. `random.seed(...)` zorgt dat iedereen dezelfde getallen krijgt: dat werkt vanaf Python 3 op elke computer hetzelfde voor `random.uniform` en `random.random`.
- Alle gegevens (uren en cijfers) zijn verzonnen; de 200 testvoorbeelden en de trainingsvoorbeelden van opdracht 6 komen uit `random` met vaste `seed`.
- De getallen in de slides (grafiek op slide 11, de trainingsrondes op slide 14) zijn met Python berekend en staan in de componenten (`LeerCurve.vue`, `TrainSpoor.vue`). Draai opdracht 6 om ze te controleren.

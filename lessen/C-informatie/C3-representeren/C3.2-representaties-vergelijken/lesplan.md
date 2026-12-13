# Lesplan C3.2: Representaties vergelijken

| | |
| --- | --- |
| **Code** | C3.2 |
| **Domein** | C Informatie, subdomein C3 Representeren (met B2 Datastructuren) |
| **Eindtermen** | C3 (gegevens representeren in een geschikte datastructuur en representaties vergelijken), B2 (datastructuren vergelijken op elegantie en efficiëntie, hier met de lijst van dictionaries en de dictionary) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | C3.1 Dezelfde gegevens, andere vorm |
| **Volgende les** | C4.1 Tellen met twee cijfers |
| **Voorkennis** | wat een representatie bewaart (C3.1); dictionaries en `len()` (D1.16); een lijst van dictionaries doorlopen met `for` (D1.14, D1.17) |

## Leerdoelen

Aan het eind van de les kan de leerling:

1. een sleutel **kiezen** die voor elk ding anders is (toepassen). Je laat het zien door bij twee dezelfde namen een goede sleutel te noemen, en te zeggen dat bij twee gelijke sleutels de laatste wint.
2. **voorspellen** hoeveel kaarten een lus bekijkt om één leerling te vinden, en dat vergelijken met een dictionary (toepassen). Je laat het zien voor een lijst van 2000 kaarten.
3. een vorm **onderbouwen** met de drie vragen: meer gegevens per ding, zoeken op een sleutel, dubbele sleutels (evalueren). Je laat het zien door een vorm te kiezen met één vraag als reden.

De doelen komen pas op slide 7: de klas ziet eerst zelf dat een dictionary een Sam laat verdwijnen en dat een lus meegroeit met de lijst.

Gebruik geen "lineair zoeken", "ergste geval" of logaritmen: die komen in B1. Tel alleen hoeveel kaarten de computer bekijkt. Hoe een dictionary zo snel opzoekt, valt buiten de les; zeg alleen: "één laatje".

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag uit C3.1, traceervraag op het bord | Schrijft een letter en een getal op |
| 0:04 | Ontdekken | 3 tot 6 | Twee Sams, daarna de balken | Voorspelt, kijkt, zegt wat opvalt |
| 0:13 | Leerdoelen | 7 | Noemt de drie doelen | Luistert |
| 0:14 | Uitleg: de sleutel | 8 en 9 | Een sleutel die voor elk ding anders is, wisbordvraag | Schrijft een letter op |
| 0:20 | Uitleg en voordoen: kaarten tellen | 10 en 11 | Telt per rij hardop, wisbordvraag | Voorspelt per rij |
| 0:27 | Uitleg en voordoen: drie vragen | 12 en 13 | De webshop hardop, wisbordvraag | Zegt de vragen mee |
| 0:32 | Begeleide inoefening | 14 | Doet a voor, b samen | Werkblad opdracht 2 |
| 0:37 | Zelfstandig werken | 15 | Loopt rond | Werkblad, eigen route |
| 0:46 | Afsluiting | 16 en 17 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het tellen op slide 10: 5 minuten, met per rij een voorspelling van de klas.

> **Loopt de les uit?** Sla slide 6 over. Laat bij het zelfstandig werken alleen opdracht 3a tot en met 3c en 4a en 4b maken; opdracht 5 wordt huiswerk. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 4 minuten.** Een dictionary van naam naar cijfer: wat bewaart hij niet? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: C (de klas).
- A of B: de leerling ziet niet dat naam en cijfer er wel in staan.
- D (het aantal leerlingen): dat volgt uit de rest en hoeft niet bewaard te worden.

Daarna een traceervraag uit D1.14. Zet op het bord:

```python
totaal = 0
for g in [3, 4, 5]:
    totaal = totaal + g
print(totaal)
```

Goed: 12. Loop de rondes hardop na: 0, 3, 7, 12. Wie 5 noemt, kijkt alleen naar de laatste ronde. Zeg erbij: "Een lus doet elke ronde werk. Vandaag tellen we hoeveel."

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 6 | Een sleutel komt maar één keer voor; een lus groeit mee met de lijst | Namen |
| 1 | 8 | Een sleutel moet voor elk ding anders zijn | Waarom een dictionary snel is |
| 2 | 10 | Een lus bekijkt alle kaarten, een dictionary één laatje | Tijd, `break` |
| 3 | 12 | Drie vragen kiezen de vorm | `get`, een dictionary van dictionaries |

**Slides 3 tot 6, 9 minuten.** Zeg tot slide 7 niets over unieke sleutels of snelheid.

1. Slide 3, 2 minuten: wat is `len(cijfers)`? Veel leerlingen schrijven 3. Zeg niet waarom.
2. Slide 4, 2 minuten: één klik per regel. Bij klik 4 zegt de klas het zelf: "Het laatje Sam bestaat al." Vraag: "Hoe zorg je dat beide Sams blijven?" Laat twee of drie ideeën horen, zonder oordeel.
3. Slide 5, 4 minuten: "Je zoekt de laatste leerling. Hoeveel kaarten bekijkt een lus, en hoeveel een dictionary?" Tweetallen voorspellen voor een groepje van 4, dan voor een school. Klik daarna door tot het land. Vraag: "Wat valt je op?"
4. Slide 6, 1 minuut: een leerling zegt in eigen woorden wat er gebeurde.

**Slide 8, 4 minuten.** Begin met de vraag van slide 4: "Hoe houd je twee Sams?" Met iets wat voor elke leerling anders is: een nummer. Vraag "Wat print dit?" en klik dan. Zeg: "Bij elke sleutel vraag ik me af: is hij voor elk ding anders?"

## Voordoen (hardop denken)

**Slide 10, 5 minuten.** Stel eerst moment 2 op het wisbordje: "Is een hele lijst van 10 leerlingen één kaart, ja of nee?" (Nee: elke leerling is een eigen kaart; de lijst bevat 10 kaarten.) Daarna voorspelt de klas elke rij, en klik je.

| Rij | Wat je zegt |
| --- | --- |
| 1 | "Een lus langs 10 kaarten. Ik zoek de laatste, dus ik bekijk ze alle 10." |
| 2 | "2000 kaarten, 200 keer zoveel. Ik bekijk er 2000. De lus groeit mee." |
| 3 | "Een dictionary: ik pak het laatje met de sleutel. Eén." |
| 4 | "En bij 2000? Nog steeds één laatje." |

**Slide 12, 3 minuten.** Een webshop zoekt duizenden keren per seconde de prijs bij een productcode. Klik bij elke vraag één rij erbij:

1. "Heeft elk ding meer gegevens? Alleen de prijs. Een dictionary kan dat."
2. "Zoek ik op een sleutel? Ja, steeds, en snel. Dictionary."
3. "Is de productcode voor elk ding anders? Ja, dus er wordt niets overschreven."

Zeg daarna het tegenvoorbeeld: "Een cijferlijst met naam, klas en cijfer heeft drie gegevens per ding. Dan kies ik een lijst van dictionaries."

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | Twee leerlingen heten Sam. Wat wordt de sleutel? | A (leerlingnummer) | 1 | "Is hij voor elk ding anders?" bij nog twee sleutels |
| 2 | 10 | Is een hele lijst van 10 leerlingen één kaart, ja of nee? | Nee | 2 | Wijs aan: één kaart is één leerling, een lijst heeft 10 kaarten |
| 3 | 11 | De laatste van 2000 kaarten: hoeveel bekijkt de lus? | C (2000) | 2 | Terug naar slide 5, de school |
| 4 | 13 | Een webshop zoekt de prijs bij een productcode. Welke vorm? | B (dictionary) | 3 | De drie vragen nog eens op deze situatie |
| 5 | 14 | Opdracht 2c | lijst van dictionaries | 3 | Doe 2c samen |

Wat een fout antwoord betekent:

- Moment 1, B: het probleem van slide 3 komt terug. C: twee leerlingen in 4B overschrijven elkaar. D: gelijke cijfers komen vaak voor.
- Moment 2, ja: de leerling verwart één kaart met de hele lijst. Vraag: "Hoeveel leerlingen staan er in die lijst?"
- Moment 3, A: de leerling denkt aan de dictionary. B: de leerling neemt de helft; vraag naar de laatste kaart. D: dubbel geteld.
- Moment 4, C: dat kan, maar het wordt traag. Vraag: "Hoeveel kaarten bekijkt de lus bij een miljoen producten?"
- Moment 4, A: elke vraag moet het hele bestand opnieuw lezen. D: twee lijsten moeten steeds op elkaar passen.
- Moment 5, dictionary: de leerling ziet de drie gegevens per ding niet.

**Slide 14, 5 minuten: werkblad opdracht 2.**

- Doe a voor: "Eén gegeven per ding, en de volgorde telt: een lijst. Twee dezelfde titels mogen; in een dictionary overschrijven ze elkaar."
- Doe b samen: de klas zegt de drie vragen mee. Vraag bij twijfel: "Welke van de drie vragen geeft hier de doorslag?" Dictionary, want je zoekt op naam. Zeg erbij dat een naam dubbel kan zijn.
- De klas doet c alleen. Daarna moment 5, en dan klik je.

## Zelfstandig werken

**Slide 15, 9 minuten.** Begin pas als moment 5 goed ging. Iedereen werkt op papier; de eerste twee minuten alleen. Loop eerst langs wie bij de wisbordjes twijfelde.

| Opdracht | Inhoud | Minuten | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 1 | Twee keer dezelfde sleutel | 2 | huiswerk | overslaan |
| 3 | Kaarten tellen | 4 | a tot en met c in de les, d huiswerk | a en b in de les, c en d huiswerk |
| 4 | Kies en leg uit | 5 | a tot en met c in de les, d en e huiswerk | huiswerk |
| 5 | Eén gegeven op vijftien kaarten | 7 | extra | a tot en met c in de les, d huiswerk |
| 6 | Ontwerp een app | 10 | extra | extra |

Wat niet af is, is huiswerk. Vraag tijdens het rondlopen: "Welke van de drie vragen beslist hier?"

## Afsluiting (exit-ticket)

**Slide 16, 3 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur:

1. Waarom kies je het leerlingnummer als sleutel en niet de voornaam? (doel 1)
2. Een lijst heeft 5000 kaarten. Hoeveel bekijkt de lus voor de laatste? (doel 2, antwoord: 5000)
3. Kies een vorm voor een agenda met titel, datum en plaats, en geef één reden. (doel 3, antwoord: lijst van dictionaries)

Na de les: noteer per vraag hoeveel procent het goed had. Is dat minder dan 80%, begin de volgende les dan met één extra opgave bij dat doel.

**Slide 17.** Vooruitblik: "Onder al deze vormen slaat de computer alles op als bits. Daar gaat het in C4 over."

## Differentiatie havo/vwo

- **Havo:** opdracht 3 en 4: kaarten tellen, een sleutel kiezen en een vorm kiezen met de drie vragen.
- **Vwo:** opdracht 3a en 3b, en opdracht 5. Dezelfde mentor op vijftien kaarten is vijftien keer aanpassen. Een tweede dictionary lost dat op, maar kost een opzoeking extra: elegantie tegenover efficiëntie, en een opstap naar C5.
- **Sneller klaar:** opdracht 6.
- **Meer steun nodig:** doe opdracht 4a met de leerling samen.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Vorm | vorm (vakterm: representatie) | De manier waarop gegevens zijn vastgelegd | Een dictionary | De gegevens zelf |
| Sleutel | sleutel | Waarmee je een laatje opzoekt; voor elk ding anders | Het leerlingnummer | De voornaam (kan dubbel zijn) |
| Kaart | kaart | Eén dictionary met alle gegevens van één ding | `{"naam": "Sam", "klas": "4B"}` | De hele lijst |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een dubbele sleutel geeft een foutmelding | Slide 3, D | Slide 3: eerst voorspellen | Slide 4: de waarde wordt zonder melding overschreven | hypothese |
| Een dictionary kan alles wat een lijst van dictionaries kan | Moment 5, dictionary | Slide 12: vraag 1 eerst | "Heeft elk ding meer gegevens?" | hypothese |
| De lus bekijkt de helft | Moment 3, B | Slide 10: zoek steeds de laatste | De laatste kaart is wat je zeker weet | hypothese |
| Opzoeken kost in elke vorm even veel | Slide 5: twee gelijke getallen | Slide 5: eerst voorspellen | De dictionary blijft op 1 | hypothese |
| De snelste vorm is altijd de beste | Opdracht 2a of 4a: dictionary | Slide 12: het tegenvoorbeeld | Een dictionary heeft één waarde per sleutel | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket. Geen computer nodig.
- Voor jezelf: op een gewone computer met Python 3.13 doet een lus langs een miljoen kaarten er ongeveer 50 milliseconden over, een dictionary een paar microseconden. Het hangt van de computer af; daarom staat er "ongeveer".

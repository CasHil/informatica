# Lesplan B2.4: Grafen

| | |
| --- | --- |
| **Code** | B2.4 |
| **Domein** | B Grondslagen, subdomein B2 Datastructuren |
| **Eindtermen** | B2 (abstracte datastructuren vergelijken op elegantie en efficiëntie: een graaf als dictionary van lijsten of als matrix, en een graaf doorlopen met een wachtrij) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | B2.3 Bomen |
| **Volgende les** | B2.5 De juiste datastructuur kiezen |
| **Voorkennis** | een dictionary schrijven en opzoeken met een sleutel, en `in` bij een dictionary (D1.16); een lijst met `append` en `len` (D1.13); met `for` door een lijst lopen (D1.14); een structuur in een structuur (D1.17); een graaf als tekening met knopen, kanten en buren (B1.9); een wachtrij op een lijst met `append` en `pop(0)`: wie het eerst komt, gaat het eerst eruit (B2.2) |

**Aansluiting op B1.9 en op B2.1 tot en met B2.3.** Wat die lessen echt hebben gedaan, en wat ik ermee doe:

- **B1.9** (leerjaar 4) was de eerste kennismaking met een graaf: een tekening met **knopen**, **kanten** en **gewichten**, het woord **buren**, en de kortste route met het algoritme van Dijkstra, met de hand. De woorden graaf, knoop, kant en buren zijn in deze les dus niet nieuw: slide 5 haalt ze op, de klas zegt ze zelf. B1.9 beloofde op slide 8 en 18: "hoe een programma een graaf opslaat, leer je in B2.4". Dat los ik in op slide 7 tot en met 12. Gewichten doe ik niet in de uitleg. Alleen vwo ziet ze terug in opdracht 6, met de dictionary van dictionaries die in B1.9 als voorproefje in het extra bestand `kortste_route.py` stond.
- **B2.1** gebruikte het woord knoop voor een element van een keten (met een wijzer naar de volgende). Hier is een knoop een punt van de graaf. Dat zeg ik in één zin bij slide 5.
- **B2.2** bouwde de wachtrij op een lijst met `append` en `pop(0)` (slide 9 daar, opdracht 1b). Slide 2 haalt precies dat op. B2.2 liet ook zien dat `pop(0)` bij n elementen n stappen kost en dat een keten met kop en staart (of `collections.deque`) de snellere bouw is. Voor onze grafen van zeven of acht knopen maakt dat niets uit; ik zeg het in één zin bij slide 14 als een leerling ernaar vraagt. Een stapel gebruik ik niet, alleen als foute keuze bij controle 4.
- **B2.3** gebruikte knoop en kant voor een boom, en zei dat een boom geen kringen heeft. De vooruitblik daar (slide 20): in een boom is er van de wortel naar elke knoop precies één route; wat als je een knoop op meer manieren kunt bereiken, zoals in een vriendengroep? Slide 5 pakt die vraag op: Sam, Noor, Mees en Daan vormen een kring, dus dit is geen boom. Breedte eerst heeft daarom de lijst bezocht nodig; in een boom kom je een knoop nooit twee keer tegen.
- Het lesplan van B2.3 zegt: valt vraag 3 van het exit-ticket daar tegen (een boom is niet altijd snel), dan begint B2.4 met één extra wisbordvraag over slide 14 van B2.3. Dat staat hieronder bij Voorkennis activeren.

Woorden in deze les: **graaf**, **knoop** (een punt), **kant** (een lijn tussen twee knopen), **buren** (knopen met een kant ertussen), **matrix** (tabel van 1 en 0), **breedte eerst** (de naam van het doorlopen in rondes), **wachtrij** en **bezocht** (de lijst van wie ik al gezien heb). Ik zeg "dictionary van lijsten" en niet "adjacentielijst"; die naam noem ik één keer als het erbij hoort (slide 7) en gebruik hem verder niet. Voor de matrix zeg ik niet "adjacentiematrix".

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een graaf uit een tekening als dictionary van lijsten en als matrix **opschrijven** (toepassen). Je laat het zien door een graaf van vier knopen als dictionary van lijsten op te schrijven en de buren van een knoop uit beide vormen af te lezen;
2. de opslag die bij een graaf past **kiezen** (toepassen). Je laat het zien door het aantal vakjes van de dictionary van lijsten en van de matrix uit te rekenen en de kleinste te kiezen;
3. een graaf breedte eerst **doorlopen** met een wachtrij en een lijst bezocht (toepassen). Je laat het zien door de volgorde op te schrijven waarin de knopen uit de wachtrij komen.

Waarom dit ertoe doet: wegen, vriendschappen, het internet en de lijnen van het openbaar vervoer zijn grafen. Een graaf is de datastructuur voor "wie hangt met wie samen". Wie zo'n graaf kan opslaan en doorlopen, kan er vragen over stellen: wie is dichtbij, is er een route. In B1.9 zocht de klas met de hand de kortste route in een getekende graaf. Hier zien ze hoe een programma zo'n graaf bewaart en afloopt.

De doelen komen op slide 6, na de ontdekking. Dat is een bewuste keuze: de leerlingen bedenken eerst zelf hoe je een graaf opschrijft. Daarna krijgen hun vormen een naam. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over de wachtrij, wisbordjes | Schrijft een letter, steekt het bordje op |
| 0:03 | Ontdekken: opschrijven | 3, 4, 5 | Geeft de opdracht, laat drie vormen zien, haalt dan de woorden uit B1.9 op | Bedenkt in tweetallen een manier om de graaf op te schrijven, stemt over welke vorm het snelst is, zegt de woorden bij de tekening |
| 0:10 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:11 | Uitleg stap 1 en controle 1 | 7, 8 | Dictionary van lijsten, rij voor rij | Zegt de volgende rij voor, wisbordje |
| 0:15 | Uitleg stap 2 en controle 2 | 9, 10 | De matrix | Leest een rij, telt de enen, wisbordje |
| 0:19 | Uitleg stap 3 en controle 3 | 11, 12 | Wat is snel in welke opslag, vakjes tellen | Voorspelt per rij, wisbordje |
| 0:22 | Ontdekken: rondes | 13 | Laat het geheim doorvertellen, laat voorspellen | Schrijft de ronde van Tim op, kijkt |
| 0:25 | Voordoen en controle 4 | 14, 15 | Speelt de computer met wachtrij en bezocht | Zegt vanaf klik 3 mee, wisbordje |
| 0:30 | Begeleide inoefening en controle 5 | 16 | Tim samen, Yara alleen | Werkblad opdracht 1, wisbordje |
| 0:35 | Zelfstandig werken | 17 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:45 | Afsluiting | 18, 19 | Exit-ticket, vooruitblik | Vult briefje in |

Optelling: 3 + 7 + 1 + 4 + 4 + 3 + 3 + 5 + 5 + 10 + 5 = 50 minuten.

Het langste stuk uitleg achter elkaar is het voordoen op slide 14: 4 minuten, waarin de klas vanaf klik 3 meezegt.

Loopt de les uit: sla de derde rij van slide 11 (hoeveel vakjes) over en doe die alleen in controle 3; kort het zelfstandig werken in tot zeven minuten, met alleen opdracht 2a en 4a; de rest wordt huiswerk. Controle 4, controle 5 en het exit-ticket sla ik nooit over: daar zit het doorlopen met een wachtrij, het enige echt nieuwe algoritme van de les.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit B2.2: wie komt er als eerste uit de wachtrij?

```python
wachtrij = ["Sam", "Noor", "Daan"]
print(wachtrij.pop(0))
```

Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk het bordje omhoog. Dit is een traceervraag: de leerling loopt de code na.

- Goed antwoord: C (Sam).
- Wie A (Daan) kiest, denkt aan een stapel: wie het laatst komt, gaat het eerst eruit.
- Wie B (Noor) kiest, telt vanaf 1 of denkt dat `pop(0)` het tweede pakt.
- Wie D kiest, ziet niet dat `print` alleen het weggehaalde element laat zien.
- Vervolgvraag, mondeling: "Wat staat er daarna nog in de wachtrij?" Noor, Daan. Die wachtrij is de bouwsteen van het laatste deel van de les.
- Ophaalvraag uit een eerdere unit (B1.9), mondeling: "Welk algoritme gebruikten we in B1.9 om de kortste route in een graaf met gewichten te vinden?" Het algoritme van Dijkstra. Ik kies de leerling met een naamstokje en laat een tweede leerling het antwoord herhalen. Het contrast met breedte eerst (kanten tellen in plaats van gewichten) gebruik ik bij slide 13.
- Viel vraag 3 van het exit-ticket van B2.3 tegen (zie het lesplan daar), dan stel ik hierna eerst de extra wisbordvraag over slide 14 van B2.3: "10, 20, 30, 40 in die volgorde ingevoegd in een zoekboom: hoeveel knopen bekijk je voor 40?" (4: de boom is scheef, een keten). Dat kost één minuut, die gaat van de ontdekking af.

Daarna slide 3: die haalt voorkennis van buiten school op. Iedere leerling weet wie met wie bevriend is.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Een getekende graaf kun je als tekst opschrijven, bijvoorbeeld per knoop zijn buren (zelf ontdekt) | Nog geen Python, geen matrix |
| 1 | 7 | De waarde in een dictionary mag een lijst zijn: de sleutel is de knoop, de waarde zijn buren | Geen gewichten, geen richting |
| 2 | 9 | Dezelfde graaf als matrix: een 1 als er een kant is, elke kant staat twee keer | Geen matrix met gewichten |
| 3 | 11 | Wat snel is hangt af van de opslag: buren opvragen, kant controleren, vakjes tellen | Geen formule met n en d (alleen vwo, opdracht 3c) |
| 4 | 13, 14 | Breedte eerst: ronde na ronde met een wachtrij, en bezocht om niemand twee keer in de rij te zetten | Geen diepte eerst, geen kortste route met gewichten (dat was B1.9) |

**Verbinding:** op slide 9 zeg ik dat de matrix dezelfde graaf is als de dictionary van lijsten van slide 7 en de tekening van slide 3 (van weergave naar weergave). Ik laat een leerling dezelfde kant in alle drie de weergaven aanwijzen.

**Ontdekken: opschrijven (slide 3 tot en met 5, 7 minuten).**

1. Slide 3: ik laat de graaf van zeven vrienden zien en geef de opdracht: schrijf het zo op dat een ander het kan lezen, zonder tekening. Tweetallen, drie minuten, op papier of op een wisbordje (met de uitleg erbij vier minuten).
2. Ik loop rond en zoek drie soorten antwoorden: een lijst met paren, een regel per persoon, een tabel met kruisjes.
3. Slide 4: de drie soorten staan op het scherm. Ik vraag: "Zoek de vrienden van Mees. Welke vorm is het snelst?" Handen omhoog per vorm. Meestal wint "per persoon" of de tabel. Bij paren moet je alle acht paren langs.
4. Slide 5: de woorden uit B1.9 komen terug. Ik vraag: "Hoe heet zo'n tekening? Hoe heet een punt, hoe heet een lijn?" De klas zegt graaf, knoop, kant en buren; daarna pas klik ik. Nieuw is hier niets, behalve de vraag van B2.3: is dit een boom? Nee, want er zit een kring in.

De ontdekking van dit deel is de opslag, niet de woorden: de klas bedenkt zelf "per knoop zijn buren" en "een tabel met kruisjes". De namen daarvoor (dictionary van lijsten, matrix) komen pas op slide 7 en 9. Ik zeg tot dan niets over "dictionary" of "matrix". Vragen die helpen: "Kan een ander dit lezen zonder het plaatje?" "Staat de vriendschap van Sam en Noor één keer of twee keer?"

**Tweede ontdekking: rondes (slide 13, 3 minuten).** Voor het doorlopen. Ik vertel: Sam heeft een geheim. In elke ronde vertelt iedereen die het weet het aan al zijn vrienden. De klas schrijft op het wisbordje in welke ronde Tim het hoort. Dan klik ik per ronde. Zo ontdekt de klas dat het geheim in lagen naar buiten gaat, en dat de ronde van een knoop het aantal kanten vanaf Sam is. Daarna de vraag aan de klas: "Een computer kan maar één ding tegelijk. Hoe houdt hij bij wie nog aan de beurt komt?" Dat is de wachtrij van slide 2.

Waarop de klas let: in welke ronde elke persoon het hoort en wie het eerst hoort, de buren of de buren van de buren. Na klik 4 verklaart een leerling wat het getal bij een knoop betekent (het aantal kanten vanaf Sam).

## Voordoen (hardop denken)

**Slide 14, 4 minuten, plus controle 4.** De graaf van zeven vrienden, begin bij Sam. Eén klik per knoop die uit de wachtrij komt. Ik zeg elke ronde dezelfde drie zinnen, zodat de klas het patroon hoort:

1. "Wie is de eerste in de rij?"
2. "Wie zijn de buren?"
3. "Wie is nieuw?"

Wat ik hardop zeg per klik:

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Ik begin bij Sam. Hij gaat in de wachtrij en op de lijst bezocht. Bezocht is mijn geheugen: wie ik al gezien heb." |
| 1 | "Wie is de eerste in de rij? Sam, die haal ik eruit. Zijn buren zijn Noor en Daan. Allebei nieuw, dus achteraan in de rij en op bezocht." |
| 2 | "De eerste is nu Noor. Haar buren: Sam, Yara, Mees. Sam staat al bij bezocht, die sla ik over. Yara en Mees zijn nieuw: achteraan." |
| 3 | "Daan is de eerste. Zijn buren: Sam en Mees. Mees heb ik net al gezien, via Noor. Niemand nieuw. Daar dient bezocht voor: zonder bezocht zou Mees twee keer in de rij komen." |
| 4 | "Yara. Noor is al geweest, Lieke is nieuw." |
| 5 | "Mees. Noor, Daan en Lieke heb ik allemaal al gezien." |
| 6 | "Lieke. Yara en Mees zijn bekend, Tim is nieuw." |
| 7 | "Tim. Alleen Lieke als buur, en die ken ik. De wachtrij is leeg, dus ik ben klaar." |

Ik loop de graaf regel voor regel na en zeg bij elke klik hardop wat er in de wachtrij en op bezocht staat. Het is geen code maar een algoritme; de code ervan staat pas in opdracht 5. Haakt een leerling af, dan klik ik terug naar de vorige klik en vraag ik: "Wat is nu de eerste in de rij?" Pas daarna ga ik verder.

Na klik 7 zeg ik: "Let op de volgorde waarin ze uit de rij kwamen: Sam, Noor, Daan, Yara, Mees, Lieke, Tim. Eerst Sam zelf (ronde 0), dan alle knopen van ronde 1, dan die van ronde 2. Dat is breedte eerst: laag na laag." Het getal bij elke knoop in het plaatje is de ronde.

Wat ik expliciet benoem: nieuwe buren gaan achteraan, en wie het eerst in de rij kwam, gaat het eerst eruit. Pak je steeds de nieuwste (een stapel, B2.2), dan duik je eerst diep de graaf in; dat is een ander algoritme en dat doe ik hier niet.

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en geef ik de beurt willekeurig, met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort, en pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Wat is `vrienden["Mees"]`? | A (de lijst `["Noor", "Daan", "Lieke"]`) | 1 | Terug naar slide 7, de rij van Mees samen lezen |
| 2 | 10 | Hoeveel enen staan er in de hele matrix? | B (16) | 1 | Terug naar klik 3 van slide 9, de enen in de rijen van Sam, Noor en Daan tellen |
| 3 | 12 | 1000 mensen met elk ongeveer 5 vrienden: hoeveel vakjes? | D (matrix 1 000 000, lijsten 5000) | 2 | 1000 × 1000 op het bord, daarna 1000 × 5 |
| 4 | 15 | Sam en Noor zijn uit de wachtrij: wie staat er nu in? | B (Daan, Yara, Mees) | 3 | Terug naar slide 14 klik 2, de rij samen opbouwen |
| 5 | 16 | Volgorde vanaf Yara, alle zeven namen | Yara, Noor, Lieke, Sam, Mees, Tim, Daan | 3 | Opdracht 1 nog één keer samen, regel voor regel |

Wat de foute antwoorden betekenen:

- Moment 1, B: de leerling pakt één element en ziet niet dat de waarde een lijst is. C: telt de buren in plaats van ze te noemen. D: denkt dat Mees geen sleutel is.
- Moment 2, A (8): telt de kanten en ziet de symmetrie niet. C (7): telt de knopen. D (49): telt alle vakjes.
- Moment 3, A: denkt dat de matrix één vakje per knoop heeft. B: draait de twee om. C: ziet geen verschil.
- Moment 4, A (Yara, Mees, Daan): zet nieuwe knopen vooraan, dat is een stapel. C: laat Noor in de rij staan. D: draait de volgorde van de buren om (de lijst van Noor is Sam, Yara, Mees).
- Moment 5: wie in alfabetische volgorde werkt of een eigen volgorde kiest, mist de regel "buren in de volgorde van de dictionary, nieuwe achteraan". Wie Daan te vroeg zet, haalt Mees of Sam te vroeg uit de rij.

**Begeleide inoefening (slide 16, 5 minuten), werkblad opdracht 1.** De graaf van zeven vrienden, nu begin je bij een andere knoop, met de tabel "uit de wachtrij, nieuwe buren, wachtrij daarna".

- Ik doe: de eerste regel vanaf Tim op het bord (Tim, nieuw: Lieke, wachtrij: Lieke). Het volledige voorbeeld vanaf Sam heeft de klas net op slide 14 gezien.
- Wij doen (2 minuten): de klas zegt de volgende zes regels voor, ik schrijf. Eén leerling zegt de nieuwe buren, de rest controleert met de dictionary boven aan het werkblad.
- Jij doet (3 minuten): alleen vanaf Yara. Na afloop op het wisbordje de volgorde van alle zeven namen; dat is controle 5.

## Zelfstandig werken

**Slide 17, 10 minuten.** Begin pas als controle 4 en 5 goed gingen. Gingen ze niet goed, doe dan eerst opdracht 1 nog één keer klassikaal en kort het zelfstandig werken in tot zeven minuten.

De instructie telt mee in de tien minuten en staat ook op de slide:

- Wat: havo opdracht 2, 4a en 4b; vwo opdracht 2, 4a, 4b en 3c.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: tien minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat huiswerk heet, doe je thuis.
- Klaar: opdracht 7; vwo eerst 4c.

Alles in de les gebeurt op papier; een computer is nodig voor opdracht 5 en 7, dat is huiswerk.

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 2a | vastzetting | Graaf A als dictionary van lijsten | in de les | in de les | 2 |
| 2b | vastzetting | Graaf A als matrix | in de les | in de les | 3 havo, 2 vwo |
| 3a | vastzetting | Vakjes tellen bij 600 leerlingen | huiswerk | huiswerk | 1 |
| 3b | verdieping | Wanneer wint de matrix? | huiswerk | huiswerk | 3 |
| 3c | synthese | Algemeen: n × n tegenover n × d | extra | in de les | 2 |
| 4a, 4b | vastzetting | Breedte eerst vanaf Lars met een eigen tabel van acht regels, ronde per persoon | in de les | in de les | 5 havo, 4 vwo |
| 4c | verdieping | Breedte eerst vanaf Roos | niet | extra | 3 |
| 5 | verdieping | Python: breedte eerst lezen, voorspellen, aanpassen | huiswerk (5a, 5b) | huiswerk (5a tot en met 5c) | 12 havo, 20 vwo |
| 6a | verdieping | Dictionary van dictionaries lezen (gewichten, B1.9) | niet | huiswerk | 2 |
| 6b | verdieping | Breedte eerst tegenover de kortste route van B1.9 | niet | huiswerk | 4 |
| 7 | synthese | Extra: wie heeft de meeste vrienden? | extra | extra | 6 |

Minuten in de les: havo 2 + 3 + 5 = 10; vwo 2 + 2 + 4 + 2 = 10. Doel 2 (kiezen met tellen) oefent de klas in de les bij controle 3 en in het exit-ticket; opdracht 3a en 3b zijn daarvan het huiswerk. Huiswerk: havo ongeveer 16 minuten (3a, 3b, 5a, 5b), vwo ongeveer 30 minuten (3a, 3b, 5, 6). Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Wie bij controle 4 of 5 onder de balk zat, werkt de eerste minuten met mij aan de makkelijkste opdracht (2a) en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 vraag ik "Hoe controleer je dat?" (bij de matrix: klopt het aantal enen met het aantal kanten?) en bij opdracht 4 "Wat is je volgende stap?".

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Vier korte vragen op een briefje, naam erop, inleveren bij de deur. Op het scherm staat een graaf met vier knopen (Eva, Bo, Fenna, Ravi).

1. Schrijf deze graaf als dictionary van lijsten (doel 1, toepassen). Antwoord: `{"Eva": ["Bo"], "Bo": ["Eva", "Fenna", "Ravi"], "Fenna": ["Bo", "Ravi"], "Ravi": ["Bo", "Fenna"]}`. De volgorde in een lijst mag anders zijn.
2. Een app heeft 10 000 gebruikers, elk met ongeveer 20 vrienden. Lijsten of matrix? Reken (doel 2). Antwoord: lijsten. De matrix heeft 10 000 × 10 000 = 100 000 000 vakjes, de lijsten samen 10 000 × 20 = 200 000 plekken.
3. Breedte eerst vanaf Eva: in welke volgorde komen de knopen uit de wachtrij? (doel 3). Antwoord: Eva, Bo, Fenna, Ravi.
4. Wat snap je nog niet helemaal?

Na de les sorteer ik de briefjes op vraag 3 en noteer ik per antwoord het percentage. Vraag 1: goed … %, fout … %. Vraag 2: lijsten … %, matrix … %. Vraag 3: Eva, Bo, Fenna, Ravi … %, een andere volgorde … %. Wie vraag 3 fout heeft, maakt opdracht 4 van het werkblad nog een keer als huiswerk. Is minder dan 80% goed bij vraag 3, dan begin ik B2.5 met één wisbordvraag over de volgorde uit de wachtrij, voordat de les over het kiezen van een structuur begint.

**Slide 19** is de vooruitblik: wij vergeleken twee opslagvormen voor één soort gegevens. Volgende les (B2.5) kiezen we tussen alle structuren van B2. De graaf komt daar terug als een van de vormen waaruit je kiest (slide 9 van B2.5 en opdracht 3 en 4c van dat werkblad).

## Differentiatie havo/vwo

- **Havo:** opschrijven en lezen (vastzetting), tellen met getallen (600 leerlingen, huiswerk), breedte eerst met de hand (vastzetting), de Python-functie lezen en voorspellen (opdracht 5a en 5b, verdieping).
- **Vwo:** dezelfde stof, plus rekenen met n en d (opdracht 3c, synthese), de Python-functie zelf aanpassen zodat hij de afstand per knoop teruggeeft (opdracht 5c, verdieping), en een graaf met gewichten als dictionary van dictionaries (opdracht 6, verdieping). Dat grijpt terug op B1.9: breedte eerst telt kanten, Dijkstra telt gewichten.
- **Sneller klaar (beide):** opdracht 7, de knoop met de meeste buren zoeken in Python.
- **Meer steun nodig:** opdracht 1 nog een keer met de ingevulde eerste regel; bij opdracht 2 eerst alleen de lijst, de matrix als huiswerk.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Opslag per knoop | dictionary van lijsten | Een dictionary met als sleutel een knoop en als waarde de lijst van zijn buren | `vrienden["Mees"]` is `["Noor", "Daan", "Lieke"]` | Een lijst met paren |
| Opslag als tabel | matrix | Een tabel van 1 en 0 met een rij en een kolom per knoop, een 1 als er een kant is | De rij van Sam heeft twee enen | Een lijst met namen |
| Doorlopen in rondes | breedte eerst | Eerst alle buren van de start, dan hun buren, met een wachtrij en een lijst bezocht | Sam, Noor, Daan, Yara, Mees, Lieke, Tim | Steeds de nieuwste knoop nemen (een stapel) |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een kant staat één keer in de opslag | Antwoord A bij moment 2: 8 enen in plaats van 16 | Bij slide 7 de lijst van Tim en die van Lieke naast elkaar laten lezen | Slide 9, klik 3: Sam-Noor en Noor-Sam | Hypothese |
| Een wachtrij is een stapel | Nieuwe knopen worden vooraan gezet (moment 4, antwoord A) | De ophaalvraag van slide 2 hardop doorspreken | "Wie het eerst komt, gaat het eerst eruit" | Hypothese |
| Bezocht is overbodig | Mees komt twee keer in de rij | Bij klik 3 van slide 14 de klas laten voorspellen wie nieuw is | Slide 14 klik 3: Daan ziet Mees al staan | Hypothese |
| De matrix is altijd slecht | Zegt "de matrix is verspilling" bij het exit-ticket | Opdracht 3b voor de les noemen als tegenvoorbeeld | Opdracht 3b: een groep waarin bijna iedereen elkaar kent; en in één vakje kijken is snel | Hypothese |
| Breedte eerst vindt altijd de kortste route | Zegt dit bij slide 13 of bij opdracht 6b | Bij slide 13 zeggen dat elke kant even zwaar telt | Alleen als elke kant even zwaar telt; met gewichten heb je Dijkstra nodig (B1.9) | Hypothese |
| Een graaf is een boom | Zegt "geen kringen" of tekent een boom | Bij slide 5 de vraag van B2.3 stellen: is dit een boom? | Slide 5: Sam, Noor, Mees en Daan vormen een kring; in een boom (B2.3) kan dat niet | Hypothese |

## Materiaal

- Unplugged-alternatief: [Stadsgids en paardensprong](https://www.informaticaunplugged.nl/de-werkvormen/stadsgids-en-paardensprong/) van Informatica Unplugged (TU Delft en Radboud Universiteit, CC BY-NC-SA 4.0, ongeveer 20 minuten). Gebruik: twee puzzels blijken dezelfde graaf: een probleem als graaf modelleren, dient doel 1. Haal de PowerPoint en het werkblad van de site; ze staan bewust niet in deze map.
- Unplugged-alternatief: [Modderdorp](https://www.informaticaunplugged.nl/de-werkvormen/modderdorp/) van Informatica Unplugged (TU Delft en Radboud Universiteit, CC BY-NC-SA 4.0, ongeveer 20 minuten). Gebruik: goedkoopste wegennet (minimale opspannende boom); verdieping na grafen, hoort bij geen van de drie doelen. Haal de PowerPoint en het werkblad van de site; ze staan bewust niet in deze map.
- Deck: `slides.md` in deze map (`npm run les -- B2.4` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md). De figuren staan in `figuren/` (SVG); print het werkblad met de figuren erbij.
- Wisbordjes en stiften, briefjes voor het exit-ticket, naamstokjes voor de beurten.
- De animatie GeheimRonden (slide 13) dient doel 3: de klas ontdekt de rondes voordat de wachtrij erbij komt.
- Computers met Python voor opdracht 5 en 7, als huiswerk.
- Slide 7, 9, 13 en 14 hangen aan het kliknummer: ze reageren op de pijltjestoetsen en tonen bij teruggaan of overslaan van klikken hetzelfde beeld. Bedien ze in het venster dat de klas ziet.
- Python 3.11 of nieuwer. Op de slides staat geen foutmelding; `KeyError` komt alleen voor als antwoordoptie (zoals in D1.16).
- De term "breedte eerst" is de Nederlandse naam voor breadth-first search; in sommige schoolboeken heet het "breedte-eerst zoeken" of staat de afkorting BFS.

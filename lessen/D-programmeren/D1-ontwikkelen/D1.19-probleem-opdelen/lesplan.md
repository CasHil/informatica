# Lesplan D1.19: Een groot probleem opdelen

| | |
| --- | --- |
| **Code** | D1.19 |
| **Domein** | D Programmeren, subdomein D1 Ontwikkelen |
| **Eindtermen** | D1 (programmacomponenten ontwikkelen in een imperatieve taal, met abstractie en zo gestructureerd dat anderen ze kunnen begrijpen: een programma opbouwen uit functies), A1 (ontwerpen en ontwikkelen: een ontwerp maken, in stappen bouwen en testen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Fable 5.2; nagekeken: Claude Fable 5.2 |
| **Vorige les** | D1.18 Bestanden lezen en schrijven |
| **Volgende les** | D1.20 Leesbare code: namen, commentaar, opbouw |
| **Voorkennis** | functies definiëren en aanroepen (D1.10); parameters, argumenten, `return`, `print` tegenover `return` en `None` (D1.11); een functie krijgt zijn gegevens via parameters en geeft zijn uitkomst terug, die je bij de aanroep opvangt (D1.12); eisen, bouwen in fasen, een test heeft een invoer en een verwachte uitkomst (D1.9); `NameError` (D1.2). een lijst maken en `len()` (D1.13); met `for cijfer in cijfers:` door een lijst lopen, een totaal uitrekenen en tellen met een `if` in de lus (D1.14). Alleen in het voorbeeld op de slides en in de extra opdrachten: een lijst van dictionaries (D1.16, D1.17) en een tekst als rij tekens (D1.15) |

**Aansluiting op D1.13 tot en met D1.18.** Er komt in deze les geen nieuwe Python bij; alles wat de leerling typt, is in die lessen geoefend. De lus in `gemiddelde` en het tellen in `tel_onvoldoendes` (opdracht 2) zijn het recept van D1.14: één keer langs alle elementen, met een vakje dat vóór de lus klaarstaat. In D1.14 hebben de leerlingen het gemiddelde en de onvoldoendes al eens uitgerekend (vwo ook als functie `gemiddelde`, opdracht 5 van dat werkblad). Dat is de bedoeling: de code is bekend, zodat de aandacht naar de werkwijze gaat. Het voorbeeld op de slides en opdracht 6 gebruiken een lijst van dictionaries met `vraag["tekst"]`, zoals in D1.17; daar heet één dictionary in de lijst een kaart en loopt de lus met `for vraag in vragen:` over de lijst. Opdracht 4e en 4f (extra) gebruiken `len()` op een tekst en een lus over de tekens (D1.15). Het woord `in` voor "zit dit teken in deze tekst" stond in D1.15 alleen in een extra opdracht; daarom staat het in 4f als tip uitgeschreven. Bestanden (D1.18) komen niet voor.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. een probleem **opdelen** in drie of vier deeltaken, en een deeltaak die nog te groot is verder opdelen (analyseren). Je laat het zien door voor een nieuw probleem de deeltaken op te schrijven, elk met een werkwoord.
2. bij een deeltaak een functiekaart **maken**: de naam, wat erin gaat (parameters) en wat eruit komt (`return`) (toepassen). Je laat het zien door die drie dingen op te schrijven.
3. **uitleggen** waarom je van boven naar beneden bouwt: eerst het hoofdprogramma, dan voorlopige versies, dan één functie tegelijk afmaken en los testen (begrijpen). Je laat het zien door op te schrijven waarom een functie eerst een voorlopige versie krijgt.

De doelen komen op slide 6, nadat de klas de quiz zelf heeft opgedeeld. Het woord deeltaak valt pas daarna. Vanaf D1.22 bouwen de leerlingen vier lessen lang een eigen programma; daar hebben ze dit nodig.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over een uitkomst bewaren | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 5 | Vraagt "bouw een quiz", laat de boom groeien | Schrijft in tweetallen klussen op |
| 0:11 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:12 | Uitleg: functiekaart, controle 2 | 7 en 8 | Maakt van elke deeltaak een kaart | Zegt wat erin en eruit gaat |
| 0:16 | Voordoen: hoofdprogramma | 9 | Schrijft het hoofdprogramma, geeft voorlopige versies | Voorspelt wat er gebeurt |
| 0:21 | Controle 3 | 10 | Wisbordvraag | Schrijft een letter op |
| 0:23 | Voordoen: één functie | 11 | Maakt één functie af en test hem los | Zegt wat nog voorlopig is |
| 0:27 | Controle 4 | 12 | Wisbordvraag | Schrijft een letter op |
| 0:28 | Begeleide inoefening | 13 | Doet de eerste deeltaak voor, laat dan los | Werkblad opdracht 1 |
| 0:34 | Zelfstandig werken | 14 | Loopt rond, begint bij wie twijfelt | Werkblad, op de computer |
| 0:46 | Afsluiting | 15 en 16 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is 5 minuten (slide 9), met een voorspelling erin.

> **Loopt de les uit?** Sla op slide 11 klik 3 over (`stel_vraag` los testen). Is dat niet genoeg, dan wordt opdracht 2c huiswerk. Sla controle 5 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Welke regel bewaart wat `korting` teruggeeft? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (`nieuw = korting(20)`).
- A: roept de functie aan en gooit de uitkomst weg. Die fout kun je vandaag in elk hoofdprogramma verwachten.
- C: draait de toekenning om. Eerst rechts uitrekenen, dan links bewaren.
- D: vergeet de haakjes en het argument.

Brugzin: "Vandaag bouwen we een programma uit meerdere functies. Deze regel heb je dan steeds nodig."

Vraag daarna mondeling: "Wat deed je in S.2 voordat je het stappenplan voor de robot schreef?" Je splitste het probleem in stukken. "Vandaag doen we hetzelfde met een programma."

## Uitleg in kleine stappen

Er komt geen nieuwe Python bij: de nieuwe ideeën gaan over de werkwijze.

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Hak een groot probleem in stukken, tot elk stuk te doen is | Functies, code |
| 1 | 7 | Elke deeltaak wordt een functie met een kaart: naam, erin, eruit | De code van de functie |
| 2 | 9 | Eerst het hoofdprogramma; voorlopige versies laten het meteen draaien | `pass` |
| 3 | 11 | Eén functie tegelijk afmaken en los testen | `assert`, testprogramma's (D2) |

**Slides 3 tot 5, 8 minuten.** Zeg tot slide 5 niets over functies.

1. Slide 3: "Je moet een quiz maken die drie vragen stelt, de score telt en een oordeel geeft. Welke klussen moet het programma doen? Schrijf er hoogstens vier op, elk met een werkwoord." Eén wisbordje per tweetal, twee minuten. Schrijf op het bord wat je ziet.
2. Vraag: "Welke klus kun je bouwen zonder dat de rest af is? Welke klus is zelf nog groot?"
3. Slide 4, klik 1: jouw opdeling als boom. Vergelijk met het bord en zeg dat verschillen goed zijn. Klik 2: "Kun je deze klus in een paar regels bouwen?" Klik 3: de klus is verder opgedeeld.
4. Een leerling zegt in eigen woorden wat we deden. Dan slide 5: een groot probleem is een paar kleine problemen. Nu pas de woorden opdelen en deeltaak.

**Verbinding:** op slide 5 leg je de link met S.2 (de route van de robot splitsen) en D1.9 (bouwen in fasen). Op slide 9 wordt elke deeltaak uit de boom één regel in het hoofdprogramma.

## Voordoen (hardop denken)

Noem bij het hoofdprogramma de waarden hardop ("score is nu 0"). Kan een leerling niet zeggen wat erin en eruit gaat, ga dan terug naar de boom op slide 7 en lees bij één deeltaak de kaart voor.

**Slide 7, 3 minuten: van deeltaak naar functiekaart.**

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Elke deeltaak wordt een functie, met een werkwoord in de naam. 'Toon de uitslag' is twee keer `print`. Zo klein, dat laat ik in het hoofdprogramma." |
| 2 | "Bij elke functie vraag ik: wat heeft hij nodig, en wat levert hij op? Bij `stel_vraag` gaat er één vraag in, en komt er `True` of `False` uit." |

Geef dan de vuistregel: "Een deeltaak wordt een functie als hij één ding doet en je hem los kunt testen. Heb je 'en' nodig om te zeggen wat hij doet, deel hem dan verder op." Zeg erbij: "Een functie mag een andere functie gebruiken, net zoals hij `print` gebruikt."

**Slide 9, 5 minuten: eerst het hoofdprogramma.** Zeg vooraf: "Ik begin niet bij de moeilijkste functie. Ik begin bovenaan."

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Voor elke deeltaak uit de boom schrijf ik één regel. Uit 'stel alle vragen' komt de score; die bewaar ik. In 'bepaal het oordeel' gaan de score en het aantal vragen. Ik doe alsof de functies al bestaan." |
| 1 | Vraag eerst: "Wat gebeurt er als ik dit nu uitvoer?" Klik. "Een `NameError`: Python kent `speel_quiz` nog niet." |
| 2 | "Elke functie krijgt een voorlopige versie: de goede naam, de goede parameters, en iets van de goede soort terug. Uit `speel_quiz` komt een getal: 0. Uit `geef_oordeel` een tekst: 'nog niet af'. Het programma draait. Vanaf nu werkt het altijd." |

**Slide 11, 4 minuten: één functie tegelijk.**

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Ik begin met `geef_oordeel`, want die kan ik los testen. Drie van de drie moet 'Alles goed!' zijn, twee van de drie 'Voldoende', nul 'Nog even oefenen'. Klopt." |
| 2 | "Nu het hele programma weer. De score is nog 0, maar het oordeel is echt." |
| 3 | "Dan `stel_vraag`. Met het goede antwoord komt er `True` uit, met een fout antwoord `False`." |
| 4 | Vraag eerst: "Wat is er nog voorlopig?" Klik. "`speel_quiz` telt de punten met `stel_vraag`. Nu is alles echt: twee goed, één fout, 'Voldoende'." |

Slotzin: "Gaat er iets mis, dan zoek je in de functie die je het laatst hebt veranderd."

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 5 | Is "maak een variabele score" een goede deeltaak, ja of nee? | Nee | 1 | Zet "maak een variabele score" naast "bepaal het oordeel": een deeltaak is een klus, geen regel code |
| 2 | 8 | Wat gaat er in `geef_oordeel`? | A (de score en het aantal vragen) | 2 | Lees samen de kaart op slide 7 |
| 3 | 10 | Welke voorlopige versie van `geef_oordeel` klopt? | A (`return "nog niet af"`) | 3 | Typ versie B in en voer uit: de klas ziet `None` |
| 4 | 12 | Het geraamte draait. Wat doe je nu? | B (één functie afmaken en los testen) | 3 | Slide 11, klik 1 en 2 opnieuw |
| 5 | 13 | Werkblad 1: de drie deeltaken, en de regel die `gemiddelde` aanroept | drie deeltaken met een werkwoord; `gem = gemiddelde(cijfers)` | 1, 2 en 3 | Doe 1c samen op het bord |

Wat een fout antwoord betekent:

- Moment 1, Ja: de leerling denkt dat een deeltaak één regel code is in plaats van een herkenbare klus.
- Moment 2, B (de lijst met vragen): geeft de functie meer dan hij nodig heeft. C: haalt `geef_oordeel` en `stel_vraag` door elkaar. D (niets): denkt dat de functie zelf bij `score` kan; gegevens gaan erin via de parameters.
- Moment 3, B: `print` en `return` door elkaar; de functie geeft `None` terug. C: een kale `return` geeft ook `None`. D: na `def` moet een ingesprongen blok komen.
- Moment 4, A: bouwt weer alles in één keer, en weet bij een fout niet waar die zit. C: zonder voorlopige versies komt de `NameError` terug.
- Moment 5, "maak het rapport" is het hele probleem, geen deeltaak. "Reken uit en print" zijn twee dingen: laat de leerling het woord "en" aanwijzen. `gemiddelde(cijfers)` zonder toekenning gooit de uitkomst weg.

**Slide 13, 6 minuten: werkblad opdracht 1.**

- 1a: vul de eerste deeltaak ("reken het gemiddelde uit") in op het bord; de klas zegt voor. De andere twee in tweetallen.
- 1b: `gemiddelde` samen, de andere twee in tweetallen. De een schrijft en zegt wat hij doet, de ander let op fouten. Help met een vraag ("Wat heeft deze functie nodig, en wat geeft hij terug?"), niet met het antwoord.
- 1c alleen. Daarna moment 5 op het wisbordje.

## Zelfstandig werken

**Slide 14, 12 minuten.** Begin pas als moment 5 goed ging. Anders doe je 1c samen op het bord, beginnen de leerlingen met jouw hoofdprogramma aan opdracht 2a en wordt 2c huiswerk.

De slide zegt het al: havo maakt opdracht 2, vwo opdracht 2 en dan 4. De eerste twee minuten werkt iedereen alleen. Wie klaar is, maakt opdracht 6.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 1 | vastzetting | Het cijferrapport opdelen (op papier) | samen | samen |
| 2 | vastzetting | Het rapport bouwen: geraamte, dan één functie tegelijk | in de les | in de les |
| 3 | verdieping | `is_over` toevoegen en testen | huiswerk | huiswerk |
| 4a tot 4d | verdieping | Een wachtwoordtest opdelen (op papier) | extra | in de les |
| 4e en 4f | synthese | De wachtwoordtest bouwen | extra | extra |
| 5 | verdieping | Wat maakt een deeltaak goed? | overslaan | huiswerk |
| 6 | synthese | De quiz uit de les bouwen | extra | extra |

Huiswerk havo is ongeveer 20 minuten, vwo ongeveer 30 minuten. Laat leerlingen hun programma's testen met de testwaarden van het werkblad. Wie bij moment 5 fout had, maakt eerst met jou opdracht 2a.

Vraag tijdens het rondlopen "Wanneer heb je voor het laatst uitgevoerd?" en "Hoe controleer je dat?" (opdracht 2), of "Wat is je volgende stap?" (opdracht 4). Let op:

- Wie alles typt en pas aan het eind uitvoert.
- Wie de losse test in 2b overslaat: de test is de opdracht.
- Wie in `gemiddelde` `print` zet in plaats van `return`: het hoofdprogramma print dan `None`.

## Afsluiting (exit-ticket)

**Slide 15, 4 minuten.** Op de slide staat het probleem: een programma telt een boodschappenlijst op en zegt of je genoeg geld hebt. Vier vragen op een briefje met naam:

1. Deel het op in drie deeltaken. (doel 1)
2. Kies één deeltaak: naam van de functie, erin, eruit? (doel 2)
3. Waarom geef je functies eerst een voorlopige versie? (doel 3)
4. Wat snap je nog niet?

Na de les: vraag 1 goed … %. Vraag 2: erin en eruit goed … %, `print` bij eruit … %. Vraag 3 goed … %. Heeft minder dan 80% vraag 2 goed, let dan bij de ophaalvraag van D1.20 extra op die leerlingen; die vraag gaat over de functiekaart.

**Slide 16.** Vooruitblik: je programma is netjes opgedeeld. Maar snapt iemand anders wat erin staat?

## Differentiatie havo/vwo

- **Havo:** een opdeling in één laag die samen is gemaakt, daarna zelf bouwen en testen in de vaste volgorde (opdracht 2 en 3).
- **Vwo:** bouwt hetzelfde sneller en deelt daarna zelf een probleem op in twee lagen (opdracht 4). Thuis beoordeelt vwo opdelingen en tests (opdracht 5).
- **Sneller klaar:** opdracht 6, de quiz met eigen vragen.
- **Meer steun nodig:** leg bij opdracht 2 de kaarten van 1b naast het toetsenbord en laat bij elke functie hardop zeggen wat erin gaat en wat eruit komt. Wie vastloopt op de lus in `gemiddelde`, krijgt de eerste twee regels.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Deeltaak | deeltaak | Een stuk van het probleem dat één ding doet en met een werkwoord begint | "Bepaal het oordeel" | "Maak een variabele score" |
| Functiekaart | functiekaart | De naam, wat erin gaat en wat eruit komt, vóór je code typt | `stel_vraag`: een vraag erin, `True` of `False` eruit | De code van de functie |
| Voorlopige versie | voorlopige versie | Een functie met de goede naam en parameters die iets van de goede soort teruggeeft | `return "nog niet af"` | Een functie die `print` gebruikt |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Je typt door tot het af is | Voert pas aan het eind uit | Laat op slide 9 zien dat het geraamte meteen draait | "Wanneer heb je voor het laatst uitgevoerd?" | hypothese |
| Een deeltaak is een regel code | Moment 1; "Maak een variabele score" | Laat elke deeltaak met een werkwoord beginnen | "Welke klus hoort hierbij?" | hypothese |
| Er is één goede opdeling | Gumt de eigen boom uit | Zeg op slide 4 dat verschillen goed zijn | Elke deeltaak doet één ding: dat is de eis | hypothese |
| Een voorlopige versie mag alles zijn | Moment 3, B of C; `None` op het scherm | Lees eerst de kaart: wat komt eruit? | De kaart bepaalt wat de voorlopige versie teruggeeft | hypothese |
| Je test een functie met het hele programma | Slaat de losse test over | Noem op slide 11 eerst de verwachte uitkomst | Slide 11, klik 1 | hypothese |
| De uitkomst van een functie is vanzelf beschikbaar | `gemiddelde(cijfers)` zonder toekenning | De ophaalvraag op slide 2 | Terug naar slide 2 | hypothese |
| Alles moet een functie worden | Een functie voor één `print` | Noem de vuistregel op slide 7 | Eén of twee regels mogen in het hoofdprogramma | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften (bij het ontdekken één per tweetal), naamstokjes, briefjes voor het exit-ticket.
- Computers met Python (bijvoorbeeld Thonny) voor opdracht 2, 3 en 6. Opdracht 1, 4a tot 4d en 5 zijn op papier.
- De `NameError` op slide 9 is in elke versie van Python 3 gelijk. De `IndentationError` bij controle 3 (D) heet vanaf 3.11 `expected an indented block after function definition on line 1`, in oudere versies `expected an indented block`.
- Op slide 9 en 11 staat `vragen = [...]`. De volledige lijst staat op het werkblad bij opdracht 6.

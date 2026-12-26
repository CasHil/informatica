# Lesplan G1.4: Rugzak, rooster en kleuren: meer moeilijke problemen

Tien kilo mag erin: neem je de tent mee, of liever drie kleine dingen? Tweetallen pakken een rugzak in voor zo veel mogelijk punten. Maar hoe weet je zeker dat het niet beter kan? De leerlingen merken dat nakijken heel snel gaat en zoeken juist niet. Dezelfde moeilijkheid vinden ze terug bij het kleuren van een graaf, en daarmee bij het maken van een rooster.

| | |
| --- | --- |
| **Code** | G1.4 |
| **Domein** | G Algoritmiek, berekenbaarheid en logica (keuzethema), subdomein G1 Complexiteit |
| **Eindtermen** | G1 (complexiteit van algoritmen: havo klassieke moeilijke problemen herkennen, vwo het verschil tussen exponentiële en polynomiale complexiteit uitleggen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | G1.3 Het handelsreizigersprobleem: de kortste rondreis |
| **Volgende les** | G1.5 Heuristieken: snel een oplossing die goed genoeg is |
| **Voorkennis** | 2ⁿ en "één erbij is twee keer zoveel" (G1.1); stappen tellen en lineair (B1.7); knopen en kanten van een graaf (B1.9); lijsten en `for` met index (D1.13, D1.14); een functie met `return` (D1.10, D1.11). Voor het huiswerk: `time.perf_counter()` (D1.21, B1.7) |

**Nieuwe woorden.** **Kandidaat**: een mogelijke oplossing, goed of niet (een rugzak, een kleuring, een rooster). **Nakijken**: van één kandidaat bepalen of hij mag en wat hij waard is. **Rugzakprobleem** en **kleurprobleem** (twee knopen met een kant ertussen krijgen een andere kleur). Het thema gebruikt "kandidaat" steeds in deze betekenis.

Niet in deze les: P en NP (G1.6, vwo), een bewijs dat een probleem moeilijk is, slimme methoden die kandidaten overslaan en heuristieken (G1.5). Het handelsreizigersprobleem uit G1.3 noem je op slide 15 als "ook zo'n probleem".

## Leerdoelen

Aan het eind van de les kan de leerling:

1. voor een rugzak of een kleuring **nakijken** of hij mag, de waarde bepalen en zeggen hoeveel stappen dat kost (toepassen). Je laat het zien door het antwoord en het aantal stappen op te schrijven.
2. **uitrekenen** hoeveel kandidaten een rugzak (2ⁿ) of een kleuring met drie kleuren (3ⁿ) heeft (toepassen). Je laat het zien door dat getal op te schrijven.
3. een situatie **indelen** als rugzakprobleem, kleurprobleem of geen van beide (begrijpen). Je laat het zien door R, K of G te schrijven met één zin waarom.

De doelen komen pas op slide 6: de klas merkt eerst zelf dat je alle rugzakken moet proberen, en hoeveel dat er zijn.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over 2ⁿ | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 5 | Rugzakpuzzel, de demo, erin of eruit | Kiest voorwerpen, voorspelt |
| 0:12 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:13 | Voordoen: nakijken | 7 | De functie `controleer` | Zegt mee |
| 0:16 | Controle 1 en 2 | 8 en 9 | Twee wisbordvragen | Schrijft op |
| 0:18 | Voordoen: kleuren | 10 | Figuur 1 kleuren, één klik per knoop | Probeert eerst op papier, zegt mee |
| 0:23 | Controle 3 | 11 | Klopt deze kleuring? | Schrijft op |
| 0:24 | Uitleg: kleuringen en roosters | 12 tot 15 | 3ⁿ, het rooster als kleurprobleem, wisbordvraag | Voorspelt, schrijft op |
| 0:31 | Begeleide inoefening | 16 | Drie situaties: R, K of G | Schrijft een letter op |
| 0:34 | Zelfstandig werken | 17 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:45 | Afsluiting | 18 en 19 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen van het kleuren op slide 10: 5 minuten, en de klas zegt bij elke knoop mee.

> **Loopt de les uit?** Sla slide 12 over en zeg: "Bij drie kleuren is het keer drie per knoop." Opdracht 4b doet dan het werk. Het zelfstandig werken wordt 8 minuten: havo opdracht 2, 3 en 4b, vwo opdracht 3a tot en met 3d en 4b. Sla controle 1 tot en met 6 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** "Een algoritme doet 2ⁿ stappen. Er komt één element bij. Wat gebeurt er met het aantal stappen?" Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: C (twee keer zoveel).
- A (één stap erbij): de leerling denkt lineair.
- B (n stappen erbij): de leerling denkt aan kwadratisch.
- D: de leerling ziet een macht en denkt "constant".

Ging het mis, reken dan 2, 4, 8, 16 op het bord. Vraag daarna: "Welk probleem uit de vorige les had zoveel mogelijkheden?" De rondreizen van de handelsreiziger.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | De beste rugzak vind je alleen door er 2ⁿ te proberen | Namen voor het probleem |
| 1 | 7 | Eén kandidaat nakijken kost n stappen | Een slimmere aanpak |
| 2 | 10 en 12 | Kleuren: ook veel kandidaten (3ⁿ), ook snel na te kijken | Het minste aantal kleuren bewijzen |
| 3 | 13 | Een rooster is een kleurprobleem | Planningsalgoritmen |
| 4 | 15 | Veel kandidaten, elk snel na te kijken | P en NP |

**Slides 3 tot 5, 9 minuten.** Zeg tot slide 5 niets over 2ⁿ; de klas kent het uit G1.1 en zegt het zelf.

1. Slide 3, 3 minuten, in tweetallen: "De rugzak mag 10 kilo wegen. Kies zoveel mogelijk punten." Zeg niets over een aanpak. Schrijf de hoogste score op het bord.
2. Slide 4, 4 minuten: klik de rugzak met de hoogste score na. Vraag: "Hoe weet je zeker dat er niets beters is?" Klik dan op **Toon de beste**: 30 punten, zonder de tent. Vraag: "Hoeveel rugzakken zijn er eigenlijk?"
3. Slide 5, 2 minuten: elk voorwerp erin of eruit. Laat per klik voorspellen: 2, 4, 8, 256, ruim een miljoen.

**Slides 12 tot 15, 7 minuten.**

1. Slide 12: laat per klik voorspellen. Vraag: "Waarom keer drie?" Laat de klas daarna op het wisbordje toepassen op een nieuw geval: "Vier knopen met drie kleuren: hoeveel kleuringen zijn dat?" (81, want 3⁴ = 81.)
2. Slide 13: laat eerst gokken hoeveel tijdsloten nodig zijn. Zeg dan: "Een toets is een knoop, een leerling met twee toetsen is een kant, een tijdslot is een kleur."
3. Slide 14: controle 5.
4. Slide 15: "Veel kandidaten, en elke kandidaat is snel na te kijken. Dat hebben rugzak, kleuren en de handelsreiziger gemeen."

## Voordoen (hardop denken)

**Slide 7, 3 minuten: nakijken.** Eén klik per denkstap. De lijsten `gewichten` en `waarden` zijn de kolommen van slide 3.

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Een rugzak is een lijst van nullen en enen. Een 1 betekent: dit voorwerp neem ik mee." |
| 1 | "Ik loop één keer langs alle voorwerpen. Neem ik het mee? Dan tel ik de kilo's en de punten erbij. Acht voorwerpen, acht stappen." |
| 2 | "Dan één vraag: is het te zwaar? Ja: min 1. Nee: de punten." |

Zeg de waarden van `gewicht` en `waarde` na elk voorwerp hardop. Zeg daarna: "Nakijken is snel, ook bij 1000 voorwerpen. De beste vinden is het probleem." Stel meteen moment 1 op het wisbordje: "Is '30 punten' een kandidaat van het rugzakprobleem, ja of nee?" (Nee: de keuze van voorwerpen is de kandidaat, 30 is de waarde.)

**Slide 10, 5 minuten: kleuren.** Laat de klas eerst twee minuten werkblad opdracht 1a doen in tweetallen. Stel bij elke knoop dezelfde twee vragen: "Welke buren hebben al een kleur? Welke kleur is nog over?"

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Ik begin bij D: vier buren, de lastigste knoop. D krijgt 1." |
| 2 | "A is buur van D, dus geen 1. A krijgt 2." |
| 3 tot 6 | "B ligt naast D en A: alleen 3 is over." Zo verder voor E, F en G. |
| 7 | "C ligt alleen naast A. Kleur 1 of 3 mag; ik kies 1." |
| 8 | "H ligt naast A en C. Alleen 3. Klaar: nul botsingen." |

Vraag daarna opdracht 1b: "Kan het met twee kleuren?" Nee: A, B en D zijn elkaars buur. Opdracht 1c (figuur 2) hoort bij controle 4 op slide 11.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Is "30 punten" een kandidaat van het rugzakprobleem, ja of nee? | Nee | 1 | Wijs op `keuze`: de lijst voorwerpen is de kandidaat, 30 is de waarde |
| 2 | 8 | Past tent, eten, waterfles, regenjas, boek in 10 kg? | B (nee, 12 kg) | 1 | Tel samen voorwerp voor voorwerp |
| 3 | 9 | Twintig voorwerpen: hoeveel rugzakken? | D (ongeveer een miljoen) | 2 | Slide 5: elk voorwerp verdubbelt |
| 4 | 11 | Klopt deze kleuring? | C (één botsing, A en H) | 1 | Kijk elke kant na: 12 kanten, 12 stappen |
| 5 | 14 | 15 klussen in 4 tijdvakken: welk probleem? | B (kleuren) | 3 | Slide 13: wat zijn de knopen en de kanten? |
| 6 | 16 | R, K of G bij drie situaties | R, G, K | 3 | Doe werkblad opdracht 2a samen |

Wat een fout antwoord betekent:

- Moment 1, Ja: de leerling verwart een kandidaat (de gekozen voorwerpen) met de uitkomst of waarde ervan.
- Moment 2, A, C of D: een rekenfout of een vergeten voorwerp.
- Moment 3, A: 2 · 20. B: 20 · 20. C: 2³⁰ onthouden.
- Moment 4, D ("dat zie je pas na alles proberen"): de leerling denkt dat nakijken even moeilijk is als vinden. Dat is de kern van de les.
- Moment 5, A: ziet "verdelen" en denkt aan een rugzak. Vraag: "Is er een gewicht of een waarde?"
- Moment 6, situatie 2 niet G: verwart "veel gegevens" met moeilijk. Vraag: "Hoe zoek je in een gesorteerde lijst?"

**Slide 16, 3 minuten.** Doe situatie 1 voor ("een maximum en een waarde: rugzak"). Doe situatie 2 samen op het wisbordje, met hulp als vraag ("Is er een maximumgewicht, of botsen er dingen? Of kennen we al een snelle manier?"). Situatie 3 doet iedereen alleen op het wisbordje.

## Zelfstandig werken

**Slide 17, 11 minuten.** Begin pas als moment 4, 5 en 6 goed gingen. Een rekenmachine mag.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 1 | Knopen kleuren | samen in de les | samen in de les |
| 2 | Rugzak, kleuren of geen van beide | in de les | alleen als moment 6 tegenviel |
| 3a tot en met 3d | Een rugzak nakijken | in de les | in de les |
| 3e en 3f | Een rooster nakijken | in de les | niet |
| 4a tot en met 4d | Aantal kandidaten en tijd | in de les | in de les |
| 4e | 25 knopen in minuten | klaar of huiswerk | klaar of huiswerk |
| 5 | Waarom 2ⁿ, en helpt een vaste factor? | extra | in de les |
| 6 | Python: de tijd meten | huiswerk | huiswerk |

Opdracht 6 heeft een computer nodig, ongeveer 15 minuten. Wie bij moment 4, 5 of 6 twijfelde, maakt eerst opdracht 2a met jou. Vraag tijdens het rondlopen "Wat is je volgende stap?" of "Hoe controleer je dat?".

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur:

1. Rugzak van hoogstens 10 kg: slaapzak, kookset, eten, boek. Past hij? Hoeveel punten? (doel 1; past, 23 punten)
2. Je kleurt 10 knopen met 3 kleuren. Hoeveel kleuringen zijn er? (doel 2; 59 049)
3. Zes kinderen, drie teams, kinderen die ruzie hebben niet samen. Welk probleem is dit? (doel 3; kleuren)

Na de les: vraag 1 goed … %, vraag 2: 59 049 … %, 30 … %, 100 … %, vraag 3 goed … %. Is minder dan 80% goed bij vraag 2, begin G1.5 dan met een extra opgave over 3ⁿ.

**Slide 19, 1 minuut.** Vooruitblik: "Alles proberen kan niet. Toch maken programma's roosters en routes. Hoe?" Dat is G1.5.

## Differentiatie havo/vwo

- **Havo:** kandidaten nakijken en tellen, 2ⁿ en 3ⁿ, het type herkennen (opdracht 2 tot en met 4).
- **Vwo:** daarnaast waarom het 2ⁿ is, en dat een vaste factor niet helpt tegen exponentiële groei (opdracht 5). Vraagt iemand of "moeilijk" ooit bewezen is: dat is P tegenover NP, in G1.6.
- **Sneller klaar:** opdracht 4e, havo daarna opdracht 5.
- **Meer steun nodig:** eerst opdracht 2, dan 3a en 3b. Bij kleuren: de knopen met de meeste buren eerst.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Een mogelijke oplossing | kandidaat | Een rugzak, kleuring of rooster, goed of niet | Rugzak [0, 1, 0, 1, 1, 1, 1, 0] | Het getal 30 (de waarde) |
| Een kandidaat controleren | nakijken | Bepalen of één kandidaat mag en wat hij waard is | Eén keer langs alle voorwerpen | Alle kandidaten proberen |
| Kleuren | kleurprobleem | Knopen met een kant ertussen krijgen een andere kleur | Toetsen in tijdsloten zetten | Een rugzak vullen |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Veel gegevens betekent een moeilijk probleem (hoe groter het probleem, hoe moeilijker) | Moment 6 | Slide 16 heeft ook een zoekvraag | "Moet je alle kandidaten proberen?" | [Gal-Ezer en Trakhtenbrot (2016)](https://doi.org/10.1080/08993408.2016.1171470), samenvatting (de regel 'hoe groter het probleem, hoe moeilijker') |
| Het duurste voorwerp hoort in de beste rugzak (de gulzige keuze is de beste) | Pakt de tent (slide 3) | Zeg op slide 3 niets over een aanpak | Slide 4: de tent zit er niet in | [Ginat (2003)](https://doi.org/10.1145/611892.611920), samenvatting (studenten grijpen herhaaldelijk naar intuïtieve maar onjuiste gulzige oplossingen) |
| Alles proberen is n · n of 2 · n | Moment 3, A of B | Laat slide 5 eerst voorspellen | Elk voorwerp verdubbelt | [Wagenaar en Sagaria (1975)](https://doi.org/10.3758/BF03204114), samenvatting (exponentiële groei wordt sterk onderschat) |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md) met [figuur 1](figuur-1.svg) en [figuur 2](figuur-2.svg) (één per leerling).
- Wisbordjes en stiften, briefjes voor het exit-ticket, rekenmachines.
- [`rugzak.py`](rugzak.py) voor opdracht 6, klaargezet in de digitale leeromgeving. Het draait in een paar seconden in elke Python 3-omgeving.
- Slide 4 is interactief: bedien hem in het venster dat de klas ziet, niet in de presentatorweergave.
- Een rugzak met kleine gewichten is met een slimmere methode (dynamisch programmeren) wel snel op te lossen; het algemene probleem blijft moeilijk. Noem dit alleen als een leerling ernaar vraagt.

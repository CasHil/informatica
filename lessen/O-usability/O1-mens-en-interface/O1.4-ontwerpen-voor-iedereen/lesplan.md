# Lesplan O1.4: Ontwerpen voor iedereen

| | |
| --- | --- |
| **Code** | O1.4 |
| **Domein** | O Usability, subdomein O1 Gebruikersinterfaces |
| **Eindtermen** | O1 (de werking van gebruikersinterfaces beschrijven en verklaren met cognitieve en biologische modellen), F1 (vuistregels van goed ontwerp toepassen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | O1.3 Mikken en kiezen: de wetten van Fitts en Hick |
| **Volgende les** | O2.1 Een gebruikerstest opzetten |
| **Voorkennis** | de tien vuistregels, vooral regel 6 en 9 (F1.2); een kleur als drie getallen rood, groen en blauw (C4.5); een functie met `return` (D1.10 en D1.11, alleen voor opdracht 4) |

Overdracht uit de vorige lessen (gelezen in de lesplannen van O1.1 tot en met O1.3):

- **O1.1:** de woorden *model*, *biologisch model* en *cognitief model*, en dat het oog licht opvangt in het netvlies (het scherpe plekje, de fovea). Kegeltjes en staafjes zijn in O1.1 bewust niet behandeld: ze zijn hier nieuw (stap 1, slide 6). Alleen vwo-leerlingen zagen in O1.1 opdracht 5c al dat geel voor sommige kijkers niet van grijs te onderscheiden is; vandaag wordt dat het hoofdonderwerp.
- **O1.2:** het werkgeheugen is klein (ongeveer vier brokken). Dat komt één keer terug bij de rij "denken" op slide 10: bij haast is het nog kleiner.
- **O1.3:** een groter doel is makkelijker te raken (de wet van Fitts). Dat komt terug bij het voordoen (slide 13) en op slide 11. O1.3 meet in mm; hier staat de grens van 24 px in CSS-pixels, een pixel is ongeveer een kwart mm. O1.3 sloot af met "O1.4 gaat over de gebruiker die niet de gemiddelde is"; de ophaalvraag in deze les gaat over F1.2, niet over O1.3.
- **O1.3 belooft** (exit-ticket): is vraag 3 over Hick slecht gegaan, begin dan deze les met één voorbeeld van Hick (een menu van 8 naar 16 opties: er komt een vast stukje bij) en neem die minuut van de ophaalvraag (slide 2) af; de rest van de tijden blijft gelijk.

Is een van deze lessen niet gegeven, dan kost dat één zin extra op de genoemde slide. O1.5 (vwo, mentale modellen) komt in deze les niet voor.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. met het model van drie soorten kegeltjes in het netvlies **uitleggen** waarom iemand rood en groen kan verwarren, en zeggen wat een ontwerper naast kleur toevoegt (begrijpen). Je laat het zien door dat in twee zinnen op te schrijven, met het woord kegeltjes;
2. de contrastverhouding van tekst en achtergrond **beoordelen** tegen de grens van 4,5 : 1 (vwo: de verhouding uitrekenen met de formule van WCAG) (evalueren). Je laat het zien door bij een verhouding op te schrijven of die gewone tekst en grote tekst haalt;
3. bij een beperking op het gebied van zien, horen, bewegen of denken een aanpassing **noemen** en uitleggen waarom die ook anderen helpt (begrijpen). Je laat het zien door bij een geval de groep, de aanpassing en een tweede groep gebruikers op te schrijven.

Waarom dit ertoe doet: wat voor jou vanzelf werkt, werkt niet voor iedereen. Rond 1 op de 12 mannen heeft een vorm van kleurenblindheid, en iedereen heeft weleens fel zonlicht op het scherm, een arm in het gips of haast. Wie dit weet, ontwerpt van het begin af beter. Dit is het biologische model (de kegeltjes) en het cognitieve model (werkgeheugen en haast) uit eindterm O1, toegepast op een ontwerp.

De doelen komen op slide 5, na de ontdekking. Dat is een bewuste keuze: de leerlingen merken eerst zelf dat informatie verdwijnt en geven er eigen woorden aan, voordat ik zeg wat ze ermee gaan kunnen. De slide toont per doel het werkwoord en het criterium.

Vaste woorden in deze les: **kegeltjes** (cellen in het netvlies die kleur meten: L, M en S), **kleurenblind** (een of meer soorten kegeltjes werken anders of niet), **contrast** (het verschil in helderheid tussen tekst en achtergrond), **contrastverhouding** (dat verschil als getal, zoals 4,5 : 1), **aanpassing** (iets in het ontwerp dat een beperking opvangt) en **de vier groepen**: zien, horen, bewegen, denken. De woorden "toegankelijkheid" en "WCAG" noem ik één keer, bij slide 8.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over het rode randje, wisbordjes | Schrijft een letter, steekt op |
| 0:03 | Ontdekken: het bord | 3 | Vier keer hetzelfde bord, steeds anders bekeken | Telt de vertraagde treinen per klik, steekt het getal op |
| 0:08 | Ontdekken: de naam | 4 | Een leerling zegt het idee, daarna de zin op de slide | Zegt het in eigen woorden |
| 0:09 | Leerdoelen | 5 | Benoemt de drie doelen en het waarom | Luistert |
| 0:10 | Uitleg stap 1 | 6 | Kegeltjes: drie klikken | Voorspelt, luistert |
| 0:13 | Controle van begrip 1 | 7 | Wisbordvraag over wat helpt | Schrijft, steekt op |
| 0:14 | Uitleg stap 2 | 8 | Vier teksten, de verhouding en de grens | Schrijft eerst op wat goed leesbaar is |
| 0:18 | Controle van begrip 2 | 9 | Wisbordvraag over de grens | Schrijft, steekt op |
| 0:19 | Uitleg stap 3 | 10, 11 | De vier groepen en hun aanpassing | Voorspelt per rij, noemt voorbeelden |
| 0:23 | Controle van begrip 3 | 12 | Wisbordvraag over ondertitels | Schrijft, steekt op |
| 0:24 | Voordoen | 13 | Drie vragen voor een scherm, hardop denken | Zegt de volgende vraag mee |
| 0:28 | Begeleide inoefening, controle 4 | 14 | Wisbordvraag over een grijze tekst | Schrijft, steekt op |
| 0:30 | Begeleide inoefening, controle 5 | 15 | Drie gevallen, groep en aanpassing | Schrijft op het wisbordje (werkblad 1) |
| 0:33 | Zelfstandig werken | 16 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:45 | Afsluiting | 17, 18 | Exit-ticket, vooruitblik | Vult briefje in |

Samen: 3 + 5 + 1 + 1 + 3 + 1 + 4 + 1 + 4 (slide 10 en 11) + 1 + 4 + 2 + 3 + 12 + 4 + 1 = 50 minuten.

Loopt de les uit: sla de kolom "Nu even" van slide 10 over (de klas noemt zelf voorbeelden, dat scheelt 1 minuut), doe slide 15 als één geval klassikaal in plaats van drie (scheelt 2 minuten) en kort het zelfstandig werken in tot 9 minuten; opdracht 3 wordt dan voor de helft huiswerk. Sla controle 1, 3 en het exit-ticket niet over: ze toetsen doel 1 en 3.

Het langste stuk uitleg achter elkaar is stap 3 (slide 10 en 11): 4 minuten, met voorspellen per rij. Het voordoen op slide 13 duurt ook 4 minuten, met een vraag per klik.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit F1.2: een formulier toont een fout alleen met een rood randje. Welke vuistregel wordt het meest overtreden? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op. De vuistregelkaart mag erbij.

- Goed antwoord: C (regel 9, help bij fouten): er staat niet wat er mis is en wat je kunt doen.
- Wie A kiest (regel 1, laat zien wat er gebeurt), ziet dat het scherm iets laat zien, maar vergeet dat er geen uitleg bij staat.
- Wie B of D kiest, kent de kaart nog niet goed. Pak hem erbij.
- Vervolgvraag, mondeling, nog zonder antwoord: "Wie ziet dat rode randje niet?" Ik laat de vraag hangen. Op slide 3 komt hij terug.

Tweede vraag, mondeling, uit C4.5 (eerdere unit): "Een kleur op een scherm is een mengsel van drie getallen. Welke drie?" Goed: rood, groen en blauw (elk van 0 tot 255). Ik kies de leerling met een naamstokje, wacht minstens drie seconden en laat een tweede leerling het herhalen. Dat heb ik straks nodig bij de kegeltjes en bij het contrast.

Brug naar de ontdekking: "Een rood randje werkt alleen als je rood ziet. Dat testen we."

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4 | Informatie die alleen in kleur staat, verdwijnt voor sommige kijkers (zelf ontdekt) | Nog geen kegeltjes, geen getallen |
| 1 | 6 | Je ziet kleur doordat drie soorten kegeltjes samen een verschil meten; valt een soort weg, dan verdwijnt dat verschil | Andere vormen van kleurenblindheid, de verwerking in de hersenen |
| 2 | 8 | Contrast is een getal, de grens voor gewone tekst is 4,5 : 1 | De formule (vwo, werkblad), contrast van knoppen en pictogrammen |
| 3 | 10, 11 | Een beperking hoort bij een moment, niet alleen bij een persoon; voor elke groep is er een aanpassing | Een volledige lijst van aanpassingen, aandoeningen met namen |

**Verbinding:** op slide 6 koppel ik de drie soorten kegeltjes aan de drie kanalen rood, groen en blauw van een scherm uit C4.5 (van weergave naar weergave), en op slide 4 het rode randje van slide 2 aan wat de klas net zag (van de vorige vraag naar de ontdekking).

**Ontdekken (slide 3 en 4, 6 minuten).**

1. Slide 3, klik 0: het vertrekbord. De statuskolom heeft alleen gekleurde stippen. "Hoeveel treinen zijn vertraagd?" Iedereen schrijft het getal op het wisbordje en steekt op. Antwoord: 3 (Zwolle, Den Haag, Leiden).
2. Klik 1: dezelfde pagina, bekeken zonder werkende M-kegeltjes (een benadering). Opnieuw schrijven. Het wordt een gok of "ik zie geen verschil".
3. Klik 2: grijstinten. Opnieuw. Ik vraag: "Wanneer zie je zo? Een zwart-wit print, een oud scherm, fel zonlicht."
4. Klik 3: een verbeterd bord met tekst en vorm bij de kleur, nog steeds in grijstinten. Nu kan iedereen tellen.
5. Slide 4: een leerling zegt de regel in eigen woorden. Daarna de zin: "Zeg nooit alleen met kleur wat iets betekent."

De klas let op wat er tussen klik 0 en klik 1 verandert; een leerling (naamstokje) verklaart waarom het bord ineens een gok is. Ik zeg tot slide 4 niets over kleurenblindheid. Vragen die helpen: "Wat verandert er tussen klik 0 en klik 1?" "Wat staat er op het bord behalve kleur?"

## Voordoen (hardop denken)

**Slide 13, 4 minuten.** Een bestelscherm voor een treinkaartje. Drie vragen, steeds in dezelfde vorm, zodat de leerlingen het patroon horen. De klas zegt vanaf klik 2 de vraag mee.

| Klik | Wat ik zeg |
| --- | --- |
| Voor klik 1 | "Ik kijk eerst naar het hele scherm. Ik zie een naamveld, een datumveld met een rood randje en een knop." |
| 1 | "Vraag 1: wat als de kleur wegvalt? Het rode randje is dan grijs. En er staat niets bij dat zegt dat de datum fout is. Dus kleur is de enige boodschapper. Dat is slide 4 van vandaag." |
| 2 | "Vraag 2: is de tekst donker genoeg? Naam en Reisdatum zijn lichtgrijs, ongeveer 2,3 tegen 1. De grens is 4,5. Dat haalt het niet." |
| 3 | "Vraag 3: kan ik alles goed raken? De knop Koop is 12 pixels hoog. De grens is 24. Met een trillende hand, of in een rijdende trein, mis je hem. Fitts uit vorige les: klein is moeilijk." |
| 4 | "Verbeterd: een tekst bij de fout, met een driehoek. Donkere labels, 7 tegen 1. Een grote knop. En wie hier iets aan heeft: iedereen die in de zon zit of met één hand tikt." |

Bij elke klik stel ik daarna de vraag: "Wie heeft hier last van, en wanneer nog meer?"

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Na een mondelinge vraag wacht ik minstens drie seconden en geef ik de beurt willekeurig (naamstokjes); "zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Wat helpt iemand die rood en groen verwart? | B (tekst of vorm erbij) | 1 | Slide 3, klik 3 nog eens laten zien; vraag: "wat staat er nu bij de kleur?" |
| 2 | 9 | Welke tekst haalt de grens niet? | A (4,48 : 1) | 2 | De grens nog eens op het scherm; vergelijk 4,48 en 4,5 |
| 3 | 12 | Waarom helpen ondertitels ook wie goed hoort? | C (stille of lawaaiige ruimte) | 3 | Slide 10, kolom "Nu even", samen nalopen |
| 4 | 14 | #999999 op wit is 2,85 : 1. Wat doe je? | D (donkerder tot minstens 4,5 : 1) | 2 | Slide 8 laten zien en samen een kleur kiezen (#595959 geeft 7,0) |
| 5 | 15 | Drie gevallen: groep en aanpassing, op het wisbordje | 1 horen, 2 bewegen, 3 zien (met een goede aanpassing) | 1 en 3 | Geval 3 samen oplossen |

**Ik doe, wij doen, jij doet.** Ik doe: de drie vragen bij het bestelscherm (slide 13). Wij doen: controle 4, samen de grijze tekst verbeteren. Jij doet: slide 15 (werkblad opdracht 1), alleen, 2 minuten. Pas daarna het zelfstandig werken.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A, C of D: de leerling zoekt de oplossing nog in de kleur zelf (feller, donkerder, groter). Het verschil moet via een ander kanaal komen: tekst, vorm, plaats.
- Moment 2, antwoord B: de leerling leest de grens verkeerd. Vanaf 4,5 is goed, dus 4,54 mag. Antwoord C of D: de leerling denkt dat een hoger getal slechter is.
- Moment 3, antwoord A, B of D: de leerling ziet nog geen verband met de situatie. Ondertitels zijn voor wie niets hoort, maar ook voor wie het geluid niet kan gebruiken.
- Moment 4, antwoord A: een groter lettertype heeft een lagere grens (3 : 1), maar 2,85 haalt die ook niet. Antwoord B of C: de leerling kijkt niet naar de verhouding.
- Moment 5, geval 3 (lijnen alleen door kleur): wie "horen" schrijft, kijkt naar het soort informatie (een lijn) in plaats van naar wie het niet kan zien. Een goede aanpassing: een andere lijnvorm (gestippeld, doorgetrokken) of een label bij elke lijn.

## Zelfstandig werken

**Slide 16, 12 minuten.** Begin pas als moment 4 en 5 goed gingen. Gaat moment 5 slecht, doe dan geval 3 eerst klassikaal en haal 2 minuten van het zelfstandig werken.

De instructie telt mee in de twaalf minuten en staat ook op de slide:

- Wat: havo opdracht 2a en 3; vwo opdracht 2b en 3.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: twaalf minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat in de tabel huiswerk heet, doe je thuis.
- Klaar: opdracht 4.

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 1 | vastzetting | Groep en aanpassing bij drie gevallen (is moment 5) | in de les | in de les | 0 (al gedaan) |
| 2a | vastzetting | Zes kleurparen: haalt het 4,5 : 1 of 3 : 1? De verhouding staat erbij | in de les | overslaan | 4 |
| 2b | verdieping | De verhouding van twee grijzen zelf uitrekenen | extra | in de les | 6 |
| 3 | verdieping | Een aanmeldscherm verbeteren: minstens drie verbeteringen met groep, aanpassing en wie het ook helpt (vwo: minstens vier) | in de les, 3 verbeteringen | in de les, 4 verbeteringen | havo 7, vwo 5 |
| 4 | synthese | Python: een contrastfunctie schrijven | extra | huiswerk | 20 |
| 5 | verdieping | De wet: lees een fragment en beantwoord vier vragen | huiswerk | extra | 8 |

Opstarten en het werkblad lezen: 1 minuut. Havo: 2a (4) + 3 (7) = 11 + 1 = 12. Vwo: 2b (6) + 3 (5) = 11 + 1 = 12. Opdracht 4 heeft een computer met Python nodig en is huiswerk; opdracht 5 is huiswerk voor havo en extra voor vwo.

Huiswerk: havo ongeveer 8 minuten (opdracht 5); vwo ongeveer 20 minuten (opdracht 4), opdracht 5 extra. Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Wie bij moment 4 of 5 fout had, werkt de eerste minuten met mij aan opdracht 2a en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 vraag ik "Wat is je volgende stap?", bij opdracht 3 "Hoe controleer je dat?".

Code lees of schrijf ik in deze les niet voor de klas: alleen opdracht 4 is Python, als huiswerk of extra. Daarom geldt het voordoen van code regel voor regel hier niet.

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Waarom zijn rood en groen soms niet te onderscheiden? (doel 1; antwoord: bij iemand zonder werkende M-kegeltjes geven rood en groen bij het L-kegeltje hetzelfde signaal, de vergelijking tussen L en M ontbreekt)
2. Is wit op #888888 goed genoeg? Het contrast is 3,54 : 1. (doel 2; antwoord: voor gewone tekst niet, die moet 4,5 : 1 halen; voor grote tekst wel, die mag 3 : 1)
3. Noem een aanpassing voor horen en wie die ook helpt. (doel 3; antwoord: ondertitels, ze helpen ook wie in een stille of lawaaiige ruimte kijkt)

Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, fout … % ("die ziet geen kleur"). Vraag 2: goed … %, fout … % ("ja, 3,54 is groter dan 3"). Vraag 3: goed … %, fout … % (een aanpassing zonder tweede groep). Veel leerlingen die "ja" schrijven, kijken alleen naar het getal en niet naar de grens. Is minder dan 80% goed bij vraag 2, dan begin ik de volgende les met één extra contrastvraag op het bord.

Slide 18 is de vooruitblik: regels en getallen zeggen wat een ontwerp zou moeten kunnen, maar of echte mensen het kunnen, zie je pas als je het ze laat doen. Dat is de gebruikerstest van O2.1.

## Differentiatie havo/vwo

- **Havo:** beoordelen met de verhoudingen die erbij staan (opdracht 2a), een scherm verbeteren met drie verbeteringen (opdracht 3), de wet als huiswerk. De formule hoort niet bij havo.
- **Vwo:** de contrastverhouding zelf uitrekenen met de formule van WCAG (opdracht 2b), en vier verbeteringen bij opdracht 3. Opdracht 4 zet de berekening om in Python. De formule gebruikt een macht met een kommagetal (`** 2.4`); die staat op het werkblad.
- **Sneller klaar (beide):** opdracht 4 (Python) of 5 (de wet).
- **Meer steun nodig:** opdracht 2a heeft alle verhoudingen al gegeven, opdracht 3 heeft een voorbeeldregel; bij opdracht 1 mag de tabel van slide 11 erbij.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Kegeltjes | kegeltjes | Cellen in het netvlies die kleur meten (L, M en S) | Zonder werkende M-kegeltjes geven rood en groen hetzelfde signaal | De pixels van een scherm |
| Contrastverhouding | contrastverhouding | Het verschil in helderheid tussen tekst en achtergrond als getal | 4,5 : 1 voor gewone tekst | Een gevoel van "goed leesbaar" |
| Aanpassing | aanpassing | Iets in het ontwerp dat een beperking opvangt | Ondertitels bij een video | Een feller rood |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Kleurenblind is zwart-wit zien | Leerling zegt: "die ziet alleen grijs" | Op slide 3 bij klik 1 laten zien dat er wel kleur blijft | Slide 3, klik 1: de meeste mensen zien wel kleur, maar sommige kleuren worden hetzelfde | Hypothese |
| Feller of donkerder maken lost kleurverwarring op | Antwoord A, C of D bij moment 1 | Op slide 6, klik 2 laten zien dat beide lampjes hetzelfde signaal geven | Het verschil moet ergens anders staan: tekst, vorm, plaats | Hypothese |
| Contrast is een kwestie van smaak | "Ik kan het best lezen" | Op slide 8 eerst laten opschrijven wat goed leesbaar is, dan pas de getallen | Slide 8: C haalt het net, maar op een crèmeachtergrond niet meer; een getal is eerlijk | Hypothese; de norm is WCAG 2.2, W3C, 2023 |
| Meer contrast is altijd beter | Pure zwarte tekst op wit voor alles | De grens als ondergrens noemen (slide 8) | Er is een grens aan de onderkant; hoger dan nodig mag, maar dat is geen doel op zich | Hypothese |
| Toegankelijkheid is voor een kleine groep | "Dat zijn er toch maar een paar" | Op slide 10 eerst handen laten opsteken bij "nu even" | Slide 10: de kolom "Nu even" | Hypothese |
| Grote tekst mag alles | Antwoord A bij moment 4 | Op slide 8, klik 5 beide grenzen naast elkaar laten zien | Groot is vanaf ongeveer 24 px (18,7 px vet), en de grens is dan nog 3 : 1 | Hypothese; de norm is WCAG 2.2, criterium 1.4.3 |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- O1.4` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket, een goede projector (slide 3 en 8 hangen aan kleur; ze dienen doel 1 en 2).
- Computers met Python voor opdracht 4 (mag huiswerk zijn). De code werkt met elke Python 3; er worden geen foutmeldingen getoond, dus er is geen verschil tussen versies.
- Slide 3 gebruikt een inline kleurfilter. Open het deck in het venster dat de klas ziet; in de presentatorweergave kan het filter ontbreken.

**Bronnen en feiten (gelezen op 6 en 7 december 2026; wat ik niet kon controleren staat bij "nakijken").**

- W3C, Web Content Accessibility Guidelines (WCAG) 2.2, W3C Recommendation van 5 oktober 2023. Gecontroleerd op w3.org: succescriterium 1.4.3 (contrast, minimum): 4,5 : 1 voor gewone tekst, 3 : 1 voor grote tekst (minstens 18 pt, of 14 pt vet; ongeveer 24 px en 18,7 px); criterium 2.5.8 (grootte van het doel, minimum): minstens 24 bij 24 CSS-pixels, met uitzonderingen. Ook criterium 1.4.1 (kleur niet als enige middel, niveau A) en 1.4.11 (contrast van niet-tekst, 3 : 1, niveau AA) staan in WCAG 2.2 (bron: W3C, WCAG 2.2, https://www.w3.org/TR/WCAG22/, geraadpleegd 2026-12-08).
- De formule voor relatieve helderheid en contrastverhouding staat in WCAG 2.2, bij de definities. Ik gebruik de grens 0,04045 voor de omzetting; oudere versies noemen 0,03928, voor 8-bits getallen is er geen verschil (bron: W3C, WCAG 2.2 Glossary: relative luminance en contrast ratio, https://www.w3.org/TR/WCAG22/#dfn-relative-luminance, geraadpleegd 2026-12-08).
- Nederland: Besluit digitale toegankelijkheid overheid, eerst Tijdelijk besluit digitale toegankelijkheid overheid, Staatsblad 2018, 141 (3 mei 2018); sinds 1 juli 2023 zonder "Tijdelijk" onder de Wet digitale overheid. Gecontroleerd op officielebekendmakingen.nl: nieuwe websites vanaf 23 september 2018 voor 23 september 2019, bestaande websites voor 23 september 2020, mobiele apps voor 23 juni 2021; het besluit verwijst naar de Europese norm EN 301 549. De wettelijk verplichte norm via de geharmoniseerde EN 301 549 is nog steeds WCAG 2.1 niveau A en AA; EN 301 549 v4.1.1 met WCAG 2.2 is in september 2026 gepubliceerd, maar nog niet geharmoniseerd (bron: Besluit digitale toegankelijkheid overheid (BWBR0040936) en Digitoegankelijk.nl, https://wetten.overheid.nl/BWBR0040936, geraadpleegd 2026-12-08).
- De Europese richtlijn toegankelijkheidsvoorschriften voor producten en diensten (Richtlijn (EU) 2019/882) geldt sinds 28 juni 2025 voor onder meer webwinkels en consumentenbankdiensten. Nederland heeft haar ingevoerd via de Implementatiewet toegankelijkheidsvoorschriften producten en diensten (Stb. 2024, 87; bron: Richtlijn (EU) 2019/882 (EUR-Lex) en die Implementatiewet, https://eur-lex.europa.eu/legal-content/NL/TXT/?uri=CELEX%3A32019L0882, geraadpleegd 2026-12-08). Staat alleen in opdracht 5 als vraag om op te zoeken.
- Kleurenblindheid komt voor bij ongeveer 1 op de 12 mannen en 1 op de 200 vrouwen met Noord-Europese afkomst (Colour Blind Awareness; bron: Birch (2012), Worldwide prevalence of red-green color deficiency, JOSA A 29(3), 313–320, https://doi.org/10.1364/JOSAA.29.000313, geraadpleegd 2026-12-08).
- De simulatie op slide 3 gebruikt de matrix van Viénot, Brettel en Mollon (1999) voor deuteranopie, toegepast in lineaire RGB. Het is een benadering van wat iemand zonder werkende M-kegeltjes ziet, geen exacte weergave (bron: Viénot, Brettel en Mollon (1999), Color Research & Application 24(4), 243–252, geraadpleegd 2026-12-08).
- De indeling "altijd, een tijdje, nu even" komt uit de Inclusive Design-materialen van Microsoft (2016; bron: Microsoft Design (2016), Inclusive 101 Guidebook, Persona Spectrum, p. 42, https://inclusive.microsoft.design/, geraadpleegd 2026-12-08).
- De getallen op slide 6 (70, 35 en 90) zijn gekozen om het idee te laten zien en geen meetwaarden. Dat zeg ik tegen de klas.

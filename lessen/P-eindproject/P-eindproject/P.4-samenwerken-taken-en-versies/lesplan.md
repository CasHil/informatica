# Lesplan P.4: Eindproject 4: taken, planning en versiebeheer

Sam, Lotte en Daan slaan na elkaar hetzelfde bestand op. Wat blijft er over? Alleen het werk van Daan. Een map vol kopieën met "nieuw" en "def" in de naam helpt ook niet echt. De leerlingen leren daarom versies vastleggen, met een zin erbij die zegt wat er nu werkt, en halen een fout er weer uit. Daarna verdeelt elke groep het werk op een takenbord.

| | |
| --- | --- |
| **Code** | P.4 |
| **Domein** | P Eindproject kern |
| **Eindtermen** | A3 (samenwerken: rollen, taken en afspraken in een groep van drie of vier), A5 (informatica-instrumentarium: versiebeheer en een takenbord als hulpmiddel) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten; les 4 van het eindproject van 12 lessen |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | P.3 Eindproject 3: een ontwerp maken |
| **Volgende les** | P.5 Eindproject 5: de kern bouwen |
| **Voorkennis** | een kopie bewaren vóór je iets verandert, met de les in de naam (D1.22, D1.24, D2.4); het zoekgebied: een fout zit in wat nieuw is sinds het laatst werkte (D1.23); de functiekaart (D1.19); een melding van een fout in drie delen (D1.24); uit P.1 tot en met P.3: de eisenlijst van de groep met moet, zou moeten en kan en acceptatiecriteria, en de functiekaarten per onderdeel |

**Een paar dagen vooraf:** maak de repositories (zie [Materiaal van P.5](../P.5-bouwronde-1-de-kern/lesplan.md#materiaal)), probeer git en het programma uit op een schoolcomputer, en zet de adressen klaar.

**Aanname over de buren.** De groepen hebben een eisenlijst uit P.2 en functiekaarten uit P.3. De codes M1, M2 en M3 in het voorbeeld zijn een keuze; een groep mag eigen nummers gebruiken. Het delen van versies tussen computers komt in P.5.

**Het voorbeeldproduct** in P.4 tot en met P.6 is een aanwezigheidslijst voor Noor, een tweede programma voor dezelfde trainer. Zeg dat in de les, anders vragen leerlingen waarom de functies anders heten dan in P.3. De eisen: M1 het percentage aanwezig per speler tonen, M2 de aanwezigheid van een training invoeren, M3 een speler toevoegen, S1 bewaren in een bestand, C1 spelers onder de 50 procent markeren. Het team: Sam, Yara, Daan en Lotte.

**Het project.** Deze les levert mijlpaal 4 op, plan en afspraken:

- versiebeheer opgezet: afteken-punt 1, plus een repository per groep met een eerste commit (zie [Materiaal van P.5](../P.5-bouwronde-1-de-kern/lesplan.md#materiaal));
- taken per leerling: het takenbord, afteken-punt 2;
- afspraken over elkaars werk bekijken: afspraak 4 in deel B;
- planning per les: deel D, af als huiswerk. Teken die af aan het begin van P.5.

Het bord en de geschiedenis laten later zien wat elke leerling deed; dat telt voor het individuele deel.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een versie van het werk **vastleggen** (toepassen): een commit met een boodschap die zegt wat er nu werkt. Je laat het zien door in de oefenmap drie commits met een goede boodschap te maken en in het exit-ticket een boodschap te schrijven;
2. in de geschiedenis **aanwijzen** wat er in een versie veranderde, en een versie **terugdraaien** zonder de geschiedenis te wissen (toepassen). Je laat het zien door de commit met de fout terug te draaien en te zeggen of die commit in de geschiedenis blijft staan;
3. de eisen van de groep **verdelen** over een takenbord (toepassen): elke taak heeft één eigenaar, een "klaar als" dat een ander kan controleren, en een ronde. Je laat het zien door een taakkaart voor een eis van je eigen project te schrijven.

De doelen komen op slide 7, nadat de klas heeft gezien dat opslaan in één bestand werk van anderen wist.

De uitleg is in drie korte stukken geknipt, elk vlak voor de handeling waar hij over gaat: leerlingen onthouden een commando pas als ze het meteen zelf doen. Niemand deelt vandaag versies; iedereen werkt in een eigen oefenmap.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over de kopie uit D1.24 | Schrijft een letter op |
| 0:02 | Ontdekken | 3 tot 6 | Laat voorspellen wat er na drie keer opslaan overblijft | Voorspelt, noemt wat een systeem moet kunnen |
| 0:06 | Leerdoelen | 7 | Noemt de drie doelen | Luistert |
| 0:07 | Voordoen | 8 | Legt twee versies vast | Zegt de boodschap mee |
| 0:09 | Controle 2 | 9 | Wisbordvraag over de boodschap | Schrijft een letter op |
| 0:10 | Deel A, stap 1 tot 4 | 10 | Laat het programma zien, loopt rond | Legt drie versies vast |
| 0:18 | Voordoen | 11 | Zoekt de foute versie en draait hem terug | Wijst de regel aan |
| 0:20 | Controle 3 | 12 | Wisbordvraag over terugdraaien | Schrijft een letter op |
| 0:21 | Deel A, stap 5 en 6 | 13 | Loopt rond, afteken-punt 1 | Draait terug, neemt de geschiedenis over |
| 0:26 | Voordoen | 14 | Maakt van een eisenlijst een bord | Zegt mee wat er ontbreekt |
| 0:28 | Controle 4 | 15 | Wisbordvraag over een taakkaart | Schrijft een letter op |
| 0:29 | Groepswerk | 16 | Loopt rond, afteken-punt 2 | Deel B, C en D |
| 0:46 | Afsluiting | 17 en 18 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het begin tot en met slide 9: ongeveer 10 minuten, met een voorspelling en twee wisbordvragen ertussen.

> **Loopt de les uit?** Noem slide 5 in één zin bij slide 4. Maak deel D huiswerk en laat de extra opdracht en deel E vervallen. Sla controle 3 en 4 en het exit-ticket nooit over: zonder bord kan P.5 niet beginnen.

## Voorkennis activeren

**Slide 2, 2 minuten.** "Waarom bewaarde je een kopie voor je iets veranderde?" Bordjes tegelijk omhoog.

- Goed: C, zodat je terug kunt als het misgaat.
- A of B: de leerling ziet de kopie als een regel, niet als hulpmiddel.
- D: een kopie maakt niets sneller.

Vraag daarna mondeling, met een naamstokje: "Je programma werkte vorige les en nu niet meer. Waar zoek je de fout?" Goed: in wat nieuw is sinds het laatst werkte. Laat een tweede leerling het herhalen. Vraag tot slot: "Hoe heette jouw kopie? En wat als je er vijf hebt?" Laat die vraag hangen.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 6 | Opslaan in één bestand wist werk van anderen, en kopieën helpen niet | Git-commando's |
| 1 | 8 | Een versie vastleggen heet een commit; de boodschap zegt wat er nu werkt | Delen tussen computers |
| 2 | 11 | Terugdraaien voegt een versie toe; er verdwijnt er geen | Vertakkingen, samenvoegen, `reset` |
| 3 | 14 | Een taak heeft één eigenaar, een klaar-als en een ronde | Scrum, schattingen in punten |

**Slides 3 tot 6, 4 minuten.** Zeg tot slide 6 niets over git.

1. Slide 3: "Sam, Lotte en Daan werken tegelijk aan `aanwezigheid.py` en slaan na elkaar op in dezelfde map. Wat blijft er over?" Iedereen schrijft een letter; tel de letters.
2. Slide 4: vraag voor elke klik: "Wat staat er nu in het bestand?" Bij klik 2 is Sams functie weg. Vraag: "Wie merkt dit?" Niemand. Schrijf in een halve minuut drie voorstellen van de klas op het bord.
3. Slide 5: de map met kopieën. "Welke werkt?" Niemand weet het. "Wat zou een systeem moeten kunnen?" Schrijf op: alle versies bewaren, bij elke versie zeggen wat er veranderde, terug kunnen.
4. Slide 6: dat heet versiebeheer.

Een leerling legt na klik 2 uit waarom Sams functie weg is; een tweede zegt het na in eigen woorden.

**Verbinding:** het zoekgebied uit D1.23 (de kern bouwen en testen) is hier de versie met de fout (slide 11), en elke moet-eis uit P.2 en elke functiekaart uit P.3 wordt een taak (slide 14).

## Voordoen (hardop denken)

De code van `punten.py` is alleen de drager van de versies; loop hem niet regel voor regel door.

**Slide 8, 2 minuten.**

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Mijn programma werkt: het totaal is 10. Wat werkt er nu? Dat wordt mijn boodschap." |
| 1 | "Ik leg het vast: Totaal van een lijst punten werkt. Niet 'update', want over een week weet ik dan niets meer. Rechts staat de geschiedenis." |
| 2 | "Ik bouw gemiddelde erbij. Het werkt, maar als ik nu iets stukmaak, kan ik niet terug." |
| 3 | "Weer vastleggen: Gemiddelde toegevoegd. Mijn regel: leg vast als iets werkt, niet als het half af is." |

**Slide 11, 2 minuten.** Alle leerlingen hebben net zelf de bonuspunt-commit gemaakt en zien 13.

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Twee versies, alles werkt. Ik wil een bonuspunt per cijfer en verander één regel." |
| 1 | "Ik leg het vast en voer uit: 13. Dat moet 10 zijn. De fout zit in wat nieuw is: het zoekgebied." |
| 2 | "Ik klik de laatste versie aan. Eén regel veranderde: er staat plus één bij." |
| 3 | "Ik draai deze versie terug. Er komt een versie bij; de oude staan er nog. Uitvoer: weer 10." |

**Slide 14, 2 minuten.**

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Dit zijn de eisen. Een lijst is nog geen plan: wie doet wat, en wanneer?" |
| 1 | "Eerst de moet-eisen. Ronde 1 is M1, want dat wil Noor het meest." |
| 2 | "M1 is te groot voor één persoon. Ik knip hem in taken: één per functiekaart, plus de test." |
| 3 | "Elke taak krijgt één eigenaar, niet 'iedereen'. En een klaar-als dat ik zonder de eigenaar kan controleren: 8 van 10 geeft 80." |
| 4 | "Yara is klaar, Lotte bezig, Sam en Daan beginnen nog. Het bord laat zien wie waaraan werkt; tegen overschrijven gebruiken we versiebeheer." |

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga bij moment 2, 3 en 4 pas verder als ongeveer 80% het goed heeft; moment 1 is een voorspelling. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje. Er is geen aparte inoefening op papier: deel A is de inoefening.

**Wij doen, slide 9 naar 10.** Na moment 2 bedenkt de klas samen de boodschap voor een nieuwe wijziging: je hebt `maximum` toegevoegd en het werkt. Help met een vraag: "Wat werkt er nu?" Schrijf de boodschap op het bord. Daarna kiest elke leerling zelf de boodschap voor stap 3.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 3 | Wat blijft er over na drie keer opslaan? | B (alleen die van Daan) | voorspelling | Slide 4 laat het zien |
| 2 | 9 | Welke boodschap helpt je over een week? | D ("Percentage per speler toont 80 bij 8 van 10") | 1 | Terug naar slide 8; verbeter samen "fix" |
| 2b | 9 | Je slaat `punten.py` op in dezelfde map. Is dat een commit? (ja of nee) | Nee | 1 | Zeg: een commit staat in de geschiedenis, opslaan niet |
| 3 | 12 | Commit drie maakt alles kapot. Wat doe je? | B (terugdraaien) | 2 | Terug naar slide 11, klik 3; een leerling doet stap 5 voor |
| 3b | 12 | Een map met `def1`, `def2` en `def3` heet `def_definitief`. Is dat een geschiedenis? (ja of nee) | Nee | 2 | Vraag: "Welke werkt? Wat veranderde er?" Een geschiedenis zegt dat |
| 4 | 15 | Welke taakkaart is goed? | C (`percentage(speler)`, eigenaar Lotte, klaar als 8 van 10 geeft 80) | 3 | Terug naar slide 14, klik 3 |
| 4b | 15 | De eisenlijst van de groep hangt op de muur. Is dat een takenbord? (ja of nee) | Nee | 3 | Vraag: "Wie doet wat, en wanneer is het klaar?" Dat staat er niet |

Wat een fout antwoord betekent:

- Moment 1, A: de leerling denkt dat de computer wijzigingen samenvoegt. C: hij denkt dat de eerste wint.
- Moment 2, A of B: wat hij deed, niet wat het oplevert. C: weer kopienamen.
- Moment 2b, ja: de leerling ziet opslaan en vastleggen als hetzelfde.
- Moment 3, A: vergeet dat eerdere versies goed waren. C: gebruikt het systeem niet. D: wacht op een ander.
- Moment 3b, ja: de leerling ziet een map met kopieën als versiebeheer.
- Moment 4, A: "iedereen" is geen eigenaar. B: "het werkt" is niet te controleren. D: "mooi" is een smaak.
- Moment 4b, ja: de leerling ziet een lijst met eisen als een plan.

**Afteken-punt 1 (ieder voor zich, rond 0:26).** Een groepsgenoot tekent af: vier regels in de geschiedenis, waarvan één terugdraaiing, en `punten.py` print 10 en 3.3333333333333335. Jij doet steekproeven, eerst bij wie bij moment 2 twijfelde.

**Afteken-punt 2 (groep, 0:41).** Elke moet-eis heeft een kaart met één eigenaar, een controleerbaar klaar-als en een ronde, en elke leerling heeft een eigen onderdeel. Vraag één leerling: "Waar zie ik dat Lotte klaar is?" Staat er "iedereen" als eigenaar, teken dan niet af.

## Zelfstandig werken

**Slides 10, 13 en 16, samen 30 minuten.** Elk blok begint pas na de controle ervoor. De eerste twee minuten van elk blok werkt iedereen zonder hulp. Wat niet af is, is huiswerk.

| Deel | Inhoud | Tijd | Havo | Vwo |
| --- | --- | --- | --- | --- |
| A, stap 1 tot 4 | De oefenmap: starten, drie commits | 8 minuten | in de les | in de les |
| A, stap 5 en 6 | Terugdraaien, geschiedenis overnemen, afteken-punt 1 | 5 minuten | in de les | in de les |
| A, extra | Een oude versie bekijken | 3 minuten | overslaan | als er tijd is, anders thuis |
| B | Rollen en vier afspraken | 5 minuten | in de les | in de les |
| C | Takenbord voor ronde 1 en 2, afteken-punt 2 | 7 minuten | in de les | in de les |
| D | Planning beginnen | 5 minuten, rest thuis | in de les en thuis | in de les en thuis |
| E | Welke taak moet eerst klaar zijn? | 5 minuten | overslaan | thuis |

Deel A is krap voor wie het programma voor het eerst opent. Zet daarom `punten_1.py` en `punten_2.py` klaar in de gedeelde map, en zet in elke groep iemand die het programma kent als hulp. Laat de langzaamste leerlingen stap 6 en vraag e thuis doen. Bewaak bij deel B de 5 minuten, maar kap de discussie niet af.

Wie bij moment 2, 3 of 4 fout zat, begint met jou aan stap 1. Vraag bij deel A: "Hoe controleer je dat het programma weer 10 print?" en bij deel C: "Hoe weet iemand anders dat deze taak klaar is?"

Tijdbewaking:

- 0:15: help eerst wie nog geen eerste commit heeft.
- 0:24: wie stap 5 niet af heeft, doet de rest thuis.
- 0:34: deel C begint. 0:41: afteken-punt 2.

**Huiswerk** (havo ongeveer 15 minuten, vwo 25): de planning en het bord voor ronde 3 en 4 afmaken, wat van deel A niet af is, en het logboek. Vwo ook de extra opdracht bij deel A en deel E. Zonder computer: bord en planning op papier, deel A op school.

## Afsluiting (exit-ticket)

**Slides 17 en 18, 4 minuten.** Vier vragen op een briefje, alleen, met naam:

1. Schrijf een boodschap voor je commit van `percentage()`. (doel 1)
2. Commit 7 maakt het hele programma kapot. Wat doe je, en blijft commit 7 in de geschiedenis? (doel 2)
3. Schrijf een taakkaart voor eis M1 van jullie project. (doel 3)
4. Wat snap je nog niet?

Na de les: vraag 1 goed … %, vraag 2 goed … %, vraag 3 goed … %. Heeft minder dan 80% vraag 1 goed, verbeter dan aan het begin van P.5 samen één boodschap op het bord. Ga in P.5 eerst naar groepen met kaarten zonder klaar-als of met "iedereen" als eigenaar. Wie bij vraag 2 "weggooien" schrijft, doet stap 5 thuis opnieuw.

Slide 18: "In P.5 bouwen we de kern van het product en delen we de versies in de groep."

## Differentiatie havo/vwo

- **Havo:** deel A, B, C en het begin van D, met een programma met knoppen. De terminalopdrachten staan erbij maar zijn niet nodig.
- **Vwo:** de extra opdracht bij deel A en deel E. Extra vraag bij afteken-punt 1: "Kun je ook een commit van twee lessen geleden terugdraaien?" Goed: ja, terugdraaien maakt een nieuwe commit met het omgekeerde van die ene wijziging.
- **Sneller klaar:** de extra opdracht onderaan: wanneer maakt terugdraaien iets kapot?
- **Meer steun nodig:** een groepsgenoot die het programma kent, doet deel A naast de leerling.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Commit | commit | Een versie van het werk die je vastlegt, met een boodschap | "Percentage per speler geeft 80 bij 8 van 10" | Opslaan in hetzelfde bestand |
| Geschiedenis | geschiedenis | De lijst van alle vastgelegde versies, de nieuwste bovenaan | De vier regels na het terugdraaien | Een map met kopieën als `def2` |
| Takenbord | takenbord | Per taak één eigenaar, een klaar-als en een ronde | "percentage(speler), Lotte, 8 van 10 geeft 80" | Een lijst met eisen |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een commitboodschap als 'update' of 'fix' is genoeg | `fix`, `update` | Slide 8, klik 1 | De boodschap zegt wat er nu werkt | [Ma en Lopes (2023)](https://doi.org/10.1109/SEENG59157.2023.00005), tabel 2 en 3 |
| "Iedereen" is een eigenaar | Kaart met "iedereen" | Slide 14, klik 3 | Als iedereen het doet, doet niemand het | [Pabico e.a. (2008)](https://arxiv.org/abs/1507.08345), samenvatting en par. 2.3 |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md) (één per leerling).
- Python op elke computer, en `punten_1.py` en `punten_2.py` in de gedeelde map.
- Eén programma voor versiebeheer voor de hele klas: GitHub Desktop (knoppen), Visual Studio Code (paneel Source Control) of de terminal. Thonny heeft geen git.
- De namen van knoppen verschillen per versie en taal. Probeer het vooraf op een schoolcomputer en vul de kolom met knoppen op het werkblad samen in. VS Code heeft geen knop om terug te draaien; gebruik dan `git revert --no-edit <id>` in de terminal. Kijk ook of git geïnstalleerd is en of GitHub Desktop zonder account werkt.
- Laat leerlingen in git een voornaam en hun schooladres gebruiken, geen privéadres. Vraag na welke dienst de school toestaat voor accounts van leerlingen.
- In de terminal: zonder `--no-edit` opent `git revert` een editor (vaak vim); `git show` sluit je af met `q`.
- Per groep een A3-vel voor het bord (of een digitaal bord dat de school toestaat) en kleine briefjes in vier kleuren.
- Wisbordjes en stiften, briefjes voor het exit-ticket.

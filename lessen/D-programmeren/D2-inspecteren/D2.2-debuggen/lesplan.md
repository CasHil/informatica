# Lesplan D2.2: Debuggen, soorten fouten en een aanpak

| | |
| --- | --- |
| **Code** | D2.2 |
| **Domein** | D Programmeren, subdomein D2 Inspecteren en aanpassen |
| **Eindtermen** | D2 (structuur en werking van gegeven programmacomponenten uitleggen, en ze aanpassen na evaluatie), A5 (hulpmiddelen gebruiken: de foutmeldingen van Python) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Fable 5.2; nagekeken: Claude Fable 5.2 |
| **Vorige les** | D2.1 Code lezen: voorspel de uitvoer |
| **Volgende les** | D2.3 Testen: testgevallen en randen |
| **Voorkennis** | een foutmelding lezen in drie stappen: regelnummer, pijltje, laatste regel (D1.1); `NameError` (D1.2), `TypeError` en `input()` geeft tekst (D1.3), `IndexError` (D1.13), `KeyError` (D1.16); een test heeft een invoer en een verwachte uitkomst (D1.9, D1.19); het zoekgebied: een fout zit in wat nieuw is sinds het programma voor het laatst werkte (D1.23); een melding van een fout heeft drie delen: wat ik deed, wat ik verwachtte, wat er gebeurde (D1.24); functies die elkaar aanroepen en de bladwijzer bij de aanroep (D1.10, D1.11); het hoger-of-lagerspel (D1.9); eerst kijken, dan sporen, dan benoemen (D2.1) |

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. van een fout **benoemen** of het een syntaxfout, een uitvoeringsfout of een denkfout is, aan de hand van het moment waarop je hem merkt: vóór de start, onderweg met een melding, of pas aan de uitkomst (begrijpen). Je laat het zien door de soort en het moment te noemen (controle 1, exit-ticket vraag 1);
2. in een foutmelding met meerdere blokken **aanwijzen** wat er misging, op welke regel het programma stukging en welke aanroep daarheen leidde (toepassen). Je laat het zien door het regelnummer op te schrijven (controle 2, exit-ticket vraag 2) en de aanroepen die erheen leidden (werkblad opdracht 3d);
3. een denkfout **opsporen** met de vaste aanpak: naspelen, inperken met een print, een vermoeden opschrijven, herstellen en opnieuw testen (toepassen). Je laat het zien door de stappen met prints te doorlopen en het regelnummer van de fout te noemen (controle 3 en 4, exit-ticket vraag 3, werkblad opdracht 1 en 4).

Waarom dit ertoe doet: elk programma heeft eerst fouten. In het practicum (D1.22 tot en met D1.25) hebben de leerlingen gemerkt hoeveel tijd zoeken kost. Wie een vaste aanpak heeft, zoekt gericht en hoeft niet te wachten tot iemand komt helpen. Eindterm D2 vraagt dat je gegeven code kunt aanpassen na evaluatie: een fout vinden en herstellen is daarvan de eerste vorm.

De doelen komen op slide 6, na de drie kapotte programma's. De slide toont per doel het werkwoord en het criterium. Dat is een bewuste keuze: de leerlingen zien eerst zelf dat fouten zich op drie verschillende momenten laten merken, daarna krijgen de soorten een naam.

Vaste woorden in deze les: **syntaxfout**, **uitvoeringsfout** (Engels: runtime error, noem ik één keer) en **denkfout** (ook wel logische fout, noem ik één keer). **Debuggen** is fouten opsporen en herstellen. De vijf stappen heten **naspelen, inperken, vermoeden, herstellen, opnieuw testen**. Een **blok** van een foutmelding is een regel met `File ... line ...` plus de coderegel eronder. **Verwacht** en **gekregen** zijn de uitkomst die je vooraf uitrekent en de uitkomst die het programma geeft; D2.3 gebruikt dezelfde twee woorden. Het woord **traceback** noem ik één keer, bij slide 9. Het **zoekgebied** (D1.23) is het stuk code waar de fout nog kan zitten; inperken maakt het kleiner.

Twee woorden die anders gebruikt worden dan in D1. "Naspelen" was daar: een programma regel voor regel op het bord uitvoeren. Hier is het stap 1: de fout opnieuw laten gebeuren met een invoer die je zelf kiest. Ik zeg dat erbij op slide 11. En D1.1 las een foutmelding in de volgorde regelnummer, pijltje, laatste regel. Bij een melding met meerdere blokken staan er meerdere regelnummers; daarom begint het lezen nu bij de laatste regel. Dat zeg ik op slide 9.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag bij een `NameError`, wisbordjes | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3, 4, 5 | Drie kapotte versies van één programma laten voorspellen, daarna onthullen | Voorspelt in tweetallen, zegt welke het gevaarlijkst is |
| 0:10 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:11 | Uitleg stap 1 | 7 | Geeft de drie soorten een naam | Koppelt de drie versies aan een naam |
| 0:13 | Controle van begrip 1 | 8 | Wisbordvraag: welke soort? | Schrijft, steekt op |
| 0:15 | Uitleg stap 2 en voordoen | 9 | Leest een melding met drie blokken van onder naar boven | Zegt bij elk blok de regel in de code |
| 0:20 | Controle van begrip 2 | 10 | Wisbordvraag bij een nieuwe melding | Schrijft, steekt op |
| 0:22 | Uitleg stap 3 en voordoen | 11 | Zoekt hardop een denkfout in vijf stappen | Voorspelt wat elke print laat zien |
| 0:29 | Controle van begrip 3 | 12 | Wisbordvraag over inperken | Schrijft, steekt op |
| 0:31 | Begeleide inoefening, controle 4 | 13 | Naspelen op het bord, daarna loslaten | Werkblad opdracht 1 |
| 0:36 | Zelfstandig werken | 14 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:45 | Afsluiting | 15, 16 | Exit-ticket, vooruitblik | Vult briefje in |

Tijd: 3 + 7 + 1 + 2 + 2 + 5 + 2 + 7 + 2 + 5 + 9 + 5 = 50 minuten.

Het langste stuk uitleg achter elkaar is het voordoen op slide 11: 7 minuten, waarin de klas voor klik 3 en klik 4 voorspelt wat de print laat zien.

Loopt de les uit: op slide 9 sla ik klik 3 over (het middelste blok) en ga ik van "waar ging het stuk" meteen naar "waar zit de oorzaak". Scheelt dat te weinig, dan vervalt de tweede print op slide 11 (klik 4 vertel ik in één zin) en kort ik het zelfstandig werken in; havo maakt opdracht 3 dan helemaal thuis. Controle 4 en het exit-ticket sla ik nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Een foutmelding van vijf regels uit een programma van drie regels: een `NameError` met een typfout. Waar kijk je het eerst? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: A (regel 3, een naam is verkeerd getypt).
- Wie B kiest, leest de melding niet en begint bovenaan in zijn programma.
- Wie C kiest, leest het regelnummer wel en de laatste regel niet.
- Wie D kiest, denkt dat het programma gewoon doorloopt. Een foutmelding betekent dat het gestopt is.
- Brug: "Deze fout wijst Python zelf aan. Vandaag: fouten waarbij Python minder helpt."
- Dit is een uitlegvraag: de klas zegt wat een melding aanwijst. Wie hier fout zit, kan nog geen melding lezen en haakt straks af bij de meldingen met meerdere blokken.
- Tweede vraag, mondeling, uit D1.13 (een eerdere unit): "Een lijst heeft vier elementen. Welke melding krijg je bij `lijst[4]`?" Antwoord: een `IndexError`, want het laatste element heeft index 3. Dat heb ik straks nodig bij het exit-ticket. Ik wacht minstens drie seconden en kies de leerling met een naamstokje.

Tijdens het schrijven spreek ik kort de leerlingen aan die bij het exit-ticket van D2.1 op vraag 2 een 52 of een 2 hadden.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Fouten laten zich op drie momenten merken, en de gevaarlijkste geeft geen melding (zelf ontdekt) | Nog geen namen |
| 1 | 7 | De drie soorten hebben een naam: syntaxfout, uitvoeringsfout, denkfout | Geen lijst van alle foutnamen van Python. Geen `try` en `except` |
| 2 | 9 | Een melding met meerdere blokken lees je van onder naar boven: wat, waar, en wie riep aan. De plek waar het stukgaat is niet altijd de plek van de oorzaak | Geen meldingen uit bibliotheken, geen kettingen van meldingen |
| 3 | 11 | Een denkfout perk je in: een print halverwege zegt in welke helft de fout zit | Niet de debugger van de editor (stap voor stap, onderbrekingspunten). Geen testgevallen kiezen (D2.3) |

**Ontdekken (slide 3 tot en met 5, 7 minuten).**

1. Slide 3: een werkend programma van zes regels dat de som en het gemiddelde van drie cijfers print. Op het werkblad staan drie versies waarin telkens één regel is veranderd.
2. In tweetallen, vier minuten: voorspel per versie drie dingen. Komt `Som:` op het scherm? Komt er een foutmelding? Klopt de uitkomst?
3. Slide 4: per versie eerst handen ("Wie dacht dat Som: op het scherm komt?"), dan klikken.
4. Vraag d van het werkblad: "Welke van de drie is het gevaarlijkst?" Twee leerlingen antwoorden met een reden. Daarna pas slide 5.

De klas let op twee dingen per versie: komt `Som:` op het scherm, en komt er een melding. Daarna verklaart een leerling waarom versie 3 het gevaarlijkst is.

Ik zeg tot slide 5 niets over soorten. Vraag die helpt: "Tot welke regel komt de computer?"

**Verbinding:** op slide 9 koppel ik de blokken van de melding aan de bladwijzers van aanroepende functies uit D1.10, en op slide 11 het inperken met een print aan hoger of lager uit D1.9 (van weergave naar weergave, en van eerdere lessen naar deze).

De vijf stappen van stap 3 staan niet als lijst op een slide. Ze staan als balk boven het beeld van slide 11 en lichten één voor één op terwijl ik ze voordoe. Op het werkblad staan ze bovenaan.

## Voordoen (hardop denken)

Bij code loop ik de regels één voor één na en noem ik de waarden hardop. Haakt een deel van de klas af (de klas kan niet zeggen welke print wat laat zien), dan ga ik terug naar de vorige klik en laat ik een leerling de verwachte waarde narekenen voordat ik verder klik.

**Slide 9, 5 minuten.** Een programma met twee functies. De tweede aanroep geeft een lege lijst door. Vóór de eerste klik vraag ik: "Welke soort fout?" Boven de melding staat `Sam 7.0`: het programma is gestart, dus een uitvoeringsfout.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "In D1.1 zocht ik eerst het regelnummer. Hier staan er drie. Daarom begin ik onderaan. De laatste regel zegt wat er misging: delen door nul." |
| 2 | "Het blok erboven zegt waar het stukging: regel 5, in gemiddelde. len(cijfers) was dus 0." |
| na 2 | "Is regel 5 fout? Het is een prima regel. Hij kreeg een lege lijst. Van wie?" |
| 3 | "Een blok hoger: wie riep gemiddelde aan? Regel 8, in toon_rapport." |
| 4 | "En wie riep toon_rapport aan? Regel 11, met een lege lijst. Daar zit de oorzaak." |
| na 4 | "De plek waar het stukgaat is niet altijd de plek waar de fout zit. De melding geeft me het spoor terug. Dit zijn de bladwijzers van de aanroepen, nu door Python zelf opgeschreven." |

**Slide 11, 7 minuten.** De eis: het eindcijfer is het gemiddelde van je cijfers, waarbij het laagste cijfer niet meetelt. De functie geeft een verkeerd getal en geen melding. Eén klik per denkstap:

| Klik | Stap | Wat ik zeg |
| --- | --- | --- |
| 1 | Naspelen | "Ik maak de fout opnieuw, met een invoer die ik uit mijn hoofd kan narekenen: 6, 4 en 8. Het laagste cijfer telt niet mee. De 4 valt af: 6 plus 8 is 14, gedeeld door 2 is 7. Ik krijg 4,67. Nu kan ik de fout steeds opnieuw laten gebeuren." |
| 2 | Inperken | "Ik zet een print halverwege, na de lus. Voordat ik uitvoer, zeg ik wat ik verwacht: laagste 4, totaal 6 + 4 + 8 = 18." |
| 3 | Inperken | "Klopt. Alles tot en met regel 7 is goed. De fout zit in regel 8 of 9. Ik heb in één keer zeven regels weggestreept. Mijn zoekgebied was negen regels, nu nog twee." |
| 4 | Inperken | "Nog een print, na regel 8. Ik verwacht 18 min 4 is 14. Klopt ook. Er is één regel over." |
| 5 | Vermoeden | "Mijn vermoeden: 14 wordt gedeeld door 3, want er zijn 3 cijfers. Maar er tellen er maar 2 mee. Ik verander nog niets: eerst de zin met 'want'." |
| 6 | Herstellen | "Ik verander één ding: delen door één minder. De prints haal ik weg." |
| 7 | Opnieuw testen | "Dezelfde invoer opnieuw: 7.0. En een tweede invoer om zeker te zijn: 8, 2, 6 en 10. De 2 valt af, 8 + 6 + 10 is 24, gedeeld door 3 is 8. Het programma zegt ook 8.0." |

Vóór klik 3 en vóór klik 4 zegt de klas wat de print laat zien; daarna klik ik. De klas let op welke regels in één keer wegvallen, en een leerling verklaart na klik 3 waarom de fout in regel 8 of 9 zit. Na klik 3 leg ik het verband met hoger of lager uit D1.9: met elke print valt er een stuk af. En met het zoekgebied uit D1.23: in het practicum was het zoekgebied klein omdat je na elke functie testte; bij code die al af is, maak je het zelf klein met prints.

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment antwoordt iedereen tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort; pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Het programma vraagt je leeftijd en stopt dan met een melding. Welke soort fout? | B (uitvoeringsfout) | 1 | Terug naar slide 7: de drie versies van het werkblad samen een naam geven |
| 2 | 10 | Op welke regel ging dit programma stuk? | D (regel 4) | 2 | Terug naar slide 9, klik 1 en 2 opnieuw |
| 3 | 12 | De print halverwege klopt. Waar zit de fout? | C (onder de print) | 3 | Terug naar slide 11, klik 3 |
| 4 | 13 | Op welke regel zit de fout in `korting_prijs`? Het nummer op het wisbordje | 10 | 3 | De drie prints samen nalopen op het bord, met wegstrepen |

**Begeleide inoefening (slide 13, 5 minuten), werkblad opdracht 1.** Een functie van tien regels die het duurste artikel voor de helft moet rekenen. Noor heeft al drie prints gezet; wat ze lieten zien, staat op het werkblad.

- 1a, naspelen: ik reken op het bord voor, de klas zegt voor (ik doe, jullie helpen). 10 + 30 + 20 = 60, het duurste is 30, de helft is 15, dus verwacht 45.0. Gekregen: 30.
- 1b, de eerste print: in tweetallen (wij doen).
- 1b, de tweede en derde print, en 1c: alleen (jij doet).
- Daarna op het wisbordje: het regelnummer van de fout. 1d en 1e (vermoeden en herstel) maken de leerlingen aan het begin van het zelfstandig werken af.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A: de leerling denkt dat elke melding een syntaxfout is. Vraag: "Is het programma begonnen?"
- Moment 1, antwoord C: de leerling ziet dat de programmeur iets vergeten is (`int`), maar let niet op het moment. Een denkfout geeft geen melding.
- Moment 2, antwoord B (regel 6): de leerling leest van boven naar beneden en stopt bij het eerste regelnummer.
- Moment 2, antwoord A of C: de leerling heeft de melding niet gelezen.
- Moment 3, antwoord A: de redenering is omgedraaid. Wat boven een print staat die klopt, is juist bewezen goed.
- Moment 3, antwoord D: de leerling vergeet dat de uitkomst van het hele programma nog steeds fout is.
- Moment 4, antwoord 9: de leerling wijst de regel aan waar de korting wordt uitgerekend. De print na regel 9 klopte (15.0).
- Moment 4, antwoord 7 of 8: de leerling zoekt op gevoel en heeft de prints niet gebruikt.

## Zelfstandig werken

**Slide 14, 9 minuten.** Begin pas als moment 4 goed ging. Anders doe ik eerst opdracht 1d en 1e klassikaal en kort ik de tijd in.

De instructie telt mee in de negen minuten en staat ook op de slide:

- Wat: eerst 1d en 1e; havo daarna opdracht 2 en 3a tot en met 3d, vwo daarna opdracht 3a tot en met 3d en opdracht 4. Wie bij moment 4 onder de balk bleef, werkt eerst met mij aan 1d en 1e.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond. Eerst voorspellen, dan pas uitvoeren.
- Hoe lang: negen minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee en geef geen cijfer. Wat in de tabel huiswerk heet, doe je thuis.
- Klaar: opdracht 6.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 1d, 1e | vastzetting | Vermoeden en herstel van opdracht 1 | in de les | in de les |
| 2 | vastzetting | Zes situaties: welke soort fout? | in de les | overslaan |
| 3 | vastzetting | Een foutmelding met drie blokken lezen | 3a tot en met 3d in de les, 3e en 3f huiswerk | 3a tot en met 3d in de les, 3e en 3f huiswerk |
| 4 | verdieping | Zelf een denkfout opsporen op de computer, met een logboek | huiswerk (4a tot en met 4c) | in de les |
| 5 | verdieping | Een programma met drie fouten, van elke soort één | extra | huiswerk |
| 6 | synthese | Maak een fout voor je buur | extra | extra |

Wat de leerling in negen minuten doet. Havo: 1d en 1e afmaken (2 minuten), opdracht 2 (3 minuten), opdracht 3a tot en met 3d (4 minuten: vier korte vragen bij de melding); alles op papier. Vwo: 1d en 1e (2 minuten), opdracht 3a tot en met 3d (3 minuten), en beginnen aan opdracht 4 op de computer (4 minuten: overtypen en naspelen); de rest van opdracht 4 gaat mee naar huis. Opdracht 3e en 3f (waar zit de oorzaak, en het herstel) passen niet in negen minuten en zijn voor beide routes huiswerk; wie tijd over heeft, maakt ze in de les.

Huiswerk: havo opdracht 3e en 3f en opdracht 4a tot en met 4c, ongeveer 20 minuten, waarvan 15 met een computer. Vwo opdracht 3e en 3f, de rest van opdracht 4 en opdracht 5, ongeveer 25 minuten.

Ik loop eerst langs de leerlingen die bij moment 4 geen 10 hadden. Ik geef opmerkingen, geen cijfer. Naast de vragen over de taak stel ik er een over de aanpak: "Waarom zet je de print juist daar?" Wie mij roept met "hij doet het niet", krijgt drie vragen terug: "Welke soort fout? Wat verwachtte je? Waar heb je een print gezet?"

## Afsluiting (exit-ticket)

**Slide 15, 4 minuten.** Een foutmelding met twee blokken en drie vragen, op een briefje met naam, inleveren bij de deur:

1. Welke soort fout is dit? (doel 1; antwoord: een uitvoeringsfout, het programma was gestart en stopte met een melding)
2. Op welke regel ging het stuk? (doel 2; antwoord: regel 9, het onderste blok)
3. Je krijgt 12, je verwachtte 15. Wat doe je eerst? (doel 3; antwoord: naspelen met een vaste, kleine invoer waarvan je de uitkomst kent; wie daarna "een print halverwege" noemt, heeft ook de tweede stap)

Na de les noteer ik per antwoord het percentage. Vraag 1: uitvoeringsfout … %, syntaxfout … %, denkfout … %. Vraag 2: regel 9 … %, regel 12 … %, anders … %. Vraag 3: naspelen met een vaste invoer … %, een print halverwege erbij … %, de code doorlezen of het vragen … %, anders … %. Wie "de code nog eens doorlezen" of "het vragen" schrijft, heeft de aanpak nog niet.

Is minder dan 80% goed bij vraag 1, dan neem ik de drie soorten aan het begin van D2.3 uitgebreider door bij de ophaalvraag over de drie soorten fouten. Is minder dan 80% goed bij vraag 3, dan laat ik de klas daar eerst de vijf stappen noemen.

**Slide 16, 1 minuut.** Vooruitblik: vandaag wist je al dat er een fout was. In D2.3 kies je de invoer waarmee je een fout vindt voordat iemand anders hem vindt.

## Differentiatie havo/vwo

- **Havo:** de drie soorten herkennen (opdracht 2, vastzetting), een melding met drie blokken lezen (opdracht 3, vastzetting; de oorzaak en het herstel thuis) en de vijf stappen volgen als de prints al gezet zijn (opdracht 1). Zelf prints plaatsen komt in het huiswerk (opdracht 4a tot en met 4c), met een logboek dat de stappen voorschrijft (verdieping).
- **Vwo:** slaat opdracht 2 over en plaatst in de les zelf de prints (opdracht 4, verdieping). In 4d vindt vwo na het herstel een tweede fout die alleen bij een bepaalde invoer zichtbaar wordt, en legt uit waarom de eerste test hem niet liet zien. Dat is de aanloop naar randgevallen in D2.3. In het huiswerk (opdracht 5, verdieping) zit van elke soort één fout in hetzelfde programma en bepaalt de leerling zelf de volgorde.
- **Sneller klaar (beide):** opdracht 6 (synthese), zelf een fout verstoppen voor je buur.
- **Meer steun nodig:** opdracht 1 nog een keer, nu met een eigen invoer (`[40, 10]`), en opdracht 2.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Een fout die onderweg een melding geeft | uitvoeringsfout | Het programma start, stopt op een regel en geeft een melding | `ZeroDivisionError` op slide 9 | Een programma dat niet eens start |
| Een fout zonder melding | denkfout | Het programma doet wat er staat, maar niet wat je bedoelde | `Gemiddelde: 3.0` op slide 4, klik 3 | Een typfout in een naam |
| Het zoekgebied kleiner maken | inperken | Met een print halverwege weten in welke helft de fout zit | De print na regel 7 op slide 11 | Net zo lang iets veranderen tot het werkt |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Geen foutmelding betekent dat het programma goed is | Leerling levert in zodra het draait; exit-ticket vraag 1 met "denkfout" bij een melding | Eerst laten voorspellen of er een melding komt (slide 4) | Slide 4, klik 3: 3.0 zonder melding. "Wat verwachtte je?" | Hypothese |
| De fout zit op de regel die de melding noemt | Antwoord B bij moment 2; leerling verandert regel 5 op slide 9 | Op slide 9 de vraag "Is regel 5 fout?" stellen | Slide 9, klik 4: de oorzaak zit bij de aanroep | Hypothese |
| Een foutmelding lees je van boven naar beneden | Leest de eerste regel voor en stopt; "regel 12" bij exit-ticket vraag 2 | Op slide 9 zeggen waarom ik onderaan begin | "Begin onderaan": de laatste regel eerst | Hypothese |
| Debuggen is net zo lang iets veranderen tot het werkt | Antwoord "iets veranderen" bij exit-ticket vraag 3; verandert drie dingen tegelijk | Op slide 11 eerst het vermoeden met "want" | Eerst het vermoeden opschrijven met "want", dan één ding veranderen | Hypothese |
| Als de fout weg is bij mijn invoer, is hij weg | Test alleen de invoer van het naspelen (opdracht 4e) | Op slide 11, klik 7, een tweede invoer laten narekenen | Slide 11, klik 7: een tweede invoer. Opdracht 4d | Hypothese |
| Een print erbij zetten is geklungel | Leerling staart naar de code bij moment 4 | Op slide 11 eerst laten voorspellen wat de print laat zien | Slide 11, klik 3: zeven regels weggestreept met één print | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- D2.2` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Computers met Python 3 voor opdracht 4 (vwo in de les, havo thuis) en opdracht 5. Welke editor maakt niet uit; Thonny is een voorbeeld. Zet het programma van opdracht 4 zo mogelijk vooraf klaar, dat scheelt overtypen.
- De foutmeldingen op de slides, het werkblad en in de antwoorden zijn die van Python 3.11 en nieuwer (nagelopen met Python 3.11, 3.12 en 3.13 op 2026-12-06). Wat er per versie en per editor verschilt:
  - **Streepjes en dakjes.** Vanaf 3.11 zet Python onder sommige coderegels in de melding een regel met `~~~` en `^^^` die het stuk aanwijst waar het misging. Welke regels zo'n aanwijzing krijgen, verschilt tussen 3.11, 3.12 en 3.13 (3.13 zet hem ook onder een aanroep die de hele regel beslaat). Daarom zijn die regels weggelaten uit de meldingen met meerdere blokken (slide 9, 10 en 15, opdracht 3). Alleen de korte meldingen met één blok hebben er een (slide 2, en versie 1 en 2 van het ontdekken in de antwoorden); die zijn in 3.11 tot en met 3.13 gelijk. Zeg dit bij slide 9 tegen de klas.
  - **Python 3.10** heeft dezelfde teksten, maar helemaal geen streepjes en dakjes onder de regels van een uitvoeringsfout.
  - **Python 3.9 en ouder:** de syntaxfout van versie 1 (slide 4, opdracht Ontdekken) heet daar `SyntaxError: invalid syntax` in plaats van `expected ':'`, en de hint `Did you mean: 'naam'?` (slide 2, versie 2) ontbreekt. In opdracht 2 heet situatie 1 daar `SyntaxError: unexpected EOF while parsing` en situatie 4 `IndentationError: expected an indented block`, zonder het stuk over de `if`. De leesvolgorde van onder naar boven blijft gelijk.
  - **De editor.** Op het scherm staat bij `File` het volledige pad van het bestand; de slides laten alleen de bestandsnaam zien. Thonny toont de melding in het rood in het venster Shell.
- Slide 9 gebruikt `FoutLezer` (dient doel 2) en slide 11 `FoutZoeker` (dient doel 3), allebei uit de map `components/` van deze les. Ze hangen alleen aan het kliknummer, dus teruggaan en verder klikken kan altijd.

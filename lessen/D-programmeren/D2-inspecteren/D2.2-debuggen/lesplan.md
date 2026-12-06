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

1. van een fout zeggen of het een syntaxfout, een uitvoeringsfout of een denkfout is, aan de hand van het moment waarop je hem merkt (vóór de start, onderweg met een melding, of pas aan de uitkomst);
2. in een foutmelding met meerdere blokken aanwijzen wat er misging, op welke regel het programma stukging en welke aanroep daarheen leidde;
3. een denkfout opsporen met de vaste aanpak: naspelen, inperken met een print, een vermoeden opschrijven, herstellen en opnieuw testen.

Waarom dit ertoe doet: elk programma heeft eerst fouten. In het practicum (D1.22 tot en met D1.25) hebben de leerlingen gemerkt hoeveel tijd zoeken kost. Wie een vaste aanpak heeft, zoekt gericht en hoeft niet te wachten tot iemand komt helpen. Eindterm D2 vraagt dat je gegeven code kunt aanpassen na evaluatie: een fout vinden en herstellen is daarvan de eerste vorm.

De doelen komen op slide 6, na de drie kapotte programma's. Dat is een bewuste keuze: de leerlingen zien eerst zelf dat fouten zich op drie verschillende momenten laten merken, daarna krijgen de soorten een naam.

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

Loopt de les uit: op slide 9 sla ik klik 3 over (het middelste blok) en ga ik van "waar ging het stuk" meteen naar "waar zit de oorzaak". Scheelt dat te weinig, dan vervalt de tweede print op slide 11 (klik 4 vertel ik in één zin) en kort ik het zelfstandig werken in; havo maakt opdracht 3 dan helemaal thuis. Controle 4 en het exit-ticket sla ik nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Een foutmelding van vijf regels uit een programma van drie regels: een `NameError` met een typfout. Waar kijk je het eerst? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: A (regel 3, een naam is verkeerd getypt).
- Wie B kiest, leest de melding niet en begint bovenaan in zijn programma.
- Wie C kiest, leest het regelnummer wel en de laatste regel niet.
- Wie D kiest, denkt dat het programma gewoon doorloopt. Een foutmelding betekent dat het gestopt is.
- Brug: "Deze fout wijst Python zelf aan. Vandaag: fouten waarbij Python minder helpt."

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
3. Slide 4: per versie eerst handen ("Wie had dat Som: op het scherm komt?"), dan klikken.
4. Vraag d van het werkblad: "Welke van de drie is het gevaarlijkst?" Twee leerlingen antwoorden met een reden. Daarna pas slide 5.

Ik zeg tot slide 5 niets over soorten. Vraag die helpt: "Tot welke regel komt de computer?"

De vijf stappen van stap 3 staan niet als lijst op een slide. Ze staan als balk boven het beeld van slide 11 en lichten één voor één op terwijl ik ze voordoe. Op het werkblad staan ze bovenaan.

## Voordoen (hardop denken)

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
| 1 | Naspelen | "Ik maak de fout opnieuw, met een invoer die ik uit mijn hoofd kan narekenen: 6, 4 en 8. Het laagste cijfer telt niet mee. De 4 valt af: 6 plus 8 is 14, gedeeld door 2 is 7. Ik krijg 4,67. Nu heb ik de fout vast." |
| 2 | Inperken | "Ik zet een print halverwege, na de lus. Vóór ik uitvoer zeg ik wat ik verwacht: laagste 4, totaal 6 + 4 + 8 = 18." |
| 3 | Inperken | "Klopt. Alles tot en met regel 7 is goed. De fout zit in regel 8 of 9. Ik heb in één keer zeven regels weggestreept. Mijn zoekgebied was negen regels, nu nog twee." |
| 4 | Inperken | "Nog een print, na regel 8. Ik verwacht 18 min 4 is 14. Klopt ook. Er is één regel over." |
| 5 | Vermoeden | "Mijn vermoeden: 14 wordt gedeeld door 3, want er zijn 3 cijfers. Maar er tellen er maar 2 mee. Ik verander nog niets: eerst de zin met 'want'." |
| 6 | Herstellen | "Ik verander één ding: delen door één minder. De prints haal ik weg." |
| 7 | Opnieuw testen | "Dezelfde invoer opnieuw: 7.0. En een tweede invoer om zeker te zijn: 8, 2, 6 en 10. De 2 valt af, 8 + 6 + 10 is 24, gedeeld door 3 is 8. Het programma zegt ook 8.0." |

Vóór klik 3 en vóór klik 4 zegt de klas wat de print laat zien; daarna klik ik. Na klik 3 leg ik het verband met hoger of lager uit D1.9: elke print gooit een stuk weg. En met het zoekgebied uit D1.23: in het practicum was het zoekgebied klein omdat je na elke functie testte; bij code die al af is, maak je het zelf klein met prints.

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment antwoordt iedereen tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft.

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

**Slide 14, 9 minuten.** Alleen starten als moment 4 goed ging. Anders doe ik eerst opdracht 1d en 1e klassikaal en kort ik de tijd in.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 1d, 1e | Vermoeden en herstel van opdracht 1 | in de les | in de les |
| 2 | Zes situaties: welke soort fout? | in de les | overslaan |
| 3 | Een foutmelding met drie blokken lezen | 3a tot en met 3d in de les, 3e en 3f huiswerk | 3a tot en met 3d in de les, 3e en 3f huiswerk |
| 4 | Zelf een denkfout opsporen op de computer, met een logboek | huiswerk (4a tot en met 4c) | in de les |
| 5 | Een programma met drie fouten, van elke soort één | extra | huiswerk |
| 6 | Maak een fout voor je buur | extra | extra |

Wat de leerling in negen minuten doet. Havo: 1d en 1e afmaken (2 minuten), opdracht 2 (3 minuten), opdracht 3a tot en met 3d (4 minuten: vier korte vragen bij de melding); alles op papier. Vwo: 1d en 1e (2 minuten), opdracht 3a tot en met 3d (3 minuten), en beginnen aan opdracht 4 op de computer (4 minuten: overtypen en naspelen); de rest van opdracht 4 gaat mee naar huis. Opdracht 3e en 3f (waar zit de oorzaak, en het herstel) passen niet in negen minuten en zijn voor beide routes huiswerk; wie tijd over heeft, maakt ze in de les.

Huiswerk: havo opdracht 3e en 3f en opdracht 4a tot en met 4c, ongeveer 20 minuten, waarvan 15 met een computer. Vwo opdracht 3e en 3f, de rest van opdracht 4 en opdracht 5, ongeveer 25 minuten.

Ik loop eerst langs de leerlingen die bij moment 4 geen 10 hadden. Wie mij roept met "hij doet het niet", krijgt drie vragen terug: "Welke soort fout? Wat verwachtte je? Waar heb je een print gezet?"

## Afsluiting (exit-ticket)

**Slide 15, 4 minuten.** Een foutmelding met twee blokken en drie vragen, op een briefje met naam, inleveren bij de deur:

1. Welke soort fout is dit? (doel 1; antwoord: een uitvoeringsfout, het programma was gestart en stopte met een melding)
2. Op welke regel ging het stuk? (doel 2; antwoord: regel 9, het onderste blok)
3. Je krijgt 12, je verwachtte 15. Wat doe je eerst? (doel 3; antwoord: naspelen met een vaste, kleine invoer waarvan je de uitkomst kent; wie daarna "een print halverwege" noemt, heeft ook de tweede stap)

Na de les sorteer ik de briefjes op vraag 3. Wie "de code nog eens doorlezen" of "het vragen" schrijft, heeft de aanpak nog niet.

**Slide 16, 1 minuut.** Vooruitblik: vandaag wist je al dat er een fout was. In D2.3 kies je de invoer waarmee je een fout vindt voordat iemand anders hem vindt.

## Differentiatie havo/vwo

- **Havo:** de drie soorten herkennen (opdracht 2), een melding met drie blokken lezen (opdracht 3; de oorzaak en het herstel thuis) en de vijf stappen volgen als de prints al gezet zijn (opdracht 1). Zelf prints plaatsen komt in het huiswerk (opdracht 4a tot en met 4c), met een logboek dat de stappen voorschrijft.
- **Vwo:** slaat opdracht 2 over en plaatst in de les zelf de prints (opdracht 4). In 4d vindt vwo na het herstel een tweede fout die alleen bij een bepaalde invoer zichtbaar wordt, en legt uit waarom de eerste test hem niet liet zien. Dat is de aanloop naar randgevallen in D2.3. In het huiswerk (opdracht 5) zit van elke soort één fout in hetzelfde programma en bepaalt de leerling zelf de volgorde.
- **Sneller klaar (beide):** opdracht 6, zelf een fout verstoppen voor je buur.
- **Meer steun nodig:** opdracht 1 nog een keer, nu met een eigen invoer (`[40, 10]`), en opdracht 2.

## Misconcepties

| Misconceptie | Hoe je hem herkent | Wat helpt |
| --- | --- | --- |
| Geen foutmelding betekent dat het programma goed is | Leerling levert in zodra het draait | Slide 4, klik 3: 3.0 zonder melding. "Wat verwachtte je?" |
| De fout zit op de regel die de melding noemt | Antwoord B bij moment 2; leerling verandert regel 5 op slide 9 | Slide 9, klik 4: de oorzaak zit bij de aanroep |
| Een foutmelding lees je van boven naar beneden | Leest de eerste regel voor en stopt | "Begin onderaan": de laatste regel eerst |
| Debuggen is net zo lang iets veranderen tot het werkt | Verandert drie dingen tegelijk, weet niet wat hielp | Eerst het vermoeden opschrijven met "want", dan één ding veranderen |
| Als de fout weg is bij mijn invoer, is hij weg | Test alleen de invoer van het naspelen | Slide 11, klik 7: een tweede invoer. Opdracht 4d |
| Een print erbij zetten is geklungel | Leerling staart naar de code | Slide 11, klik 3: zeven regels weggestreept met één print |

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
- Slide 9 gebruikt `FoutLezer` en slide 11 `FoutZoeker`, allebei uit de map `components/` van deze les. Ze hangen alleen aan het kliknummer, dus teruggaan en verder klikken kan altijd.

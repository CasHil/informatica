# Lesplan J1.5: Objectgeoriënteerd: gegevens en gedrag samen

| | |
| --- | --- |
| **Code** | J1.5 |
| **Domein** | J Programmeerparadigma's (keuzethema), subdomein J1 Alternatief paradigma |
| **Eindtermen** | J1 (van minstens één extra paradigma de kenmerken beschrijven en er programma's in ontwikkelen: het objectgeoriënteerde paradigma, met gegevens en gedrag samen in een object) |
| **Niveau** | havo en vwo, met een basisroute en een verdiepingsroute bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | J1.4 Recursie in plaats van lussen |
| **Volgende les** | J1.6 Overerving en polymorfie |
| **Voorkennis** | een methode aanroepen met een punt (`scores.append(12)`, `naam.upper()`; D1.13, D1.15); functies met parameters en `return` (D1.10, D1.11); `if` (D1.5); het kader met tijdelijke vakjes dat bij een aanroep ontstaat en verdwijnt (D1.12); een dictionary per ding met sleutels als eigenschappen (D1.16, D1.17); het woord paradigma, de naam objectgeoriënteerd en toestand (J1.1); zuivere functie en bijwerking (J1.2) |

**Aanname.** Uit de echte J1.1 tot en met J1.4 reken ik op: het woord paradigma, de vier namen (imperatief, functioneel, objectgeoriënteerd, logisch) en toestand als "wat er op één moment in alle vakjes staat" (J1.1); zuivere functie en bijwerking (J1.2); en niets uit J1.3 of J1.4. Havo-leerlingen hebben D1.26 en D1.27 (klassen en objecten) niet gehad, dus ik begin bij nul: klasse, object, attribuut, `__init__`, `self`, methode. Vwo-leerlingen kennen ze wel; voor hen is dit een snelle herhaling met een ander perspectief (het object beheert zijn eigen gegevens) en een verdiepingsroute. Het woord methode ken ik uit D1.13 en D1.15 (`append`, `upper`); ik gebruik het op dezelfde manier. Een methode als `opnemen` verandert het object en heeft dus een bijwerking in de zin van J1.2: dat zeg ik op slide 13 eerlijk, zodat J1.7 erop kan bouwen. J1.6 en J1.7 gebruiken de woorden klasse, object, methode, attribuut en `self` zoals hier, en de klasse `Rekening` met `storten` en `opnemen`. De les belooft in de afsluiting alleen dat J1.6 over klassen gaat die van elkaar afstammen; ik doe daar niets voor.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. bij een klasse met `__init__` en een methode **voorspellen** wat er met twee objecten van die klasse gebeurt (toepassen). Je laat het zien door op te schrijven welke attributen elk object heeft, welk object `self` is en wat de saldo's na een aanroep zijn;
2. een methode **schrijven** die naar de gegevens van zijn eigen object (`self`) kijkt, een beslissing neemt en die gegevens verandert (toepassen). Je laat het zien door de methode op papier te schrijven;
3. twee kenmerken van het objectgeoriënteerde paradigma **benoemen** (begrijpen). Je laat het zien door ze in eigen woorden op te schrijven: gegevens en gedrag zitten samen in één object, en je gebruikt het object via zijn methoden.

Waarom dit ertoe doet: bijna elk groot programma, van een app tot een spel, is opgebouwd uit dingen met gegevens en gedrag. Wie ziet dat een lijst of een tekst al zo werkt (`append`, `upper`), leest ook andermans code beter. En bij een keuze voor een paradigma (J2) kun je dit paradigma afwegen tegen lussen en functies.

De slide toont per doel het werkwoord en het criterium. De doelen komen op slide 6, na het spel. Dat is een bewuste keuze: de leerlingen vinden eerst zelf dat een kaart zijn eigen saldo kan bewaken, en dan pas krijgt het een naam.

Vaste woorden in deze les: een **klasse** is de mal (het woord "mal" gebruik ik als beeld, "klasse" als vakterm). Een **object** is één ding dat met de mal is gemaakt. Een **attribuut** is een gegeven van een object (`noor.saldo`). Een **methode** is een functie in een klasse (het woord uit D1.15). Ik teken een object als een **kaart** met **naamkaartjes** eraan, en het kaartje `self` hangt tijdens een methode aan het object waar de methode voor werkt. Ik zeg "een object maken", niet "instantiëren". Een **bericht** sturen is een methode aanroepen: een beeldspraak die alleen in het spel en op slide 4 voorkomt.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Vraag over `scores.append(12)`, wisbordjes, en een mondelinge vraag uit B3.1 | Schrijft een letter, houdt het bordje omhoog, antwoordt |
| 0:04 | Ontdekken | 3, 4, 5 | Speelt het programma met drie kaarten, daarna de animatie | Bedenkt wat misgaat en wie beslist, voorspelt per klik |
| 0:12 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:13 | Uitleg stap 1 en voordoen | 7 | Speelt de computer: een object maken met `__init__` | Voorspelt de tweede kaart |
| 0:18 | Controle 1 | 8 | Wisbordvraag | Schrijft, steekt op |
| 0:20 | Uitleg stap 2 en voordoen | 9 | Speelt de computer: een methode aanroepen | Zegt bij elke aanroep wie `self` is |
| 0:25 | Controle 2 | 10 | Wisbordvraag | Schrijft, steekt op |
| 0:27 | Uitleg stap 3 en voordoen | 11 | Speelt de computer: `opnemen` met een `if` | Voorspelt de uitvoer |
| 0:30 | Controle 3 | 12 | Wisbordvraag over twee rekeningen | Schrijft, steekt op |
| 0:32 | Uitleg stap 4 | 13 | Zet dictionary en object naast elkaar | Zegt twee kenmerken na |
| 0:34 | Begeleide inoefening en controle 4 | 14 | 1a op het bord, daarna loslaten | Werkblad opdracht 1 |
| 0:39 | Zelfstandig werken | 15 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route, op papier |
| 0:47 | Afsluiting | 16, 17 | Exit-ticket, vooruitblik | Vult briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 7 of slide 9: 5 minuten, met een voorspelling en een vraag aan de klas tussendoor.

Optelling: 4 + 8 + 1 + 5 + 2 + 5 + 2 + 3 + 2 + 2 + 5 + 8 + 3 = 50 minuten.

Loopt de les uit: eerst vervalt de animatie op slide 4 (het spel heeft hetzelfde laten zien; scheelt twee minuten). Daarna vervalt het voorspellen per klik op slide 11 (ik klik door en zeg de regel erbij; scheelt een minuut). Is dat niet genoeg, dan kort ik het zelfstandig werken in tot vijf minuten; opdracht 3b wordt dan huiswerk. Stap 1 en 2 (slide 7 en 9), controle 1 tot en met 3 en het exit-ticket sla ik nooit over.

Huiswerk: basisroute ongeveer 25 minuten (opdracht 3c en 4, deels op de computer), verdiepingsroute ongeveer 40 minuten (opdracht 4, 5, 6, op de computer). Wat van de eigen route in de les niet af is, komt erbij.

## Voorkennis activeren

**Slide 2, 4 minuten.** Eén ophaalvraag uit D1.13 en D1.15: `scores.append(12)`. Wat is `scores`? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (het ding waar de methode mee werkt). `scores` is de lijst; `append` is de methode en `12` is het argument.
- Wie A (de methode) kiest, ziet niet welk deel van de zin de methode is.
- Wie C (de waarde die erbij komt) of D (het argument) kiest, zoekt het ding in de haakjes en niet voor de punt.
- Vervolgvraag, mondeling: "En in `naam.upper()`: wat is het ding en wat is de methode?" `naam` en `upper`. Het ding voor de punt wordt vandaag `self`.

Tweede ophaalvraag, mondeling, uit B3.1: "Een garagedeur heeft één knop. Wat is de toestand en wat is de invoer?" De toestand is open of dicht, de invoer is op de knop drukken. Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Straks is het saldo de toestand van de kaart en een bericht de invoer. Wie de knop als toestand noemt, verwart toestand en invoer.

Valt de ophaalvraag tegen (minder dan 80% goed), dan schrijf ik drie voorbeelden op het bord (`scores.append(12)`, `naam.upper()`, `leerlingen.append("Sam")`) en laat ik de klas het ding en de methode onderstrepen. Zonder dit wordt `self` een raadsel.

Waar deze les op bouwt, uit de lessen zelf:

- D1.13 en D1.15: een methode roep je aan met een punt; eerst het ding, dan de methode.
- D1.12: een functie krijgt bij een aanroep een kader met tijdelijke vakjes; het kader verdwijnt als de functie klaar is.
- D1.16 en D1.17: een dictionary per ding met sleutels als eigenschappen. Dat gebruik ik in het spel en op slide 13 als tegenhanger.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Een ding beheert zijn eigen gegevens: niemand schrijft op zijn kaart, je stuurt een bericht en hij beslist (zelf ontdekt) | Nog geen code, geen namen |
| 1 | 7, 8 | Een klasse is de mal; `Rekening(...)` maakt een object, en `__init__` vult de nieuwe kaart met attributen via `self` | Nog geen methoden |
| 2 | 9, 10 | Een methode is een functie in de klasse; het object voor de punt wordt `self` | Nog geen `if` in een methode |
| 3 | 11, 12 | Een methode kijkt naar `self` en beslist, en meldt met `return` of het gelukt is | Geen `__str__`, geen privé-attributen, geen klasse-attributen |
| 4 | 13 | Twee kenmerken van het paradigma: gegevens en gedrag samen, en je gebruikt het object via zijn methoden | Geen overerving (J1.6), geen afweging tegen andere paradigma's (J2.1) |

Bewust niet in deze les: een klasse die een andere klasse gebruikt of erft (J1.6), `__str__` en `print(object)`, het woord "inkapseling", en `super()`. Wat J1.6 daarvan nodig heeft, vult J1.6 zelf in.

**Verbinding:** op slide 13 zet ik de dictionary van D1.16 naast het object (van dictionary naar klasse) en zeg ik dat `opnemen` een bijwerking heeft, zoals in J1.2.

**Ontdekken (slide 3, 4 en 5, 8 minuten).**

1. Slide 3, ronde 1 (2 minuten). Drie leerlingen voor de klas met een kaart: Sam saldo 100, Noor saldo 20, Daan saldo 0. Ik ben het programma. Ik pak de kaart van Noor, kras haar saldo door en schrijf -30. De klas reageert. "Kan dat bij een echte bank? Wat kan er allemaal misgaan als iedereen op elke kaart mag schrijven?" Antwoorden: een saldo onder nul, een verkeerd bedrag, iemand die de verkeerde kaart pakt.
2. Slide 3, ronde 2 (2 minuten). Nieuwe regel: ik mag niet op een kaart schrijven. Ik mag alleen iets tegen de eigenaar roepen. "Noor, stort 30." Noor schrijft 50 op haar kaart. "Noor, neem 80 op." Noor kijkt naar haar eigen kaart en zegt: dat gaat niet. "Noor, neem 15 op." Noor schrijft 35. In tweetallen vullen de leerlingen werkblad Ontdekken a en b in: wat deed elke eigenaar, en wie wist het saldo?
3. Slide 4 (3 minuten). Hetzelfde in beeld. Bij elke klik laat ik de klas eerst voorspellen: "Wat doet de kaart?" Klik 2 is de weigering. Klik 4: precies het saldo mag. De klas let op wat er met het saldo gebeurt en wie beslist; een leerling verklaart waarom de kaart bij klik 2 weigert.
4. Slide 5 (1 minuut). De ontdekking in één zin. Nu krijgt het een naam: een object.

Ik zeg tot slide 5 de woorden object, klasse en methode niet. Vragen die helpen: "Wie weet het saldo van Noor?", "Wie beslist of het mag?". Vwo-leerlingen kennen dit uit D1.26: ik vraag hen een kaart te spelen en niets te verklappen.

## Voordoen (hardop denken)

**Slide 7, 5 minuten.** De klasse `Rekening` met `__init__(self, eigenaar, saldo)` en twee objecten. Ik speel de computer, één klik per denkstap. Vaste vraag: "Aan welke kaart hangt `self`?" Ik loop de code regel voor regel na en zeg de waarden van de attributen hardop. Haken leerlingen af (ze weten niet meer aan welke kaart `self` hangt), dan zet ik de klik terug en laat ik een leerling het gele kaartje `self` aanwijzen. Vóór klik 7 voorspelt de klas de tweede kaart; een leerling verklaart waarom die eigen waarden heeft.

| Klik | Regel | Wat ik zeg |
| --- | --- | --- |
| 1 | 1 | "class: Python onthoudt de mal Rekening. Er is nog geen enkele rekening. Een mal is geen kaart." |
| 2 | 6 | "Rekening met haakjes: Python maakt eerst een nieuwe, lege kaart van de klasse Rekening." |
| 3 | 2 | "Python roept zelf `__init__` aan. `self` hangt aan de nieuwe kaart. `eigenaar` en `saldo` krijgen de waarden tussen de haakjes. Ik geef twee waarden en er zijn drie parameters: `self` vult Python zelf in." |
| 4 | 3 | "self.eigenaar: op de kaart van self komt een attribuut eigenaar, met de waarde van de parameter." |
| 5 | 4 | "Hetzelfde voor saldo. De kaart heeft nu twee attributen." |
| 6 | 6 | "`__init__` is klaar. `self` en de parameters verdwijnen. De kaart blijft en krijgt het naamkaartje sam." |
| 7 | 7 | Eerst vragen: "Wat komt er nu bij?" Dan: "Dezelfde mal, een tweede kaart: eigen eigenaar, eigen saldo." |
| 8 | 8 | "Een attribuut lezen: eerst het object, dan een punt, dan de naam van het attribuut. Net als `scores.append`, maar zonder haakjes: het is een gegeven, geen actie." |

**Slide 9, 5 minuten.** Dezelfde klasse met de methode `storten`. Vaste vraag: "Wie staat er voor de punt?"

| Klik | Regel | Wat ik zeg |
| --- | --- | --- |
| 1 | 1 | "De mal van net, met één functie erbij: `storten`. Een functie in een klasse heet een methode, het woord van scores.append." |
| 2 | 9 | "Dit ken je: een nieuwe kaart, `__init__` vult hem, naamkaartje sam." |
| 3 | 10 | "En een tweede kaart: noor." |
| 4 | 6 | "`sam.storten(30)`. Wie staat er voor de punt? Sam. Aan die kaart hangt Python het kaartje self. `bedrag` krijgt 30. Ik geef één getal en er zijn twee parameters: `self` vult Python zelf in." |
| 5 | 7 | "`self.saldo`: het saldo op de kaart van self. 100 plus 30 is 130. De kaart van Noor blijft zoals hij was." |
| 6 | 11 | "De methode is klaar. Het kaartje self verdwijnt. De kaart houdt zijn nieuwe waarde." |
| 7 | 12 | "Eén mal, twee kaarten, elk met eigen waarden. 130 en 20." |

De klas let op het kaartje `self`; een leerling verklaart waarom de kaart van Noor niet verandert. Na klik 7: "Ik typ nu `noor.storten(5)`. Aan welke kaart hangt self dan?" Aan die van Noor. "En `storten(noor, 5)`?" Dat geeft een NameError: de naam `storten` bestaat alleen in de klasse.

**Slide 11, 3 minuten.** De methode `opnemen`. Eerst voorspellen: "Wat print regel 13, wat regel 14?" De klas let op wat `self.saldo` is bij de vergelijking; een leerling verklaart waarom de weigering niets verandert. Mijn zinnen: "`noor.opnemen(50)`. Voor de punt staat noor, dus self is de kaart van Noor. Is 50 groter dan self.saldo, dat is 20? Ja, dus `return False`. Er verandert niets aan de kaart. Het object zegt nee." Dan: "`noor.opnemen(15)`. Is 15 groter dan 20? Nee. Dus het saldo wordt 5 en het object zegt True. Het programma buiten de klasse weet niet hoe `opnemen` beslist. Het vraagt het alleen."

**Slide 13, 2 minuten.** Links een dictionary, rechts een object. Klik 1: "Eerste kenmerk: het saldo en de methode zitten samen in één klasse. Je hoeft niet te onthouden welke functie bij welk ding hoort." Klik 2: "Tweede kenmerk: je zegt niet hoe het saldo verandert. Je vraagt het object iets en het object beheert zijn eigen gegevens." Dan eerlijk: "Python dwingt dit niet af. Je kunt `noor.saldo = -30` gewoon typen. In Python is het een afspraak om de methoden te gebruiken. Andere talen kunnen het afdwingen." En: "Ik vergelijk het met J1.2: `opnemen` verandert de kaart. Dat is een bijwerking. Een object is de plek waar toestand en de functies die haar veranderen bij elkaar blijven."

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje; een tweede leerling herhaalt een goed antwoord in eigen woorden. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken. De ophaalvraag (slide 2) en de voorspellingen op slide 4 en 11 zijn geen controlemomenten.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Welke regel maakt een rekening voor Yara met saldo 50? | A (`yara = Rekening("Yara", 50)`) | 1 | Terug naar slide 7, klik 2 tot en met 6; daarna schrijft iedereen de regel voor Daan met saldo 0 |
| 2 | 10 | Python voert `noor.storten(10)` uit. Wat is `self`? | C (het object van noor) | 1 | Terug naar slide 9, klik 4 en 5; een leerling loopt met een geel plakbriefje "self" naar de goede kaart |
| 3 | 12 | Twee rekeningen, `noor.opnemen(15)`: wat staat er in `sam.saldo` en `noor.saldo`? | D (100 en 5) | 1 | Slide 11 nog eens, klik 7 en 9, en de twee kaarten op het bord tekenen |
| 4 | 14 | Werkblad 1c: wat staat er na `print(b.uitlenen(), b.uitlenen())`? | True False | 2 (in 1b), 1 | 1b samen afmaken op het bord, zelfstandig werken inkorten |

**Begeleide inoefening (slide 14, 5 minuten), werkblad opdracht 1.** De klasse `Boek` voor een bibliotheek: een boek heeft een titel en onthoudt of het is uitgeleend.

- 1a (ik doe): `__init__`. "Een boek heeft een titel. Die komt van buiten, dus `self.titel = titel`. Een nieuw boek is niet uitgeleend: `self.uitgeleend = False`."
- 1b (wij doen, in tweetallen): de methode `uitlenen`. "Als het boek al is uitgeleend: `return False`. Anders: `self.uitgeleend = True` en `return True`."
- 1c (jij doet): `b = Boek("Max")` en `print(b.uitlenen(), b.uitlenen())`. Eerst voorspellen op het wisbordje, dan klikken: `True False`.

Controle 3 en 4 samen toetsen doel 2 niet apart voor schrijven op de computer; de leerlingen schrijven de methode op papier en ik loop rond. Doel 3 wordt gecontroleerd in het exit-ticket (vraag 3).

Wat de foute antwoorden betekenen:

- Ophaalvraag, antwoord A: de leerling ziet niet welk deel de methode is. C of D: zoekt het ding in de haakjes.
- Moment 1, antwoord B (`Rekening(self, ...)`): telt de parameters van `__init__` mee. C (`__init__(...)`): roept de maker zelf aan. D: ziet een object nog als een dictionary.
- Moment 2, antwoord A (de klasse): haalt mal en kaart door elkaar. B (het object van sam): heeft onthouden wat net gebeurde. D (niets): denkt dat de haakjes bepalen wat `self` is.
- Moment 3, antwoord A (85 en 5): laat beide kaarten veranderen; denkt dat `self` alle rekeningen is. B (85 en 20): haalt 15 van Sam af. C (100 en 20): ziet niet dat de opname gelukt is.
- Moment 4, antwoord False False: ziet niet dat `uitgeleend` na de eerste keer True is. True True: ziet de `if` niet. Alleen True: leest één aanroep.

## Zelfstandig werken

**Slide 15, 8 minuten.** Begin pas als moment 3 en 4 goed gingen. Gingen ze niet goed, maak dan eerst 1b samen af op het bord en kort het zelfstandig werken in; wat dan niet lukt, wordt huiswerk.

De instructie telt mee in de acht minuten en staat ook op de slide:

- Wat: basisroute opdracht 2, 3a en 3b; verdiepingsroute opdracht 3c en 5.
- Hoe: alleen, op papier. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: acht minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Opdracht 4 en verder is huiswerk.
- Klaar: opdracht 7.

| Opdracht | Soort | Inhoud | Basisroute | Verdiepingsroute |
| --- | --- | --- | --- | --- |
| 2 | vastzetting | Twee rekeningen volgen door vijf aanroepen (tabel) | in de les (4 min) | overslaan |
| 3a | vastzetting | Een fout: `self.` vergeten in `storten` (UnboundLocalError) | in de les (2 min) | overslaan |
| 3b | vastzetting | Een fout: de parameter `self` vergeten (TypeError) | in de les (2 min) | overslaan |
| 3c | verdieping | Een logische fout: `>=` in plaats van `>`, welk randgeval laat het zien | huiswerk (3 min) | in de les (3 min) |
| 4 | synthese | De klasse `Rekening` zelf typen en testen (computer) | huiswerk (15 min) | huiswerk (10 min) |
| 5 | verdieping | `overboeken(self, ander, bedrag)` schrijven | extra | in de les (5 min), op papier |
| 6 | synthese | Een klasse ontwerpen: de thermostaat (computer) | extra | huiswerk (15 min) |
| 7 | synthese | Een geschiedenis bijhouden met een lijst als attribuut | extra | extra |

Wat de leerling in acht minuten doet. Basisroute: opdracht 2 (4 minuten) en 3a en 3b (4 minuten), alles op papier. Verdiepingsroute: 3c (3 minuten) en 5 (5 minuten) op papier. Wie sneller is, begint aan 4, maar de computer opstarten kost twee minuten, dus de rest wordt huiswerk. Wie welke route neemt: ik wijs de basisroute aan voor wie bij moment 1 of 4 twijfelde, de rest kiest zelf. Wie bij moment 3 of 4 onder de balk zat, werkt de eerste minuten met mij aan de makkelijkste opdracht, opdracht 2, en gaat daarna zelfstandig verder.

Huiswerk basisroute: 3c en 4, ongeveer 25 minuten. Huiswerk verdiepingsroute: 4, 5 (uitwerken op de computer) en 6, ongeveer 40 minuten.

Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Wat ik veel zie: bij 2 het saldo van de verkeerde kaart aanpassen, bij 3a niet zien dat `saldo` zonder `self.` een gewone lokale naam is, en bij 5 de bedragen op beide kaarten vergeten. Mijn vaste vraag: "Welke kaart is self? Teken hem." Ik geef opmerkingen over de aanpak, geen cijfer. Mijn vraag op aanpakniveau: "Hoe controleer je dat je tabel klopt?"

## Afsluiting (exit-ticket)

**Slide 16, 3 minuten.** Vier vragen op een briefje, naam erop, inleveren bij de deur. Op de slide staat de klasse `Lamp` met `helderheid` en de methode `helderder`.

1. `a = Lamp()`, `b = Lamp()`, `a.helderder()`: wat zijn `a.helderheid` en `b.helderheid`? (doel 1; antwoord: 6 en 5)
2. Schrijf de methode `dimmen`: de helderheid gaat 1 omlaag, nooit onder 0. (doel 2; antwoord: `def dimmen(self):`, `if self.helderheid > 0:`, `self.helderheid = self.helderheid - 1`)
3. Noem twee kenmerken van objectgeoriënteerd programmeren. (doel 3; antwoord: gegevens en gedrag zitten samen in één object; je gebruikt het object via zijn methoden en het beheert zijn eigen gegevens)
4. Wat snap je nog niet?

Na de les noteer ik per antwoord het percentage. Vraag 1: 6 en 5 … %, 6 en 6 … %, anders … %. Vraag 2: goed … %, `self` vergeten … %, controle weggelaten … %. Vraag 3: beide kenmerken … %, één … %. Is minder dan 80% goed bij vraag 1 of 2, dan begin ik de volgende les met één extra kaartenopgave op het bord. Wie `self` vergeet of de controle weglaat, krijgt zijn briefje terug met de vraag: "Welke kaart is self? Wat moet er gebeuren als de helderheid al 0 is?" Ik beloof niets over J1.6: die les gaat over een ander idee.

Slide 17 is de vooruitblik: vandaag één klasse `Rekening`. Wat als er twee soorten rekeningen zijn die veel delen en op één punt verschillen?

## Differentiatie havo/vwo

- **Basisroute (havo en wie meer steun nodig heeft):** de gegevens van twee objecten volgen door een rij aanroepen (opdracht 2, vastzetting), fouten herkennen (3a en 3b, vastzetting) en thuis de klasse typen en testen (4). Dat is wat doel 1 en 2 vragen.
- **Verdiepingsroute (vwo en wie snel is):** slaat opdracht 2 en 3a, 3b over en werkt het randgeval uit (3c, verdieping: de grens van `>=` en `>`), schrijft `overboeken`, een methode die met een tweede object werkt (5), en ontwerpt thuis een eigen klasse met gegevens, een methode die controleert en een methode die iets verandert (6).
- **Vwo en D1.26 en D1.27:** vwo-leerlingen hebben klassen al gezien. Voor hen is nieuw: het perspectief "het object beheert zijn eigen gegevens" en het ontwerp van opdracht 6.
- **Sneller klaar (beide):** opdracht 7, een lijst als attribuut (`geschiedenis`).
- **Meer steun nodig:** bij elke opdracht de kaarten tekenen: per object een kaart met zijn attributen, en bij een aanroep een geel plakbriefje `self`. Of het spel van slide 3 nog eens met kaartjes op tafel.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Klasse | klasse | De mal waarmee je objecten maakt | `class Rekening:` | `sam`, de kaart zelf |
| Object | object | Eén ding dat met de mal is gemaakt, met eigen gegevens | `sam = Rekening("Sam", 100)` | De klasse `Rekening` |
| Methode | methode | Een functie in een klasse die met `self` bij de gegevens van haar object komt | `sam.storten(30)` | `len(lijst)` |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| `self` is de klasse of alle objecten | Moment 2 of 3, antwoord A | Slide 9: vaste vraag "Wie staat er voor de punt?" bij elke aanroep | Slide 9, klik 4 en 5: `self` hangt aan één kaart, de kaart voor de punt. De andere kaarten veranderen niet | Hypothese |
| `self` vul je zelf in bij de aanroep | Moment 1, antwoord B; de leerling schrijft `sam.storten(self, 30)` | Slide 9, klik 4: "ik geef één getal en er zijn twee parameters" | `self` vult Python zelf in: slide 9, klik 4 nog eens | Hypothese |
| Een klasse en een object zijn hetzelfde | De leerling zegt "een nieuwe klasse" als hij een object bedoelt | Slide 7, klik 1 en 2: de mal en de kaart apart laten zien | Een mal is geen kaart: slide 7, klik 1 en 2 | Hypothese |
| Zonder `self.` is het ook een attribuut | De leerling schrijft `saldo = saldo + bedrag` in een methode (3a) | Slide 7: bij elk attribuut `self.` hardop zeggen | Een gewone naam in een methode is een lokaal vakje van het kader (D1.12); het attribuut staat op de kaart. Opdracht 3a | Hypothese |
| Een methode verandert iets in het hoofdprogramma | De leerling verwacht dat `noor.opnemen(15)` ook `sam.saldo` verandert | Slide 12: eerst laten voorspellen | Slide 12 en opdracht 2: alleen de kaart van het object voor de punt verandert | Hypothese |
| Objecten maken is altijd beter dan een dictionary | De leerling zegt dit bij de afsluiting | Slide 13: de dictionary eerlijk naast het object zetten | Slide 13 en J2.1: een dictionary is korter bij gegevens zonder gedrag; een object past bij gegevens met gedrag | Hypothese |
| In Python kan niemand het saldo meer rechtstreeks veranderen | De leerling is verbaasd bij `noor.saldo = -30` | Slide 13, laatste zin: het is een afspraak | In Python is het een afspraak; andere talen dwingen het af | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- J1.5` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Drie kaarten (A5 of systeemkaarten) met een naam en een saldo (Sam 100, Noor 20, Daan 0), en een stift om op door te strepen, voor het spel op slide 3. Het spel dient het ontdekken van doel 3: een ding beheert zijn eigen gegevens.
- Computers met Python (bijvoorbeeld Thonny) voor opdracht 4, 6 en 7. De opdracht Ontdekken en opdracht 1, 2, 3 en 5 zijn op papier.
- De foutmeldingen in opdracht 3 zijn die van Python 3.11 en nieuwer (nagelopen met 3.13): `UnboundLocalError: cannot access local variable 'saldo' where it is not associated with a value` en `TypeError: Rekening.storten() takes 1 positional argument but 2 were given`. Wat op oudere versies anders is: tot en met Python 3.10 staat bij de eerste `local variable 'saldo' referenced before assignment`; tot en met Python 3.9 staat bij de tweede `storten() takes 1 positional argument but 2 were given` zonder `Rekening.`.
- Slide 4 gebruikt het eigen onderdeel `Berichten` (drie rekeningkaarten die berichten krijgen en zelf weigeren of aannemen; dient doel 3). Slide 7, 9 en 11 gebruiken de gedeelde `ObjectSpoor` (doel 1). Alles hangt alleen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld.

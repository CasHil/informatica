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

**Aansluiting op de buurlessen.** Gebruik paradigma, de vier namen en toestand uit J1.1, en zuivere functie en bijwerking uit J1.2. Havo heeft D1.26 en D1.27 (klassen en objecten) niet gehad, dus je begint bij nul; voor vwo is het een snelle herhaling met een nieuw perspectief: het object beheert zijn eigen gegevens. Het woord methode kennen ze uit D1.13 en D1.15 (`append`, `upper`). J1.6 en J1.7 gebruiken de klasse `Rekening` en de woorden uit deze les.

Woorden in deze les: **klasse** (de mal), **object** (één ding dat met de mal is gemaakt), **attribuut** (een gegeven van een object, `noor.saldo`) en **methode** (een functie in een klasse). Teken een object als een **kaart**; tijdens een methode hangt het kaartje `self` aan het object voor de punt. Zeg "een object maken", niet "instantiëren".

## Leerdoelen

Aan het eind van de les kan de leerling:

1. bij een klasse met `__init__` en een methode **voorspellen** wat er met twee objecten gebeurt (toepassen). Je laat het zien door op te schrijven welke attributen elk object heeft, welk object `self` is en wat de saldo's na een aanroep zijn.
2. een methode **schrijven** die naar de gegevens van haar eigen object kijkt, een beslissing neemt en die gegevens verandert (toepassen). Je laat het zien door de methode op papier te schrijven.
3. twee kenmerken van het objectgeoriënteerde paradigma **benoemen** (begrijpen). Je laat het zien door op te schrijven: gegevens en gedrag zitten samen in één object, en je gebruikt het object via zijn methoden.

De doelen komen op slide 6, nadat de klas in het spel heeft gezien dat een kaart zijn eigen saldo kan bewaken.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over `scores.append(12)` | Schrijft een letter op |
| 0:04 | Ontdekken | 3 tot 5 | Spel met drie kaarten, daarna de animatie | Bedenkt wat misgaat en wie beslist |
| 0:12 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:13 | Voordoen: een object maken | 7 en 8 | Speelt de computer bij `__init__`, wisbordvraag | Voorspelt de tweede kaart |
| 0:20 | Voordoen: een methode | 9 en 10 | Speelt de computer bij `storten`, wisbordvraag | Zegt bij elke aanroep wie `self` is |
| 0:27 | Uitleg: het object beslist | 11 en 12 | `opnemen` met een `if`, wisbordvraag | Voorspelt de uitvoer |
| 0:32 | Uitleg: het paradigma | 13 | Zet dictionary en object naast elkaar | Zegt twee kenmerken na |
| 0:34 | Begeleide inoefening | 14 | Werkblad 1a voor, 1b samen, 1c alleen | Werkblad opdracht 1 |
| 0:39 | Zelfstandig werken | 15 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route, op papier |
| 0:47 | Afsluiting | 16 en 17 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 7 of 9: 5 minuten, met een voorspelling tussendoor.

> **Loopt de les uit?** Laat eerst de animatie op slide 4 weg; het spel liet hetzelfde zien. Klik daarna op slide 11 door zonder te laten voorspellen. Kort zo nodig het zelfstandig werken in tot vijf minuten. Sla slide 7 en 9, de wisbordvragen en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 4 minuten.** Ophaalvraag uit D1.13 en D1.15: wat is `scores` in `scores.append(12)`? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (het ding waar de methode mee werkt).
- A: ziet niet welk deel de methode is.
- C of D: zoekt het ding tussen de haakjes in plaats van voor de punt.

Vraag daarna: "En in `naam.upper()`: wat is het ding en wat is de methode?" Het ding voor de punt wordt vandaag `self`. Tweede vraag, mondeling (B3.1): "Een garagedeur heeft één knop. Wat is de toestand, en wat is de invoer?" Straks is het saldo de toestand van de kaart en een bericht de invoer.

Valt de ophaalvraag tegen, zet dan drie voorbeelden op het bord en laat de klas het ding en de methode onderstrepen. Zonder dit wordt `self` een raadsel.

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Een ding beheert zijn eigen gegevens: je stuurt een bericht en het beslist zelf (zelf ontdekt) | Nog geen code of namen |
| 1 | 7 en 8 | Een klasse is de mal; `Rekening(...)` maakt een object en `__init__` vult het via `self` | Nog geen methoden |
| 2 | 9 en 10 | Een methode is een functie in de klasse; het object voor de punt wordt `self` | Nog geen `if` in een methode |
| 3 | 11 en 12 | Een methode kijkt naar `self`, beslist en meldt met `return` of het gelukt is | Geen `__str__`, geen privé-attributen |
| 4 | 13 | Twee kenmerken: gegevens en gedrag samen; je gebruikt het object via zijn methoden | Geen overerving (J1.6) |

**Slide 3, 4 minuten.** Drie leerlingen staan voor de klas met een kaart: Sam saldo 100, Noor 20, Daan 0. Jij bent het programma. Ronde 1: pak de kaart van Noor, kras haar saldo door en schrijf -30. Vraag: "Wat kan er misgaan als iedereen op elke kaart mag schrijven?"

Ronde 2: je mag alleen iets tegen de eigenaar roepen. "Noor, stort 30." Noor schrijft 50. "Noor, neem 80 op." Noor weigert. "Noor, neem 15 op." Noor schrijft 35. Tweetallen vullen werkblad Ontdekken a en b in.

**Slide 4, 3 minuten.** Hetzelfde in beeld. Laat bij elke klik voorspellen wat de kaart doet. Klik 2 is de weigering; bij klik 4 mag je precies je saldo opnemen.

**Slide 5, 1 minuut.** De ontdekking in één zin, en de naam: een object. Zeg tot hier de woorden object, klasse en methode niet. Vraag vwo-leerlingen die dit uit D1.26 kennen om niets te verklappen.

**Slide 11, 3 minuten.** Laat eerst voorspellen wat regel 13 en 14 printen. "`noor.opnemen(50)`: self is de kaart van Noor. Is 50 groter dan 20? Ja, dus `return False`, en er verandert niets." "`noor.opnemen(15)`: 15 is niet groter dan 20, dus het saldo wordt 5 en het object zegt True." Het programma buiten de klasse weet niet hoe `opnemen` beslist; het vraagt het alleen.

**Slide 13, 2 minuten.** Links een dictionary, rechts een object. Klik 1: gegevens en methode zitten samen in één klasse. Klik 2: je vraagt het object iets, en het object beheert zijn eigen gegevens. Vraag dan: "Waar zie je beide kenmerken in de klasse `Boek` van opdracht 1?" Goed: `titel` en `uitgeleend` zijn de gegevens, `uitlenen` is het gedrag, en ze zitten in één klasse.

Zeg er eerlijk bij dat Python dit niet afdwingt: `noor.saldo = -30` kun je gewoon typen; het is een afspraak. Koppel het aan J1.2: `opnemen` verandert de kaart, dus het heeft een bijwerking.

## Voordoen (hardop denken)

**Slide 7, 5 minuten.** De klasse `Rekening` met `__init__` en twee objecten. Vraag steeds: "Aan welke kaart hangt `self`?" Laat de klas voor klik 7 de tweede kaart voorspellen.

| Klik | Regel | Wat je zegt |
| --- | --- | --- |
| 1 | 1 | "class: Python onthoudt de mal Rekening. Er is nog geen enkele rekening. Een mal is geen kaart." |
| 2 | 6 | "Rekening met haakjes: Python maakt eerst een nieuwe, lege kaart." |
| 3 | 2 | "Python roept zelf `__init__` aan. `self` hangt aan de nieuwe kaart. Ik geef twee waarden en er zijn drie parameters: `self` vult Python zelf in." |
| 4 | 3 | "`self.eigenaar`: op de kaart van self komt het attribuut eigenaar." |
| 5 | 4 | "Hetzelfde voor saldo. De kaart heeft nu twee attributen." |
| 6 | 6 | "`__init__` is klaar. `self` en de parameters verdwijnen; de kaart blijft en krijgt het naamkaartje sam." |
| 7 | 7 | "Dezelfde mal, een tweede kaart: eigen eigenaar, eigen saldo." |
| 8 | 8 | "Een attribuut lees je met object, punt, naam. Net als `scores.append`, maar zonder haakjes: het is een gegeven, geen actie." |

**Slide 9, 5 minuten.** Dezelfde klasse met de methode `storten`. Vraag steeds: "Wie staat er voor de punt?"

| Klik | Regel | Wat je zegt |
| --- | --- | --- |
| 1 | 1 | "De mal van net, met een functie erbij: `storten`. Een functie in een klasse heet een methode." |
| 2 | 9 | "Een nieuwe kaart, `__init__` vult hem, naamkaartje sam." |
| 3 | 10 | "En een tweede kaart: noor." |
| 4 | 6 | "`sam.storten(30)`. Wie staat er voor de punt? Sam. Aan die kaart hangt het kaartje self, en `bedrag` krijgt 30." |
| 5 | 7 | "`self.saldo` is het saldo op de kaart van self: 100 plus 30 is 130. De kaart van Noor blijft zoals hij was." |
| 6 | 11 | "De methode is klaar. Het kaartje self verdwijnt; de kaart houdt de nieuwe waarde." |
| 7 | 12 | "Eén mal, twee kaarten, elk met eigen waarden: 130 en 20." |

Weet de klas niet meer aan welke kaart `self` hangt, zet de klik dan terug en laat een leerling het kaartje aanwijzen. Vraag na klik 7: "Aan welke kaart hangt self bij `noor.storten(5)`?"

## Begeleide inoefening en controle van begrip

**Slide 14, 5 minuten.** Werkblad opdracht 1, de klasse `Boek`.

- Ik doe 1a: "De titel komt van buiten, dus `self.titel = titel`. Een nieuw boek is niet uitgeleend: `self.uitgeleend = False`."
- Wij doen 1b in tweetallen: is het boek al uitgeleend, `return False`; anders `self.uitgeleend = True` en `return True`. Help met een vraag, niet met het antwoord: "Wat weet je nu al?"
- Jij doet 1c: voorspel op het wisbordje wat `print(b.uitlenen(), b.uitlenen())` geeft.

Iedereen antwoordt tegelijk. Wacht drie seconden en kies de beurt met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Welke regel maakt een rekening voor Yara met saldo 50? | A (`yara = Rekening("Yara", 50)`) | 1 | Slide 7, klik 2 tot en met 6 nog eens; laat iedereen de regel voor Daan met saldo 0 schrijven |
| 1b | 8 | Is `sam` de klasse? (ja of nee) | Nee, `sam` is een object; de klasse is `Rekening` | 1 | Slide 7, klik 1 en 2: de mal en de kaart apart |
| 2 | 10 | Python voert `noor.storten(10)` uit. Wat is `self`? | C (het object van noor) | 1 | Slide 9, klik 4 en 5; laat een leerling met een geel plakbriefje "self" naar de goede kaart lopen |
| 2b | 10 | Is `len(lijst)` een methode? (ja of nee) | Nee, er staat geen object voor de punt en er is geen `self` | 1 | Slide 9, klik 4: een methode heeft een object voor de punt |
| 3 | 12 | Twee rekeningen en `noor.opnemen(15)`: wat zijn `sam.saldo` en `noor.saldo`? | D (100 en 5) | 1 | Slide 11 nog eens en teken de twee kaarten op het bord |
| 4 | 14 | Werkblad 1c: wat print `print(b.uitlenen(), b.uitlenen())`? | `True False` | 1 en 2 | Maak 1b samen af en kort het zelfstandig werken in |

- Moment 1, B: telt `self` mee als argument. C: roept `__init__` zelf aan. D: ziet een object nog als dictionary.
- Moment 1b, ja: de leerling haalt klasse en object door elkaar.
- Moment 2, A: haalt mal en kaart door elkaar. B: onthield wat net gebeurde. D: denkt dat de haakjes bepalen wat `self` is.
- Moment 2b, ja: de leerling noemt elke functie een methode.
- Moment 3, A (85 en 5): denkt dat `self` alle rekeningen is. B: haalt 15 van Sam af. C: ziet niet dat de opname lukte.
- Moment 4, `False False`: ziet niet dat `uitgeleend` na de eerste keer True is. `True True`: leest de `if` niet.

## Zelfstandig werken

**Slide 15, 8 minuten.** Begin pas als moment 3 en 4 goed gingen. Zeg de zes punten:

1. Wat: basisroute opdracht 2, 3a en 3b; verdiepingsroute opdracht 3c en 5.
2. Hoe: alleen, op papier; de eerste twee minuten zonder hulp.
3. Hoe lang: acht minuten, met de timer.
4. Hulp: eerst je buur, dan jij.
5. Het werk: jij kijkt mee. Opdracht 4 en verder is huiswerk.
6. Klaar: opdracht 7.

Wijs de basisroute aan wie twijfelde bij moment 1 of 4; de rest kiest zelf.

| Opdracht | Soort | Inhoud | Basisroute | Verdiepingsroute |
| --- | --- | --- | --- | --- |
| 2 | vastzetting | Twee rekeningen volgen door vijf aanroepen | in de les | niet |
| 3a, 3b | vastzetting | `self.` vergeten; de parameter `self` vergeten | in de les | niet |
| 3c | verdieping | `>=` in plaats van `>`: het randgeval | huiswerk | in de les |
| 4 | synthese | De klasse `Rekening` typen en testen (computer) | huiswerk | huiswerk |
| 5 | verdieping | `overboeken`, een methode met een tweede object | extra | in de les, op papier |
| 6 | synthese | Een thermostaat ontwerpen (computer) | extra | huiswerk |
| 7 | synthese | Een geschiedenis bijhouden in een lijst | extra | extra |

Huiswerk: basisroute ongeveer 25 minuten, verdiepingsroute ongeveer 40 minuten. Wat je vaak ziet: bij opdracht 2 het saldo van de verkeerde kaart veranderen, bij 3a niet zien dat `saldo` zonder `self.` een gewone lokale naam is, en bij 5 een van beide kaarten vergeten. Vraag dan: "Welke kaart is self? Teken hem."

## Afsluiting (exit-ticket)

**Slide 16, 3 minuten.** Op de slide staat de klasse `Lamp` met `helderheid` en de methode `helderder`. Vier vragen op een briefje, met naam, inleveren bij de deur:

1. `a = Lamp()`, `b = Lamp()`, `a.helderder()`: wat zijn `a.helderheid` en `b.helderheid`? (doel 1; goed: 6 en 5)
2. Schrijf de methode `dimmen`: de helderheid gaat 1 omlaag, maar nooit onder 0. (doel 2)
3. Noem twee kenmerken van objectgeoriënteerd programmeren. (doel 3)
4. Wat snap je nog niet?

Is minder dan 80% goed bij vraag 1 of 2, begin de volgende les dan met één extra kaartenopgave op het bord. Geef wie `self` of de controle vergat het briefje terug met de vraag: "Welke kaart is self? Wat moet er gebeuren als de helderheid al 0 is?"

**Slide 17, 1 minuut.** Vooruitblik: wat als er twee soorten rekeningen zijn die veel delen en op één punt verschillen?

## Differentiatie havo/vwo

- **Basisroute (havo en wie meer steun nodig heeft):** twee objecten volgen (opdracht 2), fouten herkennen (3a en 3b) en thuis de klasse typen en testen (4).
- **Verdiepingsroute (vwo en wie snel is):** het randgeval (3c), `overboeken` (5) en thuis een eigen klasse ontwerpen (6).
- **Vwo en D1.26 en D1.27:** nieuw is het perspectief dat het object zijn eigen gegevens beheert, en het ontwerp van opdracht 6.
- **Extra (beide):** opdracht 7, een lijst als attribuut.
- **Meer steun:** teken bij elke opdracht per object een kaart met attributen, en bij een aanroep een geel plakbriefje `self`.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Klasse | klasse | De mal waarmee je objecten maakt | `class Rekening:` | `sam`, de kaart zelf |
| Object | object | Eén ding dat met de mal is gemaakt, met eigen gegevens | `sam = Rekening("Sam", 100)` | De klasse `Rekening` |
| Methode | methode | Een functie in een klasse die via `self` bij de gegevens van haar object komt | `sam.storten(30)` | `len(lijst)` |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| `self` is de klasse of alle objecten | Moment 2 of 3, A | Slide 9: vraag steeds "Wie staat er voor de punt?" | Slide 9, klik 4 en 5: `self` hangt aan één kaart | Hypothese |
| `self` vul je zelf in bij de aanroep | Moment 1, B; `sam.storten(self, 30)` | Slide 9, klik 4: één getal, twee parameters | Python vult `self` zelf in | Hypothese |
| Klasse en object zijn hetzelfde | "Een nieuwe klasse" als een object bedoeld wordt | Slide 7, klik 1 en 2: mal en kaart apart | Een mal is geen kaart | Hypothese |
| Zonder `self.` is het ook een attribuut | `saldo = saldo + bedrag` in een methode (3a) | Slide 7: zeg bij elk attribuut `self.` hardop | Een gewone naam is een vakje van het kader (D1.12); het attribuut staat op de kaart | Hypothese |
| Een methode verandert ook andere objecten | Verwacht dat `noor.opnemen(15)` ook `sam.saldo` verandert | Slide 12: eerst laten voorspellen | Opdracht 2: alleen het object voor de punt verandert | Hypothese |
| Een object is altijd beter dan een dictionary | Zegt dit bij de afsluiting | Slide 13: zet beide eerlijk naast elkaar | Een dictionary past bij gegevens zonder gedrag (J2.1) | Hypothese |
| In Python kan niemand het saldo meer rechtstreeks veranderen | Verbaasd bij `noor.saldo = -30` | Slide 13: het is een afspraak | Andere talen dwingen het af, Python niet | Hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket, gele plakbriefjes.
- Drie kaarten met een naam en een saldo (Sam 100, Noor 20, Daan 0) en een stift, voor het spel op slide 3.
- Computers met Python, bijvoorbeeld met Thonny, voor opdracht 4, 6 en 7. De rest is op papier.
- De foutmeldingen in opdracht 3 zijn die van Python 3.11 en nieuwer. Tot en met 3.10 staat bij de eerste `local variable 'saldo' referenced before assignment`; tot en met 3.9 staat bij de tweede `Rekening.` er niet voor.
- Slide 4, 7, 9 en 11 zijn interactief en werken met klikken. Bedien ze in het venster dat de klas ziet, niet in de presentatorweergave.

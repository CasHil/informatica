# Lesplan J1.7: Eén probleem, drie paradigma's

| | |
| --- | --- |
| **Code** | J1.7 |
| **Domein** | J Programmeerparadigma's, subdomein J1 Alternatief paradigma |
| **Eindtermen** | J1 (van minstens één extra paradigma de kenmerken beschrijven en er programma's in ontwikkelen en evalueren) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | J1.6 Overerving en polymorfie |
| **Volgende les** | J2.1 Welk paradigma past bij welk probleem? |
| **Voorkennis** | functies zonder bijwerkingen (J1.2), `map` en `filter` (J1.3), klasse, object, methode, overerving en polymorfie (J1.5, J1.6), lijst van dictionaries (D1.17), herschrijven met tests als vangnet (D2.5), `for`-lus met teller of lijst die opbouwt (D1.14) |

**Aanname over de buurlessen.** Nagekeken tegen de echte J1.1 tot en met J1.6. Ik reken op: paradigma, imperatief, toestand (de vakjes samen) en de vier namen (J1.1); zuivere functie en bijwerking (J1.2); `map`, `filter` en `reduce` met functies die je met `def` schrijft, en `list(...)` eromheen als vast patroon (J1.3); een klasse met `__init__`, `self` en methoden (J1.5); subklasse, overschrijven en polymorfie (J1.6). `reduce` kennen de leerlingen, maar `sum` en `len` volstaan hier. `lambda` kennen alleen vwo-leerlingen die J1.3 opdracht 4 deden; deze les gebruikt het niet. Het woord "overschrijven" gebruik ik alleen voor een methode in een subklasse (J1.6); een variabele "krijgt een nieuwe waarde". J1.4 (recursie) komt niet voor. Dit is de eerste keer dat de klas drie paradigma's naast elkaar ziet; de klasse `Product` en de subklasse `Fles` zijn nieuwe voorbeelden, J1.6 gebruikt rekeningen.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. in een programma van hoogstens vijftien regels aanwijzen aan welk kenmerk je het paradigma ziet (een variabele die verandert in een lus, functies zonder bijwerkingen met `map` of `filter`, een klasse met gegevens en gedrag) en zeggen welk paradigma overheerst;
2. een imperatief programma met een lus omzetten naar een functionele versie met `filter`, `map` en `len`, en met tests laten zien dat het gedrag gelijk is gebleven;
3. voor een nieuwe eis aanwijzen op welke plek je in elk van de drie programma's ingrijpt.

Waarom dit ertoe doet: wie maar één manier van denken kent, lost elk probleem op dezelfde manier op. Wie drie manieren naast elkaar heeft gezien op hetzelfde probleem, ziet wat elke manier makkelijk en moeilijk maakt. Dat is de basis voor J2.1, waar de leerlingen gaan kiezen.

De doelen komen op slide 9, na de ontdekking: de klas heeft dan zelf gezien waar de drie programma's verschillen, en ik geef de verschillen daarna een naam.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over bijwerkingen, wisbordjes | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3 | Laat de mand en de regel zien | Rekent het totaal uit |
| 0:05 | Ontdekken | 4, 5, 6 | Laat de drie programma's zien, één per slide | Leest, vat samen |
| 0:08 | Ontdekken | 7 | Geeft de opdracht met twee zoekvragen | Zoekt in tweetallen op het werkblad (opdracht 1) |
| 0:10 | Ontdekken | 8 | Bedient de animatie, eerst voorspellen | Voorspelt, vergelijkt met zijn eigen antwoord |
| 0:12 | Leerdoelen | 9 | Noemt de doelen en het waarom | Luistert |
| 0:13 | Uitleg stap 1 | 10 | De drie kenmerken | Wijst ze aan in de drie programma's |
| 0:15 | Controle 1 | 11 | Wisbordvraag: welk paradigma overheerst | Schrijft, steekt op |
| 0:17 | Voordoen | 12 | Zet een lus om naar `filter`, met de tests als vangnet | Voorspelt wat de verkeerde stap breekt |
| 0:24 | Controle 2 | 13 | Wisbordvraag over `len` | Schrijft, steekt op |
| 0:26 | Uitleg stap 2 | 14 | Nieuwe eis: de fles | Zoekt in tweetallen waar hij ingrijpt (opdracht 4) |
| 0:28 | Controle 3 | 15 | Wisbordvraag: waar blijft de lus gelijk | Schrijft, steekt op |
| 0:30 | Begeleide inoefening | 16 | Ik doe, wij doen, jij doet met `lange_namen` | Opdracht 2; controle 4 met de regel op het wisbordje |
| 0:35 | Zelfstandig werken | 17 | Loopt rond, begint bij de twijfelaars | Eigen route (11 minuten) |
| 0:46 | Afsluiting | 18 | Exit-ticket | Schrijft het briefje |

Optelling: 3 + 2 + 3 + 2 + 2 + 1 + 2 + 2 + 7 + 2 + 2 + 2 + 5 + 11 + 4 = 50 minuten.

Loopt de les uit: klik 2 van slide 12 (de verkeerde `>`) laat ik vervallen en ik verwijs naar D2.5; dat scheelt twee minuten. Daarna kort ik het zelfstandig werken in: opdracht 3b en 5 worden huiswerk. Controle 3 en het exit-ticket sla ik nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit J1.2: welke functie heeft een bijwerking? Vier functies van één regel. Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: C (`noteer` doet `lijst.append(x)`: er verandert iets buiten de functie).
- Wie A, B of D kiest, ziet "geeft iets terug" als een bijwerking. Een `return` verandert niets buiten de functie.
- Vervolgvraag, mondeling: "Welk paradigma uit J1.1 vermijdt bijwerkingen?" Functioneel.
- Brugzin: "Vandaag lossen we één probleem op in drie paradigma's. Dan zie je het verschil."

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen doet de leerling iets.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 8 | Dezelfde uitkomst, maar wat verandert en waar de regel woont verschilt (zelf ontdekt) | Nog geen namen, nog geen oordeel |
| 1 | 10 | Een paradigma herken je aan een kenmerk: veranderende variabele, functie zonder bijwerking, gegevens en gedrag samen | Geen "welke is beter": dat is J2.1 |
| 2 | 12 | Omzetten van lus naar `filter` en `len`, in kleine stappen met tests | Geen `reduce`, geen `lambda`, geen recursie |
| 3 | 14 | Een nieuwe eis grijpt in elk paradigma ergens anders in | Geen keuze welke het best past: dat is J2.1 |

**Ontdekken (slide 3 tot en met 8, 9 minuten).**

1. Slide 3. De mand en de regel (vanaf 5 euro 1 euro korting). "Wat betaal je?" Iedereen schrijft het getal op. Antwoord: 18. Wie 20 zegt, vergat de korting; wie 19 zegt, gaf maar één product korting.
2. Slide 4 tot en met 6. Eén minuut per programma, alleen lezen en in eigen woorden samenvatten. Ik leg niets uit. Op het werkblad (opdracht 1) staan alle drie de programma's compleet; op de slides staat het belangrijkste stuk.
3. Slide 7. In tweetallen, twee minuten, per programma twee dingen: welke variabele verandert, en waar staat de kortingsregel. Verwacht: Sam: `som` en `prijs` veranderen, de regel staat in de lus. Noor: niets verandert, de regel staat in `met_korting`. Daan: `som` verandert, de regel zit bij het product.
4. Slide 8. De animatie. Eerst voorspellen ("Wat zie je bij Sam gebeuren?"), dan klikken. Klik 4 vat samen.
5. Een leerling zegt in eigen woorden wat de drie programma's gemeen hebben (dezelfde uitkomst) en waarin ze verschillen. Pas daarna slide 9.

Vragen die helpen: "Waar is de regel voor de korting?", "Wat is er aan het eind van Noors programma veranderd?" (niets).

## Voordoen (hardop denken)

**Slide 12, 7 minuten.** Ik zet `aantal_voldoende` om van lus naar `filter`. De drie tests staan rechts en blijven gelijk. Eén klik per stand.

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Dit is imperatief. De lus loopt langs de cijfers, de `if` kiest, `aantal` telt op. Eén variabele verandert: `aantal`. Rechts staan drie tests, ze zijn groen. Dat is mijn vangnet." |
| 1 | "Stap 1: de voorwaarde krijgt een eigen functie, `is_voldoende`. Waarom? Een filter heeft straks een functie nodig die ja of nee zegt. Ik verander niets aan het gedrag, dus de tests blijven groen." |
| 2 | Eerst vragen: "Nu zet ik de lus om naar `filter`. Wat gebeurt er als ik per ongeluk `>` typ in plaats van `>=`? Welke test wordt rood?" De klas voorspelt. Dan klikken. "De eerste: 5,5 is nu geen voldoende meer. Ik kreeg 1, ik had 2 verwacht. De test van de grens ving het. Daarom schrijf je tests bij een randgeval." |
| 3 | "Terug naar `>=`. Groen. Kijk wat er weg is: geen `aantal = 0`, geen `aantal = aantal + 1`, geen lus. `filter` houdt de voldoendes over, `len` telt ze. Nergens verandert een variabele." |

Wat ik hardop benoem: de volgorde. Eerst een stap waar het gedrag niet verandert (de naam geven), dan de omzetting, steeds met de tests erbij. Dat is het herschrijven van D2.5, nu naar een ander paradigma.

## Begeleide inoefening en controle van begrip

Vier controlemomenten waarbij iedereen antwoordt, naast de ophaalvraag op slide 2. Ik ga pas verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 11 | Een `Teller`-klasse met `stand` en `omhoog`: welk paradigma overheerst? | A (objectgeoriënteerd) | 1 | Nog een fragment op het bord: `map` en `sum` in één regel, de klas zoekt het kenmerk |
| 2 | 13 | Welk woord telt de cijfers die overblijven na `filter`? | B (`len`) | 2 | Klik 3 van slide 12 opnieuw en `[8, 5.5]`: `len` geeft 2, `sum` geeft 13,5 |
| 3 | 15 | In welke aanpak blijft de lus gelijk bij de nieuwe fles? | D (klasse `Fles` met eigen `te_betalen`) | 3 | Terug naar slide 6: de lus roept `te_betalen()` aan en weet niet welk soort product het is |
| 4 | 16 | Schrijf de functionele `return`-regel van `lange_namen` | `return list(map(hoofdletters, filter(is_lang, namen)))` | 2 | Opdracht 2b samen, regel voor regel |

**Begeleide inoefening (slide 16, 5 minuten), werkblad opdracht 2.** Ik doe de eerste stap (welke regel is de voorwaarde: `len(naam) > 3`; die krijgt de functie `is_lang`). Wij doen de tweede in tweetallen (welke regel is de bewerking: `naam.upper()`; die krijgt de functie `hoofdletters`). Jij doet de derde: de `return`-regel met `map` en `filter`. Controle 4: iedereen schrijft die regel op het wisbordje.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord C (imperatief): de leerling ziet `self.stand = self.stand + 1` als toewijzing. Dat klopt voor de regel, maar het paradigma overheerst niet: de klasse is het kenmerk.
- Moment 1, antwoord B (functioneel): een methode die iets in het object verandert, heeft een bijwerking en is dus niet functioneel.
- Moment 2, antwoord A (`sum`): telt waarden op in plaats van elementen te tellen. Antwoord D (`filter`): selecteert, maar telt niet. Antwoord C (`map`): verandert elk element, houdt er geen over.
- Moment 3, antwoord A (`if` in de lus): ingreep in Sam, daar verandert de lus wel. Antwoord B: nieuwe prijzen lossen de extra regel voor flessen niet op. Antwoord C: bestaat niet.
- Moment 4, `filter` en `map` omgedraaid: dat werkt hier ook (hoofdletters maken en daarna de lengte tellen geeft hetzelfde); benoem dat de volgorde wel uitmaakt zodra de bewerking de voorwaarde verandert.

## Zelfstandig werken

**Slide 17, 11 minuten.** Alleen starten als controle 3 en 4 goed gingen. Anders eerst opdracht 2b klassikaal, en de tijd voor zelfstandig werken inkorten.

| Opdracht | Inhoud | Richttijd | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 3a | Lus omzetten: kwadraten van even getallen | 5 minuten | in de les | overslaan |
| 3b | Lus omzetten: aantal lange namen | 3 minuten | huiswerk | overslaan |
| 4 | Waar grijpt de fles in (Sam, Noor, Daan) | 5 minuten | in de les | in de les |
| 5 | De klasse `Fles` schrijven, op papier | 5 minuten | extra | in de les |
| 6 | Dezelfde functie objectgericht | 10 minuten, computer | extra | extra |

Havo: 3a en 4 in de les, samen 10 minuten plus 1 minuut om te starten. Vwo: 4 en 5 in de les, samen 10 minuten plus 1 minuut om te starten. De computer is voor het uitvoeren van opdracht 3b, 5 en 6 en hoort bij het huiswerk (opstarten van de computer en Python kost zo'n 3 minuten en past niet in de les).

**Huiswerk:** havo ongeveer 15 minuten (3b uitvoeren en testen, 4 afmaken). Vwo ongeveer 20 minuten (5 uitvoeren en testen, plus de vraag bij opdracht 4c). Wie opdracht 6 doet, besteedt daar 10 minuten extra aan.

Wat ik veel zie, en wat ik dan vraag:

- Een functionele versie die de lijst nog steeds aanpast (`uit.append` in een functie die door `map` wordt aangeroepen): "Welke regel verandert iets buiten de functie?"
- `filter` en `map` die geen lijst teruggeven: "Wat krijg je als je dit uitprint?" Zet er `list(...)` omheen.
- Opdracht 4: "in Noor verandert er niets" (verkeerd): ze moet haar functie `met_korting` wel aanpassen.

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Welk paradigma overheerst in Daans programma, en waaraan zie je dat? (doel 1)
2. Schrijf `aantal_even(lijst)` functioneel, met `filter` en `len`. (doel 2)
3. Bij welk van de drie programma's blijft de lus gelijk als er een soort product bij komt? (doel 3)

Goed: (1) objectgeoriënteerd, want de gegevens (`prijs`) en het gedrag (`te_betalen`) zitten samen in een klasse; (2) `is_even` en `len(list(filter(is_even, lijst)))`; (3) bij Daan, met een nieuwe subklasse.

Na de les sorteer ik de briefjes op vraag 1 en 2. Veel fouten bij vraag 1: ik begin J2.1 met één extra herkenningsronde. Slide 18 sluit af met de vooruitblik: in de volgende les kies je zelf welk paradigma bij welk probleem past.

## Differentiatie havo/vwo

- **Havo:** herkennen en omzetten (opdracht 1, 2, 3 en 4). De nieuwe eis in opdracht 4 benoem je in het Nederlands; je schrijft geen code voor de klasse `Fles`.
- **Vwo:** opdracht 4 ook met een afweging (4c: welk programma zou je kiezen bij veertig soorten producten, en wat kost dat), en opdracht 5: de klasse `Fles` schrijven en laten zien dat het totaal 21 wordt.
- **Sneller klaar (beide):** opdracht 6: `aantal_voldoende` objectgericht, en zeggen wat er verandert ten opzichte van `filter`.
- **Meer steun nodig:** opdracht 2a met de ingevulde `is_lang`, en de omzetstappen op slide 12 naast zich.

## Misconcepties

| Misconceptie | Hoe je hem herkent | Wat helpt |
| --- | --- | --- |
| Een paradigma is een taal | "Daan programmeert in een andere taal" | Alle drie zijn Python; het verschil zit in wat er verandert en waar de regel woont |
| Functioneel betekent geen variabelen | Leerling wil alle namen weghalen | Functioneel mag namen hebben; wat niet mag, is iets buiten de functie veranderen |
| Objectgeoriënteerd betekent geen lussen | "Daan heeft toch een lus?" | De lus blijft; de kortingsregel verhuist naar het product |
| Eén paradigma is altijd beter | Zegt "functioneel is het mooist" na de les | Slide 14: elke aanpak verandert ergens anders; J2.1 gaat over kiezen |
| Een programma is in één paradigma geschreven | Wil één label per programma | Zeg "overheerst": Daans lus is imperatief, binnen een klasse |
| `filter` en `map` geven een lijst | `print(filter(...))` laat een vreemd object zien | Pak `list(...)` erom; in J1.3 kwam dit ook voor |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- J1.7` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, met de drie programma's compleet erop, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket. Computers met Python voor het huiswerk (alles in deze les kan op papier).
- Slide 8 gebruikt het eigen onderdeel `DrieWegen` (in `components/`), slide 12 het gedeelde onderdeel `Vangnet`. Het beeld hangt alleen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld.
- Deze les toont geen foutmeldingen. Alle code is uitgevoerd met Python 3.13; `map`, `filter`, `sum` en `len` werken hetzelfde op 3.11 en nieuwer.

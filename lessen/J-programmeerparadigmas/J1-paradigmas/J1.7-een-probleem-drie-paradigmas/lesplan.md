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

**Aansluiting op de buurlessen.** De klas kent paradigma, imperatief en toestand (J1.1), zuivere functie en bijwerking (J1.2), `map` en `filter` met `list(...)` eromheen (J1.3), klassen en methoden (J1.5) en subklasse, overschrijven en polymorfie (J1.6). `lambda` en recursie komen niet voor. "Overschrijven" gebruik je alleen voor een methode in een subklasse; een variabele "krijgt een nieuwe waarde". Dit is de eerste keer dat de klas drie paradigma's naast elkaar ziet.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. in een programma van hoogstens vijftien regels het kenmerk **aanwijzen** waaraan je het paradigma herkent, en zeggen welk paradigma overheerst (begrijpen). Je laat het zien door het kenmerk in de code aan te wijzen.
2. een imperatief programma met een lus **omzetten** naar een functionele versie met `filter`, `map` en `len`, met tests als controle (toepassen). Je laat het zien door de functionele `return`-regel op te schrijven.
3. voor een nieuwe eis **benoemen** waar je in elk van de drie programma's ingrijpt (analyseren). Je laat het zien door per programma de plek te noemen.

De doelen komen op slide 9, na de ontdekking: de klas heeft dan zelf gezien waar de drie programma's verschillen.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over bijwerkingen | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 8 | De mand, drie programma's, dan de animatie | Rekent, leest, vergelijkt (opdracht 1) |
| 0:12 | Leerdoelen | 9 | Noemt de drie doelen | Luistert |
| 0:13 | Uitleg: kenmerken | 10 en 11 | De drie kenmerken, wisbordvraag | Wijst ze aan |
| 0:17 | Voordoen | 12 en 13 | Zet een lus om naar `filter`, met tests; wisbordvraag | Voorspelt welke test faalt |
| 0:26 | Uitleg: een nieuwe eis | 14 en 15 | De fles, wisbordvraag | Zoekt in tweetallen waar je ingrijpt (opdracht 4a) |
| 0:30 | Begeleide inoefening | 16 | Werkblad 2a voor, 2b samen, 2c alleen | Werkblad opdracht 2 |
| 0:35 | Zelfstandig werken | 17 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route, op papier |
| 0:46 | Afsluiting | 18 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 12: 7 minuten, met een voorspelling bij klik 2.

> **Loopt de les uit?** Sla klik 2 op slide 12 (de verkeerde `>`) over en verwijs naar D2.5. Kort daarna het zelfstandig werken in; opdracht 3b en 5 worden huiswerk. Sla controle 3 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Ophaalvraag uit J1.2: welke van vier functies heeft een bijwerking? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: C (`noteer` doet `lijst.append(x)`: er verandert iets buiten de functie).
- A, B of D: ziet een `return` als bijwerking.

Vraag daarna mondeling: "Welk paradigma uit J1.1 vermijdt bijwerkingen?" (functioneel) en, uit D1.14: "Wat print `som = 0`, `for x in [4, 6]: som = som + x`, `print(som)`?" (10). Wie dat niet kan nalopen, kan Sams lus ook niet volgen; loop die dan op slide 8 langzamer na.

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 8 | Dezelfde uitkomst, maar wat verandert en waar de regel staat, verschilt | Namen, een oordeel |
| 1 | 10 | Een paradigma herken je aan een kenmerk; één paradigma overheerst | Welke beter is (J2.1) |
| 2 | 12 | Een lus omzetten naar `filter` en `len`, in kleine stappen met tests | `reduce`, `lambda` |
| 3 | 14 | Een nieuwe eis grijpt in elk paradigma ergens anders in | Welke het best past (J2.1) |

**Slides 3 tot 8, 9 minuten.**

1. Slide 3: de mand en de regel (vanaf 5 euro 1 euro korting). Iedereen schrijft het totaal op (werkblad 1a): 18. Wie 20 heeft, vergat de korting; wie 19 heeft, gaf maar één product korting.
2. Slides 4 tot 6: één minuut per programma. Laat een leerling het in eigen woorden samenvatten; leg zelf niets uit. Het werkblad heeft alle drie de programma's compleet.
3. Slide 7: tweetallen vullen in twee minuten werkblad 1b in. Verwacht: Sam verandert `som` en `prijs`, regel in de lus. Noor verandert niets, regel in `met_korting`. Daan verandert `som`, regel bij het product.
4. Slide 8: de animatie. Laat eerst voorspellen ("Wat zie je bij Sam gebeuren?"), klik dan. Klik 4 vat samen.

Noemt iemand bij Noor `som`, vraag dan: "Wordt er in dit programma iets veranderd?" `sum` is een functie, geen vakje.

**Slide 10, 2 minuten.** De drie kenmerken. Wijs bij elk terug naar Sam, Noor en Daan. Zeg dat programma's zelden zuiver zijn: Daans lus is imperatief, binnen een klasse. Daarom zeg je "overheerst".

**Slides 14 en 15, 4 minuten.** Nieuwe eis: een fles kost 1 euro extra en krijgt nooit korting. Tweetallen schrijven in één minuut op waar ze in Sam, Noor en Daan ingrijpen (werkblad 4a). Geef het antwoord pas na controle 3: Sam een `if` in de lus, Noor een `if` in `met_korting`, Daan een nieuwe klasse. Zeg erbij dat Daan daarmee niet "beter" is: hij heeft vooraf meer regels nodig. Wanneer wat past, is J2.1.

## Voordoen (hardop denken)

**Slide 12, 7 minuten.** Je zet `aantal_voldoende` om van een lus naar `filter`. Rechts staan drie tests die gelijk blijven. Eén klik per stap; zeg de waarde van `aantal` hardop.

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Dit is imperatief. De lus loopt langs de cijfers, de `if` kiest, `aantal` telt op. De drie tests zijn groen." |
| 1 | "De voorwaarde krijgt een eigen functie, `is_voldoende`, want `filter` heeft een functie nodig die ja of nee zegt. Het gedrag verandert niet: groen." |
| 2 | Vraag eerst: "Wat als ik `>` typ in plaats van `>=`? Welke test wordt rood?" Klik dan. "De eerste: ik krijg 1 en verwachtte 2. De test van de grens ving het." |
| 3 | "Terug naar `>=`. Groen. Geen `aantal = 0` en geen lus meer: `filter` houdt de voldoendes over, `len` telt ze." |

Benoem de volgorde: eerst een stap die het gedrag niet verandert, dan de omzetting, steeds met de tests erbij. Dat is het herschrijven uit D2.5, nu naar een ander paradigma.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 11 | Een klasse `Teller` met `stand` en `omhoog`: welk paradigma overheerst? | A (objectgeoriënteerd) | 1 | Nog een fragment op het bord met `map` en `sum`; de klas zoekt het kenmerk |
| 2 | 13 | Welk woord telt de cijfers die overblijven na `filter`? | B (`len`) | 2 | Slide 12, klik 3; laat `[8, 5.5]` zien: `len` geeft 2, `sum` 13,5 |
| 3 | 15 | In welke aanpak blijft de lus gelijk bij de fles? | D (klasse `Fles`) | 3 | Slide 6: de lus roept `te_betalen()` aan en weet niet welk product het is |
| 4 | 16 | Schrijf de `return`-regel van `lange_namen` | `return list(map(hoofdletters, filter(is_lang, namen)))` | 2 | Maak opdracht 2b samen, stap voor stap |

Wat een fout antwoord betekent:

- Moment 1, C: ziet de toewijzing en mist de klasse eromheen. Vraag: "Welk woord staat er om de code heen?" B: een methode die het object verandert, heeft een bijwerking.
- Moment 2, A: telt waarden op in plaats van elementen. C: `map` houdt er geen over. D: `filter` selecteert, maar telt niet.
- Moment 3, A: dat is de ingreep bij Sam, daar verandert de lus wel. B en C lossen de regel voor flessen niet op.
- Moment 4, `map` en `filter` omgedraaid: werkt hier ook, omdat hoofdletters de lengte niet veranderen. Zeg dat de volgorde wel uitmaakt als de bewerking de voorwaarde verandert.

**Slide 16, 5 minuten: werkblad opdracht 2.**

- 2a doe jij: "Welke regel is de voorwaarde? `len(naam) > 3`. Die krijgt de functie `is_lang`." Dan samen: de bewerking `naam.upper()` wordt `hoofdletters`.
- 2b alleen: de `return`-regel op het wisbordje. Dat is moment 4.
- 2c klassikaal: `uit` is weg.

## Zelfstandig werken

**Slide 17, 11 minuten.** Begin pas als moment 3 en 4 goed gingen; anders maak je eerst 2b samen. De slide noemt de routes; de eerste twee minuten werkt iedereen zonder hulp. Alles is op papier; uitvoeren op de computer is huiswerk.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 3a | vastzetting | Lus omzetten: kwadraten van even getallen | in de les | overslaan |
| 3b | vastzetting | Lus omzetten: aantal lange namen, op de computer testen | huiswerk | overslaan |
| 4 | verdieping | Waar grijpt de fles in? 4c is vwo | in de les | in de les |
| 5 | synthese | De klasse `Fles` schrijven | extra | in de les |
| 6 | synthese | `aantal_voldoende` met objecten (computer) | extra | extra |

Huiswerk: havo ongeveer 15 minuten (3b, 4 afmaken), vwo ongeveer 20 minuten (5 testen, 4c). Wie bij moment 3 of 4 fout had, maakt eerst met jou opdracht 2b. Wat je vaak ziet, en wat je dan vraagt:

- `filter` of `map` zonder `list(...)`: "Wat krijg je als je dit print?"
- Een functie die door `map` wordt aangeroepen en toch `uit.append` doet: "Welke regel verandert iets buiten de functie?"
- Bij 4a "bij Noor verandert niets": `met_korting` moet wel veranderen.

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Drie vragen op een briefje, met naam, inleveren bij de deur:

1. Welk paradigma overheerst in Daans programma, en waaraan zie je dat? (doel 1; goed: objectgeoriënteerd, want gegevens en gedrag zitten samen in een klasse)
2. Schrijf `aantal_even(lijst)` functioneel, met `filter` en `len`. (doel 2)
3. Bij welk programma blijft de lus gelijk als er een soort product bij komt? (doel 3; goed: Daan)

Is minder dan 80% goed bij vraag 1, laat de klas aan het begin van J2.1 dan eerst nog één programma herkennen. Vooruitblik: in de volgende les kies je zelf welk paradigma bij welk probleem past.

## Differentiatie havo/vwo

- **Havo:** herkennen en omzetten (opdracht 1 tot en met 4). De nieuwe eis beschrijf je in woorden; je schrijft de klasse `Fles` niet.
- **Vwo:** in opdracht 4c een afweging bij veertig soorten producten, en in opdracht 5 de klasse `Fles` schrijven.
- **Extra (beide):** opdracht 6, `aantal_voldoende` met objecten.
- **Meer steun:** opdracht 2a met de ingevulde `is_lang` als voorbeeld, en de stappen van slide 12 ernaast.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Paradigma | paradigma | Een manier van denken over een programma, te herkennen aan wat er verandert en waar de regel staat | Functioneel: niets verandert buiten de functie | Een programmeertaal |
| Bijwerking | bijwerking | Een functie die iets buiten zichzelf verandert | `noteer` met `lijst.append(x)` | `return 2 * x` |
| Overheersen | overheersen | Het paradigma waar het meeste van het denken in zit | Daan: de klasse `Product` | Een programma met precies één kenmerk |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een paradigma is een taal | "Daan programmeert in een andere taal" | Zeg dat alle drie Python zijn (slide 3) | Het verschil zit in wat er verandert en waar de regel staat | Hypothese |
| Functioneel betekent geen namen | Wil alle namen weghalen | Wijs op `met_korting` bij Noor | Namen mogen; iets buiten de functie veranderen niet | Hypothese |
| Objectgeoriënteerd betekent geen lussen | "Daan heeft toch een lus?" | Laat Daans lus op het werkblad zien | De lus blijft; de kortingsregel verhuist naar het product | Hypothese |
| Eén paradigma is altijd beter | "Functioneel is het mooist" | Geen oordeel tot slide 15 | Slide 14: elke aanpak verandert ergens anders (J2.1) | Hypothese |
| Een programma heeft precies één paradigma | Wil één label per programma | Zeg "overheerst" (slide 10) | Daans lus is imperatief, binnen een klasse | Hypothese |
| `filter` en `map` geven een lijst | `print(filter(...))` toont een vreemd object | Schrijf `list(...)` altijd mee | Zet `list(...)` eromheen, zoals in J1.3 | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- J1.7` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Computers met Python voor het huiswerk (opdracht 3b, 5 en 6); in de les is alles op papier.
- Slide 8 (`DrieWegen`) en slide 12 (`Vangnet`) hangen alleen aan het kliknummer: vooruit, terug en springen geven hetzelfde beeld.

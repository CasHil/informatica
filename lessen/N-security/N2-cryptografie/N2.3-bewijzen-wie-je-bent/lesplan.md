# Lesplan N2.3: Bewijzen wie je bent

| | |
| --- | --- |
| **Code** | N2.3 |
| **Domein** | N Security (keuzethema), subdomein N2 Maatregelen |
| **Eindtermen** | N2 (keuzes voor technische maatregelen verantwoorden: hier de keuze tussen handtekening, certificaat en uitdaging met antwoord om te bewijzen van wie iets komt en wie je bent) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | N2.2 Geheimschrift met twee sleutels |
| **Volgende les** | N2.4 Organisatie: beleid, back-ups en oefenen |
| **Voorkennis** | de hash als vingerafdruk (een kleine verandering geeft een totaal andere hash) en een site die een hash bewaart in plaats van het wachtwoord (E2.3); het sleutelpaar met open slot en private sleutel, en dat een open slot openbaar mag zijn (E2.2, N2.2); het slotje bij HTTPS (E2.2); een bibliotheek importeren (D1.21) en een functie met `return` (D1.11), alleen opdracht 2 en 5 |

**Aansluiting.** N2.2 gaf het sleutelpaar, de regel dat een open slot openbaar mag zijn en de slotvraag "hoe weet Noor dat het open slot echt van Sam is?". E2.2 liet het slotje van HTTPS zien, E2.3 de hash en de tweede stap. Wie L4.2 (TLS) deed, kent het slotje al; voor die klas is slide 10 een verdieping.

**Wat nieuw is.** Met het sleutelpaar bewijs je van wie een bericht is (handtekening, de sleutels andersom), van wie een slot is (certificaat) en log je in zonder geheim te sturen (uitdaging en antwoord). De tweede stap van E2.3 komt alleen terug in opdracht 6.

**Niet in deze les.** Hoe afsluiten en openen in getallen gaat (N2.6, vwo): hier is het een doosje, en dat zeg je eerlijk. Ook weg: de opmaak van een certificaat (X.509), intrekken in detail, de standaard WebAuthn en de wettelijke status van een elektronische handtekening. Het stempel met een gedeeld geheim (slide 5) is een vereenvoudigd model; in de praktijk gebruikt men HMAC.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. **uitleggen** hoe een digitale handtekening werkt (de hash van het bericht, afgesloten met de private sleutel, gecontroleerd met de publieke sleutel) en wat hij bewijst: van wie het komt en dat het niet is veranderd (begrijpen). Je ziet het als de leerling opschrijft wat Noor ziet als Eve één teken verandert, en waarom;
2. **uitleggen** wat een certificaat is (een handtekening van een vertrouwde partij onder een naam en een open slot), een keten van certificaten volgen tot een partij die al in het apparaat staat, en zeggen wat het slotje wel en niet bewijst (begrijpen). Je ziet het als de leerling opschrijft wat erin zit en wat het slotje bewijst;
3. **uitleggen** hoe inloggen met uitdaging en antwoord werkt en waarom daarbij geen geheim over de lijn gaat, en bij een situatie het middel kiezen: handtekening, certificaat of uitdaging met antwoord (begrijpen). Je ziet het als de leerling opschrijft wat over de lijn gaat en bij twee situaties het juiste middel noemt.

Waarom dit ertoe doet: bij elke app, update of site draait een handtekening of certificaat mee. In de eindopdracht (N2.5) kiezen de leerlingen hieruit de maatregel die bij een risico past.

De doelen staan pas op slide 7. De klas vindt eerst zelf dat een handtekening van de inhoud moet afhangen en dat iedereen moet kunnen controleren terwijl maar één persoon kan maken.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over de hash (controle 1) | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3, 4, 5, 6 | Open vraag over het slot van Sam, briefje met handtekening, het stempel | Tweetallen: ruilen en vervalsen, voorspelt, ziet dat controleren ook maken kan |
| 0:12 | Leerdoelen | 7 | Noemt de doelen en het waarom | Luistert |
| 0:13 | Uitleg stap 1 en voordoen | 8, 9 | De handtekening hardop, controle 2 | Voorspelt, zegt mee, steekt op |
| 0:20 | Uitleg stap 2 | 10, 11 | Het certificaat en de keten, controle 3 | Voorspelt, steekt op |
| 0:25 | Uitleg stap 3 | 12, 13 | Uitdaging en antwoord, controle 4 | Voorspelt, steekt op |
| 0:29 | Begeleide inoefening | 14, 15 | Samen doen, zelf doen (controle 5) | Opdracht 1 |
| 0:34 | Zelfstandig werken | 16 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:45 | Afsluiting | 17, 18 | Exit-ticket, vooruitblik | Vult briefje in |

Totaal: 3 + 1 + 4 + 4 + 1 + 7 + 5 + 4 + 5 + 11 + 4 + 1 = 50 minuten.

Het langste stuk uitleg achter elkaar is 6 minuten: het voordoen van de handtekening op slide 8, met controle 2 direct erna.

> **Loopt de les uit?** Sla eerst slide 12 en 13 over: vertel uitdaging en antwoord in één minuut, laat exit-vraag 3 vallen en laat opdracht 5 het werk doen. Doe daarna slide 4 als demonstratie met één leerling en beperk het zelfstandig werken tot opdracht 3 en 4a. Het stempel, de handtekening en het exit-ticket blijven altijd.

## Voorkennis activeren

**Slide 2, 3 minuten (controle 1).** Eén teken verandert in de tekst: wat doet de hash? Iedereen schrijft een letter en steekt op je teken tegelijk op.

- Goed: C, de hash is totaal anders. A of B denkt dat een kleine verandering een kleine uitwerking heeft, D ziet de hash als label.
- Minder dan 80% goed: laat de hashes van twee bijna gelijke teksten nog eens zien (E2.3).
- Vraag met een naamstokje: "Waarom bewaart een site een hash en niet je wachtwoord?" (bij een lek vindt een aanvaller geen wachtwoorden). Laat een tweede leerling het navertellen; je hebt het nodig bij controle 4.

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5, 6 | Een stempel dat van het bericht afhangt; wie kan controleren kan ook maken, dus: iedereen controleert, alleen Sam maakt (zelf ontdekt) | Nog geen sleutels, nog geen naam |
| 1 | 8 | Een handtekening is de hash, afgesloten met de private sleutel, en iedereen controleert met de publieke | Hoe het afsluiten in getallen gaat (N2.6) |
| 2 | 10 | Een certificaat is een handtekening van een vertrouwde partij onder naam en slot; de keten eindigt in het apparaat | Hoe een certificaat is opgemaakt; intrekken (alleen vwo, 4c en 4d) |
| 3 | 12 | Uitdaging en antwoord: inloggen met een handtekening onder een willekeurig getal | De standaard WebAuthn |

**Slide 3, 1 minuut.** "Noor krijgt een open slot met 'van Sam' erbij. Hoe weet ze dat het echt van Sam is?" Verzamel in een halve minuut twee of drie ideeën op het bord (bellen, een foto, iemand die Sam kent). Zeg: "Daar komen we op terug. Eerst een eenvoudiger vraag."

**Slide 4, 4 minuten.** Iedereen schrijft "Geef Daan 5 euro" op een strookje, tekent eronder en ruilt. De ontvanger verandert het bedrag en houdt de handtekening; dat lukt, want de handtekening past bij elk bericht. Vraag: "Hoe maak je een handtekening die niet bij een ander bericht past?"

**Slide 5, 3 minuten.** In de animatie op slide 5 is het stempel de hash van Sams geheim en het bericht samen. Laat bij elke klik voorspellen: het stempel klopt, Eve verandert het bericht en het klopt niet meer, Eve kan geen nieuw stempel maken, maar Noor, die het geheim ook kent, wel. Conclusie: "Wie kan controleren, kan ook maken."

**Slide 6, 1 minuut.** "Iedereen controleert, alleen Sam maakt." Laat een leerling zeggen: "Dat is het sleutelpaar, maar andersom."

Laat bij elke demo (slide 5, 8, 10 en 12) eerst voorspellen en daarna een leerling uitleggen wat er gebeurde. Koppel op slide 8 klik 0 de handtekening aan het hangslot van N2.2: dezelfde sleutels, nu andersom.

## Voordoen (hardop denken)

**Slide 8, 6 minuten (de handtekening).** Vraag eerst: "Welke sleutel gebruikt Sam om te ondertekenen, de publieke of de private?" Zeg dan per klik:

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Sam heeft een sleutelpaar, net als vorige les. Vorige les sloten we af met het open slot. Nu doen we het andersom: Sam sluit af met zijn eigen sleutel." |
| 1 | "Eerst de hash van het bericht: een vingerafdruk. 48719fa9." |
| 2 | "Dan sluit Sam de hash af met zijn private sleutel. Alleen Sam kan dat. Dat is de handtekening." |
| 3 | "Bericht en handtekening reizen samen. Eve ziet ze, maar kan er niets mee." |
| 4 | "Noor maakt zelf de hash van het bericht en opent de handtekening met Sams publieke sleutel. Beide 48719fa9. Gelijk, dus van Sam en niet veranderd." |
| 5 | "Eve verandert het bericht. Noors hash is nu 7f80ba98, in de handtekening staat 48719fa9. Ongeldig, en een nieuwe handtekening kan Eve niet maken." |

Zeg erbij: "De handtekening houdt het bericht niet geheim; geheim houden is versleutelen. Hoe het afsluiten in getallen gaat, zie je in N2.6."

**Slide 10, 4 minuten (de keten).** Vraag bij klik 0: "Welk idee van het begin werkt hier echt?" Zeg bij klik 1: "Een certificaat is een handtekening van een partij die Noor vertrouwt, onder de naam en het open slot." Klik 2: "Die partij heeft zelf ook een certificaat; de keten eindigt bij een partij die al in je telefoon staat." Klik 3: "Eve tekent haar eigen certificaat. Er zit geen vertrouwde partij in de keten, dus Noor krijgt een waarschuwing."

Sluit af met: "Het slotje van HTTPS is dit. Het zegt dat de naam klopt, niet dat de site goed is."

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje; wacht minstens drie seconden. Ga pas verder bij ongeveer 80% goed, anders doe je eerst wat in de laatste kolom staat.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 2 | Eén teken verandert in de tekst. Wat doet de hash? | C (totaal anders) | voorkennis | Twee bijna gelijke teksten met hun hash op het bord |
| 2 | 9 | Wie maakt Sams handtekening, wie controleert hem? | A (maken: alleen Sam, controleren: iedereen) | 1 | Hangslot en handtekening naast elkaar tekenen; slide 8 klik 2 en 4 |
| 2b | 9 | Is een plaatje van je naam onder een tekst een digitale handtekening? (ja of nee) | Nee | 1 | Terug naar slide 4: een plaatje kun je bij elk bericht zetten, een handtekening hangt van het bericht af |
| 3 | 11 | Eve stuurt een slot met Sams naam. Wat controleert Noor? | B (of een vertrouwde partij naam en slot heeft ondertekend) | 2 | Slide 10 klik 1 en klik 3 naast elkaar |
| 3b | 11 | Is Sams open slot zelf een certificaat? (ja of nee) | Nee | 2 | Zeg: een certificaat is de handtekening van een vertrouwde partij onder naam en slot |
| 3c | 11 | Eve tekent haar eigen certificaat. Loopt de keten dan tot een partij in je apparaat? (ja of nee) | Nee | 2 | Slide 10 klik 3: er zit geen vertrouwde partij in de keten |
| 4 | 13 | Inloggen met een sleutelpaar: wat bewaart de site? | D (alleen het open slot van Noor) | 3 | Slide 12 klik 0 en klik 3; vergelijk E2.3 (daar bewaarde de site een hash) |
| 4b | 13 | Is inloggen met een wachtwoord uitdaging en antwoord? (ja of nee) | Nee | 3 | Slide 12 klik 1 tot en met 3: wat gaat er over de lijn? |
| 5 | 15 | Twee situaties: welk middel? | 1 certificaat, 2 uitdaging en antwoord | 2 en 3 | Een geval samen: "een pdf van school, is hij veranderd?" (handtekening) |

Wat de foute antwoorden betekenen:

- Moment 2: B verwisselt de sleutels (het hangslot van N2.2), C ziet niet dat iedereen moet kunnen controleren, D laat Eve ook tekenen.
- Moment 3b, ja: de leerling denkt dat het slot zelf zijn eigenaar bewijst. Moment 3c, ja: de leerling vertrouwt een keten zonder vertrouwde partij.
- Moment 3: A of C kijkt naar het slot zelf, maar een slot bewijst zijn eigenaar niet; D vergeet Eve.
- Moment 2b, ja: de leerling denkt dat een handtekening een plaatje is dat je kunt kopiëren. Moment 4b, ja: de leerling denkt dat een wachtwoord ook zo werkt.
- Moment 4: A of B denkt nog aan inloggen met een wachtwoord (E2.3); C vergeet dat de private sleutel het apparaat nooit verlaat.
- Moment 5: "handtekening" bij 1 is half goed, want de vraag van wie een slot is heet certificaat; "wachtwoord" bij 2 gaat over de lijn.

**Slide 14 en 15, 5 minuten (opdracht 1).** Noem eerst de drie vragen: van wie en niet veranderd (handtekening), van wie een slot is (certificaat), inloggen zonder geheim (uitdaging en antwoord). Doe op slide 14 de gedownloade update samen: een handtekening. Op slide 15 kiest iedereen bij twee situaties op het wisbordje (controle 5) en maakt daarna opdracht 1b.

## Zelfstandig werken

**Slide 16, 11 minuten.** Begin pas als controle 4 en 5 goed gingen; zo niet, doe eerst een geval samen en beperk het werk tot opdracht 3 en 4a. Geen computer in de les.

Op de slide staat:

- Wat: opdracht 3 en 4; vwo ook 4c en 4d. Lastig? Begin met 3a.
- Hoe: alleen. De eerste twee minuten loop je alleen rond.
- Hulp: eerst je buur, dan de docent.
- Klaar: opdracht 6.

| Opdracht | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- |
| 3a | Hash vergelijken: geldig of ongeldig | in de les | in de les | 2 |
| 3b en 3c | Waarom Eve niet kan vervalsen; wie kan wat | in de les | in de les | 2 (vwo 1) |
| 4a en 4b | Welke sites geven een waarschuwing; waarom een tussenpartij | in de les | in de les | 3 (vwo 2) |
| 4c en 4d | Een gestolen sleutel van een tussenpartij | niet | in de les | 3 |
| 4e | Wat het slotje wel en niet zegt | in de les | in de les | 2 |
| 2 | Python: een stempel maken en controleren | thuis | thuis | 12 |
| 5 | Python: uitdaging en antwoord | thuis | thuis | 12 |
| 6 | Drie manieren van inloggen vergelijken | extra | extra | 8 |

Wie controle 4 of 5 fout had, begint met jou aan opdracht 3a. Geef tijdens het rondlopen opmerkingen over de aanpak, geen cijfer: "Wat is je volgende stap?" bij opdracht 3, "Hoe controleer je dat?" bij opdracht 4.

**Huiswerk.** Havo: opdracht 2a tot en met 2f en 5a en 5b, samen ongeveer 24 minuten op de computer. Vwo ook 2g, 2h, 5c en 5d, ongeveer 32 minuten. Opdracht 6 is extra.

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Vier vragen op een briefje met naam, inleveren bij de deur:

1. Eve verandert één teken van een ondertekend bericht. Wat ziet Noor? (doel 1; haar hash is anders dan die in de handtekening, dus ongeldig)
2. Wat zit er in een certificaat? (doel 2; de naam, het open slot, de handtekening van een partij die je vertrouwt)
3. Waarom gaat er bij inloggen met een sleutelpaar geen geheim over de lijn? (doel 3; alleen een handtekening onder een willekeurige uitdaging)
4. Wat snap je nog niet helemaal?

Tel na de les per vraag hoeveel procent goed is. Onder 80% bij vraag 1: begin de volgende les met één minuut handtekening. Onder 80% bij vraag 2 of 3: stel die vraag begin volgende les nog eens aan een willekeurige leerling.

**Slide 18, 1 minuut.** "Wie regelt de maatregelen?" Techniek lost maar een deel op; een organisatie heeft ook afspraken, een werkende back-up en oefening nodig. Dat is N2.4.

## Differentiatie havo/vwo

- **Havo:** hashes vergelijken (opdracht 3), de keten volgen (4a, 4b en 4e) en met de drie vragen het middel kiezen (opdracht 1). Thuis het stempel (2a tot en met 2f) en de uitdaging (5a en 5b) in Python.
- **Vwo:** daarnaast een gestolen sleutel van een tussenpartij (4c en 4d, met kans laag en gevolg hoog uit N1), `hmac` (2g en 2h) en waarom een sleutelpaar de server niets laat bewaren dat een lek erger maakt (5c en 5d).
- **Sneller klaar:** opdracht 6, drie manieren van inloggen vergelijken.
- **Meer steun nodig:** de drie vragen bij elke situatie, en opdracht 3a samen met jou, met de hashes naast elkaar.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Handtekening | handtekening | De hash van een bericht, afgesloten met de private sleutel van de maker | Sam ondertekent "Betaal Noor 5 euro" | Een plaatje van je naam onder een tekst |
| Certificaat | certificaat | Een handtekening van een vertrouwde partij onder een naam en een open slot | Het certificaat van schoolportaal.example | Het open slot zelf |
| Keten | keten | Certificaat onder certificaat, tot een partij die al in je apparaat staat | Site, tussenpartij, root | Een certificaat dat Eve zelf tekent |
| Uitdaging en antwoord | uitdaging en antwoord | De server stuurt een willekeurig getal en het apparaat ondertekent het | Inloggen met een passkey | Inloggen met een wachtwoord |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een handtekening houdt het bericht geheim | "Dan kan niemand het lezen" | Op slide 8 zeggen dat het bericht open reist | Geheim houden is versleutelen (N2.2) | Hypothese |
| Bij een handtekening werken de sleutels zoals bij versleutelen | Moment 2, antwoord B | Op slide 8 klik 0 hangslot en handtekening naast elkaar | Bij het slot sluit iedereen af, bij de handtekening opent iedereen | Hypothese |
| Een handtekening is een plaatje dat je kunt kopiëren | Slide 4: de ruil van de briefjes | De klas eerst zelf laten vervalsen (slide 4) | De handtekening hangt van de inhoud af (hash) | Hypothese |
| Een certificaat zegt dat de site eerlijk is | "Het slotje, dus kan ik betalen" | Bij slide 10 zeggen dat het slotje de naam bewijst | Opdracht 4e: ook een oplichter krijgt een certificaat voor zijn eigen naam | Hypothese |
| Het vertrouwen komt uit de site zelf | "De site zegt dat hij echt is" | Bij slide 10 klik 2 de keten laten volgen | Het vertrouwen begint bij een partij die al in je apparaat staat | Hypothese |
| De private sleutel kan worden gestolen | "Maar de private sleutel dan?" | Op slide 12 zeggen dat de sleutel het apparaat nooit verlaat | Alleen als het apparaat wordt gestolen; daarom hoort er een vingerafdruk of pincode bij | Hypothese |
| Een tweede stap is hetzelfde als een passkey | Opdracht 6 | Bij slide 12 zeggen dat een passkey het wachtwoord vervangt | Een tweede stap voegt iets toe aan het wachtwoord; een passkey vervangt het | Hypothese |

## Materiaal

- De [dia's](slides.md). De animatie op slide 5 dient de ontdekking, die op slide 8 doel 1, die op slide 10 doel 2 en die op slide 12 doel 3; je kunt ze terugklikken.
- Het [werkblad](werkblad.md), één per leerling.
- Strookjes papier voor slide 4, wisbordjes, stiften en briefjes voor het exit-ticket.
- Python voor opdracht 2 en 5 (thuis); in de les is geen computer nodig.
- Alle hashes (8 tekens) en stempels zijn berekend met Python 3. De namen, sites, bedragen, het geheim `kersen-42` en de uitdagingen bestaan niet echt; sites eindigen op `.example`, dat voor voorbeelden is gereserveerd (RFC 2606). Echte hashes zijn langer dan 8 tekens.
- Het stempel `hash(geheim + bericht)` is een model; in de praktijk gebruikt men HMAC, omdat aan elkaar plakken bij sommige hashfuncties kwetsbaar is (bron: RFC 2104, https://www.rfc-editor.org/rfc/rfc2104; NIST FIPS 198-1; Python-documentatie hmac, https://docs.python.org/3/library/hmac.html; geraadpleegd 2026-12-08).
- Slide 8 toont afsluiten en openen als doosje; echte handtekeningen gebruiken bijvoorbeeld RSA (N2.6) of elliptische krommen.
- Passkeys bouwen op FIDO2: WebAuthn van W3C en CTAP van de FIDO Alliance. De vereenvoudiging op slide 12 klopt in de kern (bron: W3C, Web Authentication Level 3, https://www.w3.org/TR/webauthn-3/; fidoalliance.org; geraadpleegd 2026-12-08).
- De lijst van vertrouwde partijen zit in je browser of besturingssysteem. In 2011 werd een Nederlandse certificaatpartij (DigiNotar) gehackt en uit die lijsten gehaald; de dia's noemen geen naam (bron: Onderzoeksraad voor Veiligheid (2012), Het DigiNotar-incident, https://www.onderzoeksraad.nl/uploads/items-docs/1094/Rapport_Diginotar_NL_web_def_20062012.pdf; Mozilla MFSA 2011-34/35; geraadpleegd 2026-12-08).
- Achtergrond als een leerling ernaar vraagt: in de EU regelt eIDAS de status van elektronische handtekeningen; alleen een gekwalificeerde is gelijkwaardig aan een handgeschreven handtekening (Verordening (EU) nr. 910/2014, gewijzigd door (EU) 2024/1183, https://eur-lex.europa.eu/eli/reg/2024/1183/oj; geraadpleegd 2026-12-08).

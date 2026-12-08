# Lesplan C4.8: Fouten ontdekken en herstellen

| | |
| --- | --- |
| **Code** | C4.8 |
| **Domein** | C Informatie, subdomein C4 Standaardrepresentaties |
| **Eindtermen** | C4 (standaardrepresentaties van getallen en media gebruiken en aan elkaar relateren) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | C4.7 Compressie: kleiner zonder verlies, en met |
| **Volgende les** | C5.1 Tabellen en hun verbanden |
| **Voorkennis** | bit, byte en `2 ** n` (C4.1), een letter als nummer in een byte, bijvoorbeeld A is 65 (C4.4), de vraag "wat als er een bit omklapt?" waarmee C4.7 sluit |

Aanname over de buren: ik neem aan dat C4.4 de ASCII-code laat zien met A is 65, en dat C4.7 eindigt met de vraag "wat als er een bit omklapt?" (zo staat het op de laatste slide van C4.7). Ik neem aan dat C5.1 niets van deze les nodig heeft; ik geef C5.1 geen slot in deze les. Wat de les niet behandelt: de Hamming-code (alleen het idee dat het kan, en de kosten in vwo-opdracht 5), CRC en hashes, controlegetallen met modulo 11 (zoals het oude ISBN-10), en het bankrekening- of burgerservicenummer. Alle nummers in deze les zijn verzonnen, behalve het voorbeeld-ISBN in vwo-opdracht 4c (uit de officiële rekenvoorbeelden, zie Materiaal).

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een pariteitsbit (even pariteit) bij een rij bits **berekenen** (toepassen). Je laat het zien door bij 1000101 het pariteitsbit te geven en te zeggen waarom twee omgevallen bits niet worden ontdekt;
2. een omgevallen bit in een rooster van bits met pariteit per rij en per kolom **herstellen** (toepassen). Je laat het zien door bij rij 2 en kolom 4 oneven de foute kaart aan te wijzen en te zeggen wanneer herstellen niet kan;
3. het controlegetal van een EAN-13 **uitrekenen** (gewichten 1 en 3) (toepassen). Je laat het zien door het controlegetal van 200846195372 uit te rekenen en te zeggen of een nummer kan kloppen.

Waarom dit ertoe doet: bits kantelen onderweg echt, door storing, een krasje op een schijf of een typfout. Zonder controle merkt niemand het. Met één extra bit zie je dat er iets mis is, met een slim rooster zie je ook waar, en zo werkt ook de streepjescode in de winkel.

De doelen komen op slide 7, na de kaartentruc. Dat is een bewuste keuze: de leerlingen ontdekken eerst zelf dat elke rij en kolom een even aantal zwarte kaarten heeft, daarna geef ik het een naam en zeg ik wat ze ermee gaan kunnen. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag: bit omdraaien in A, wisbordjes | Rekent, schrijft een letter, steekt op |
| 0:03 | Ontdekken: de truc | 3, 4 | Draait zich om, bedient het rooster | Draait een kaart om, ziet dat ik hem vind |
| 0:07 | Ontdekken: zoeken | 5 | Laat tweetallen de kaart zoeken | Telt per rij en kolom, zegt de truc in eigen woorden |
| 0:10 | Naam | 6 | Geeft het idee de naam pariteit | Luistert |
| 0:11 | Leerdoelen | 7 | Benoemt de drie doelen en het waarom | Luistert |
| 0:12 | Uitleg stap 1 | 8 | Bedient Pariteit: bit erbij, fout, twee fouten | Voorspelt per klik |
| 0:16 | Controle 1 en 2 | 9, 10 | Twee wisbordvragen | Schrijft een letter, steekt op |
| 0:18 | Uitleg stap 2, voordoen | 11 | Zoekt hardop het kruispunt | Zegt mee, wijst het kruispunt aan |
| 0:21 | Controle 3 en 4 | 12, 13 | Twee wisbordvragen | Schrijft een letter, steekt op |
| 0:23 | Uitleg stap 3 | 14, 15 | Vraag aan de klas, dan het controlegetal | Voorspelt, rekent mee |
| 0:27 | Controle 5 en 6 | 16, 17 | Twee wisbordvragen | Rekent zelf, schrijft een letter |
| 0:30 | Begeleide inoefening | 18 | Eerste nummer voor, tweede samen, derde alleen | Werkblad opdracht 3a |
| 0:35 | Zelfstandig werken | 19 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:45 | Afsluiting | 20 | Deelt het exit-ticket uit | Vult briefje in |
| 0:49 | Vooruitblik | 21 | Zegt wat fouten vangen kost | Luistert |

Totale tijd: 3 + 4 + 3 + 1 + 1 + 4 + 2 + 3 + 2 + 4 + 3 + 5 + 10 + 4 + 1 = 50 minuten.

Het langste stuk uitleg achter elkaar is stap 1 op slide 8: 4 minuten, met een voorspelling van de klas bij elke klik.

Loopt de les uit: laat slide 14 (de voorspelling over de kassa) vervallen en ga direct naar slide 15, en doe op slide 18 alleen nummer 1 en 3. Kort het zelfstandig werken in tot 8 minuten. Controle 2 (de grens van pariteit) sla ik niet over: het is de enige controle op het tweede deel van doel 1. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag: een bit klapt om in de letter A (01000001), het tweede bit van rechts. Welke letter wordt het? Iedereen rekent, schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: C. 01000011 is 64 + 2 + 1 is 67, en 67 is C.
- Wie B kiest, telt gewoon 1 bij 65 op en ziet niet dat 66 (01000010) twee bits is die veranderen.
- Wie D kiest, telt 3 op. Wie A kiest, ziet geen verandering.
- Tweede vraag, mondeling, uit D1.4: "Wat geeft `7 % 2`, en wat zegt dat over het getal?" Eén: het getal is oneven. Dat heb ik straks nodig bij even en oneven. Noemt een leerling 3 of 3,5, dan rekent die nog met delen in plaats van met de rest; ik laat het op het bord zien en let bij slide 9 extra op die leerling.
- Vervolg, mondeling: "Draait het laatste bit om, dan is het 64, een @." Laat dat even bezinken.

Dit is ook het antwoord op de vraag waarmee C4.7 sloot.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | In een rooster met een extra rij en kolom vind je een omgedraaide kaart (zelf ontdekt) | Nog geen naam, nog geen woorden voor even of oneven |
| 1 | 8 | Eén pariteitsbit bij één rij ziet één fout en geen twee | Oneven pariteit |
| 2 | 11 | Pariteit in twee richtingen wijst de plek aan en herstelt | Hamming-code |
| 3 | 15 | Het controlegetal van een EAN-13 vangt typfouten | Andere controlegetallen, modulo 11 |

**Verbinding:** op slide 11 zeg ik dat het rooster de pariteitsbit van slide 8 is, nu in twee richtingen (van één rij naar een rooster), en op slide 15 dat het controlegetal hetzelfde idee is voor cijfers in plaats van bits.

**Ontdekken (slide 3 tot en met 5, 8 minuten).**

1. Slide 3 (halve minuut). "Draai één kaart om. Ik vind hem." Ik draai me om of kijk naar de klas, niet naar het scherm.
2. Slide 4 (3 minuten). Een leerling klikt een kaart om op het rooster van 6 bij 6 (5 bij 5 en een extra rij en kolom). Ik zet "Toon de controle" aan en de gele kaart staat er. Twee keer, met "Nieuw rooster" ertussen. Daarna een rooster zonder omgedraaide kaart: alle getallen zijn even.
3. Slide 5 (3 minuten). Tweetallen: een rooster waarin één kaart is omgedraaid. Opdracht: "Welke kaart is het? Hoe weet je dat?" Voor de klik schrijft elk tweetal antwoord en reden op. Ik loop rond en luister naar "even" en "oneven". Een leerling zegt de truc in eigen woorden. Daarna slide 6.

Vragen die helpen: "Wat valt je op aan de getallen rechts en onder?" en "Wat gebeurt er met de rij en de kolom van de kaart die omdraait?"

## Voordoen (hardop denken)

**Slide 8, stap 1 (4 minuten).** Zeven bits 1101011. Voor elke klik zeg ik wat er gaat gebeuren en laat ik de klas voorspellen:

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Hoeveel enen? Ik tel: een, twee, drie, vier, vijf. Vijf is oneven." |
| 2 | "Ik voeg een bit toe zodat het aantal enen even wordt. Nu zijn het er zes. Dat bit is de pariteitsbit, dit is even pariteit." |
| 3 | "Onderweg kantelt één bit." |
| 4 | "De ontvanger telt: zeven, oneven. Er is iets mis. Maar welk bit? Dat weet hij niet." |
| 5 | "Nu kantelen er twee. Het aantal enen is weer even. Hij merkt niets. Eén pariteitsbit ziet één fout, geen twee." |

**Slide 11, stap 2 (3 minuten).** Eén omgedraaide kaart in een rooster met pariteit. Ik zeg per klik:

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Eén kaart is omgedraaid. Ik zie niet welke." |
| 2 | "Ik tel de zwarte kaarten per rij. Elke rij moest even zijn. Rij 3 is oneven. De fout zit dus in rij 3." |
| 3 | "Nu de kolommen. Kolom 4 is oneven. De fout zit dus in kolom 4." |
| 4 | "Rij 3 én kolom 4: de fout zit op het kruispunt. Ik draai die kaart terug. Hersteld." |

Vanaf klik 3 laat ik de klas de zin zeggen: "Welke rij is oneven? Welke kolom is oneven? Waar kruisen ze?"

**Slide 15, stap 3 (3 minuten).** Eerste twaalf cijfers 200581374692. Per klik: "Gewichten 1 en 3 eronder." "Elk cijfer maal zijn gewicht." "Alles bij elkaar: 89." "Het volgende tiental is 90. Het verschil is 1." "Dat is het controlegetal, het dertiende cijfer." De scanner rekent met alle dertien cijfers: de som moet een veelvoud van 10 zijn.

## Begeleide inoefening en controle van begrip

Zes controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje; een goed antwoord laat ik door een tweede leerling in eigen woorden herhalen. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | Welke bitrij heeft een even aantal enen? (10110010, 01101011, 10011011, 11100011) | A (10110010, vier enen) | 1 | Nog één rij op het bord, 0110100, de klas zegt welk bit erbij moet |
| 2 | 10 | Twee bits klappen om. Merkt de ontvanger het? | B (nee, het aantal blijft even) | 1 | Slide 8, klik 4 en 5, een leerling kiest welke twee bits kantelen |
| 3 | 12 | Rij 2 en kolom 4 zijn oneven. Welke kaart is fout? | D (rij 2, kolom 4) | 2 | Slide 11 nog een keer, de klas wijst het kruispunt aan |
| 4 | 13 | Twee kaarten in verschillende rijen en kolommen draaien om. Wat zie je? | C (twee oneven rijen en twee oneven kolommen) | 2 | Twee kaarten omdraaien op slide 4 en de totalen tonen |
| 5 | 16 | Controlegetal van 200123456789 | D (3) | 3 | Samen de producten uitschrijven, dan de som |
| 6 | 17 | 2005813746921 wordt 2005813746291 (twee cijfers verwisseld). Klopt het nog? | B (nee, controlegetal klopt niet meer) | 3 | Slide 15 klik 2 nog een keer en de gewichten benadrukken |

Wat de foute antwoorden betekenen:

- Moment 1, antwoord B, C of D: de leerling telt de pariteitsbit niet mee of maakt een telfout (vijf enen).
- Moment 2, antwoord A: denkt dat de som alles ziet. Antwoord C: verwart dit met één fout. Antwoord D: denkt dat het van de soort fout afhangt, maar een 1 die 0 wordt en een 0 die 1 wordt heffen elkaar op.
- Moment 3, antwoord B: verwisselt rij en kolom. Antwoord C: neemt twee keer dezelfde plek. Antwoord A: ziet niet dat de twee samen de plek aanwijzen.
- Moment 4, antwoord A: denkt dat even even blijft, maar dat geldt alleen voor het totaal. Antwoord B: ziet één fout. Antwoord D: vergeet de kolommen.
- Moment 5, antwoord A (7): rondt 97 af naar beneden, naar 90 (en neemt dan 97 min 90). Antwoord B (9) en C (0): telfout in de producten of een gewicht verkeerd.
- Moment 6, antwoord A of D: denkt dat de som gelijk blijft omdat alle cijfers er nog zijn. De gewichten 1 en 3 laten de plek meetellen. Antwoord C: denkt dat alleen een apparaat het kan zien.

**Begeleide inoefening (slide 18, 5 minuten), werkblad opdracht 3a.** De drie nummers zijn die van werkblad opdracht 3a. Ik doe nummer 1 voor (200319758264, producten 2, 0, 0, 9, 1, 27, 7, 15, 8, 6, 6, 12, som 93, controlegetal 7), we doen nummer 2 samen (200651730482, som 70, controlegetal 0, let op dat het controlegetal 0 is als de som al een tiental is) en nummer 3 doet iedereen alleen op het wisbordje (200906417352, som 81, controlegetal 9). Moment 5 had een ander nummer (200123456789), zodat dit echt nieuw is.

## Zelfstandig werken

**Slide 19, 10 minuten.** Begin pas als moment 3, 5 en 6 goed gingen. Anders eerst opdracht 2a klassikaal en het zelfstandig werken inkorten tot 8 minuten.

De instructie telt mee in de tien minuten en staat ook op de slide:

- Wat: havo opdracht 2a, 2b, 2c, 3b en 3c; vwo opdracht 3b, 3c, 2c, 4a en 4b. Twijfel je over pariteit, begin dan met opdracht 1.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: tien minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat in de tabel huiswerk heet, doe je thuis.
- Klaar: opdracht 6, als de computer er staat.

Budget per opdracht (alles op papier, de computer opstarten zou al 3 minuten kosten):

| Opdracht | Soort | Inhoud | Minuten | Havo | Vwo |
| --- | --- | --- | --- | --- | --- |
| 1 | vastzetting | Pariteitsbit berekenen en controleren (a tot en met d) | 3 | wie moment 1 lastig vond | overslaan |
| 2a, 2b | vastzetting | Een fout zoeken en herstellen in een rooster | 4 | in de les | huiswerk |
| 2c | verdieping | Twee fouten in één rij: wat zie je? | 2 | in de les | in de les |
| 3a | demo | Controlegetal van drie nummers | 0 | al gedaan in de begeleide inoefening | al gedaan in de begeleide inoefening |
| 3b, 3c | vastzetting | Nummers controleren, een typfout opsporen | 4 (vwo 3) | in de les | in de les |
| 4a, 4b | verdieping | Welke fouten vangt het controlegetal wel en niet | 5 | extra | in de les |
| 4c | vastzetting | ISBN-13 uitrekenen | 2 | extra | huiswerk |
| 5 | verdieping | Wat kost het om fouten te vangen | 6 | extra | huiswerk |
| 6 | synthese | Python: pariteit en controlegetal | 15 | extra | extra |

Totaal in de les: havo 2a en 2b (4), 2c (2), 3b en 3c (4) = 10 minuten, plus 3a gedaan tijdens de begeleide inoefening. Vwo 3b en 3c (3), 2c (2), 4a en 4b (5) = 10 minuten. Wie bij moment 3, 5 of 6 onder de balk zat, werkt na de extra opgave eerst met mij aan opdracht 1 (vwo: 2a), de makkelijkste, en gaat daarna zelfstandig verder. Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 1 en 2 vraag ik "Wat is je volgende stap?", bij 3 en 4 "Hoe controleer je dat?".

Huiswerk, ongeveer 12 minuten havo (wat van opdracht 2 en 3 nog niet af is) en 15 minuten vwo (opdracht 2a, 2b, 4c en 5). Opdracht 6 is extra voor wie een computer heeft.

## Afsluiting (exit-ticket)

**Slide 20, 4 minuten.** Vier vragen op een briefje, naam erop, inleveren bij de deur:

1. Welk pariteitsbit hoort bij 1000101 (even pariteit)? (doel 1, antwoord: 1, want er zijn drie enen: 10001011)
2. In een rooster zijn rij 1 en kolom 3 oneven. Welke kaart is fout? (doel 2, antwoord: de kaart in rij 1, kolom 3, draai die om)
3. Wat is het controlegetal van 200846195372? (doel 3, antwoord: 7, de som is 103)
4. Wat snap je nog niet?

Na de les noteer ik per vraag het percentage: goed … %, fout … %. Bij vraag 3 let ik op 3 (alleen het laatste cijfer van de som genomen) en 0 (de som voor een tiental aangezien). Is minder dan 80% goed bij vraag 3, dan geef ik de klas extra oefening mee als huiswerk en reken ik aan het begin van de volgende les één nummer samen met de klas uit.

Slide 21 is de vooruitblik (1 minuut): fouten vangen kost bits. Eén extra bit ontdekt een fout, een rooster van extra bits herstelt hem. Hoe meer je wilt controleren, hoe meer extra bits. In C5.1 gaan we over naar tabellen en hun verbanden.

## Differentiatie havo/vwo

- **Havo:** een pariteitsbit berekenen (opdracht 1), een fout in een rooster zoeken en herstellen (opdracht 2) en het controlegetal uitrekenen (opdracht 3). Het controlegetal komt zonder uitleg waarom 1 en 3.
- **Vwo:** opdracht 1 vervalt. In opdracht 4 redeneert het vwo wanneer het controlegetal een fout vangt: elke typfout in één cijfer, en alle wisselingen van naburige cijfers behalve als die cijfers 5 verschillen. In opdracht 5 reken ze uit wat de pariteit in twee richtingen kost.
- **Sneller klaar (beide):** opdracht 6, pariteit en controlegetal in Python.
- **Meer steun nodig:** opdracht 1 en slide 8 nog eens, met 0110100 op het bord.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Pariteitsbit | pariteitsbit | Een extra bit dat het aantal enen even maakt | 1 bij 1101011 | De som van de bits |
| Herstellen | herstellen | De plek van de fout vinden en die kaart terugdraaien | Rij 3 en kolom 4 oneven | Alleen weten dat er iets mis is |
| Controlegetal | controlegetal | Het laatste cijfer van een EAN-13, dat de rest controleert met gewichten 1 en 3 | 7 bij 200319758264 | De gewone som van de cijfers |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Pariteit ziet alle fouten | Antwoord A bij moment 2 | De klas eerst laten voorspellen wat er bij twee fouten gebeurt (slide 8, klik 5) | Slide 8, klik 5: twee fouten heffen elkaar op | Hypothese |
| Een pariteitsbit herstelt de fout | Zegt "dan draai je het bit om" bij één rij | Bij klik 4 de klas laten zeggen of de ontvanger weet welk bit | Slide 8, klik 4: hij weet niet welk bit | Hypothese |
| Even pariteit betekent dat de pariteitsbit 0 is | Schrijft altijd 0 erbij | Bij elke rij eerst de enen tellen, dan pas het bit kiezen | Slide 8, klik 2: bij vijf enen is het bit 1, het gaat om het totaal | Hypothese |
| Het controlegetal is een gewone som van de cijfers | Laat de gewichten weg | Bij elk nummer eerst de gewichten 1 en 3 eronder zetten | Slide 17: bij verwisselen blijft de gewone som gelijk, maar de gewogen som niet | Hypothese |
| Het controlegetal 0 mag niet | Schrijft 10 | Bij een som van 70 hardop zeggen dat 70 al een tiental is | Slide 18, nummer 2: bij een som van 70 is het controlegetal 0 | Hypothese |
| Twee fouten herstel je met pariteit in twee richtingen | Antwoord B bij moment 4 | De klas eerst laten voorspellen hoeveel kruispunten er zijn | Slide 13: vier kruispunten, welke twee? | Hypothese |

## Materiaal

- Unplugged-alternatief: [Fouten opsporen](https://www.informaticaunplugged.nl/de-werkvormen/fouten-opsporen/) van Informatica Unplugged (TU Delft en Radboud Universiteit, CC BY-SA 4.0, ongeveer 15 minuten). Gebruik: het ontbrekende cijfer van EAN-13-barcodes berekenen (controlecijfer), dient doel 3. Haal de PowerPoint en het werkblad van de site; ze staan bewust niet in deze map.
- Unplugged-alternatief: [Magische bits](https://www.informaticaunplugged.nl/de-werkvormen/magische-bits/) van Informatica Unplugged (TU Delft en Radboud Universiteit, CC BY-NC-SA 4.0, ongeveer 20 minuten). Gebruik: pariteitsraster met tweekleurige plakbriefjes; de docent vindt het omgedraaide briefje, dient doel 2. Haal de PowerPoint en het werkblad van de site; ze staan bewust niet in deze map.
- Deck: `slides.md` in deze map (`npm run les -- C4.8` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket. Doel: bij elk controlemoment antwoordt iedereen (doel 1, 2 en 3). Voor slide 3 en 4 mag je een rooster van 6 bij 6 met muntjes of kaarten op het bord leggen.
- Slide 4 is interactief (klik op een kaart, knoppen) en hangt niet aan het kliknummer. Bedien hem in het venster dat de klas ziet, niet in de presentatorweergave.
- Bron controlegetal: GS1, de berekening van het controlegetal van een GTIN-13 (EAN-13): de cijfers van links naar rechts afwisselend met 1 en 3 vermenigvuldigen, optellen, en het controlegetal is wat nodig is tot het volgende tiental. Het ISBN-13 van boeken gebruikt dezelfde berekening. Controle: 978030640615 geeft 7, wat overeenkomt met het gepubliceerde voorbeeld ISBN 978-0-306-40615-7 (nakijken op gs1.org).
- Alle nummers in de les beginnen met 200: het GS1-bereik 200 tot en met 299 is gereserveerd voor intern gebruik in winkels, dus een nummer in deze les hoort niet bij een echt product (bron: GS1, GS1 Prefix List — 200–299 Restricted Circulation Numbers (gs1.org), https://www.gs1.org/standards/id-keys/company-prefix, geraadpleegd 2026-12-08).
- Computers met Python voor opdracht 6 mogen als huiswerk.

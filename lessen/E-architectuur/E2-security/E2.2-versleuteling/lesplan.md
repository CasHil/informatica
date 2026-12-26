# Lesplan E2.2: Versleuteling: berichten geheimhouden

De juf onderschept een briefje in geheimschrift. Kan ze het lezen? Je leerlingen spelen de juf en merken dat 25 pogingen altijd genoeg zijn. Een geheim moet dus in een betere sleutel zitten. Maar hoe spreek je een sleutel af met iemand die je nooit ziet, terwijl er wordt meegeluisterd? Met een open slot dat iedereen mag hebben, begrijpen ze daarna wat het slotje van HTTPS doet.

| | |
| --- | --- |
| **Code** | E2.2 |
| **Domein** | E Architectuur, subdomein E2 Security |
| **Eindtermen** | E2 (enkele bedreigingen en veelgebruikte technische maatregelen benoemen en relateren aan architectuurelementen: hier versleuteling tegen afluisteren in de logische laag) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | E2.1 Digitale bedreigingen: wat kan er misgaan? |
| **Volgende les** | E2.3 Wachtwoorden veilig opslaan en andere beveiliging |
| **Voorkennis** | de drie eigenschappen vertrouwelijkheid, integriteit en beschikbaarheid en de drie lagen met de bedreiging afluisteren in de logische laag (E2.1); een pakketje reist via meerdere computers (E1.6); client en server (E1.8); rest bij deling, `%` (D1.4) |

Zoals in E2.1 is de laag van een bedreiging de laag waar de zwakke plek zit. De meeluisteraar zit in de logische laag (de pakketjes onderweg). Het versleutelen en ontsleutelen gebeurt bij browser en server, in de toepassingslaag. Zeg dat zo bij slide 15; opdracht 3b vraagt ernaar.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. een bericht met een Caesar-sleutel **versleutelen** en ontsleutelen (toepassen), en **uitleggen** waarom 25 sleutels te weinig is (begrijpen). Je laat het zien door een woord te versleutelen en in één zin te zeggen waarom een computer 25 sleutels zo kraakt.
2. **uitleggen** waarom het afspreken van een sleutel met een vreemde moeilijk is, en hoe een open slot (publieke sleutel) en een eigen sleutel (private sleutel) dat oplossen (begrijpen). Je laat het zien door te zeggen welke sleutel Sam stuurt en welke nooit.
3. op een schets van HTTPS **aanwijzen** wat een meeluisteraar op open wifi ziet en in welke laag hij zit (begrijpen). Je laat het zien door op te schrijven wat hij ziet, met eigenschap en laag.

De doelen komen pas op slide 7: de klas ontdekt eerst zelf dat het geheim in de sleutel zit, niet in de methode.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over afluisteren | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 5 | Caesar-briefje, onderschept briefje, de schijf | Versleutelt, ruilt, kraakt in tweetallen |
| 0:12 | Uitleg: de sleutel | 6 | Het geheim is de sleutel, niet de methode | Zegt het na |
| 0:13 | Leerdoelen | 7 | Noemt de drie doelen | Luistert |
| 0:14 | Controle | 8 | Wisbordvraag | Schrijft een letter op |
| 0:15 | Uitleg: hoeveel sleutels | 9 | Voorspelrij | Schrijft een gok op |
| 0:18 | Uitleg: het sleutelprobleem | 10 en 11 | Stelt het probleem, wisbordvraag | Denkt in tweetallen |
| 0:21 | Voordoen | 12 tot 14 | Het hangslot, de twee namen, wisbordvraag | Voorspelt, schrijft een letter op |
| 0:29 | Uitleg: HTTPS | 15 en 16 | HTTPS in één beeld, wisbordvraag | Voorspelt, schrijft een letter op |
| 0:33 | Begeleide inoefening | 17 | Doet 1a voor, laat dan los | Werkblad opdracht 1 |
| 0:37 | Zelfstandig werken | 18 en 19 | Loopt rond; legt vwo slide 19 uit | Werkblad, eigen route |
| 0:45 | Afsluiting | 20 en 21 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het hangslot op slide 12: 5 minuten, met een klik per denkstap.

> **Loopt de les uit?** Sla slide 9 over; opdracht 6 wordt dan huiswerk voor iedereen. Kort daarna het zelfstandig werken in tot opdracht 3a tot en met 3c. Sla slide 19 (vwo) en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Een vreemde leest mee op open wifi. Welke eigenschap? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: C (vertrouwelijkheid).
- A: denkt dat meelezen het bericht blokkeert.
- B: vergeet dat er niets veranderd is.

Vraag daarna: "In welke laag zit het meekijken?" (logisch) en "Wat kun je doen zonder de wifi te veranderen?" Zeg: "Dat doen we vandaag." Vraag ook: "Wat geeft `29 % 26`?" (3). Zegt iemand 1, laat dan zien dat 29 min 26 gelijk is aan 3.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Een geheimschrift kraak je door de sleutel te vinden | Namen |
| 1 | 6 | De sleutel is het geheim, niet de methode (symmetrische versleuteling) | Waarom 25 te weinig is |
| 2 | 9 | Hoe meer sleutels, hoe langer proberen duurt | Hoe AES werkt |
| 3 | 10 en 11 | Hoe spreek je een sleutel af met een vreemde? | De oplossing |
| 4 | 12 en 13 | Publieke en private sleutel (asymmetrische versleuteling) | Hoe het slot in getallen werkt (vwo) |
| 5 | 15 | HTTPS is HTTP met dit slot, plus een snelle sessiesleutel | Certificaten, TLS |

**Slides 3 tot 5, 9 minuten.**

1. Slide 3, 3 minuten: iedereen versleutelt een woord met sleutel 3 en ruilt met de buur (opdracht 0a). Zeg: "Het lukte omdat je wist dat het 3 was."
2. Slide 4, 4 minuten: het onderschepte briefje `DL LALU WPGGH IPQ ZHT`. Tweetallen kraken het (opdracht 0b). Vastgelopen? Vraag: "Welke letter komt het vaakst voor, en welke is in het Nederlands het vaakst?" (L en E, dus 7).
3. Slide 5, 2 minuten: klik "Sleutel plus 1"; de klas zegt telkens leesbaar of niet. Klik daarna "Probeer alle 25": een computer doet dit in een fractie van een seconde.

Helpende vragen: "Wat moest de juf weten?" (het getal, niet de methode) en "Hoeveel pogingen zijn er hoogstens?" (25).

**Slide 9, 3 minuten.** Laat iedereen vóór de klik een gok opschrijven. Klik, reken 2^56 voor (ongeveer 20 uur) en vraag dan controle 2c: "Alle sleutels van 56 bit proberen duurt 20 uur. Hoe lang duurt dat bij 57 bit?" Goed: 40 uur.

**Slide 13, 1 minuut.** Het open slot heet de publieke sleutel, Sams sleutel de private sleutel. Andersom werkt het ook: onderteken je met de private sleutel, dan kan iedereen met de publieke controleren dat jij het was. Dat is de digitale handtekening, en dat is onloochenbaarheid uit E2.1.

**Slide 15, 3 minuten.** Vraag bij klik 0: "Wat ziet de meeluisteraar bij gewoon HTTP?" (alles, ook het wachtwoord). Zeg per klik:

1. "De server geeft zijn open slot."
2. "De browser bedenkt een sessiesleutel, doet die in een kistje met het slot en stuurt het."
3. "De server opent het kistje. Nu hebben ze allebei dezelfde sleutel."
4. "Vanaf nu gaat alles versleuteld. Een sessiesleutel is veel sneller dan het slot."

Zeg dat het slotje in de adresbalk HTTPS betekent. Laat een leerling uitleggen waarom na klik 4 niets leesbaar is.

## Voordoen (hardop denken)

**Slide 12, 5 minuten.** Vraag eerst: "Hoe kan Noor Sam iets sturen dat alleen Sam open kan maken, zonder dat ze iets geheims afspreken?" Laat 30 seconden denken. Klik dan per denkstap:

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Sam heeft een slot en een sleutel. De sleutel blijft bij hem, altijd." |
| 1 | "Sam stuurt het open slot naar Noor. De meeluisteraar ziet het ook. Wat kan hij ermee? Niets: een open slot kan alleen dicht." |
| 2 | "Noor doet haar bericht in een kistje en klikt het slot dicht. Nu kan zelfs Noor het niet meer openmaken." |
| 3 | "Het kistje reist. De meeluisteraar ziet het, maar hij heeft Sams sleutel niet." |
| 4 | "Sam gebruikt zijn sleutel. Alleen Sam kan het openmaken." |

Laat daarna een leerling uitleggen waarom het open slot de meeluisteraar niets oplevert.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 2 | Vreemde leest mee op open wifi: welke eigenschap? | C (vertrouwelijkheid) | voorkennis | Haal de kaartjes van E2.1 kort op |
| 2 | 8 | Sleutel 4: wat wordt BAL? | A (FEP) | 1 | Nog één woord op het bord |
| 2b | 8 | Is "schuif elke letter op" de sleutel? (ja of nee) | Nee | 1 | Herhaal: de methode is bekend; de sleutel is het getal, zoals 4 |
| 2c | 9 | Alle sleutels van 56 bit proberen duurt 20 uur. Hoe lang duurt dat bij 57 bit? | 40 uur: één bit erbij verdubbelt het aantal sleutels | 1 | Slide 9, klik 1 en 2: de tijd groeit per rij met een factor; reken voor: 2^57 is 2 × 2^56 |
| 3 | 11 | Wie heeft het sleutelprobleem? | C (jij en een webshop) | 2 | "Kun je de sleutel in de pauze afspreken?" |
| 4 | 14 | Wat mag de meeluisteraar zien zonder dat het onveilig wordt? | B (het open slot) | 2 | Slide 12, klik 0; de klas zegt wat hij ziet |
| 4b | 14 | Is het slot dat Noor krijgt de private sleutel van Sam? (ja of nee) | Nee | 2 | Slide 12: het slot is open voor iedereen, de private sleutel blijft bij Sam |
| 5 | 16 | Open wifi, HTTPS: wat ziet de meeluisteraar? | D (alleen dat je met een server praat) | 3 | Slide 15, klik 0 naast klik 4 |
| 5b | 16 | Betekent het slotje in de adresbalk dat de site te vertrouwen is? (ja of nee) | Nee | 3 | Herhaal: het slotje gaat over de verbinding; de site kan toch slecht zijn |
| 6 | 17 | `OSQ REEV HI OERXMRI`, sleutel 4: de eerste twee woorden | KOM NAAR | 1 | Nog één woord op het bord |

Wat een fout antwoord betekent:

- Moment 2, B (XWH): schuift terug in plaats van vooruit. C (CBM) is sleutel 1, D (EDO) sleutel 3.
- Moment 2b, ja: de leerling ziet de methode als het geheim.
- Moment 2c, 21 uur: de leerling telt de extra bit erbij op in plaats van het aantal sleutels te verdubbelen. 20 uur: de leerling denkt dat één bit niets uitmaakt.
- Moment 3, A of B: wie elkaar ziet, kan de sleutel gewoon afspreken. D: klopt pas na de volgende slides.
- Moment 4, A: verwisselt publieke en private sleutel. C: het bericht zonder kistje is niet veilig. D: het slot is juist openbaar.
- Moment 4b, ja: de leerling verwisselt publieke en private sleutel.
- Moment 5b, ja: de leerling denkt dat HTTPS een goede site garandeert.
- Moment 5, A of C: denkt dat de inhoud nog te zien is. B: de naam van de pagina hangt af van de uitvoering; houd het bij "dat je met een server praat".
- Moment 6: schuift de verkeerde kant op of telt een letter mis.

**Slide 17, 4 minuten: werkblad opdracht 1.**

1. Doe 1a voor: "Ontsleutelen is terugschuiven. R min 5 is M, T min 5 is O." (MORGEN)
2. 1b samen: de klas zegt de letters van JHKHLP. Help met een vraag, niet met het antwoord: "Wat weet je nu al?"
3. 1c doet iedereen alleen: de eerste twee woorden op het wisbordje (moment 6).

## Zelfstandig werken

**Slide 18, 8 minuten.** Begin pas als moment 6 goed ging.

De slide zegt het al: havo maakt opdracht 2 en 3, vwo opdracht 4a en 4b. Een rekenmachine mag; een computer is niet nodig. Leg de eerste twee minuten slide 19 uit aan de vwo-groep, terwijl de havo-groep alleen begint.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 0 | Kraak een geheim briefje | samen | samen |
| 1 | Versleutel en ontsleutel | samen | samen |
| 2 | Een briefje kraken (d extra) | in de les | overslaan |
| 3 | HTTP en HTTPS | a tot en met c in de les, d huiswerk | huiswerk |
| 4 | Een sleutel afspreken met getallen | overslaan | a en b in de les, c en d huiswerk |
| 5 | De Caesar-code in Python: voorspellen, aanpassen, zelf schrijven | huiswerk | huiswerk |
| 6 | Hoeveel sleutels? | extra | extra |

Wie bij moment 5 of 6 fout had, maakt eerst met jou opdracht 2a. Vraag tijdens het rondlopen "Wat is je volgende stap?" (opdracht 2 en 4) of "Hoe controleer je dat?" (opdracht 3). Huiswerk kost havo ongeveer 18 minuten en vwo ongeveer 30 minuten; opdracht 5 vraagt een computer.

**Slide 19, vwo, 2 minuten.** Noor en Sam spreken openlijk een getal af terwijl iemand meeluistert (Diffie-Hellman, met p = 23). Klik 4: ze komen allebei op 14, want (5^7)^3 = (5^3)^7. (Diffie-Hellman, met p = 23). Klik 4: ze komen allebei op 14, want (5^7)^3 = (5^3)^7. Zeg: "Bij echte getallen heeft p meer dan 600 cijfers. Dan kun je het geheim niet meer vinden door te proberen." Bij p = 23 kan dat wel: opdracht 4c.

## Afsluiting (exit-ticket)

**Slide 20, 4 minuten.** Vier vragen op een briefje met naam, inleveren bij de deur:

1. Waarom is een Caesar-code met 25 sleutels niet veilig? (doel 1)
2. Welke sleutel stuurt Sam wel, en welke nooit? (doel 2)
3. Wat ziet een meeluisteraar op open wifi bij HTTPS? Welke eigenschap en welke laag? (doel 3)
4. Wat snap je nog niet helemaal?

Na de les: vraag 1 goed … %. Vraag 2 goed … %. Vraag 3 goed … %, eigenschap fout … %, laag fout … %. Heeft minder dan 80% vraag 3 goed, begin E2.3 dan met een minuut HTTPS en de laag.

**Slide 21.** Vooruitblik: een site moet je wachtwoord kunnen controleren. Moet hij het dan ook bewaren?

## Differentiatie havo/vwo

- **Havo:** een briefje kraken met letterfrequentie (opdracht 2), HTTP en HTTPS vergelijken (opdracht 3). Het hangslot blijft een beeld, zonder getallen.
- **Vwo:** Diffie-Hellman met kleine getallen (slide 19, opdracht 4): openlijk een gedeeld getal afspreken, en zien dat proberen bij p = 23 wel werkt en bij echte getallen niet. Moderne HTTPS gebruikt deze aanpak.
- **Sneller klaar:** opdracht 2d of 6.
- **Meer steun nodig:** doe opdracht 1 nog eens letter voor letter met het alfabet.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Sleutel | sleutel | Het getal dat bepaalt hoe je versleutelt en ontsleutelt | Sleutel 7 bij het briefje van de juf | De methode "schuif elke letter op" |
| Open slot | publieke sleutel | Mag iedereen hebben, ook de meeluisteraar | Het open slot dat Sam naar Noor stuurt | Sams sleutel |
| Sams sleutel | private sleutel | Blijft bij de eigenaar en wordt nooit verstuurd | De sleutel waarmee Sam het kistje opent | Het slot dat Noor krijgt |
| Slotje in de adresbalk | HTTPS | HTTP met versleuteling | Een site waar de meeluisteraar alleen onleesbare tekens ziet | Een site die te vertrouwen is |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De methode moet geheim blijven (de sleutel is de lijst met stappen) | "Dan weet iedereen hoe het werkt" | Slide 6: iedereen kent de methode | De buur las het briefje omdat hij de sleutel wist | [Wu en Zappala (2018)](https://www.usenix.org/system/files/conference/soups2018/soups2018-wu.pdf), §3.2.2, §4.1 en §6.1 |
| HTTPS beschermt je tegen een slechte site | Opmerking bij de afsluiting | Zeg bij slide 15 dat HTTPS over de verbinding gaat | De verbinding is vertrouwelijk, de site niet vanzelf goed | [von Zezschwitz e.a. (2022)](https://research.google/pubs/it-builds-trust-with-the-customers-exploring-user-perceptions-of-the-padlock-icon-in-browser-ui/), samenvatting en §IV.A |
| Versleuteld betekent dat niemand ziet dat je communiceert | Moment 5, B | Vraag "wat ziet hij nog wel?" | Het pakketje gaat nog naar die server; alleen de inhoud is onleesbaar | [Jindeel (2019)](https://conservancy.umn.edu/server/api/core/bitstreams/177e825c-e097-4149-ac85-217ef897d9cf/content), §5.4.1 (lijst van 17 door experts genoemde misconcepties over beveiliging; versleuteling verbergt niet wie met wie praat) |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket, een rekenmachine voor vwo.
- Opdracht 5 vraagt een computer met Python (thuis).
- Slide 5, 12, 15 en 19 zijn interactief. Bedien ze in het venster dat de klas ziet, niet in de presentatorweergave.
- Feiten bij slide 9: DES gebruikt een sleutel van 56 bit en is in 1998 met speciale hardware in enkele dagen gekraakt. AES gebruikt sleutels van 128, 192 of 256 bit. Bronnen: NIST (2001), FIPS 197, https://csrc.nist.gov/pubs/fips/197/final; NIST, FIPS 46-3 (DES); EFF (juli 1998), EFF DES Cracker (eff.org). Geraadpleegd 8 december 2026. De 1 biljoen sleutels per seconde is een rekenvoorbeeld, geen meting.
- Vereenvoudiging: op slide 15 gaat de sessiesleutel in een kistje. Moderne TLS 1.3 spreekt de sleutel af met Diffie-Hellman (slide 19). Certificaten laat de les weg.

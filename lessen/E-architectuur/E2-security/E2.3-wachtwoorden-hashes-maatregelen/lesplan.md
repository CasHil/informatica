# Lesplan E2.3: Wachtwoorden, hashes en andere technische maatregelen

| | |
| --- | --- |
| **Code** | E2.3 |
| **Domein** | E Architectuur, subdomein E2 Security |
| **Eindtermen** | E2 (enkele bedreigingen en veelgebruikte technische maatregelen benoemen en relateren aan architectuurelementen: hier hash met zout, tweede stap, updates, firewall en back-up, elk gekoppeld aan een laag) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | E2.2 Versleuteling |
| **Volgende les** | geen in E2 (daarna F1.1; de mens als schakel komt in F4) |
| **Voorkennis** | de drie eigenschappen en de drie lagen met de bedreigingen uit E2.1; het open slot (publieke sleutel) uit E2.2; een bibliotheek importeren (D1.21), functie met `return` (D1.11), `if` en `else` (D1.5), machtsverheffen met `**` (D1.4) |

**Lagen.** Ik gebruik de woorden uit E1.1 en E1.9: fysieke laag, logische laag, toepassingslaag. Regel, zoals in E2.1 en E2.2: een maatregel krijgt de laag waar de zwakke plek zit die hij dichtmaakt. HTTPS: de logische laag (de pakketjes onderweg, E2.2). Updates: de laag van de fout, dus toepassingslaag voor een fout in een app en logische laag voor een fout in het besturingssysteem. Firewall: de logische laag. Tweede stap en hash met zout: de toepassingslaag (het inloggen is onderdeel van de app). Een versleutelde usb-stick: de fysieke laag (de stick kan kwijtraken). Een back-up is de enige uitzondering: hij dicht geen zwakke plek maar laat je herstellen, en krijgt de laag van de kopie: de fysieke laag (hardware op een andere plek). Die uitzondering zeg ik hardop. Het huiswerk van E2.1 (opdracht 5, eigen ideeën tegen zes bedreigingen) is het startpunt van de begeleide inoefening en van opdracht 1 en 4. Ik gebruik van E1 niets anders dan de drie lagen; hoe het besturingssysteem of het netwerk precies werkt, komt hier niet terug.

**Wat bewust weg is:** social engineering, afspraken en gewoontes (domein F4); hoe SHA-256 vanbinnen werkt; peper, bcrypt en argon2 (alleen als opmerking bij vwo); certificaten; VPN en antivirus.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. uitleggen waarom een site een hash met zout bewaart en niet het wachtwoord, en hoe de site daarmee je login controleert;
2. voor een willekeurig wachtwoord van gegeven lengte en soort tekens voorspellen hoe lang proberen duurt, en zeggen waarom lengte zwaarder weegt dan ingewikkeld;
3. bij een bedreiging uit E2.1 een technische maatregel noemen (hash met zout, tweede stap, updates, firewall, back-up of versleuteling) en zeggen in welke laag die werkt.

Waarom dit ertoe doet: bijna elke site slaat wachtwoorden op, en bijna elke site lekt weleens. Hoe de site ze bewaart, bepaalt of jouw wachtwoord na een lek nog veilig is. En de maatregelen van vandaag sluiten het domein af: ze vormen samen het antwoord op de bedreigingen van E2.1, elk in een eigen laag.

De doelen staan op slide 6, na de ontdekking: de klas ziet dan zelf dat er geen wachtwoord in de database staat.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over het open slot (controle 1) | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3, 4, 5 | Gelekte tabel, daarna de machine | Zoekt in tweetallen wat opvalt, voorspelt uitkomsten |
| 0:10 | Leerdoelen | 6 | Noemt de doelen en het waarom | Luistert |
| 0:11 | Uitleg stap 1 | 7, 8, 9, 10 | De naam hash, de login, de code, wisbordvraag (controle 2) | Voorspelt, schrijft, steekt op |
| 0:17 | Uitleg stap 2 | 11, 12 | Zout, wisbordvraag (controle 3) | Schrijft, steekt op |
| 0:21 | Uitleg stap 3 | 13, 14 | Rekenvoorbeeld raadtijden, wisbordvraag (controle 4) | Voorspelt, rekent mee, steekt op |
| 0:26 | Uitleg stap 4 | 15, 16 | Vier maatregelen op drie lagen, wisbordvraag (controle 5) | Voorspelt de laag, schrijft, steekt op |
| 0:32 | Begeleide inoefening | 17 | Ik doe, wij doen, jij doet (controle 6) | Werkblad opdracht 1 |
| 0:36 | Zelfstandig werken | 18 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 19, 20 | Exit-ticket, vooruitblik | Vult briefje in |

Tijdsom: 3 + 7 + 1 + 6 + 4 + 5 + 6 + 4 + 10 + 3 + 1 = 50 minuten (de minuten staan in de sprekersnotities per slide).

**Loopt de les uit:** slide 13 (raadtijden) gaat sneller: de rijen komen zonder gok achter elkaar en de rekentijden staan in opdracht 3. Daarna kort ik de begeleide inoefening in tot "ik doe" en "jij doet" (wij doen vervalt) en het zelfstandig werken tot 8 minuten. Het exit-ticket gaat nooit weg.

## Voorkennis activeren

**Slide 2, 3 minuten (controle 1).** Noor wil Sam iets sturen dat alleen hij leest: welke sleutel gebruikt ze? Iedereen schrijft een letter en steekt op mijn teken tegelijk op.

- Goed antwoord: C, de publieke sleutel van Sam (het open slot).
- Wie B kiest, wisselt de twee sleutels om: de private sleutel verlaat Sam nooit. Wie A kiest, vergeet dat Sam het kistje open moet krijgen.
- Vervolgvraag, mondeling: "In welke laag zit de meeluisteraar?" (logische laag, E2.2).

Overgang: "Onderweg is het veilig. Maar wat gebeurt er met je wachtwoord als het bij de site is aangekomen?"

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen doet de leerling iets.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Een database met alleen codes: gelijk wachtwoord geeft gelijke code, een kleine verandering geeft een andere (zelf ontdekt) | Nog geen naam, geen code |
| 1 | 7, 8, 9 | Een hash is een vingerafdruk; de site vergelijkt de hash van wat je typt | Hoe SHA-256 werkt |
| 2 | 11 | Zout: een eigen willekeurige tekst per gebruiker maakt gelijke wachtwoorden verschillend | Peper, trage hashes (alleen vwo, opdracht 3d) |
| 3 | 13 | Hoe lang proberen duurt: aantal mogelijkheden gedeeld door snelheid | Woordenlijsten als idee (alleen in de notitie en opdracht 6) |
| 4 | 15 | Een maatregel hoort bij een bedreiging en een laag | VPN, antivirus, inbraakdetectie |

Stap 4 bevat vier korte maatregelen in één beeld. Dat kan, omdat het ene idee dat de klas moet leren de koppeling is (bedreiging, laag, maatregel); de vier namen zijn voorbeelden. Zou ik ze afzonderlijk uitleggen, dan zijn het vier lessen.

**Ontdekken (slide 3 tot en met 5, 7 minuten).**

1. Slide 3, 1 minuut: "Iemand heeft de database van een webshop gekopieerd en online gezet. Dit is een stukje ervan." Alles is verzonnen.
2. Slide 4, 3 minuten (werkblad opdracht 0): de tabel met vier gebruikers. In tweetallen: "Wat kun je lezen? Wat niet?" Dan klik 1 (Sam en Daan lichten op: dezelfde code), klik 2 (de vraag hoe de site dan je login controleert).
3. Slide 5, 3 minuten: de machine. Per rij voorspelt de klas de uitkomst, dan klik ik. De klas ziet: dezelfde invoer geeft dezelfde uitvoer, één hoofdletter of één teken geeft iets totaal anders, een lange zin geeft een even lange uitvoer. Terugrekenen kan niet.

Ik zeg tot slide 7 het woord hash niet. Vragen die helpen: "Kun je uit de code zien wat het wachtwoord was?" "Kun je zien dat twee wachtwoorden op elkaar lijken?"

## Voordoen (hardop denken)

**Slide 8, 3 minuten.** Eerst voorspellen: "Wat bewaart de site, als hij het wachtwoord niet bewaart?" Dan per klik:

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "In de database staat alleen de hash van Sams wachtwoord. Het wachtwoord zelf staat er niet." |
| 1 | "Sam typt zijn wachtwoord in. Het gaat via HTTPS naar de server, zoals vorige les." |
| 2 | "De server doet met wat Sam typte dezelfde machine: hij maakt er een hash van." |
| 3 | "Ik leg de twee hashes naast elkaar. Gelijk? Dan heeft Sam hetzelfde getypt als toen hij zijn wachtwoord koos. De server hoeft het wachtwoord nergens te lezen." |
| 4 | "Typt iemand Pizza met een hoofdletter? Andere hash, geweigerd." |

**Slide 9, 1 minuut.** Dezelfde machine in Python: vier regels, één klik per regel. `.encode()` en `.hexdigest()` zijn recepten (`.hexdigest()` geeft hexadecimale tekst, zie C4.2); ik leg ze niet uit, zoals `import random` in D1.9.

**Slide 13, 3 minuten.** Reken bij elke rij hardop voor: "26 letters, 8 plekken: 26 tot de macht 8. Dat is ongeveer 2,1 maal tien tot de elfde. Gedeeld door tien tot de tiende per seconde: ongeveer 21 seconden." Daarna: "Elke letter erbij maakt het 26 keer zoveel. Lengte wint van ingewikkeld."

## Begeleide inoefening en controle van begrip

Zes controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 2 | Welke sleutel gebruikt Noor om Sam iets te sturen? | C (publieke sleutel van Sam) | voorkennis | Het hangslot uit E2.2 op het bord tekenen |
| 2 | 10 | Sam krijgt een mail met zijn wachtwoord. Wat zegt dat? | A (de site bewaart het wachtwoord zelf) | 1 | Slide 8, klik 3: "Waar haalt de server het wachtwoord vandaan?" |
| 3 | 12 | Twee gebruikers kiezen dezelfde tekst, met zout. Wat staat er? | B (twee verschillende hashes) | 1 | Slide 11 opnieuw van klik 0 naar 2 |
| 4 | 14 | Welk wachtwoord kost de meeste tijd? | D (12 kleine letters) | 2 | Voorbeeld: 9 kleine letters tegen 6 tekens uit 94 |
| 5 | 16 | Een fout in de app laat iemand andermans cijfers zien. Wat past? | C (een update) | 3 | Slide 15 klik 2: "tegen ..." hardop lezen |
| 6 | 17 | Water in de serverruimte: maatregel en laag | back-up, fysieke laag | 3 | Nog een geval, bijvoorbeeld een gestolen laptop |

Wat de foute antwoorden betekenen:

- Moment 2, B: de leerling denkt dat een hash terug te rekenen is. C: de leerling denkt dat een hash een versleuteling is die je kunt ontsleutelen (E2.2). D: zout komt pas daarna.
- Moment 3, A: de leerling bedoelt de situatie zonder zout. D: de leerling ziet niet dat het zout per gebruiker verschilt. C: de leerling denkt dat zout de hash vervangt.
- Moment 4, C: de leerling denkt dat meer soorten tekens altijd wint. A of B: de leerling kijkt niet naar de lengte.
- Moment 5, A: de leerling denkt dat een back-up een fout wegneemt. B: de leerling denkt dat de fout van buiten komt als pakketje. D: de leerling ziet in dat de inlog beter kan, maar de fout zit in de app zelf.
- Moment 6, "updates": updates repareren fouten, ze helpen niet bij water. "Firewall": pakketjes zijn hier niet het probleem.

**Begeleide inoefening (slide 17, 4 minuten), werkblad opdracht 1.** Leerlingen pakken hun huiswerk van E2.1 (opdracht 5) erbij. Wie het niet heeft, werkt mee vanaf het scherm.

- Ik doe: "Meekijken op open wifi. Wat is de zwakke plek? De pakketjes onderweg: logische laag. Welke maatregel? Versleutelen, HTTPS." Ik schrijf maatregel en laag op het bord.
- Wij doen: "Een virus versleutelt alle bestanden." De klas zegt voor, ik schrijf: updates (logische laag, het besturingssysteem; zo deelt E2.1 dit geval in) en een back-up (fysieke laag). Eén bedreiging, twee maatregelen in twee lagen: updates dichten de fout waardoor het virus binnenkwam, een back-up laat je herstellen. Dit zeg ik expliciet.
- Jij doet (controle 6): "Water in de serverruimte." Wisbordje, twee woorden, tegelijk omhoog: back-up op een andere plek, fysieke laag.

Daarna vraag ik: "Welk idee uit je huiswerk past bij een van deze maatregelen?" Twee of drie leerlingen noemen er één. Zo komt de belofte van E2.1 uit.

## Zelfstandig werken

**Slide 18, 10 minuten.** Alleen starten als controle 6 goed ging. Anders eerst nog een geval op het bord en het zelfstandig werken inkorten tot 8 minuten. In de les is geen computer nodig.

| Opdracht | Inhoud | Havo | Vwo | Tijd |
| --- | --- | --- | --- | --- |
| 2 | Inloggen met een hash lezen (hashes vergelijken) | in de les | overslaan | 2 minuten |
| 3a tot en met 3c | Rekenen met raadtijden | in de les | in de les | 4 minuten |
| 3d | Trage hash (alleen vwo) | niet | in de les | 1 minuut |
| 3e | Waarom alleen bij willekeurige wachtwoorden | huiswerk | huiswerk | 1 minuut |
| 4a en 4b | Zes bedreigingen, maatregel, laag, eigenschap | in de les | in de les | 3 minuten havo, 4 minuten vwo |
| 4c | Tweede stap en beschikbaarheid | niet | huiswerk | 3 minuten |
| 5a tot en met 5d | Python: hash, login, zout | huiswerk | huiswerk | 15 minuten |
| 5e | Hashes per seconde meten | niet | huiswerk | 5 minuten |
| 6 | Waarom een woord niet genoeg is (computer) | extra | extra | 10 minuten |

De eerste minuut gaat op aan opstarten (opdracht opzoeken, rekenmachine pakken). Havo: 1 + 2 + 4 + 3 = 10. Vwo: 1 + 4 + 1 + 4 = 10 (opdracht 4c is dan huiswerk). Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden.

**Huiswerk:** opdracht 5 (computer, ongeveer 15 minuten) en 3e (1 minuut) voor beide routes. Vwo erbij: 4c (3 minuten) en 5e (5 minuten). Havo totaal ongeveer 16 minuten, vwo ongeveer 24 minuten.

## Afsluiting (exit-ticket)

**Slide 19, 3 minuten.** Vier vragen op een briefje, naam erop, inleveren bij de deur:

1. Waarom bewaart een site een hash en niet het wachtwoord? Hoe controleert hij je login? (doel 1)
2. Je wachtwoord krijgt één letter erbij. Hoeveel keer meer pogingen? (doel 2; 26 keer)
3. De harde schijf van de server brandt af. Maatregel en laag? (doel 3; back-up, fysieke laag)
4. Wat snap je nog niet helemaal?

Na de les sorteer ik de briefjes op vraag 3. Bij veel fouten begin ik het volgende blok (F1.1) niet met iets nieuws maar met één minuut lagen en maatregelen.

Slide 20, 1 minuut: vooruitblik. De maatregelen van vandaag zijn techniek. Een slot werkt alleen als mensen het gebruiken; dat komt later in het vak (domein F). Ik beloof hier geen les en geen inhoud.

## Differentiatie havo/vwo

- **Havo:** een login met hashes met de hand narekenen (opdracht 2), raadtijden uitrekenen met de rekenmachine (opdracht 3a tot en met 3c) en zes bedreigingen koppelen aan maatregel, laag en eigenschap (opdracht 4). Het zout is een idee, zonder formule.
- **Vwo:** rekenen met een trage hash (opdracht 3d: 10 000 pogingen per seconde in plaats van 10 miljard, dus 242 dagen in plaats van 21 seconden), nadenken over de spanning tussen veiligheid en beschikbaarheid (opdracht 4c) en zelf meten hoeveel hashes de eigen computer per seconde haalt (opdracht 5e). Dat laat zien dat 10 miljard per seconde een aanname voor speciale hardware is.
- **Sneller klaar (beide):** opdracht 6, het lekje met een lijstje woorden. Het laat zien dat een gewoon woord snel gevonden is en lengte en willekeur zwaarder wegen.
- **Meer steun nodig:** opdracht 2 (de hashes naast elkaar leggen) en opdracht 1 met de drie voorbeelden van de begeleide inoefening.

## Misconcepties

| Misconceptie | Hoe je hem herkent | Wat helpt |
| --- | --- | --- |
| Een hash is versleuteling die je kunt ontsleutelen | Moment 2, antwoord C; "de site ontsleutelt je wachtwoord" | Versleutelen heeft een sleutel en kan terug; een hash is een eenrichtingsmachine (slide 7) |
| Een site die je wachtwoord kan mailen bewaart het veilig | Moment 2, antwoord B, C of D | Slide 8: "Waar haalt de server het wachtwoord vandaan?" |
| Zout moet geheim blijven | "Maar als iemand het ziet?" | Slide 11, klik 3: het zout hoeft niet geheim, het maakt hashes uniek |
| Meer soorten tekens is altijd sterker dan langer | Moment 4, antwoord C | Opdracht 3c: vier letters erbij is veel meer winst dan 94 soorten |
| Elk lang wachtwoord is veilig | Een leerling kiest een lange zin uit een liedje | De tijden gelden alleen voor willekeurige keuzes; een woord of zin op een lijst is veel sneller te raden (opdracht 6) |
| Een firewall stopt alles van buiten | "Dan kan er niets meer gebeuren" | Een firewall filtert pakketjes op regels; een fout in de app zelf houdt hij niet tegen (moment 5) |
| Een back-up beschermt tegen elke bedreiging | Antwoord A bij moment 5 | Een back-up herstelt, hij voorkomt niets; updates voorkomen |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- E2.3` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket, rekenmachine.
- Opdracht 5 en 6 vragen een computer met Python (mag thuis); in de les is geen computer nodig. Thonny is een voorbeeld; elke Python-omgeving werkt.
- Slide 4, 8, 11 en 15 zijn kliksgestuurd (`Lek`, `Inloggen`, `Zout`, `Maatregelen`) en dus terug te klikken.
- Alle hashes zijn berekend met Python 3 (`hashlib.sha256`) en staan als eerste 12 tekens; alle namen, wachtwoorden, zouten en sites zijn verzonnen. Er zijn geen echte gegevens gebruikt.
- De snelheid van 10 miljard pogingen per seconde is een rekenaanname voor een snelle hash op speciale hardware (nakijken: een actuele benchmark van een gangbare grafische kaart voor SHA-256, 2026). Op een gewone computer met Python halen leerlingen ongeveer 10^6 per seconde (opdracht 5e). Echte sites gebruiken bewust trage hashfuncties.
- Van het begrip zout, trage hash en tweede stap bestaan officiële adviezen (bijvoorbeeld het Nationaal Cyber Security Centrum, ncsc.nl, en NIST SP 800-63B); nakijken: de actuele aanbeveling over wachtwoordlengte en over het verplicht wisselen van wachtwoorden, omdat die adviezen veranderen. In deze les staat geen regel over hoe je een wachtwoord kiest; dat is een gewoonte (F4).

# Lesplan N2.1: Geheimschrift met één sleutel

| | |
| --- | --- |
| **Code** | N2.1 |
| **Domein** | N Security (keuzethema), subdomein N2 Maatregelen |
| **Eindtermen** | N2 (keuzes voor technische maatregelen verantwoorden: hier versleuteling met één sleutel beoordelen op sleutels en patronen), E2 (versleuteling als maatregel tegen afluisteren) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | N1.5 Een risicoanalyse maken |
| **Volgende les** | N2.2 Geheimschrift met twee sleutels |
| **Voorkennis** | uit E2.2: een Caesar-code met sleutel 1 tot en met 25, dat de sleutel het geheim is en niet de methode, dat een computer 25 sleutels direct probeert, en het sleutelprobleem; `%` en tekst als rij tekens (D1.4, D1.15), een dictionary (D1.16, alleen opdracht 6); `.find` op een tekst is nieuw en wordt in opdracht 6 zelf in één zin uitgelegd |

**Aanname over naburige lessen.** N1.5 (een risicoanalyse maken) leert een risico scoren met kans en gevolg, en dat je bij een hoog risico een maatregel kiest. Deze les gebruikt alleen dat zinnetje: versleuteling is de maatregel bij het risico "iemand leest mee" (vertrouwelijkheid, E2.1). Mocht N1.5 niet in een klas zijn gedaan, dan werkt de les ook, want het risico is al uit E2.1 bekend. N2.2 (twee sleutels) leunt op de slotvraag van deze les: hoe krijgt de ander de sleutel? Die vraag zelf staat al in E2.2 (het sleutelprobleem); deze les stelt hem opnieuw en geeft geen antwoord.

**Wat deze les is, en wat niet.** E2.2 leerde Caesar (25 sleutels, direct te kraken) en liet zien dat meer sleutels meer tijd kosten (2^56, 2^128). Deze les gaat een stap verder: meer sleutels zijn nodig maar niet genoeg. Een gehusseld alfabet heeft 4 · 10^26 sleutels en toch kraak je het door letters te tellen, want gelijke letters blijven gelijk. Een geheimschrift is pas goed als de uitkomst ook van iets anders dan de letter afhangt (de plek, een eenmalige startwaarde). Dat leidt tot het sleutelwoord als eenvoudig voorbeeld en tot de reden waarom je nooit je eigen geheimschrift verzint. De les is volledig defensief: leerlingen kraken alleen een verzonnen briefje over een afspraak op de fietsenstalling, en het kraken dient om te zien waarom een versleuteling faalt. De sleutelwoord-versleuteling die de les behandelt (Vigenère) is zelf niet veilig; dat zeg ik hardop.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. uitleggen waarom een vaste vervanging (zoals een gehusseld alfabet) te kraken is, ook al zijn er heel veel sleutels, en dat uitleggen met het patroon van de letters;
2. een korte tekst versleutelen en ontsleutelen met een sleutelwoord;
3. bij een versleuteling van tekst of een plaatje beoordelen of hij patronen laat zien, en dat oordeel in twee zinnen onderbouwen.

Waarom dit ertoe doet: wie moet kiezen of beoordelen hoe een app of club gegevens versleutelt, kijkt niet alleen naar het aantal sleutels. Hij vraagt ook of de uitkomst een patroon verraadt, en hij kiest een geteste standaard in plaats van een eigen verzinsel.

De doelen staan op slide 7, na de ontdekking. Dat is bewust: de klas vindt het patroon zelf bij het kraken van het briefje; doel 1 en 3 zouden dat verklappen.

## Lesverloop in één oogopslag

| Tijd | Min | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- | --- |
| 0:00 | 3 | Voorkennis activeren | 2 | Ophaalvraag over Caesar (controle 1) | Schrijft een letter, steekt op |
| 0:03 | 3 | Ontdekken, deel 1 | 3 | Het gehusseld alfabet; de klas voorspelt het aantal sleutels | Schrijft een gok, zegt "veilig" of "niet veilig" |
| 0:06 | 4 | Ontdekken, deel 2 | 4 | Het briefje projecteren, na 1 minuut de hint | Kraakt in tweetallen met opdracht 1 |
| 0:10 | 3 | Ontdekken, deel 3 | 5 | Het kraken stap voor stap met `Kraken`, de klas zegt eerst de volgende letter | Zegt voor, vergelijkt met eigen poging |
| 0:13 | 1 | De naam | 6 | Zegt de zin, geeft de naam vaste vervanging | Zegt de zin mee |
| 0:14 | 1 | Leerdoelen | 7 | Noemt de drie doelen en het waarom | Luistert |
| 0:15 | 2 | Uitleg stap 1 | 8 | Balken: husselen verplaatst, maar de hoogtes blijven | Voorspelt, kijkt |
| 0:17 | 1 | Controle van begrip | 9 | Wisbordvraag (controle 2) | Schrijft, steekt op |
| 0:18 | 5 | Voordoen en uitleg stap 2 | 10 | Het sleutelwoord BED, een klik per denkstap | Voorspelt, zegt de schuif mee |
| 0:23 | 2 | Uitleg stap 2, het effect | 11 | Balken: de piek verdwijnt, eerlijk over de zwakte | Voorspelt, kijkt |
| 0:25 | 1 | Controle van begrip | 12 | Wisbordvraag (controle 3) | Schrijft, steekt op |
| 0:26 | 3 | Uitleg stap 3 | 13 | Hetzelfde patroon in een plaatje | Voorspelt, noemt het idee van de klik |
| 0:29 | 1 | Controle van begrip | 14 | Wisbordvraag (controle 4) | Schrijft, steekt op |
| 0:30 | 4 | Begeleide inoefening | 15 | Ik doe, wij doen, jij doet (controle 5) | Werkblad opdracht 2a tot en met 2c |
| 0:34 | 11 | Zelfstandig werken | 16 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:45 | 4 | Afsluiting | 17 | Exit-ticket | Vult briefje in |
| 0:49 | 1 | Vooruitblik | 18 | Slotvraag: hoe krijgt de ander de sleutel? | Luistert |

Tijdsom: 3 + 3 + 4 + 3 + 1 + 1 + 2 + 1 + 5 + 2 + 1 + 3 + 1 + 4 + 11 + 4 + 1 = 50 minuten (de minuten staan in de sprekersnotities per slide).

**Loopt de les uit:** slide 11 vervalt (de klas heeft de piek al op slide 8 gezien; zeg de zwakte van het sleutelwoord mondeling) en het zelfstandig werken wordt 8 minuten: havo doet opdracht 2d en 3, vwo opdracht 3 en 5b. Het exit-ticket gaat nooit weg.

## Voorkennis activeren

**Slide 2, 3 minuten (controle 1).** Waarom is Caesar met 25 sleutels niet veilig? Iedereen schrijft een letter en steekt op mijn teken tegelijk op.

- Goed antwoord: B, een computer probeert alle 25 sleutels meteen.
- Wie A kiest, noemt iets wat waar is maar niet de reden: de methode is nooit geheim (E2.2, slide 6).
- Wie C kiest, verwart veilig met makkelijk te onthouden.
- Wie D kiest, denkt dat de letters niet terug te vinden zijn: bij Caesar kan dat altijd.
- Vervolgvraag, mondeling: "Wat is dan de oplossing? Meer sleutels?" Laat twee leerlingen "ja" zeggen. Dat is de aanloop naar slide 3.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen doet de leerling iets.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Een vaste vervanging met 4 · 10^26 sleutels kraak je toch, door te tellen (zelf ontdekt) | Nog geen namen |
| 1 | 6, 8 | Gelijke letters blijven gelijk: het patroon (de telling) blijft zichtbaar; dat heet een vaste vervanging | Geen woordpatronen, geen lettercombinaties |
| 2 | 10, 11 | Laat de uitkomst van de plek afhangen: een sleutelwoord als rij schuiven | Niet hoe je een sleutelwoord kraakt; dat is vwo (opdracht 5c) |
| 3 | 13 | Hetzelfde idee voor een plaatje; moderne versleuteling doet dit ook | Niet hoe AES werkt; geen certificaten of sleutelafspraken (N2.2) |

**Ontdekken (slide 3, 4 en 5, 10 minuten).**

1. Slide 3, 3 minuten: ik laat het gehusseld alfabet zien (de regel eronder is de sleutel) en versleutel GEEN voor (FWWA). Eerst voorspellen: "Hoeveel sleutels zijn dat?" De klas schrijft een gok op een briefje. Dan klik ik: 26! is ongeveer 4 · 10^26 (de klas ziet de rij Voorspel). Tweede rij: bij 10^12 sleutels per seconde duurt alles proberen ongeveer 13 miljoen jaar. Ik vraag: "Is dit veilig?" Ze zeggen ja. Ik zeg niet dat het niet zo is.
2. Slide 4, 4 minuten: het briefje (111 letters). In tweetallen, werkblad opdracht 1. Eerste minuut zonder hint; klik voor de hint "tel eerst hoe vaak elke letter voorkomt". Ik loop rond. Wie een letter vindt, schrijft hem op het briefje (niet hardop).
3. Slide 5, 3 minuten: `Kraken`. Elke klik is één denkstap en de klas zegt eerst wat volgt: telling, W is E, A is N, XX is AA, ZWO is HET, KW en KXA zijn DE en DAN, de rest. Ik zeg erbij: "We hebben geen enkele sleutel geprobeerd."

Vragen die helpen: "Wat heb ik gebruikt als sleutel?" (niets, alleen een telling), "Waarom denk je dat W een E is?" (de vaakste letter van het Nederlands).

## Voordoen (hardop denken)

**Slide 10, 5 minuten.** Eerst voorspellen bij klik 0: "Hoe kan ik E elke keer een andere letter geven?" Dertig seconden, twee antwoorden. Dan één klik per denkstap, met de schuif in een rij en het sleutelwoord BED onder de tekst GEEN. Letterlijk:

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Het sleutelwoord is BED. Dat zijn drie getallen: B is 1, E is 4, D is 3, want A is 0. Ik zet het onder mijn tekst en herhaal het." |
| 2 | "G, schuif 1: H." |
| 3 | "E, schuif 4. E, F, G, H, I. Dat is I." |
| 4 | "De volgende E, schuif 3. F, G, H. Dat is H. Zelfde letter, andere uitkomst." |
| 5 | "N, het sleutelwoord begint opnieuw: schuif 1. O." |
| 6 | "GEEN wordt HIHO. De twee E's werden I en H. Als ik nu tel, vind ik geen E meer." |

Ontsleutelen is dezelfde schuif terug: min in plaats van plus. Dat komt op slide 15.

**Slide 11, 2 minuten.** De voorspelling eerst, bij klik 0: "Wat gebeurt er met de hoogste balk als elke E een andere letter wordt?" Dan klikken. Ik zeg: "Dezelfde tekst, 417 letters, sleutelwoord HERFST. De hoogste balk is weg. Hoogstens 32 van de 417." Ik zeg ook eerlijk: "Dit is nog niet veilig tegen iemand die weet hoe het werkt. Elke zesde letter gebruikt dezelfde schuif, dus het zijn zes Caesar-codes door elkaar. Dat is meer werk om te kraken, maar het kan. Het gaat om het idee: laat de uitkomst van de plek afhangen."

**Slide 13, 3 minuten.** Voorspelling bij klik 0: "Ik vervang elke kleur door steeds dezelfde andere kleur. Wat zie je?" Klik 1: het huis is nog te zien. Klik 2: schuif per plek, de vorm is weg. Moderne versleuteling doet dit ook (AES werkt op blokken bits en gebruikt een modus waarbij de uitkomst ook van de plek en van een eenmalige startwaarde afhangt; één modus (ECB) doet dat niet, en daarmee blijft de vorm van een foto zichtbaar). Ik zeg: "Daarom kies je geteste versleuteling en verzin je geen eigen geheimschrift."

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment antwoordt iedereen tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 2 | Waarom is Caesar met 25 sleutels niet veilig? | B (een computer probeert alle 25 meteen) | voorkennis | Slide 5 van E2.2 laten zien (de schijf); één voorbeeld op het bord |
| 2 | 9 | Veel sleutels, maar een vaste vervanging: waarom kraakbaar? | C (de balken blijven even hoog, tellen verraadt de letters) | 1 | Terug naar slide 8, klik 0 en 1: "Welke balk staat bij E, en welke bij W?" |
| 3 | 12 | Sleutelwoord BED: wat wordt KOM? | D (LSP) | 2 | De drie rijen opnieuw naast elkaar op het bord |
| 4 | 14 | Elke kleur wordt steeds dezelfde andere kleur. Veilig? | A (nee, de vorm is nog te zien) | 3 | Terug naar slide 13, klik 1: "Wat zie je nog?" |
| 5 | 15 | Versleutel WAT met sleutelwoord BED | XEW | 2 | Nog één woord op het bord (KOM) |

Wat de foute antwoorden betekenen:

- Moment 2, A: de leerling denkt nog aan alles proberen; 4 · 10^26 sleutels is daar te veel voor, en we hebben geen enkele sleutel geprobeerd. B: de leerling denkt dat het alfabet te kort is. D: kennen en verklappen door elkaar: de balken verraden het zonder dat iemand iets weet.
- Moment 3, A (LPN): alles met 1 geschoven, dus maar één letter van het sleutelwoord gebruikt. B (JKJ): teruggeschoven (ontsleutelen). C (NSN): sleutelwoord in de verkeerde volgorde (DEB).
- Moment 4, B of C: de leerling kijkt naar de kleuren zelf of het aantal, niet naar het patroon. D: haalt het aantal sleutels erbij; het kan ook zonder sleutel te kennen.
- Moment 5, XBU: één sleutelletter voor alles. VWQ: teruggeschoven. ZEU: sleutelwoord in verkeerde volgorde.

**Begeleide inoefening (slide 15, 4 minuten), werkblad opdracht 2.**

- Ik doe (1 minuut): `OIHN` ontsleutelen met BED. Ik zeg: "Ontsleutelen is terug schuiven. O min 1 is N. I min 4 is E. H min 3 is E. N min 1 is M. NEEM." Ik schrijf onder elkaar: tekst, sleutel, uitkomst.
- Wij doen (1 minuut): `TEP`. De klas zegt de letters voor. Antwoord SAM.
- Jij doet (2 minuten, controle 5): `WAT` versleutelen met BED op het wisbordje, tegelijk omhoog. Antwoord XEW.

## Zelfstandig werken

**Slide 16, 11 minuten.** Alleen starten als controle 5 goed ging. Anders eerst nog een woord op het bord (KOM) en het zelfstandig werken inkorten tot 8 minuten. Geen computer in de les.

| Opdracht | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- |
| 2d | Een briefje van 22 letters ontsleutelen met BED | in de les | in de les (korter, tot de eerste regel) | 3 (vwo 2) |
| 3 | Een plaatje versleuteld: tellen en kleuren, vaste vervanging of per plek | in de les | in de les | 4 |
| 4 | Vier voorstellen voor de club vergelijken en onderbouwen | in de les | huiswerk | 3 |
| 5b en 5c | Sleutel hergebruikt: waarom de kraker het tweede bericht leest; waarom een kort sleutelwoord kraakbaar is | niet | in de les | 4 |
| 5a | Eenmalig sleutelblok: elke uitkomst kan alles betekenen | niet | huiswerk | 3 |
| 6 | Python: letters tellen en een sleutelwoord-functie | huiswerk | huiswerk | 15 |
| 2e, 7 | Zelf een briefje maken en laten ontsleutelen | extra | extra | |

Opstarten (werkblad pakken, alfabetstrook, opdracht opzoeken): 1 minuut. Havo: 1 + 3 + 4 + 3 = 11. Vwo: 1 + 2 + 4 + 4 = 11 (opdracht 5b en 5c samen; wie 5b af heeft begint aan 5c).

**Huiswerk.** Havo: opdracht 6 (ongeveer 15 minuten, computer). Vwo: opdracht 4 (3 minuten), 5a (3 minuten) en 6 (15 minuten), samen ongeveer 21 minuten (in de les doet vwo opdracht 5b en 5c). Wie opdracht 6 niet af krijgt, doet a en b en laat c en d vallen. Opdracht 2e en 7 zijn extra.

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Vier vragen op een briefje, naam erop, inleveren bij de deur:

1. Waarom is een vaste vervanging kraakbaar, ook met 10^30 sleutels? (doel 1 en 3; de letters houden hun frequentie, tellen verraadt ze)
2. Ontsleutel `EEQ` met sleutelwoord BED. (doel 2; DAN)
3. Een klasgenoot zegt: "Mijn eigen code is veilig." Wat antwoord je? (doel 3; het aantal sleutels is niet genoeg, kijk of het patroon verraden wordt; gebruik geteste versleuteling zoals AES)
4. Wat snap je nog niet helemaal?

Na de les sorteer ik de briefjes op vraag 2 en 3. Bij veel fouten bij vraag 2 geef ik de klas vóór N2.2 een extra oefenmoment met ontsleutelen (5 minuten, of als huiswerk opdracht 2d); N2.2 zelf gebruikt het niet.

**Slide 18** is de vooruitblik: met één sleutel moet de ander dezelfde sleutel hebben. Hoe krijg je die veilig bij hem? Dat is het sleutelprobleem uit E2.2, waar N2.2 mee verder gaat.

## Differentiatie havo/vwo

- **Havo:** de briefjes kraken met tellen (opdracht 1), met een sleutelwoord werken (opdracht 2), een plaatje beoordelen (opdracht 3) en vier voorstellen vergelijken en onderbouwen (opdracht 4). Geen modulo in formulevorm, alleen schuiven met de alfabetstrook.
- **Vwo:** opdracht 4 is huiswerk; daarnaast het eenmalig sleutelblok en wat er gebeurt als je de sleutel hergebruikt (opdracht 5a en 5b, met modulo 26), en waarom een kort sleutelwoord kraakbaar is (5c): elke derde letter is een Caesar-code. Dit is de redenering waarom "sleutel maar één keer" een eis is, en waarom een sleutelwoord alleen niet genoeg is. Geen volledige kraakmethode.
- **Sneller klaar (beide):** opdracht 2e of 7 (een briefje maken en ruilen), of een begin met opdracht 6.
- **Meer steun nodig:** opdracht 2a tot en met 2c nog een keer met de alfabetstrook, letter voor letter, en daarna pas 2d.

## Misconcepties

| Misconceptie | Hoe je hem herkent | Wat helpt |
| --- | --- | --- |
| Meer sleutels is altijd veiliger | Slide 3: "ja, dit is veilig" | Slide 5: 4 · 10^26 sleutels en toch gekraakt zonder één sleutel te proberen |
| Een ingewikkelde methode is veilig | "Maar niemand weet hoe ik het gedaan heb" | E2.2: de methode is niet geheim; kijk naar het patroon |
| Een sleutelwoord is onkraakbaar | "Nu kan niemand meer tellen" | Slide 11 en opdracht 5c: elke derde letter is een Caesar-code |
| Zelf iets verzinnen kan geen kwaad | Opdracht 4c, exit-ticket 3 | Zelfverzonnen is nooit door anderen getest; gebruik een standaard als AES |
| De sleutel kun je best vaker gebruiken | Opdracht 5b | De kraker hoeft de sleutel niet te kennen: het verschil van twee berichten valt eruit |
| Ontsleutelen is vooruit schuiven | Moment 3, antwoord B; opdracht 2a | Ik doe: de schuif terug, voor de klas |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- N2.1` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling met alfabetstrook, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Deze les toont geen foutmelding; de Python-code van opdracht 6 draait op elke versie vanaf Python 3.
- Computer met Python 3 voor opdracht 6 (thuis); in de les is geen computer nodig. Dit is hoofdzakelijk huiswerk.
- Slide 5, 8, 10, 11 en 13 zijn kliksgestuurd en dus terug te klikken: elk beeld hangt alleen van het kliknummer af.
- Alle berichten en namen zijn verzonnen. Het briefje over de fietsenstalling is een verzonnen afspraak. Geen echte gegevens.
- Feiten (nakijken: ik heb de bronnen niet geraadpleegd; controleer in een leerboek cryptografie en in NIST FIPS 197): 26! = 403 291 461 126 605 635 584 000 000, ongeveer 4,0 · 10^26 (uitgerekend met Python); bij 10^12 sleutels per seconde is dat ongeveer 12,8 miljoen jaar (4,03 · 10^14 seconden gedeeld door 3,156 · 10^7 seconden per jaar; de snelheid is een rekenhulp en geen meting). De letterfrequenties van het Nederlands (E ongeveer 18 procent, N ongeveer 10 procent) zijn afgerond uit gangbare telbronnen; nakijken: precieze percentages. In het gebruikte briefje is E 22 procent, omdat het een kort verzonnen stuk is. Vigenère is een geschiedenisvoorbeeld; het is gekraakt met onderzoek van Kasiski (1863) en Friedman (1920), nakijken: jaartallen. ECB is de modus van AES waarbij gelijke blokken gelijke uitkomsten geven (de pinguïn-voorbeelden in cryptografieboeken); CTR en GCM zijn voorbeelden van een modus die dat voorkomt. AES-sleutels zijn 128, 192 of 256 bit (NIST FIPS 197, 2001).
- De slide gebruikt een sleutelwoord van 3 letters (BED) om de schuif in te zien; voor de balken is HERFST (6 letters) gebruikt, omdat de balken dan zichtbaar vlak worden (de tellingen staan in `components/Balken.vue` en zijn met Python uitgerekend).

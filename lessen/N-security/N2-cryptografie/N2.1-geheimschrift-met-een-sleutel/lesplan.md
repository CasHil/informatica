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

**Aansluiting.** N1.5 leerde dat je bij een hoog risico een maatregel kiest; versleuteling is de maatregel bij "iemand leest mee" (vertrouwelijkheid, E2.1). Is N1.5 niet gedaan, dan werkt de les ook, want dat risico kennen ze uit E2.1. De slotvraag (hoe krijgt de ander de sleutel?) komt uit E2.2 en is de opstap naar N2.2.

**Wat deze les is, en wat niet.** E2.2 liet zien dat meer sleutels meer tijd kosten. Deze les gaat verder: meer sleutels zijn nodig maar niet genoeg. Een gehusseld alfabet heeft 4 · 10^26 sleutels en toch kraak je het door te tellen, want gelijke letters blijven gelijk.

Een geheimschrift is pas goed als de uitkomst ook van de plek afhangt; het sleutelwoord (Vigenère) is daarvan een eenvoudig voorbeeld, maar zelf ook niet veilig. Zeg dat hardop. De les is defensief: de leerlingen kraken alleen een briefje over een afspraak bij de fietsenstalling, om te zien waarom een versleuteling faalt.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. **uitleggen** waarom een vaste vervanging (zoals een gehusseld alfabet) te kraken is, ook al zijn er heel veel sleutels (begrijpen). Je ziet het als de leerling dat in twee zinnen opschrijft, met het woord patroon;
2. een korte tekst met een sleutelwoord **versleutelen** en **ontsleutelen** (toepassen). Je ziet het als de leerling een woord van drie letters met BED versleutelt en ontsleutelt;
3. bij een versleuteling van tekst of een plaatje **beoordelen** of hij patronen laat zien (evalueren). Je ziet het als de leerling dat oordeel in twee zinnen onderbouwt.

Waarom dit ertoe doet: wie moet kiezen hoe een app of club gegevens versleutelt, kijkt niet alleen naar het aantal sleutels. De vraag is ook of de uitkomst een patroon verraadt, en het antwoord is een geteste standaard in plaats van een zelfbedachte methode.

De doelen staan pas op slide 8. De klas vindt het patroon eerst zelf bij het kraken; doel 1 en 3 zouden dat verklappen.

## Lesverloop in één oogopslag

| Tijd | Min | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- | --- |
| 0:00 | 3 | Voorkennis activeren en overzicht | 2, 3 | Ophaalvraag over Caesar (controle 1), een vraag over `%`, daarna het overzicht van de unit | Schrijft een letter, steekt op, luistert |
| 0:03 | 3 | Ontdekken, deel 1 | 4 | Het gehusseld alfabet; de klas voorspelt het aantal sleutels | Schrijft een gok, zegt "veilig" of "niet veilig" |
| 0:06 | 4 | Ontdekken, deel 2 | 5 | Het briefje projecteren, na 1 minuut de hint | Kraakt in tweetallen met opdracht 1 |
| 0:10 | 3 | Ontdekken, deel 3 | 6 | Het kraken stap voor stap met de kraakanimatie, de klas zegt eerst de volgende letter | Zegt voor, vergelijkt met eigen poging |
| 0:13 | 1 | De naam | 7 | Zegt de zin, geeft de naam vaste vervanging | Zegt de zin mee |
| 0:14 | 1 | Leerdoelen | 8 | Noemt de drie doelen en het waarom | Luistert |
| 0:15 | 2 | Uitleg stap 1 | 9 | Balken: husselen verplaatst, maar de hoogtes blijven | Voorspelt, kijkt |
| 0:17 | 1 | Controle van begrip | 10 | Wisbordvraag (controle 2) | Schrijft, steekt op |
| 0:18 | 5 | Voordoen en uitleg stap 2 | 11 | Het sleutelwoord BED, een klik per denkstap | Voorspelt, zegt de schuif mee |
| 0:23 | 2 | Uitleg stap 2, het effect | 12 | Balken: de piek verdwijnt, eerlijk over de zwakte | Voorspelt, kijkt |
| 0:25 | 1 | Controle van begrip | 13 | Wisbordvraag (controle 3) | Schrijft, steekt op |
| 0:26 | 3 | Uitleg stap 3 | 14 | Hetzelfde patroon in een plaatje | Voorspelt, noemt het idee van de klik |
| 0:29 | 1 | Controle van begrip | 15 | Wisbordvraag (controle 4) | Schrijft, steekt op |
| 0:30 | 4 | Begeleide inoefening | 16 | Voordoen, samen doen, zelf doen (controle 5) | Opdracht 2a tot en met 2c |
| 0:34 | 11 | Zelfstandig werken | 17 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:45 | 4 | Afsluiting | 18 | Exit-ticket | Vult briefje in |
| 0:49 | 1 | Vooruitblik | 19 | Slotvraag: hoe krijgt de ander de sleutel? | Luistert |

Totaal: 3 + 3 + 4 + 3 + 1 + 1 + 2 + 1 + 5 + 2 + 1 + 3 + 1 + 4 + 11 + 4 + 1 = 50 minuten.

Het langste stuk uitleg achter elkaar is 7 minuten: slide 11 en 12, waarbij de klas voorspelt en de schuif meezegt.

> **Loopt de les uit?** Sla slide 12 over en noem de zwakte van het sleutelwoord mondeling; de piek zag de klas al op slide 9. Maak het zelfstandig werken 8 minuten: havo doet opdracht 2d en 3, vwo opdracht 3 en 5b. Het exit-ticket blijft altijd.

## Voorkennis activeren

**Slide 2, 3 minuten (controle 1).** Waarom is Caesar met 25 sleutels niet veilig? Iedereen schrijft een letter en steekt op je teken tegelijk op.

- Goed: B, een computer probeert alle 25 sleutels meteen. A is waar maar niet de reden, C verwart veilig met makkelijk te onthouden, D denkt dat de letters niet terug te vinden zijn.
- Vraag daarna: "Wat is dan de oplossing? Meer sleutels?" Laat twee leerlingen "ja" zeggen; dat is de aanloop naar slide 4.
- Vraag met een naamstokje: "Wat is 27 % 26?" (1, D1.4). Weet niemand het, zeg dan: "27 gedeeld door 26 is 1, met rest 1." Dat is nodig als een letter na Z weer bij A begint.

**Slide 3, een halve minuut.** Zeg: "Dit thema gaat over één vraag: hoe houd je gegevens veilig? Vandaag: waarom een geheimschrift met heel veel sleutels toch te kraken is. Dan: hoe twee mensen een geheim delen en hoe je bewijst wie je bent. Daarna: wat een organisatie erbij regelt, en aan het eind schrijf je zelf een advies."

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 4, 5, 6 | Een vaste vervanging met 4 · 10^26 sleutels kraak je toch, door te tellen (zelf ontdekt) | Nog geen namen |
| 1 | 7, 9 | Gelijke letters blijven gelijk: het patroon (de telling) blijft zichtbaar; dat heet een vaste vervanging | Geen woordpatronen, geen lettercombinaties |
| 2 | 11, 12 | Laat de uitkomst van de plek afhangen: een sleutelwoord als rij schuiven | Niet hoe je een sleutelwoord kraakt; dat is vwo (opdracht 5c en 5d) |
| 3 | 14 | Hetzelfde idee voor een plaatje; moderne versleuteling doet dit ook | Niet hoe AES werkt; geen certificaten of sleutelafspraken (N2.2) |

**Slide 4, 3 minuten.** Laat het gehusseld alfabet zien en versleutel GEEN voor (FWWA). Laat eerst gokken hoeveel sleutels het zijn, klik dan: ongeveer 4 · 10^26, en alles proberen duurt bij 10^12 per seconde ongeveer 13 miljoen jaar. Vraag "Is dit veilig?" en laat het antwoord ja staan.

**Slide 5, 4 minuten.** Tweetallen kraken het briefje van opdracht 1. Klik na een minuut de hint "tel eerst hoe vaak elke letter voorkomt". Wie een letter vindt, schrijft hem op en zegt hem niet hardop.

**Slide 6, 3 minuten.** In de kraakanimatie op de slide is elke klik één denkstap: de telling, W is E, A is N, XX is AA, ZWO is HET, KW en KXA zijn DE en DAN. Laat de klas steeds eerst de volgende stap zeggen. Zeg erbij: "We hebben geen enkele sleutel geprobeerd."

Laat bij elke demo (slide 4, 6, 9, 11, 12 en 14) eerst voorspellen, zeg waar de klas op let en laat daarna een leerling uitleggen wat er gebeurde. Op slide 14 koppel je het plaatje aan de balken van slide 9 en 12: hetzelfde patroon, in een andere vorm.

## Voordoen (hardop denken)

**Slide 11, 5 minuten.** Vraag bij klik 0: "Hoe kan ik E elke keer een andere letter geven?" Neem twee antwoorden en zeg dan per klik:

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Het sleutelwoord is BED. Dat zijn drie getallen: B is 1, E is 4, D is 3, want A is 0. Ik zet het onder mijn tekst en herhaal het." |
| 2 | "G, schuif 1: H." |
| 3 | "E, schuif 4. E, F, G, H, I. Dat is I." |
| 4 | "De volgende E, schuif 3. F, G, H. Dat is H. Zelfde letter, andere uitkomst." |
| 5 | "N, het sleutelwoord begint opnieuw: schuif 1. O." |
| 6 | "GEEN wordt HIHO. De twee E's werden I en H. Als ik nu tel, vind ik geen E meer." |

**Slide 12, 2 minuten.** Vraag eerst: "Wat gebeurt er met de hoogste balk als elke E een andere letter wordt?" Na de klik: "Dezelfde 417 letters, sleutelwoord HERFST. De hoogste balk is weg, hoogstens 32." Zeg ook: "Dit is nog niet veilig. Elke zesde letter heeft dezelfde schuif, dus het zijn zes Caesar-codes door elkaar. Het gaat om het idee: laat de uitkomst van de plek afhangen."

**Slide 14, 3 minuten.** Vraag bij klik 0: "Ik vervang elke kleur door steeds dezelfde andere kleur. Wat zie je?" Klik 1 laat het huis nog zien, klik 2 schuift per plek en de vorm is weg. Moderne versleuteling doet dit ook; alleen de modus ECB niet, en daarmee blijft de vorm van een foto zichtbaar. Zeg: "Daarom kies je geteste versleuteling en bedenk je geen eigen geheimschrift."

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje; wacht minstens drie seconden. Ga pas verder bij ongeveer 80% goed, anders doe je eerst wat in de laatste kolom staat.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 2 | Waarom is Caesar met 25 sleutels niet veilig? | B (een computer probeert alle 25 meteen) | voorkennis | Slide 5 van E2.2 laten zien (de schijf); één voorbeeld op het bord |
| 2 | 10 | Veel sleutels, maar een vaste vervanging: waarom kraakbaar? | C (de balken blijven even hoog, tellen verraadt de letters) | 1 | Terug naar slide 9, klik 0 en 1: "Welke balk staat bij E, en welke bij W?" |
| 2b | 10 | BED versleutelt elke E van GEEN anders. Is dat een vaste vervanging? (ja of nee) | Nee | 1 | Herhaal: bij een vaste vervanging wordt elke letter altijd dezelfde andere letter; terug naar slide 9 |
| 3 | 13 | Sleutelwoord BED: wat wordt KOM? | D (LSP) | 2 | De drie rijen opnieuw naast elkaar op het bord |
| 3b | 13 | Is Caesar met sleutel 3 een sleutelwoord? (ja of nee) | Nee, het is één schuif voor alles | 2 | Zeg: een sleutelwoord geeft per letter een andere schuif, en herhaalt zich |
| 4 | 15 | Elke kleur wordt steeds dezelfde andere kleur. Veilig? | A (nee, de vorm is nog te zien) | 3 | Terug naar slide 14, klik 1: "Wat zie je nog?" |
| 4b | 15 | De sleutel is HERFST. Is dat een patroon in de versleutelde tekst? (ja of nee) | Nee, het patroon is wat de tekst verraadt | 1 en 3 | Zeg: patroon is hoe vaak een letter voorkomt, niet de sleutel; terug naar slide 9 |
| 5 | 16 | Versleutel WAT met sleutelwoord BED | XEW | 2 | Nog één woord op het bord (KOM) |

Wat de foute antwoorden betekenen:

- Moment 2: A denkt nog aan alles proberen, B vindt het alfabet te kort, D haalt kennen en verraden door elkaar.
- Moment 2b, ja: de leerling ziet geen verschil tussen een vaste vervanging en een sleutelwoord. Moment 3b, ja: de leerling denkt dat elke schuifcode een sleutelwoord is.
- Moment 3: A (LPN) gebruikt maar één schuif, B (JKJ) schuift terug, C (NSN) neemt het sleutelwoord in de verkeerde volgorde.
- Moment 4b, ja: de leerling denkt dat het patroon de sleutel is.
- Moment 4: B of C kijkt naar de kleuren zelf en niet naar het patroon, D haalt het aantal sleutels erbij.
- Moment 5: XBU gebruikt één schuif, VWQ schuift terug, ZEU neemt het sleutelwoord in de verkeerde volgorde.

**Slide 16, 4 minuten (opdracht 2).** Doe eerst `OIHN` voor: "Ontsleutelen is terug schuiven. O min 1 is N, I min 4 is E, H min 3 is E, N min 1 is M: NEEM." Schrijf de drie rijen onder elkaar: tekst, sleutel, uitkomst. Doe `TEP` samen (SAM) en laat iedereen `WAT` versleutelen op het wisbordje (controle 5, XEW).

## Zelfstandig werken

**Slide 17, 11 minuten.** Begin pas als controle 5 goed ging; zo niet, doe eerst KOM op het bord en houd 8 minuten over. Geen computer in de les.

Op de slide staat:

- Wat: havo opdracht 2, 3 en 4; vwo opdracht 2d, 3 en 5b tot en met 5d. Lastig? Begin met 2a en 2b.
- Hoe: alleen. De eerste twee minuten loop je alleen rond.
- Hulp: eerst je buur, dan de docent.
- Klaar: opdracht 2e.

| Opdracht | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- |
| 2d | Een briefje van 22 letters ontsleutelen met BED | in de les | in de les (tot de eerste regel) | 3 (vwo 2) |
| 3 | Een versleuteld plaatje: tellen en kleuren, vaste vervanging of per plek | in de les | in de les | 4 |
| 4 | Vier voorstellen voor de club vergelijken en onderbouwen | in de les | thuis | 3 |
| 5b tot en met 5d | Sleutel hergebruikt; waarom een kort sleutelwoord kraakbaar is | niet | in de les | 4 |
| 5a | Eenmalig sleutelblok: elke uitkomst kan alles betekenen | niet | thuis | 3 |
| 6 | Python: letters tellen en een sleutelwoord-functie | thuis | thuis | 15 |
| 2e | Zelf een briefje maken en laten ontsleutelen | extra | extra | |

Wie controle 5 fout had, begint met jou aan opdracht 2a en 2b. Geef tijdens het rondlopen opmerkingen over de aanpak, geen cijfer: "Wat is je volgende stap?" bij opdracht 2 en 3, "Hoe controleer je dat?" bij 4 en 5.

**Huiswerk.** Havo: opdracht 6, ongeveer 15 minuten op de computer. Vwo: opdracht 4, 5a en 6, samen ongeveer 21 minuten. Wie opdracht 6 niet af krijgt, doet a tot en met c (voorspellen, onderzoeken en aanpassen).

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Vier vragen op een briefje met naam, inleveren bij de deur:

1. Waarom is een vaste vervanging kraakbaar, ook met 10^30 sleutels? (doel 1 en 3; de letters houden hun frequentie, tellen verraadt ze)
2. Ontsleutel `EEQ` met sleutelwoord BED. (doel 2; DAN)
3. Een klasgenoot zegt: "Mijn eigen code is veilig." Wat antwoord je? (doel 3; het aantal sleutels is niet genoeg, kijk of het patroon verraden wordt; gebruik geteste versleuteling zoals AES)
4. Wat snap je nog niet helemaal?

Tel na de les per vraag hoeveel procent goed is. Onder 80% bij vraag 2: begin de volgende les met vijf minuten ontsleutelen op het bord. Onder 80% bij vraag 1 of 3: begin met de vraag "Waarom helpt een vaste vervanging niet, ook niet met 10^30 sleutels?"

**Slide 19, 1 minuut.** Met één sleutel moet de ander dezelfde sleutel hebben. Hoe krijg je die veilig bij hem? Dat is het sleutelprobleem uit E2.2, waar N2.2 mee verdergaat.

## Differentiatie havo/vwo

- **Havo:** kraken door te tellen (opdracht 1), werken met een sleutelwoord (2), een plaatje beoordelen (3) en vier voorstellen vergelijken (4). Schuiven gaat met de alfabetstrook, zonder modulo als formule.
- **Vwo:** opdracht 4 thuis, en daarnaast het eenmalig sleutelblok en sleutelhergebruik (5a en 5b, modulo 26) en waarom een kort sleutelwoord kraakbaar is (5c en 5d). Zo zien ze waarom "een sleutel maar één keer" een eis is; een volledige kraakmethode hoort er niet bij.
- **Sneller klaar:** opdracht 2e, of alvast opdracht 6.
- **Meer steun nodig:** opdracht 2a tot en met 2c nog een keer, letter voor letter met de alfabetstrook, en pas daarna 2d.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Vaste vervanging | vaste vervanging | Elke letter wordt altijd dezelfde andere letter | Caesar, een gehusseld alfabet | Een sleutelwoord, waar de uitkomst van de plek afhangt |
| Sleutelwoord | sleutelwoord | Een woord dat per letter zegt hoeveel die schuift, en dat zich herhaalt | BED: schuif 1, 4, 3, 1, 4, 3 | Caesar, met één schuif voor alles |
| Patroon | patroon | Wat in de versleutelde tekst nog verraadt hoe vaak een letter voorkomt | W komt 25 keer voor in het briefje | De sleutel zelf |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Meer sleutels is altijd veiliger | Slide 4: de klas zegt "ja, dit is veilig" | Eerst laten voorspellen, vóór het kraken | Slide 6: 4 · 10^26 sleutels en toch gekraakt zonder één sleutel te proberen | Hypothese |
| Een ingewikkelde methode is veilig | Exit-ticket 3: "Maar niemand weet hoe ik het gedaan heb" | Vooraf zeggen dat een kraker de methode kent (E2.2) | De methode is niet geheim; kijk naar het patroon | Hypothese |
| Een sleutelwoord is onkraakbaar | Bij slide 12: "Nu kan niemand meer tellen" | Bij slide 12 de zwakte noemen | Opdracht 5c en 5d: elke derde letter is een Caesar-code | Hypothese |
| Een zelfbedachte methode kan geen kwaad | Opdracht 4c, exit-ticket 3 | Slide 14: geteste versleuteling als reden | Een eigen methode is door niemand getest; gebruik een standaard als AES | Hypothese |
| De sleutel kun je best vaker gebruiken | Opdracht 5b | Opdracht 5a eerst | Het verschil van twee berichten valt eruit, zonder de sleutel | Hypothese |
| Ontsleutelen is vooruit schuiven | Moment 3, antwoord B; opdracht 2a | De schuif terug voordoen (slide 16) | Nog een keer met de drie rijen: tekst, sleutel, uitkomst | Hypothese |

## Materiaal

- De [dia's](slides.md). Slide 6, 9, 11, 12 en 14 kun je terugklikken.
- Het [werkblad](werkblad.md) met alfabetstrook, één per leerling.
- Wisbordjes, stiften en briefjes voor het exit-ticket.
- Python 3 voor opdracht 6 (thuis); in de les is geen computer nodig.
- Het briefje en alle namen bestaan niet echt; er staan geen echte gegevens in.
- Feiten: 26! = 403 291 461 126 605 635 584 000 000, ongeveer 4,0 · 10^26; bij 10^12 sleutels per seconde is dat ongeveer 12,8 miljoen jaar (een rekenhulp, geen meting). Volgens Onze Taal is 18,91% van de letters in het Nederlands een e en 10,03% een n; in het korte briefje is E 22%. Vigenère is gekraakt met werk van Kasiski (1863) en Friedman (1920, gedrukt in 1922). ECB is de modus van AES waarbij gelijke blokken gelijke uitkomsten geven; CTR en GCM voorkomen dat. AES-sleutels zijn 128, 192 of 256 bit. Bronnen: NIST FIPS 197 (2001, herzien 2023), https://csrc.nist.gov/pubs/fips/197; NIST SP 800-38A en SP 800-38D; Onze Taal, Letterfrequentie in het Nederlands (onzetaal.nl/taalloket/letterfrequentie-in-het-nederlands); geraadpleegd 2026-12-08.
- De slides gebruiken BED (3 letters) om de schuif te laten zien en HERFST (6 letters) voor de balken, omdat die dan zichtbaar vlak worden.

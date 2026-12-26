# Lesplan E1.6: Hoe een bericht over internet reist

"Yara, kom vanavond om zeven uur eten bij mij, ik kook pasta." De zin gaat in vier strookjes van hand tot hand door een netwerk van leerlingen, en komt er als een puzzel uit. In de tweede ronde bedenkt elk groepje zelf wat er op de buitenkant moet staan, terwijl jij stiekem een strookje weghaalt. Zo komen de leerlingen uit bij pakketjes met een nummer, een ontvanger en een afzender.

| | |
| --- | --- |
| **Code** | E1.6 |
| **Domein** | E Architectuur, subdomein E1 Decompositie |
| **Eindtermen** | E1 (structuur en werking van digitale artefacten uitleggen met de lagen fysiek, logisch en toepassing, hun componenten en de interactie daartussen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | E1.5 Van Python-code naar machinecode |
| **Volgende les** | E1.7 Adressen, namen en routes op internet |
| **Voorkennis** | de drie lagen fysieke laag, logische laag en toepassingslaag (E1.1), het besturingssysteem als software in de logische laag (E1.4), een lijst met genummerde onderdelen waarin je ziet dat er één mist (algemene kennis, geen les) |

E1.1 zei al dat er andere indelingen in lagen bestaan; vandaag komen de vier netwerklagen: toepassing, transport, internet, verbinding. Leg ze naast de drie lagen van E1.1, maar meng ze niet. E1.7 bouwt verder op het pakketje met buitenkant en het woord router. Echte adressen, DNS en HTTP komen nog niet voor.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. **uitleggen** waarom een bericht in genummerde pakketjes met Aan en Van door een netwerk gaat (begrijpen). Je laat het zien door op te schrijven wat Aan, Van en het stuknummer elk oplossen.
2. **beschrijven** wat de ontvanger doet bij een verloren pakketje of een verkeerde volgorde (begrijpen). Je laat het zien door bij "stuk 2 van 5 mist" op te schrijven wat de ontvanger doet.
3. de vier netwerklagen **noemen** en bij een klus de juiste laag aanwijzen (onthouden). Je laat het zien door de vier lagen met elk één klus op te schrijven en bij een situatie de laag te kiezen.

De doelen komen pas op slide 7, na het spel: de klas ontdekt eerst zelf dat een stukje een buitenkant nodig heeft.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over de drie lagen | Schrijft een letter op |
| 0:04 | Ontdekken | 3 tot 6 | Leidt het pakketjesspel in twee rondes | Speelt in groepjes van zeven |
| 0:14 | Leerdoelen | 7 | Noemt de drie doelen | Luistert |
| 0:15 | Uitleg: de buitenkant | 8 en 9 | Bouwt de buitenkant op, wisbordvraag | Voorspelt, schrijft een letter op |
| 0:19 | Uitleg: eigen weg, verlies | 10 en 11 | Laat vier pakketjes reizen, wisbordvraag | Voorspelt, schrijft een letter op |
| 0:23 | Voordoen | 12 | Zet hardop de zin in elkaar | Zegt de volgende stap mee |
| 0:26 | Uitleg: vier lagen | 13 en 14 | Laat de lagen als dozen in dozen zien, wisbordvraag | Schrijft een letter op |
| 0:29 | Uitleg: vijf en zeven lagen | 15 | Zet drie modellen naast elkaar | Zegt welke laag gesplitst wordt |
| 0:31 | Begeleide inoefening | 16 en 17 | Doet situatie 1 voor, laat dan los | Werkblad opdracht 1 |
| 0:36 | Zelfstandig werken | 18 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:46 | Afsluiting | 19 en 20 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar duurt ongeveer 3 minuten (slide 8 of 10); daarna doet de klas steeds iets.

> **Loopt de les uit?** Stop ronde 1 van het spel na twee minuten: het gaat om de chaos, niet om het einde. Sla controle 2 (slide 11) over en maak opdracht 3 huiswerk. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 4 minuten.** In welke laag zit een chatapp? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: C (toepassingslaag).
- B: verwart de app met het besturingssysteem.
- A: denkt dat alles wat je ziet hardware is.
- D: weet de lagen niet meer. Heeft minder dan 80% het goed, herhaal dan in één minuut de drie lagen van E1.1.

Vraag daarna: "Je krijgt van een brief van vier bladzijden alleen bladzijde 1, 2 en 4. Hoe merk je dat er één mist?" (aan de nummers). En: "De foto moet naar een telefoon aan de andere kant van de stad. Hoe komt hij daar?" Laat die vraag hangen.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 6 | Een stukje bericht heeft een buitenkant nodig; een gemist stuk vraag je opnieuw | Echte adressen |
| 1 | 8 | Op de buitenkant staan Aan, Van en het stuknummer | Hoe een adres eruitziet (E1.7) |
| 2 | 10 | Elk pakketje neemt een eigen weg; de volgorde klopt niet vanzelf en een pakketje kan verloren gaan | Hoe routers de weg kiezen (E1.7) |
| 3 | 13 | Het netwerk heeft vier lagen met elk één klus | Het woord protocol |
| 4 | 15 | TCP/IP heeft vijf lagen, OSI zeven | Wat elke OSI-laag doet |

**Slides 3 tot 6, 10 minuten: het pakketjesspel in groepjes van zeven.**

1. Elk groepje krijgt een netwerkkaart: Z (Sam, de zender), O (Yara, de ontvanger) en tussenstations A tot en met E. Elke leerling staat bij een plek. Strookjes gaan alleen langs een lijn.
2. De zin: "Yara, kom vanavond om zeven uur eten bij mij, ik kook pasta", op vier strookjes van drie woorden.
3. **Ronde 1, 3 minuten.** Op de strookjes staan alleen woorden; tussenstations praten niet en schrijven niets bij. Grijp niet in. Vraag daarna: "Wat ging er mis?"
4. **Ronde 2, 5 minuten.** Nieuwe strookjes; Sam mag op de buitenkant schrijven wat hij wil. Tussenstations lezen de buitenkant en geven door aan een buur. Pak per groepje één strookje weg. Yara merkt het en vraagt dat stuk opnieuw. Zeg niet wat er op de buitenkant moet.
5. **Slide 5, 1 minuut.** "Wat stond er op de buitenkant?" Schrijf op het bord: Aan, Van, stuknummer. Vraag: "Kwamen de strookjes in dezelfde volgorde aan?"
6. **Slide 6.** Zo'n stukje met buitenkant heet een pakketje; een tussenstation heet een router.

Zeg tot slide 6 niets over pakketjes, routers of lagen. Help met: "Hoe wist Yara welk strookje eerst kwam?"

**Slides 8, 10 en 13.** Laat steeds eerst voorspellen: welke drie dingen op de buitenkant staan, welk pakketje het eerst aankomt, wie het bericht in stukken knipt. Leg bij slide 13 de vier netwerklagen naast de lagen van E1.1: de app is de toepassingslaag, wifi en kabel zijn de fysieke laag.

**Slide 15, 2 minuten.** Klik 1: TCP/IP splitst verbinding in datalink (afspraken tussen twee buren) en fysiek (kabel of radiosignaal). Klik 2: OSI splitst de toepassing in drieën, en internet heet daar netwerk. Vraag: "In welke laag van TCP/IP zit het wifi-signaal?" (fysiek). Presentatie en sessie hoeft de klas alleen als naam te herkennen.

## Voordoen (hardop denken)

**Slide 12, 3 minuten.** Yara heeft de pakketjes 4, 2 en 1. Vraag voor klik 1: "Wat zou jij eerst doen?"

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Ik heb 4, 2 en 1. Hoe ze aankwamen, zegt niets over de volgorde. Ik leg ze eerst op nummer." |
| 2 | "Vakje 3 is leeg: stuk 3 mist. Ik ga nog niet lezen, want dan klopt de zin niet." |
| 3 | "Ik stuur Sam: stuur stuk 3 opnieuw. Alleen dat ene stuk." |
| 4 | "Stuk 3 is er. Alle vier de vakjes zijn vol." |
| 5 | "Pas nu lees ik van 1 tot en met 4: Yara, kom vanavond om zeven uur eten bij mij, ik kook pasta." |

Vraag na klik 5: "Ordenen, een gat zien en opnieuw vragen. Welke laag doet die klus?"

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | Alleen Aan en Van. Wat kan Yara niet? | A (de stukjes op volgorde zetten) | 1 | Slide 8 nog eens, klik 4 apart |
| 1b | 9 | Is het hele bericht in één keer een pakketje? (ja of nee) | Nee | 1 | Slide 8: een pakketje is een stukje met een buitenkant |
| 2 | 11 | Aangekomen: 4, 2, 1. Wat doet Yara? | D (stuk 3 opnieuw vragen) | 2 | Slide 10, klik 5 tot 9 nog eens |
| 2b | 11 | Is Sam, die het bericht verstuurt, een router? (ja of nee) | Nee | 2 | Herhaal: een router geeft pakketjes door; Sam is de zender |
| 3 | 14 | Welke laag knipt een bericht in genummerde stukjes? | B (transport) | 3 | Slide 13, klik 2 nog eens |
| 3b | 14 | Is de fysieke laag van E1.1 een van de vier netwerklagen? (ja of nee) | Nee | 3 | Leg de twee indelingen naast elkaar: slide 13 naast de lagen van E1.1 |
| 4 | 17 | Een pakketje gaat over wifi. Welke laag? | D (verbinding) | 3 | Doe situatie 5 en 6 samen |

Wat een fout antwoord betekent:

- Moment 1, B: leest Van niet; Van staat er wel op. C: denkt aan geheimhouding. D: verwart aankomen met compleet zijn.
- Moment 1b, ja: de leerling ziet het bericht als één geheel.
- Moment 2b, ja: de leerling ziet elke deelnemer in het netwerk als router.
- Moment 2, A: raadt; een gok kan fout zijn. B: leest door ondanks het gat (zie opdracht 2c). C: laat te veel opnieuw sturen.
- Moment 3b, ja: de leerling mengt de twee indelingen in lagen.
- Moment 3, A: denkt dat de app knipt. C: verwart stuknummers met adressen. D: denkt aan kabel of wifi.
- Moment 4, B: denkt aan knippen en tellen. C: verwart de weg kiezen (internet) met één stap over wifi (verbinding).

**Slides 16 en 17, 5 minuten: werkblad opdracht 1.**

1. Doe situatie 1 voor: "Een browser is een programma dat ik zelf gebruik. Dus toepassing."
2. Situatie 2 en 3 samen. Bij 3: "Aan en Van zet de laag internet erop." Help met een vraag, niet met het antwoord: "Wat weet je nu al?"
3. Situatie 4 op het wisbordje (moment 4). Wie klaar is, doet situatie 5 en 6.

## Zelfstandig werken

**Slide 18, 10 minuten.** Begin pas als moment 3 en 4 goed gingen.

De slide zegt het al: havo maakt opdracht 1 af en daarna opdracht 2 en 3, vwo opdracht 3 en 4 (wie een controlevraag miste: ook opdracht 2). De eerste twee minuten werkt iedereen alleen. Er is geen computer nodig. Huiswerk is ongeveer 8 minuten (havo, opdracht 5) of 14 minuten (vwo, opdracht 5 en 6).

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 1 | Welke laag is dit? | samen, 5 en 6 in de les | samen |
| 2 | Zet de zin weer in elkaar | in de les | overslaan |
| 3 | De kabel valt uit | in de les | in de les |
| 4 | Kleine of grote pakketjes? | extra | in de les |
| 5 | Knip zelf een zin in stukken | huiswerk | huiswerk |
| 6 | Bevestigingen | overslaan | huiswerk |
| 7 | Lagen en een lastig stuk | extra | extra |

Wie bij moment 3 of 4 fout had, maakt eerst met jou situatie 5 en 6. Vraag tijdens het rondlopen "Hoe controleer je dat?" (opdracht 2) of "Wat is je volgende stap?" (opdracht 3).

## Afsluiting (exit-ticket)

**Slide 19, 3 minuten.** Vier vragen op een briefje met naam, inleveren bij de deur:

1. Waarom heeft een pakketje een buitenkant? (doel 1)
2. Stuk 2 van 5 mist. Wat doet de ontvanger? (doel 2)
3. Noem de vier netwerklagen en hun klus. (doel 3)
4. Wat snap je nog niet helemaal?

Na de les: vraag 2 alleen stuk 2 opnieuw … %, alles opnieuw … %, raden of doorlezen … %. Heeft minder dan 80% vraag 2 goed, vraag dan bij de start van E1.7: "Een stuk mist. Wat vraagt de ontvanger opnieuw?"

**Slide 20.** Vooruitblik: in het spel kozen de tussenstations zelf een buur. Hoe doet een echte router dat? Dat is E1.7.

## Differentiatie havo/vwo

- **Havo:** de buitenkant, het opnieuw vragen en de vier lagen herkennen (opdracht 1 tot en met 3).
- **Vwo:** in opdracht 4 rekenen aan kleine tegen grote pakketjes; in opdracht 6 zien dat het stuknummer ook een dubbel pakketje herkent.
- **Sneller klaar:** opdracht 4 (havo) of 7. Bij 7b en 7c zoekt de klas uit waarom "van 4" nodig is.
- **Meer steun nodig:** leg bij opdracht 2 eerst alleen de stukken op nummer.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Pakketje | pakketje | Een stukje bericht met een buitenkant: Aan, Van, stuknummer | "Stuk 2 van 4: eten bij mij" | Het hele bericht in één keer |
| Router | router | Een tussenstation dat een pakketje aan een buur geeft | Station C in het spel | De zender of de ontvanger |
| Netwerklaag | laag | Een van de vier lagen, elk met één klus | Transport knipt en telt | De fysieke laag van E1.1 |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een bericht reist als één geheel | Ronde 1 | Eerst het spel, dan de naam | Slide 10: vier pakketjes, vier wegen | [Brom e.a. (2023)](https://doi.org/10.1007/s10639-023-11775-9), §4.5 B (Diethelm e.a., 2012): de helft van de leerlingen dacht dat data in één deel wordt verstuurd |
| Internet en wifi (de verbinding) zijn hetzelfde | Moment 4, C | Laat per laag één klus opschrijven | Internet kiest de weg, verbinding brengt één stap verder | [Brom e.a. (2023)](https://doi.org/10.1007/s10639-023-11775-9), §4.4 B: alle leeftijdsgroepen halen wifi en internet door elkaar |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling. Deel het werkblad pas uit bij slide 16: het verklapt de uitkomst van het spel.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Per groepje van zeven: een netwerkkaart op A3 met de plekken Z, A tot en met E en O en deze lijnen: Z-A, Z-B, A-C, B-C, A-D, B-E, C-D, C-E, D-O, E-O. De tekening staat in [figuren/netwerk.svg](figuren/netwerk.svg); print hem op A3. Bij minder dan zeven leerlingen doen tussenstations er twee. Blijven er leerlingen over, laat ze meekijken en tellen welke strookjes zoekraken.
- Twee sets van vier strookjes ("Yara, kom vanavond", "om zeven uur", "eten bij mij", "ik kook pasta") en losse strookjes om op te schrijven.
- Op slide 8, 10, 12 en 13 klik je per stap; terugklikken werkt ook.
- Bron: R. Braden (1989), RFC 1122, sectie 1.1.3, https://www.rfc-editor.org/rfc/rfc1122 (geraadpleegd 8 december 2026). In sommige Nederlandse leermiddelen heet de laag verbinding "netwerktoegang". De vijf lagen van TCP/IP en de zeven van OSI komen uit de SLO-handreiking, subdomein E1.

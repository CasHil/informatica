# Lesplan UX2.4: Practicum, bouwen en bijsturen

| | |
| --- | --- |
| **Code** | UX2.4 |
| **Domein** | UX User experience (keuzethema), subdomein UX2 Ontwerp |
| **Eindtermen** | P2 (gebruikersinteractie vormgeven, voor een eenvoudige toepassing implementeren en ontwerpbeslissingen verantwoorden), P1 (het verwachte effect van een ontwerpkeuze benoemen en met een test vergelijken). In het examenprogramma heet het thema "P: User experience"; de lescodes beginnen met UX |
| **Niveau** | havo en vwo, met eigen basiseisen (havo: vijf schermen, één tester, één wijziging; vwo: zes schermen, twee testers, een afweging tussen twee problemen) |
| **Duur** | 50 minuten; practicumles, de voorlaatste van het thema |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | UX2.3 Van schets naar klikbaar prototype |
| **Volgende les** | UX2.5 Eindopdracht: een toepassing met verantwoording |
| **Voorkennis** | het klikbare bestand met schermen, namen en knoppen, de schermenlijst en de twee controlevragen (UX2.3); de reis met dalpunt, ontwerpidee, effect en meetteken (UX2.2); persona en scenario (UX2.1); denken, doen en voelen als effect (UX1.2) |

**Voor de les.** Elk tweetal heeft uit UX2.3 een schermenlijst die de twee controlevragen doorstaat (mijlpaal 2) en een eigen kopie van `klikbaar.html` met minstens drie schermen (vwo: vier). Wie het bestand kwijt is, bouwt opnieuw vanuit de schermenlijst en `klikbaar.html`. Maak vooraf groepen van vier: twee tweetallen die elkaar testen, liefst geen vrienden. Alle voorbeelden gaan over Fietsklaar, de app van Noor uit UX2.2 en UX2.3. Noemde in UX2.3 meer dan een kwart bij exit-ticket vraag 2 iets anders dan "niets, de namen zijn niet gelijk", laat dan eerst slide 4 van UX2.3 nog eens zien.

**Afwijkende tijdsverdeling.** Dit is een practicumles. De ontdekking en de uitleg duren 15 minuten, daarna werken de tweetallen 28 minuten in drie blokken: bouwen (11), testen (9) en bijsturen (8). Het voordoen en de drie wisbordvragen vervangen de begeleide inoefening; het aftekenen is de controle tijdens het werk.

**Mijlpalen.** Vandaag teken je mijlpaal 3, 4 en 5 af, van de zes op de route van UX2.2 tot en met UX2.5. Je haalt ongeveer twaalf tweetallen; wie niet aan de beurt kwam, laat het zien aan het begin van UX2.5. Het beoordelingsmodel staat in UX2.5.

| Mijlpaal | Wanneer | Wat |
| --- | --- | --- |
| 3 | Blok A, 0:16 tot 0:27 | Versie 1 loopt van `start` tot de bevestiging, minstens vijf schermen (vwo: zes), bewaard als `v1` |
| 4 | Blok B, 0:28 tot 0:37 | Testnotitie ingevuld, met de handtekening van de tester |
| 5 | Blok C, 0:37 tot 0:45 | Versie 2 met één wijziging, en een verwachting als getal |

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een test **afnemen**: een tester een taak zonder aanwijzing laten doen en de tikken, de plek waar hij zoekt, wat hij zegt en zijn gevoel noteren (toepassen). Je ziet het bij controle 1 en 3, opdracht 2 en exit-ticket vraag 1 en 2;
2. uit de notitie het probleem met de meeste extra tikken **kiezen** en een verwachting als getal opschrijven (toepassen). Je ziet het bij opdracht 3 en 4 en exit-ticket vraag 3 en 4;
3. **uitleggen** waarom je per versie maar één ding verandert (begrijpen). Je ziet het bij controle 2 en exit-ticket vraag 4.

De doelen komen op slide 5, nadat de klas zelf heeft gezien dat een nieuwe tester meer tikken nodig heeft dan de maker.

Vaste woorden: **tik**, **taak** (uit het scenario, zonder aanwijzing), **tester**, **testnotitie**, **extra tik**, **meetteken**, **wijziging**, **verwachting** (een getal vooraf), **versie 1** en **versie 2**. Niet in deze les: statistiek, een A/B-test met echte gebruikers en de verantwoording (UX2.5).

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over de doodlopende knop, tekent mijlpaal 2 af | Schrijft een letter op |
| 0:03 | Ontdekken | 3 en 4 | Laat voorspellen, toont de test per klik | Schrijft een getal op, kijkt |
| 0:07 | Leerdoelen | 5 | Noemt de drie doelen | Luistert |
| 0:08 | Uitleg en controle 1 | 6 en 7 | Zo noteer je een test, hardop | Voorspelt, kiest wat je doet |
| 0:12 | Uitleg en controle 2 | 8 en 9 | Eén wijziging met een verwachting | Voorspelt, kiest wat je weet |
| 0:15 | Planning | 10 | Noemt mijlpaal 3, 4 en 5 | Luistert |
| 0:16 | Blok A: bouwen | 11 | Loopt rond, tekent mijlpaal 3 af | Opdracht 1 |
| 0:27 | Controle 3 | 12 | Welke taak geef je? | Kiest de taak |
| 0:28 | Blok B: testen | 13 | Zwijgt, tekent mijlpaal 4 af | Opdracht 2 |
| 0:37 | Blok C: bijsturen | 14 | Tekent mijlpaal 5 af | Opdracht 3, 4 en 5 |
| 0:45 | Afsluiting | 15 en 16 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 6: 3 minuten.

> **Loopt de les uit?** Laat slide 4 en 10 vallen: noem de naam al bij slide 3, de mijlpalen staan op het werkblad. Maak het bouwen 9 minuten; wie niet af is, test met alleen de route van de taak. Kort de testrondes niet in. Sla controle 1, 2 en 3 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** "Een knop wijst naar niets. Hoe heet dat?" Bordjes tegelijk omhoog. Loop intussen langs en teken mijlpaal 2 af bij wie die nog mist.

- Goed: C (een doodlopende knop).
- A: haalt de twee fouten door elkaar; onbereikbaar is een scherm waar geen knop naar wijst.
- B: denkt aan het scherm mislukt. D: een woord uit UX2.1.

Vraag daarna: "Wat was jullie meetteken in UX2.2?" Stel met een naamstokje een tweede vraag, uit UX1.2: "Een melding laat je je schuldig voelen. Is dat een effect op denken, doen of voelen?" (voelen). Weet de klas het niet, herhaal de drie soorten dan bij slide 6, klik 4. Zeg als brug: "Een prototype dat klopt, werkt nog niet vanzelf voor een ander. Dat testen we vandaag."

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 en 4 | Een nieuwe tester heeft meer tikken nodig; elke extra tik wijst naar een probleem | De testnotitie, versies |
| 1 | 6 | Test met één taak zonder aanwijzing, zwijg, en noteer tikken, plek, uitspraak en gevoel | Statistiek, meer testers |
| 2 | 8 | Per versie één wijziging, met een verwachting als getal | Een lijst met ernst en score |

**Slides 3 en 4, 4 minuten.**

1. Slide 3: "Dit is het prototype van Noor. Als maker doe ik de taak in 3 tikken: Afspraak maken, Woensdag 16:00, Bevestig. Hoeveel tikken heeft een tester nodig die het nooit zag?" Iedereen schrijft een getal op. Zet de verdeling op het bord.
2. Klik 1 tot en met 3: per klik komen er twee tikken bij; geel is een extra tik. Aan het eind: 6 tikken, 3 nodig.
3. Vraag: "Waarom 6 en niet 3? Waar zitten de gele cirkels?" Laat een leerling het uitleggen.
4. Slide 4: "Elke extra tik wijst naar een probleem."

**Verbinding:** de tikken en het gevoelscijfer op slide 6 (klik 1 en 4) zijn het meetteken en het dalpunt uit de reis van UX2.2.

## Voordoen (hardop denken)

**Slide 6, 3 minuten.** Vraag eerst: "Wat zou jij opschrijven?"

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Taak: maak een afspraak voor woensdag. Niet: tik op Afspraak maken. Dan zeg ik het antwoord al." |
| 1 | "Ik tel de tikken en weet hoeveel er nodig waren. Zes, drie nodig. Het verschil is mijn meetteken." |
| 2 | "Waar zocht hij? Ik schrijf op wat ik zie: hij tikte op Andere tijd kiezen. Geen oordeel." |
| 3 | "Wat zei hij? Vraagt hij wat hij moet doen, dan antwoord ik niet. Ik schrijf op wat hij vroeg." |
| 4 | "Achteraf vraag ik: hoe voelde dit, van 1 tot 5? Dat vergelijk ik met het cijfer uit de reis." |

Zeg erbij: "Eén tester is geen bewijs, wel een eerste signaal."

**Slide 8, 2 minuten.** Vraag eerst: "Wat verandert er als ik hier een link van maak?"

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Het grootste probleem zit bij Andere tijd kiezen. Mijn ene wijziging: een klein tekstlinkje in plaats van een knop. Ik bewaar versie 1 en verander alleen de kopie." |
| 2 | "Mijn verwachting: 3 tikken. Ik schrijf het op vóór de test, anders zeg ik achteraf dat ik het al wist." |
| 3 | "De uitslag: 4 tikken. De tik op de titel is gebleven. Geen mislukking: het eerste probleem is weg en ik heb het volgende gevonden." |

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | De tester vraagt: waar moet ik tikken? | B (zwijgen en opschrijven) | 1 | Slide 6, klik 3: zijn vraag is een waarneming |
| 2 | 9 | Twee wijzigingen, 4 tikken (was 6). Wat weet je? | D (niet welke hielp) | 3 | Slide 8, klik 1 en 2: één wijziging, één verschil |
| 2b | 9 | "Het wordt beter": is dat een verwachting? (ja of nee) | Nee (er staat geen getal in) | 3 | Slide 8, klik 2: wat kan de test tegenspreken? |
| 3 | 12 | Welke taak geef je de tester? | C (Maak een afspraak voor woensdag) | 1 | Herschrijf klassikaal de taak van een tweetal |

**Wij doen.** Controle 2 is de opgave die de klas samen doet voordat de tweetallen zelf bijsturen. Help met een vraag, niet met het antwoord: "Wat weet je nu al over welke wijziging hielp?"

Wat een fout antwoord betekent:

- Moment 1, A of C: helpt; dan merk je nooit dat de knop niet te vinden is. D: een onduidelijke taak is een probleem van de taak, en dat noteer je.
- Moment 1b, ja: de leerling telt elke tik als extra, ook de tik die nodig was.
- Moment 2, A: neemt aan dat beide hielpen. B: legt de schuld bij de test. C: draait het getal om.
- Moment 2b, ja: de leerling denkt dat een verwachting een mening mag zijn.
- Moment 3, A: noemt de knop al. B: vraagt een mening. D: geeft de weg.

## Zelfstandig werken

Begin pas met blok A als controle 1 en 2 goed gingen; doe anders eerst slide 8 nog eens met een eigen voorbeeld op het bord. Wat niet af is, is huiswerk.

**Slide 11, 11 minuten: blok A, opdracht 1.** Zeg: "Werk in je tweetal. De eerste twee minuten zonder hulp. Vast? Eerst je buur, dan ik." Reken op 2 minuten opstarten. Loop eerst langs de tweetallen die in UX2.3 niet af waren, en vraag: "Hoe controleer je dat elke knop ergens heen leidt?" Teken mijlpaal 3 af door het tweetal de hele taak voor je te laten tikken. Zeg na 9 minuten: "Schrijf nu je taakkaart." Wie na 8 minuten nog geen vijf schermen heeft, test met wat er is.

**Slide 12, 1 minuut: controle 3.** Wie niet C koos, herschrijft zijn taakkaart in de overgang.

**Slide 13, 9 minuten: blok B, opdracht 2.** Ronde 1 (4 minuten): iemand van tweetal 2 test het prototype van tweetal 1, dat zwijgt en noteert. Dan 1 minuut wisselen en ronde 2 (4 minuten) andersom. Zeg tegen de testers: "Doe alsof je dit nog nooit zag." Zwijg zelf ook. Teken mijlpaal 4 af op de notitie.

**Slide 14, 8 minuten: blok C, opdracht 3, 4 en 5.** Vraag: "Welk getal verwacht je bij de volgende test?" Zeg erbij dat hulp, ook van AI, in het logboek komt, net als in UX2.5. Teken mijlpaal 5 af zodra versie 2, de wijziging en de verwachting er staan.

| Opdracht | Blok | Havo | Vwo |
| --- | --- | --- | --- |
| 1 Versie 1 en taakkaart | A | minstens vijf schermen, met mislukt | minstens zes, met mislukt, `padcheck.py` gedraaid |
| 2 Test | B | één tester | één tester |
| 3 Probleem kiezen | C | 3a en 3b | ook 3c |
| 4 Versie 2 | C | één wijziging, verwachting | één wijziging, verwachting |
| 5 Logboek | C of thuis | ja | ja |
| 6 Tweede tester | thuis | nee | ja, ongeveer 18 minuten |
| 7 Versie 2 testen | extra | wie klaar is | wie klaar is |

Huiswerk havo: versie 2 en het logboek afmaken, ongeveer 10 minuten. Vwo: daarbij opdracht 6, samen ongeveer 20 minuten.

### Wat je aftekent

- **Mijlpaal 3:** het tweetal tikt de hele taak voor je, van `start` tot de bevestiging. Elke knop leidt naar een bestaand scherm, het scherm voor mislukt is bereikbaar en de kopie heet `v1`. Vwo heeft `padcheck.py` gedraaid.
- **Mijlpaal 4:** de testnotitie heeft een rij per tik, wat de tester zocht zonder oordeel, wat hij letterlijk zei en een gevoelscijfer. De taak noemt geen knop, en de tester kende het prototype niet.
- **Mijlpaal 5:** `v2` verschilt van `v1` op één plek, die past bij het probleem met de meeste extra tikken. De verwachting is een getal, zoals "4 tikken of minder", en het logboek is ingevuld.

## Afsluiting (exit-ticket)

**Slide 15, 4 minuten.** Briefje met naam, inleveren bij de deur. De vijfde vraag staat op de achterkant.

1. Waarom zwijg je als de tester vastloopt? (doel 1; dan zie je waar hij zoekt)
2. Een test: 7 tikken, 3 nodig. Wat is het meetteken? (doel 1; 4 extra tikken)
3. A kostte 1 extra tik, B kostte er 3. Wat pak je eerst aan? (doel 2; B)
4. Versie 2: wat verander je, wat verwacht je? (doel 2 en 3; één wijziging en een getal)
5. Wat snap je nog niet?

Na de les: vraag 1 goed … %, vraag 2 goed … %, vraag 3 goed … %, vraag 4 goed … %. Noemt meer dan een kwart bij vraag 4 geen getal, begin UX2.5 dan met slide 8 van deze les.

**Slide 16, 1 minuut.** Vooruitblik: in UX2.5 lever je het dossier in en schrijf je de verantwoording (mijlpaal 6, met cijfer). Zeg: "Neem je bestanden en dit werkblad mee."

## Differentiatie havo/vwo

- **Havo:** vijf schermen met mislukt, één tester, één wijziging bij het probleem met de meeste extra tikken, en een verwachting als getal.
- **Vwo:** zes schermen, `padcheck.py`, een afweging tussen twee problemen (opdracht 3c) en thuis een tweede tester (opdracht 6).
- **Sneller klaar:** test versie 2 met een nieuwe tester (opdracht 7). Dat is materiaal voor de verantwoording in UX2.5.
- **Meer steun nodig:** vraag bij het kiezen van het probleem: "Waar zitten de gele cirkels?" Laat de taakkaart beginnen bij het scenario van de persona.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Extra tik | extra tik | Een tik die de tester niet nodig had | Tik 2, op de titel Kies een tijd | Een tik op Afspraak maken |
| Wijziging | wijziging | Eén verandering in versie 2 ten opzichte van versie 1 | Andere tijd kiezen wordt een tekstlinkje | Een link én een nieuwe kleur tegelijk |
| Verwachting | verwachting | Een getal vóór de test, dat de test kan weerleggen | "4 tikken of minder" | "Het wordt beter" |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De tester moet het snappen, dus help je | Moment 1, A of C | Laat op slide 6 eerst voorspellen | Een tester die vastloopt, levert gegevens op | Hypothese |
| Je eigen tikken zijn de maat | Het tweetal test zichzelf | Slide 3: voorspellen voor een nieuwe tester | De maker kent de weg, een tester niet | Hypothese |
| Een verwachting is een mening | "Het wordt beter" | Het voorbeeld met een getal op het werkblad | Slide 8, klik 2: een getal kan de test tegenspreken | Hypothese |
| Twee wijzigingen tegelijk is sneller | Moment 2, A of C | Slide 8: eerst voorspellen | Eén wijziging, dan weet je welke hielp | Hypothese |
| Een verwachting die niet klopt, is mislukt | De leerling past hem achteraf aan | Slide 8, klik 3: jouw verwachting klopte ook niet | De uitslag laat het volgende probleem zien | Hypothese |
| Eén tester bewijst dat het werkt | "De tester kon het, dus het is goed" | Zeg op slide 6: een eerste signaal | Eén tester is geen bewijs | Hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md) (één per leerling).
- Een computer per tweetal, de bestanden uit UX2.3 (`klikbaar.html`, `padcheck.py`) en een stick, gedeelde map of schoolcloud om ze te bewaren.
- Wisbordjes en stiften, briefjes voor het exit-ticket, je lijst met mijlpalen en de indeling in groepen van vier.
- Slide 3, 6 en 8 zijn animaties: elke klik is één stap. Slide 10 en 16 tonen de route van UX2.2 tot en met UX2.5.
- **Bronnen:** testen met een taak zonder aanwijzing, hardop denken en zwijgen is een gangbare werkwijze in gebruiksvriendelijkheidsonderzoek, bijvoorbeeld in Steve Krug, Rocket Surgery Made Easy (2010) (bron: Steve Krug, Rocket Surgery Made Easy: The Do-It-Yourself Guide to Finding and Fixing Usability Problems (New Riders, 2010), https://search.worldcat.org/title/Rocket-surgery-made-easy-:-the-do-it-yourself-guide-to-finding-and-fixing-usability-problems/oclc/499491845, geraadpleegd 2026-12-08). De test op slide 3 en 8 laat het idee zien; het is geen onderzoek.

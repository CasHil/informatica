# Lesplan N1.6: Practicum: een testomgeving aanvallen en dichten

| | |
| --- | --- |
| **Code** | N1.6 |
| **Domein** | N Security (keuzethema), subdomein N1 Risicoanalyse |
| **Eindtermen** | N1 (risico's, bedreigingen en kwetsbaarheden analyseren, technisch en menselijk: hier technisch, in een eigen testomgeving) en N2 (keuzes voor technische maatregelen verantwoorden: hier een maatregel bouwen, opnieuw testen en het nadeel ervan noemen) |
| **Niveau** | alleen vwo; havo slaat deze les over. In het practicum is er een basisroute en een verdiepingsroute |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | N1.5 Een risicoanalyse maken (de laatste hv-les van N1); N2.6 Zo werkt RSA is de andere vwo-les van het thema en staat los van deze |
| **Volgende les** | geen in het thema (dit is de laatste les) |
| **Voorkennis** | de woorden activum, aanvaller, kwetsbaarheid en bedreiging (N1.1); de eigenschappen vertrouwelijkheid, integriteit en beschikbaarheid (E2.1) en dat een maatregel een andere eigenschap kan schaden (N1.2); de spelregels, ongeldige testgevallen en `assert` (N1.3, D2.3); kans, gevolg en de vier keuzes bij een risico (N1.5, alleen opdracht 7); een dictionary: opzoeken, `in` en een waarde veranderen (D1.16); een functie met `return` (D1.10, D1.11); `if` (D1.5); `for` met `range` (D1.8); `assert` als test en de soorten testgevallen (D2.3); een dictionary verander je op zijn plaats, zonder `global` (D1.12); alleen verdieping: een hash met zout en `import hashlib` (E2.3, D1.21) |

**Aansluiting.** Dit vwo-practicum leunt op de hele lijn N1. Uit N1.1 komen de woorden activum, aanvaller, kwetsbaarheid en bedreiging, uit N1.2 de afweging dat een maatregel een andere eigenschap kan schaden (controle 4). N1.3 gaf testgevallen, `assert` en dezelfde spelregels; vandaag zijn die strenger en uitgeschreven.

N1.4 liet zien dat mensen een zwakke plek zijn: een pin van vier cijfers is zo'n menselijke grens. N1.5 gaf kans, gevolg en de vier keuzes; die komen alleen in opdracht 7 terug. "Gat" is hier het alledaagse woord voor een kwetsbaarheid in je eigen programma; gebruik het vanaf slide 7.

**Veilig en afgebakend.** Alles gebeurt in één Python-bestand dat de leerling zelf schrijft en op de eigen computer draait: een kluis met een dictionary en een functie `inloggen`, zonder netwerk, server of bestanden. De "aanval" is een probe: een lus die alleen die eigen functie aanroept en telt. Dat is meten, geen hacken; er zit geen gereedschap of techniek in die op een ander systeem werkt.

De zes spelregels staan op het werkblad en kort op slide 3. Controleer bij M1 en M2 of er alleen het eigen `inloggen` wordt aangeroepen en geen netwerkmodule wordt geïmporteerd. Zegt een leerling "dan probeer ik het bij school", antwoord dan: "Dat is niet de opdracht, en zonder toestemming is het strafbaar. Wel kun je melden dat je een zwakke plek denkt te zien."

**Niet in deze les:** elke andere aanvalstechniek, een netwerk of echte site, en de vraag hoe groot een risico is (dat deed N1.5). Het derde gat, pins als leesbare tekst, is alleen voor de verdieping.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. de spelregels voor veilig oefenen **toepassen** op een voorbeeld: alleen je eigen programma, nooit school of echte systemen, melden in plaats van proberen (toepassen). Je ziet het als de leerling bij een geval zegt wat wel en niet mag en waarom;
2. in een eigen kluis twee gaten **aantonen** met een meting: onbeperkt pogingen en een melding die verraadt welke namen bestaan (analyseren). Je ziet het als de leerling voor elk gat de uitkomst van de probe opschrijft;
3. beide gaten **dichten**, met dezelfde tests en probes opnieuw bewijzen dat ze dicht zijn, en het nadeel van de oplossing noemen (creëren). Je ziet het als de leerling de hertest draait, de probe ziet stoppen en het nadeel in één zin opschrijft.

Waarom dit ertoe doet: wie leert denken als een aanvaller, bouwt betere dingen. Zo werken beveiligers ook: meten, dichten, opnieuw meten, melden. Het mag alleen op je eigen spullen.

De doelen staan pas op slide 7. De klas ziet eerst zelf dat een kluis waarvan alle tests slagen toch in een fractie van een seconde open kan; doel 2 zou dat verklappen.

Vaste woorden: **kluis** (het eigen testprogramma), **gat**, **probe** (code die één zwakke plek test en meet), **melding** en **hertest** (alle tests en probes opnieuw na een verandering).

**Dit is een practicum.** Er is weinig uitleg: drie korte stukken tussen het zelf werken door. Controle van begrip zit in vier wisbordvragen en vier aftekenmomenten (M1 tot en met M4).

## Lesverloop in één oogopslag

| Tijd | Min | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- | --- |
| 0:00 | 3 | Voorkennis activeren | 2 | Woordenvraag uit N1.1 (controle 1) | Schrijft een letter, steekt op |
| 0:03 | 2 | Spelregels | 3 | Leest de regels voor, noemt de wet | Luistert |
| 0:05 | 2 | Spelregels controleren | 4 | Wisbordvraag (controle 2) | Schrijft, steekt op |
| 0:07 | 2 | Ontdekken | 5 | Toont de eigen kluis waarvan alle tests slagen: "Is hij veilig?" | Bedenkt in tweetallen wat een aanvaller zou proberen |
| 0:09 | 3 | Ontdekken | 6 | Bedient de teller op de slide: voorspellen, dan klikken | Schrijft een gok, ziet 4822 pogingen |
| 0:12 | 1 | Leerdoelen | 7 | Noemt de doelen en de aftekenmomenten | Luistert |
| 0:13 | 7 | Bouwen (M1) | 8 | Voordoen, samen doen, zelf doen; tekent M1 af | Schrijft de kluis en drie tests |
| 0:20 | 3 | Voordoen | 9 | Leest de code als een aanvaller, drie vragen | Kijkt, zegt de vragen mee |
| 0:23 | 4 | Probe 1 (controle 3) | 10 | Wisbordvraag, daarna draaien | Voorspelt, draait de probe op Noor |
| 0:27 | 3 | Probe 2 (M2) | 11 | Voorspelrij `bestaat`, tekent M2 af | Voorspelt, draait, noteert beide metingen |
| 0:30 | 7 | Dichten | 12 | Twee minuten uitleg bij de vier standen, daarna rondlopen | Past de eigen kluis aan: melding, teller, tests |
| 0:37 | 2 | Controle van begrip | 13 | Wisbordvraag (controle 4) | Schrijft, steekt op |
| 0:39 | 3 | Hertest (M3) | 14 | Laat zien wat er moet gebeuren; tekent M3 af | Draait tests en probes opnieuw |
| 0:42 | 4 | Melding (M4) | 15, 16 | Voorbeeld van een melding; slide 16 voor wie klaar is | Schrijft één melding |
| 0:46 | 3 | Afsluiting | 17 | Exit-ticket | Vult briefje in |
| 0:49 | 1 | Afsluiting | 18 | Zegt de regel | Luistert |

Totaal: 3 + 2 + 2 + 2 + 3 + 1 + 7 + 3 + 4 + 3 + 7 + 2 + 3 + 4 + 3 + 1 = 50 minuten. Slide 16 heeft geen eigen minuten: hij staat aan tijdens het schrijven van de melding.

Het langste stuk uitleg achter elkaar is 3 minuten: de drie aanvallersvragen op slide 9.

> **Loopt de les uit?** Voeg slide 11 samen met slide 10: toon alleen de voorspelrij en laat beide probes in één keer draaien (2 minuten winst). Sla daarna de derde vraag van slide 9 over en maak de melding huiswerk. Spelregels, controle 2, controle 4 en het exit-ticket blijven altijd.

## Voorkennis activeren

**Slide 2, 3 minuten (controle 1).** Wat is een kwetsbaarheid? Iedereen schrijft een letter en steekt op je teken tegelijk op.

- Goed: B, een zwakke plek in het systeem. A is de bedreiging, C de aanvaller, D het activum.
- Minder dan 80% goed: zet de vier woorden op het bord met een voorbeeld uit N1.1 (de fietsenstalling) en vraag opnieuw.
- Schrijf daarna `gebruikers = {"sam": "4821"}` op het bord en vraag: "Wat is `gebruikers["sam"]`, en wat geeft `"eva" in gebruikers`?" (`"4821"` en `False`, D1.16). Wie dit fout heeft, krijgt eerst één voorbeeld met `in` op het bord.

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 5, 6 | Een gat is vaak een eis die ontbrak; tests bewijzen alleen wat je bedacht (zelf ontdekt) | Geen oplossing, geen woord "kwetsbaarheid" nog nodig |
| 1 | 3, 4 | De spelregels: alleen je eigen programma, melden in plaats van proberen | Geen details van de wet, geen strafmaat |
| 2 | 9 | Drie aanvallersvragen: wat verraadt de melding, hoe vaak mag ik proberen, wat staat er leesbaar | Geen andere vragen |
| 3 | 12 | Dichten gaat met de tests als vangnet: eerst de eis, dan de code, dan de tests, dan opnieuw meten | Geen hash, geen tweede stap |
| 4 | 13 | Elke oplossing heeft een nadeel (blokkeren geeft de aanvaller een nieuwe kans: buitensluiten) | Geen oplossingen voor dat nadeel (alleen noemen) |

**Slide 5, 2 minuten.** "Dit is mijn eigen kluis. Alle drie de tests slagen. Is hij veilig?" Tweetallen bedenken wat een aanvaller zou proberen; schrijf de ideeën op het bord. Vraag daarna hoeveel pins van vier cijfers er zijn (tienduizend).

**Slide 6, 3 minuten.** Laat vóór klik 1 op het wisbordje schrijven hoeveel pogingen de probe bij Sam nodig heeft. Klik 1 toont drie pogingen, klik 2 duizend, klik 3 de pin na 4822 pogingen. Draai de probe ook echt in je editor; op een snelle computer duurt het minder dan een honderdste seconde.

Vraag dan: "Welke test zei dat dit kon?" (geen enkele) en "Is er een fout in de code?" (nee). Laat een leerling zeggen wat ontbreekt: een eis die het aantal pogingen beperkt.

## Voordoen (hardop denken)

**Slide 8, 7 minuten (M1).** Werk in je editor op het grote scherm.

| Stap | Wat je zegt of doet |
| --- | --- |
| Voordoen 1 | "Eerst de gebruikers. Een dictionary: de naam links, de pin rechts. De pin is tekst, want '0042' begint met een nul." |
| Voordoen 2 | "Dan de functie. Staat de naam erin? Zo niet, dan geef ik een melding terug." |
| Samen | De klas zegt de tweede `if`: "Klopt de pin? Zo niet, dan een andere melding." En: "Wat geven we terug als alles klopt?" |
| Zelf | De leerlingen schrijven de rest en de drie tests. Wie vastzit, typt het voorbeeld van opdracht 1 over. |

**Slide 9, 3 minuten.** Eén klik per vraag; de code licht de plek op.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Wat zegt de melding aan iemand die niet is ingelogd? 'Onbekende gebruiker' of 'verkeerde pin'. Twee antwoorden, dus ik leer welke namen bestaan." |
| 2 | "Hoe vaak mag ik proberen? Ik zoek een teller. Ik zie geen teller. Dus: zo vaak als ik wil." |
| 3 | "Wat staat hier leesbaar? De pins zelf. Wie dit bestand ziet, ziet alle pins." (Alleen voor de verdieping.) |

Haakt een leerling af, laat hem dan voorspellen wat `inloggen("sam", "0000")` teruggeeft.

**Slide 12, 2 minuten.** Loop de vier standen af; op de slide zijn de tests groen of rood getekend.

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Zo is mijn kluis nu. Alle drie de tests groen." |
| 1 | "Gat 1: allebei dezelfde melding. Twee tests worden rood. Is mijn code fout? Nee, de eis is veranderd." |
| 2 | "Ik pas de tests aan de nieuwe eis aan, niet om ze te laten slagen. Weer groen." |
| 3 | "Gat 2: een teller per naam, ook voor namen die niet bestaan. Anders verraadt 'Geblokkeerd' welke namen er zijn. En een nieuwe test, want deze eis ontbrak." |

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje; wacht minstens drie seconden. Ga pas verder bij ongeveer 80% goed, anders doe je eerst wat in de laatste kolom staat.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| Controle 1 | 2 | Wat is een kwetsbaarheid? | B (een zwakke plek) | voorkennis | De vier woorden nog eens op het bord |
| Controle 2 | 4 | Het inlogscherm van school telt geen pogingen. Wat doe je? | C (niet proberen, wel melden) | 1 | Nog één keer de regels; bij elk antwoord vragen: "mag ik dit op mijn eigen programma?" |
| Controle 3 | 10 | Noors pin is 1590. Hoeveel pogingen? | A (1591) | 2 | 0000, 0001, 0002 samen tellen op het bord |
| Controle 3b | 10 | Is een typefout in de code een gat? (ja of nee) | Nee, een gat is een eis die ontbrak | 2 | Vraag: "Doet elke regel wat hij moet?" Zeg: een gat is een zwakke plek, geen fout in de code |
| Controle 3c | 10 | Is een programma dat een echte site aanvalt een probe? (ja of nee) | Nee | 1 en 2 | Herhaal: een probe roept alleen je eigen `inloggen` aan (spelregel 2) |
| Controle 4 | 13 | Wat is het nadeel van blokkeren na drie pogingen? | C (een aanvaller kan Sam buitensluiten) | 3 | Klik 3 van slide 12 nog eens, met de vraag "wat kan iemand doen die alleen Sams naam kent?" |
| Controle 4b | 14 | Na de teller draai je alleen de nieuwe test. Is dat een hertest? (ja of nee) | Nee, alle tests en alle probes | 3 | Slide 12: twee tests werden rood door een fix; herhaal wat een hertest is |

Wat de foute antwoorden betekenen:

- Controle 2: A denkt dat een goede bedoeling de wet opzijzet, B begint een aanval op een echt systeem, D laat een ander het risico lopen.
- Controle 3: B vergeet dat tellen bij 1 begint, C denkt dat je alles moet proberen, D ziet niet dat de probe elke pin probeert.
- Controle 3b, ja: de leerling denkt dat een gat een bug is.
- Controle 3c, ja: de leerling denkt dat elke aanval een probe is, ook buiten het eigen programma.
- Controle 4b, ja: de leerling denkt dat het genoeg is om alleen de nieuwe test te draaien.
- Controle 4: A klopt misschien maar is niet de zwakte, B verwart de teller met de pin, D denkt dat een oplossing nooit een nadeel heeft.

**Aftekenen.** Loop rond; elke leerling laat het scherm zien.

| Moment | Rond | Wat je ziet | Als het niet lukt |
| --- | --- | --- | --- |
| M1 | 0:20 | De kluis draait en de drie tests slagen zonder `AssertionError`; geen `import` van een netwerkmodule | Het voorbeeld op het werkblad overtypen; wie na 0:25 nog niet draait, gaat naast een buur zitten voor de probes |
| M2 | 0:30 | Twee metingen opgeschreven: Noor na 1591 pogingen; sam en daan bestaan, eva en joep niet; de probes roepen alleen het eigen `inloggen` aan | Probe 1 opnieuw met jou erbij; controleer eerst de pin van Noor in de dictionary |
| M3 | 0:42 | Alle vier de tests slagen (voorbeeld hieronder); `raad_pin("noor")` geeft ("geblokkeerd na", 3); `bestaat` geeft True voor alle vier de namen | Eerst de tests laten slagen, pas dan de probes |
| M4 | 0:46 | Eén melding met drie delen: meting, wat een aanvaller kon, wat is gedaan en bewezen | Het voorbeeld uit de notities van slide 15 gebruiken als mal |

**De kluis na het dichten (M3).** Zo ziet een goed bestand eruit:

```python
gebruikers = {"sam": "4821", "noor": "1590", "daan": "7305"}
pogingen = {}


def inloggen(naam, pin):
    if naam not in pogingen:
        pogingen[naam] = 0
    if pogingen[naam] >= 3:
        return "Geblokkeerd"
    if naam in gebruikers and gebruikers[naam] == pin:
        pogingen[naam] = 0
        return "Welkom " + naam
    pogingen[naam] = pogingen[naam] + 1
    return "Naam of pin klopt niet"


assert inloggen("sam", "4821") == "Welkom sam"
assert inloggen("sam", "0000") == "Naam of pin klopt niet"
assert inloggen("eva", "1234") == "Naam of pin klopt niet"
inloggen("daan", "0000")
inloggen("daan", "0001")
inloggen("daan", "0002")
assert inloggen("daan", "7305") == "Geblokkeerd"
```

Na de teller geeft `raad_pin("noor")` `('geblokkeerd na', 3)` en `bestaat` True voor alle namen. Maakt een leerling `pogingen` alleen aan voor namen in `gebruikers`, dan is gat 1 half open: bij `sam` staat de vierde keer "Geblokkeerd" en bij `eva` niet. Laat hem `inloggen` voor beide namen vier keer aanroepen en de antwoorden naast elkaar zetten.

De tests lopen eerst en de probes daarna, in hetzelfde bestand. De tests raken Noor niet aan; wie Noor toch in een test zet, krijgt een andere uitkomst en start het programma opnieuw.

## Zelfstandig werken

Het practicum is het zelfstandig werken: de leerlingen werken per fase alleen en jij tekent af. Er is geen aparte slide met timer; zeg de instructie bij slide 8, 10, 11 en 12. Iedereen start Python in de eerste minuut van slide 8; wie dat niet lukt, begint op papier.

Zeg per fase:

- Wat: de opdracht van die fase; de verdieping krijgt daarna opdracht 6.
- Hoe: alleen, op je eigen computer. De eerste twee minuten loop je alleen rond.
- Hoe lang: de minuten uit de tabel hieronder, met de klok op het scherm.
- Hulp: eerst je buur, dan de docent.
- Klaar: het volgende deel van het werkblad, of opdracht 6 of 7.

| Opdracht | Inhoud | Basis | Verdieping | Tijd |
| --- | --- | --- | --- | --- |
| 1 | De kluis bouwen en testen (M1) | in de les | in de les | 7 min |
| 2 | De drie aanvallersvragen voor je eigen kluis | in de les (tijdens slide 9) | in de les | 2 min |
| 3 | Twee metingen met de probes (M2) | in de les | in de les | 7 min |
| 4 | Dichten en hertest (M3) | in de les | in de les | 12 min (7 + 2 + 3, met de wisbordvraag) |
| 5 | Een melding schrijven (M4) | 5a in de les, 5b thuis | 5a in de les, 5b thuis | 4 min in de les |
| 6 | Het derde gat: pins als hash met zout | extra | begin in de les, rest thuis | 4 min in de les, 12 min thuis |
| 7 | De afweging opschrijven | thuis | thuis | 10 min |

Wie bij controle 3 of M1 onder de 80% zat, begint met jou aan opdracht 1. Geef tijdens het rondlopen opmerkingen over de aanpak, geen cijfer: "Wat verwacht je voordat je draait?" bij opdracht 3, "Hoe weet je dat het dicht is?" bij opdracht 4.

**Huiswerk.** Basis ongeveer 16 minuten (5b en 7), verdieping ongeveer 28 minuten (5b, de rest van 6, en 7). De kluis en de meldingen worden een dag na de les ingeleverd.

**Beoordeling.** Of het practicum meetelt voor het schoolexamen, beslist de sectie in het PTA. Wie buiten de spelregels werkt (een echt account, een andere computer, een netwerkmodule), krijgt eerst een gesprek en nog geen cijfer. Zegt een leerling alleen dat hij het bij school wil proberen, dan is dat een gesprek en geen overtreding, zolang er niets is gedaan. Twee leerlingen met identieke bestanden leggen elk een regel van `inloggen` uit; wie dat niet kan, krijgt eerst een gesprek.

De vijf onderdelen staan ook op het werkblad. Geef per onderdeel een niveau van 0 tot en met 3.

| Onderdeel | Weging | 0 nog niet | 1 basis | 2 goed | 3 uitstekend |
| --- | --- | --- | --- | --- | --- |
| Kluis en tests (M1) | 15% | draait niet of geen tests | draait, één test | draait, drie tests slagen | ook een test voor een ongeldig geval, zoals de lege naam |
| Gaten meten (M2) | 25% | geen meting | één gat benoemd | beide gaten met een meting (1591, de namen) | meting plus welke eigenschap het raakt |
| Dichten en bewijzen (M3) | 25% | niets gedicht | één gat dicht | beide dicht, tests aangepast, hertest gedaan | ook gat 3 gedicht met een hash en zout |
| Melding (M4) | 20% | ontbreekt of alleen "het was kapot" | twee van de drie delen | drie delen, met meting | drie delen, met nadeel en bewijs (de probe die nu stopt) |
| Afweging (opdracht 4d, 4e en 7) | 15% | geen nadeel genoemd | nadeel genoemd (buitensluiten) | nadeel plus eigenschap (beschikbaarheid) | twee risico's met eigenschap, kans en gevolg, keuze en maatregel met prijs |

Cijfer: per onderdeel het niveau gedeeld door 3, maal de weging. Tel de vijf op tot een totaal tussen 0 en 1. Cijfer = 1 + 9 × totaal, op één decimaal. Vijf keer niveau 2 geeft totaal 0,667 en cijfer 7,0.

## Afsluiting (exit-ticket)

**Slide 17, 3 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur:

1. Een webwinkel telt geen pogingen bij het inloggen. Wat doe je? (doel 1; niet proberen, melden bij de eigenaar: zonder toestemming binnendringen is computervredebreuk)
2. Noem een gat uit je kluis en hoe je dat gemeten hebt. (doel 2; bijvoorbeeld onbeperkt pogingen: Noor na 1591 pogingen)
3. Noem een nadeel van blokkeren na drie pogingen. (doel 3; een aanvaller kan Sam buitensluiten, of Sam komt zelf niet meer binnen)

Tel na de les per vraag hoeveel procent goed is. Is minder dan 80% goed bij vraag 1, bespreek de spelregels dan de volgende les met de hele klas. Spreek wie iets anders schrijft dan "niet proberen, melden" persoonlijk aan.

**Slide 18, 1 minuut.** Zeg: "Jullie hebben vandaag gedaan wat een beveiligingsonderzoeker doet: een systeem aanvallen dat van henzelf is en het daarna dichten. Zonder toestemming doet niemand dat bij een ander."

## Differentiatie havo/vwo

Alleen vwo doet deze les; de routes hieronder zijn het verschil binnen de klas.

- **Basis:** de kluis bouwen, twee gaten meten, beide dichten, de hertest en één melding.
- **Verdieping:** opdracht 6, pins als hash met zout opslaan (E2.3) en meten hoe snel tienduizend hashes gaan. Zo zien ze dat een hash een korte pin niet redt.
- **Beide:** opdracht 7 als huiswerk, het verantwoorden van een keuze uit eindterm N2. Sneller klaar: opdracht 6 of 7.
- **Meer steun nodig:** het voorbeeld in opdracht 1 en de stappenlijst in opdracht 4. De probes zijn gegeven: lezen, voorspellen en draaien is genoeg.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Een kwetsbaarheid in je eigen programma | gat | Een zwakke plek in je eigen kluis, vaak een eis die ontbrak | Onbeperkt pogingen | Een typefout in de code |
| Een meting van één zwakke plek | probe | Een stukje code dat één zwakke plek test en meet in je eigen programma | `raad_pin("noor")` | Een programma dat een echte site aanvalt |
| Alles opnieuw draaien na een verandering | hertest | Alle tests en alle probes opnieuw na een fix | Na de teller de tests én `raad_pin` draaien | Alleen de nieuwe test draaien |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Als alle tests slagen, is hij veilig | Antwoordt "ja" bij slide 5 | Eerst vragen "wat zou je proberen?" | Slide 6: 4822 pogingen; tests bewijzen alleen wat je bedacht | Hypothese |
| Een kwetsbaarheid is een fout in de code | Zoekt op slide 5 naar een bug | Na slide 6 vragen "Is er een fout in de code?" | Elke regel doet wat hij moet; een eis ontbrak | Hypothese |
| Als ik het meld, mag ik het eerst proberen | Antwoord A bij controle 2 | De spelregels vóór het bouwen (slide 3) | Zonder toestemming is het strafbaar; melden is het goede einde | Hypothese |
| De probe is hacken | Zegt dit, trots of ongerust | De probe alleen op de eigen kluis (regel 2) | Het is een meting in je eigen programma | Hypothese |
| Na een fix hoef je niets opnieuw te testen | Draait alleen de probes of alleen de tests | Hertest als vaste vierde stap (opdracht 4) | Slide 12: twee tests werden rood; slide 14: tests én probes | Hypothese |
| Blokkeren lost het volledig op | Antwoord D bij controle 4 | Na de fix vragen "wat kan een aanvaller nu?" | Een aanvaller kan Sam buitensluiten (beschikbaarheid) | Hypothese |
| Een hash van een pin is veilig | Opdracht 6, meting | De meting laten voorspellen | Er zijn maar 10 000 pins; die hashes maak je in een fractie van een seconde | Hypothese |
| De tests moeten altijd hetzelfde blijven | Past de tests niet aan na fix 1 | Slide 12 klik 1 laten voorspellen | Bij een veranderde eis pas je de tests aan, met een reden | Hypothese |

Controle 2 toetst de derde rij, controle 4 de zesde; de rest toets je met de aftekenmomenten.

## Materiaal

- De [dia's](slides.md). De teller op slide 6 en 14 dient doel 2 en 3, de testkaart op slide 5 en 12 doel 3, de voorspelrij op slide 11 doel 2.
- Het [werkblad](werkblad.md), één per leerling, met kopieerbare codeblokken.
- Wisbordjes, stiften, briefjes voor het exit-ticket en computers met Python 3.11 of nieuwer.
- Je eigen kluis (het voorbeeld uit opdracht 1 van het werkblad) klaar in de editor, voor slide 6 en 8.
- Een test die niet slaagt geeft `AssertionError`; vanaf Python 3.11 staan er dakjes (`^^^^`) onder.
- Bronnen: computervredebreuk, artikel 138ab Wetboek van Strafrecht (wetten.overheid.nl/BWBR0001854). Melden van een zwakke plek: NCSC, Kwetsbaarheid melden (CVD), https://www.ncsc.nl/onderwerpen/kwetsbaarheid-melden-cvd, geraadpleegd 2026-12-08. De tijden (0,007 seconde voor de probe, ongeveer 0,01 seconde voor 10 000 hashes) verschillen per computer.

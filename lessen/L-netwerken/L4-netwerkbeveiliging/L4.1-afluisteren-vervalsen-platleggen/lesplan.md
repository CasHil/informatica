# Lesplan L4.1: Afluisteren, vervalsen en platleggen

| | |
| --- | --- |
| **Code** | L4.1 |
| **Domein** | L Netwerken (keuzethema), subdomein L4 Netwerksecurity |
| **Eindtermen** | L4 (gevaren van inbreuk op een netwerk analyseren: wat een aanvaller kan, waar hij zit en welke eigenschap het raakt) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | L3.1 Client-server, peer-to-peer en de cloud |
| **Volgende les** | L4.2 Verdedigen: TLS, firewalls en VPN |
| **Voorkennis** | de zwakke schakel en de gedachte dat één computer met alles een doelwit is (L3.1); de drie eigenschappen vertrouwelijkheid, integriteit en beschikbaarheid en de bedreigingen afluisteren en overbelasting (E2.1); een pakketje met Aan en Van gaat langs routers (E1.6, E1.7); een protocol is een afspraak (L1.1) en de kop internet bevat Van en Aan (L1.2); bevestiging en time-out (L1.3); een volle rij met een capaciteit (L1.4); het IP-adres en het netwerk met /n (L2.1); DNS (L2.2); alleen vwo-opdracht 4: elke foto op twee computers (L3.1) |

**Aansluiting op L1, L2 en L3.** E1.6 en E1.7 gaven het pakketje met Aan en Van en de router; E2.1 gaf de drie eigenschappen. Wat L1 tot en met L3 daar nu bij hebben gegeven, gebruik ik op zeven plekken, steeds in één zin:

- **L1.1 en L1.2 (protocol en kop).** Een protocol is een afspraak, en een router leest volgens L1.2 alleen de koppen verbinding en internet. Dat is een afspraak en geen slot: een kwaadwillend station houdt zich er niet aan en kan ook de rest lezen (slide 5). Het Van staat in de kop internet en de afzender zet het zelf (slide 9).
- **L1.3 (bevestiging en time-out).** Tegenhouden lijkt op verlies: de zender merkt het alleen doordat de bevestiging uitblijft, stuurt na de time-out opnieuw en wordt weer tegengehouden (slide 4, klik 4).
- **L1.4 (volle rij).** Platleggen is een volle rij bij een server: wat niet past, valt weg, echte klanten en nepverzoeken door elkaar (slide 12). Opnieuw sturen maakt het erger (antwoord 5c).
- **L2.1 (adressen).** Blokkeren gebeurt per adres of per netwerk met /n; wie een heel netwerk blokkeert, sluit ook onschuldigen buiten (antwoord 3d).
- **L2.2 (DNS).** Een DNS-antwoord is ook een bewering. L2.2 liet vervalste antwoorden bewust weg; ik noem het alleen als voorbeeld bij slide 9 (nep-site). De maatregel, het certificaat bij de naam, is L4.2.
- **L3.1 (zwakke schakel).** Slide 2 en de link bij slide 12. Opdracht 4 (vwo) gebruikt de twee kopieën per foto van L3.1.
- **L3.2 (alleen vwo).** Daar mochten knopen niet liegen. Opdracht 4 vraagt wat er gebeurt als een peer wel een kopie verandert.

De poort en TCP komen in deze les niet voor; de klas kent ze uit L1.2 en L4.2 gebruikt ze. Wat F4.1 over social engineering zegt (een nep-mail die van een baas lijkt) benoem ik alleen als voorbeeld van vervalsen.

**Een defensieve les.** De les legt uit wat een aanvaller kan en waarom dat werkt, zodat de leerling kan kiezen wat ertegen helpt. Er komt geen gereedschap, geen stappenplan en geen opdracht om iets op een echt systeem uit te proberen. Gaat een leerling erom vragen, dan zeg ik: "Dat leren we niet, en het is strafbaar. Wel hoe je het tegenhoudt: volgende les." De wettelijke grond staat onder Materiaal.

**Wat dieper is dan E2.1.** E2.1 noemde afluisteren en overbelasting als bedreiging. Hier komt bij: passief tegenover actief, de afzender als bewering (vervalsen), de tussenman als combinatie, en waarom platleggen zo moeilijk te onderscheiden is van een drukke dag. Wat nog niet: hoe je het tegenhoudt (L4.2, L4.1 verwijst ernaar) en wachtwoorden of social engineering (E2.3, F4).

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een aanval op een netwerk indelen: welke eigenschap raakt het, en is de aanvaller passief of actief;
2. uitleggen waarom het Van op een pakketje niets bewijst, en wat een tussenman daarmee kan;
3. platleggen (DoS en DDoS) uitleggen en zeggen waarom blokkeren per adres niet altijd helpt.

Waarom dit ertoe doet: een maatregel kiezen kan pas als je weet wat de aanvaller doet en waar hij zit. L4.2 en de eindopdracht (L4.3) beginnen allebei bij deze indeling.

De doelen komen op slide 6, na het spel met het briefje. Dat is bewust: de klas bedenkt zelf wat een tussenstation kan, daarna krijgt het namen.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over de zwakke schakel (controle 1) | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3, 4, 5 | Het briefje van Sam, daarna het scherm met de vier dingen | Bedenkt in tweetallen wat een slechte hand kan |
| 0:11 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:12 | Uitleg stap 1 | 7, 8 | Passief en actief, controle 2 | Kijkt, schrijft, steekt op |
| 0:16 | Uitleg stap 2 | 9, 10, 11 | Van is een bewering, de tussenman, controle 3 | Voorspelt, schrijft, steekt op |
| 0:21 | Uitleg stap 3 | 12, 13 | Platleggen, DoS en DDoS, controle 4 | Voorspelt, schrijft, steekt op |
| 0:26 | Voordoen | 14 | Analyseert café-wifi met vier vragen | Zegt de volgende vraag mee |
| 0:30 | Begeleide inoefening | 15 | Ik doe, wij doen, jij doet; controle 5 | Werkblad opdracht 1 |
| 0:36 | Zelfstandig werken | 16 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 17, 18 | Exit-ticket, vooruitblik | Vult briefje in |

Tijdsom: 3 (voorkennis) + 8 (ontdekken) + 1 (doelen) + 4 (stap 1) + 5 (stap 2) + 5 (stap 3) + 4 (voordoen) + 6 (begeleid) + 10 (zelfstandig) + 4 (afsluiting) = 50 minuten.

**Loopt de les uit:** eerst vervalt slide 10 (de tussenman): ik zeg in één zin dat een derde tussen twee mensen kan zitten, en controle 3 gaat over "alleen meelezen, alleen tegenhouden of alles". Daarna kort ik het zelfstandig werken in tot opdracht 2; 3a tot en met 3c worden huiswerk. Ontdekken en exit-ticket sla ik nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten (controle 1).** Eén ophaalvraag uit L3.1 en E2.1: een server met alle gegevens valt om. Welke eigenschap raakt dat? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: C (beschikbaarheid).
- Wie A kiest (vertrouwelijkheid), denkt dat "niemand erbij kan" een geheim lek is.
- Wie B kiest (integriteit), ziet niet dat er niets onjuist is: het is alleen weg.
- Vervolgvraag, mondeling: "Kun je ook iets anders doen dan de server platleggen?" Overgang: "Vandaag kijken we naar wie er onderweg zit."
- Bij minder dan 80% goed herhaal ik de drie eigenschappen van E2.1 met één voorbeeld per eigenschap.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen doet de leerling iets.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Wie onderweg zit, kan lezen, veranderen en tegenhouden (zelf ontdekt) | Nog geen namen, nog geen maatregelen |
| 1 | 7, 8 | Passief tegenover actief: afluisteren laat geen spoor | Waar de aanvaller zit en hoe |
| 2 | 9, 10, 11 | Het Van is een bewering; een tussenman gebruikt dat | Hoe je hem herkent (L4.2) |
| 3 | 12, 13 | Platleggen: een server heeft een grens; DoS en DDoS | Hoe zo'n aanval wordt gestart, namen van programma's |

**Ontdekken (slide 3 tot en met 5, 8 minuten).**

1. Slide 3, 3 minuten: "Sam stuurt een briefje naar de bank: maak 10 euro over aan Noor." Ik teken de route op het bord: Sam, wifi, router, router, bank. Opdracht aan de tweetallen: "Eén tussenstation is slecht en wil dwarsliggen. Wat kan die allemaal met het briefje doen? Schrijf zoveel mogelijkheden als je kunt bedenken." Ik zeg niets over aanvallen of eigenschappen.
2. Slide 4, 4 minuten: `BriefReis`. Eerst voorspellen, dan klikken. Klik 1 lezen, 2 veranderen, 3 vervalsen, 4 tegenhouden. Bij elke klik vraag ik "wie noemde dit?" en "welke eigenschap?" (E2.1) voordat het woord onderaan verschijnt.
3. Slide 5: "Wie onderweg zit, kan lezen, veranderen en tegenhouden." De klas noemt de eigenschap bij elk van de drie.

Vragen die helpen: "Merkt Sam het?", "Wat zou Sam wel merken?", "Wat is er veranderd aan het briefje?"

## Voordoen (hardop denken)

**Slide 14, 4 minuten.** Café-wifi. Eén klik per vraag; ik stel steeds dezelfde vier vragen, zodat de klas ze meezegt. Bij klik 3 en 4 laat ik de klas het antwoord eerst zeggen.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Eerst: waar zit de aanvaller? Mijn pakketje gaat van mijn telefoon naar de wifi van het café. Wie op die wifi kan meekijken, zit dus aan het begin van de route." |
| 2 | "Wat doet hij? Hij leest alleen. Hij verandert niets en houdt niets tegen." |
| 3 | "Welke eigenschap? Een vreemde ziet wat hij niet mag zien: vertrouwelijkheid. Er is niets veranderd en alles komt nog aan." |
| 4 | "Passief of actief? Hij raakt het pakketje niet aan, dus passief. Daarom merk ik het nooit." |

Afsluitende zin: "Plek, wat doet hij, eigenschap, passief of actief. Die vier vragen gebruiken jullie nu zelf."

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment antwoordt iedereen tegelijk op een wisbordje; ik ga pas verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 2 | Eén server met alles valt om: welke eigenschap? | C (beschikbaarheid) | voorkennis | De drie eigenschappen van E2.1 met één voorbeeld elk |
| 2 | 8 | Welke aanval is actief? | B (een bedrag onderweg veranderen) | 1 | Slide 4, klik 1 en 2: wat merken Sam en de bank? |
| 3 | 11 | Zonder afspraken: wat kan de tussenman? | D (lezen, veranderen en tegenhouden) | 2 | Slide 4 terug; een leerling noemt de drie |
| 4 | 13 | Nepverkeer van 1000 adressen: waarom helpt blokkeren niet? | A (je blokkeert ook echte klanten) | 3 | Slide 12, klik 3: de stippen door elkaar |
| 5 | 15 | Nep-wifi met de naam van het café: wat raakt het? | C (vertrouwelijkheid en integriteit) | 1 | Opdracht 1d samen met de vier vragen |

**Begeleide inoefening (slide 15, 6 minuten), werkblad opdracht 1.** Ik doe 1a voor met mijn vier vragen. Wij doen 1b in tweetallen. Jij doet 1c en 1d alleen; 1d is de wisbordvraag van slide 15 (controle 5).

Wat de foute antwoorden betekenen:

- Moment 2, antwoord A of D: de leerling noemt gericht kijken actief. Het gaat erom of het pakketje wordt aangeraakt. Antwoord C: een kopie maken laat het pakketje ongemoeid.
- Moment 3, antwoord A of B: de leerling ziet maar één van de drie dingen. Antwoord C: de leerling denkt aan versleuteling (E2.2). Zeg: "Goed idee, dat is de volgende les. Maar waar komt de sleutel vandaan als hij tussen jullie zit?"
- Moment 4, antwoord B: over de wet, niet over de techniek. Antwoord C: de leerling denkt aan één afzender (slide 12, klik 2). Antwoord D: versleuteling erbij gehaald zonder dat het ertoe doet.
- Moment 5, antwoord B: de leerling ziet alleen het meelezen; "kan hij ook iets aanpassen?" Antwoord A: platleggen bedoeld. Antwoord D: vertrouwt de naam; dat is het punt van slide 9.

## Zelfstandig werken

**Slide 16, 10 minuten.** Alleen starten als moment 4 en 5 goed gingen. Anders eerst 1d samen doen en de tijd inkorten tot 6 minuten.

| Opdracht | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- |
| 2 | De route van Sam naar een webwinkel: wie kan waar zitten | in de les | in de les | 4 |
| 3a tot en met 3c | Rekenen aan een server die 200 verzoeken per seconde aankan | in de les | in de les | 6 |
| 3d | Waarom helpt blokkeren van 1000 adressen niet goed? | huiswerk | huiswerk | 3 |
| 3e | Meer servers erbij: is dat genoeg? | niet | huiswerk | 4 |
| 4 | Peer-to-peer: een peer geeft een veranderde kopie door | niet | huiswerk | 6 |
| 5 | Python: welk aandeel van de echte klanten komt erdoor | extra | extra | 12 (computer, opstarten meegeteld) |

Huiswerk: havo 3d, ongeveer 3 minuten. Vwo 3d, 3e en 4, ongeveer 13 minuten. Opdracht 5 is extra en heeft een computer nodig.

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Vier vragen op een briefje, naam erop, inleveren bij de deur:

1. Noem drie dingen die een tussenstation kan doen en zeg erbij welke eigenschap het raakt. (doel 1)
2. Waarom bewijst "Van: Sam" op een pakketje niets? (doel 2)
3. Waarom lijkt een drukke dag op een aanval? (doel 3)
4. Wat snap je nog niet helemaal?

Na de les sorteer ik de briefjes op vraag 1. Bij veel foute antwoorden begint L4.2 met een minuut `BriefReis` (slide 4).

**Slide 18, vooruitblik.** "Wat helpt tegen welke aanval?" L4.2 geeft hier antwoord op: die les begint met een ophaalvraag over wat een slechte hand kan (een bedrag dat onderweg verandert, welke eigenschap?) en, als de briefjes dat vragen, een minuut `BriefReis` van slide 4. Daarna volgt de portier die alleen de buitenkant van een pakketje ziet.

## Differentiatie havo/vwo

- **Havo:** een aanval indelen met de vier vragen (plek, wat doet hij, eigenschap, passief of actief), de tussenman in één zin uitleggen, platleggen en blokkeren per adres kunnen verwoorden. Opdracht 3 rekent met aandelen.
- **Vwo:** daarnaast waarom meer servers erbij niet blijft werken (opdracht 3e: de aanvaller kan meer sturen dan jij kunt betalen), en de vraag wat een veranderde kopie in een peer-to-peernetwerk betekent en hoe je dat zou kunnen merken (opdracht 4, met de hash uit E2.3).
- **Sneller klaar (beide):** opdracht 5, een kleine Python-berekening.
- **Meer steun nodig:** de vier vragen op een hulpkaartje, opdracht 1d samen met mij.

## Misconcepties

| Misconceptie | Hoe je hem herkent | Wat helpt |
| --- | --- | --- |
| Afluisteren merk je wel | "Dan zie ik toch dat het langzamer is" | Slide 7: passief, het pakketje komt gewoon aan |
| Het Van klopt altijd | "Dan weet de bank toch dat het van Sam is" | Slide 9: eerst voorspellen welk pakketje echt is |
| Een tussenman is een hacker die door een beveiliging breekt | "Dan moet hij het wachtwoord kennen" | Slide 10: hij zit tussen jullie en speelt beide kanten |
| Platleggen kan alleen met een heel groot netwerk | "Dan heb je veel computers nodig" | Slide 12, klik 3: veel afzenders is de aanvaller die je niet ziet, vaak besmette apparaten van gewone mensen |
| Blokkeren van het ene adres lost het op | Antwoord C bij moment 4 | Slide 12: klik 2 en klik 3 naast elkaar |
| Een router leest alleen de kop, dus een pakketje is veilig onderweg | "Dan kan niemand het bericht lezen" | Slide 5: dat is een afspraak (L1.1, L1.2), geen slot. Een slecht station houdt zich er niet aan |
| Een drukke dag is hetzelfde als een aanval | "Dan zijn er toch ook veel verzoeken" | De pakketjes zien er hetzelfde uit; het verschil is de bedoeling, niet de vorm |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- L4.1` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket, rekenmachine.
- Computers met Python voor opdracht 5 (mag huiswerk zijn).
- Slide 4, 10 en 12 gebruiken de eigen onderdelen `BriefReis`, `Tussenman` en `Overbelasting`. Het beeld hangt alleen aan het kliknummer, dus vooruit, terug en springen geven hetzelfde.
- Wettelijke achtergrond voor de docent (leerlingen oefenen dit nooit): binnendringen in een computer of netwerk zonder toestemming heet computervredebreuk (artikel 138ab Wetboek van Strafrecht); het belemmeren van de toegang met grote hoeveelheden gegevens (DDoS) valt onder artikel 138b. nakijken: de actuele tekst staat op wetten.overheid.nl. Achtergrond over aanvallen in Nederland: ncsc.nl.
- Deze les toont geen foutmelding. Opdracht 5 draait op elke Python 3.

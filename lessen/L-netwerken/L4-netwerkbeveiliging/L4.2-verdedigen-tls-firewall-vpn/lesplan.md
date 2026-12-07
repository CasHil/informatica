# Lesplan L4.2: Verdedigen: TLS, firewalls en VPN

| | |
| --- | --- |
| **Code** | L4.2 |
| **Domein** | L Netwerken (keuzethema), subdomein L4 Netwerksecurity |
| **Eindtermen** | L4 (maatregelen tegen inbreuk op een netwerk adviseren: wat een maatregel doet, bij welke aanval hij hoort en wat hij niet dekt) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | L4.1 Afluisteren, vervalsen en platleggen |
| **Volgende les** | L4.3 Eindopdracht: een netwerk ontwerpen en beveiligen |
| **Voorkennis** | een tussenstation kan lezen, veranderen, vervalsen en tegenhouden, passief of actief, en welke eigenschap het raakt (L4.1); versleutelen, HTTPS, publieke en private sleutel (E2.2); hash (E2.3, alleen als vergelijking bij TLS); firewall als naam en updates en back-up als maatregel (E2.3); de kop internet met Van en Aan, de kop transport met de poort en TCP als protocol van die laag (L1.2); een netwerk als begin van het adres met /n, zoals /24 (L2.1); een naam die via DNS een adres wordt (L2.2); dictionary en lijst (D1.16, alleen opdracht 5) |

**Aansluiting op L1 tot en met L3 en L4.1.** L1.2 heeft de kop ingevoerd (een regel per laag) en de poort: het nummer in de kop transport dat zegt welk programma het stuk krijgt, met als voorbeelden 80, 25 en 53. Dat herhaal ik niet; ik vraag het één keer op (slide 3). L1.2 liet bewust weg wat een firewall met poorten doet en verwees naar deze les: dat is de kern van stap 0. De vaste nummers 443, 22 en 3389 zijn hier nieuw (25 kent de klas uit L1.2). L2.1 gaf het netwerk een naam met /n: een firewallregel mag een heel netwerk noemen (opdracht 2e, 10.0.0.0/24). L2.2 liet een naam via DNS een adres worden: het certificaat van het slotje hoort bij de naam, niet bij het adres (slide 9, klik 3). L3.1 en L4.1 geven de zwakke schakel en de vier aanvallen. L1.3 (bevestigen) en L1.4 (drukte) komen niet terug, behalve dat platleggen een volle rij kan zijn.

**Dieper dan E2.2 en E2.3.** E2.2 liet zien dat HTTPS meeluisteren nutteloos maakt, en E2.3 noemde de firewall en de tweede stap bij naam. Hier komt bij: hoe een firewall op de koppen internet en transport besluit (regels en volgorde), wat het slotje van TLS naast versleutelen nog belooft (niet veranderd, echte naam) en waarom een certificaat een tussenman tegenhoudt, en wat een VPN wel en niet doet. Bij elke maatregel hoort een grens.

**Wat bewust weg is.** Hoe een certificaat is ondertekend en hoe TLS sleutels wisselt (alleen vwo, opdracht 6, op hoofdlijnen); inbraakdetectie, antivirus, DDoS-diensten; hoe je zelf een firewall instelt op een echt systeem.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een firewall met een lijst regels laten beslissen over pakketjes en zeggen wat hij niet kan zien of tegenhouden;
2. uitleggen wat het slotje van TLS drie dingen zegt (versleuteld, niet veranderd, echte naam) en wat het niet zegt;
3. uitleggen wat een VPN doet en bij een aanval uit L4.1 een maatregel kiezen, met de grens ervan.

Waarom dit ertoe doet: elke aanval uit L4.1 heeft een maatregel, en elke maatregel een grens. Wie de grens kent, kan een goed advies geven in de eindopdracht (L4.3).

De doelen komen op slide 6, na de portier. Dat is bewust: de klas ontdekt eerst zelf dat je op de koppen kunt beslissen met regels, daarna krijgt het een naam.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over L4.1 (controle 1) | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3, 4, 5 | De portier met zes pakketjes, dan de naam firewall | Beslist in tweetallen, schrijft de regels op |
| 0:10 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:11 | Uitleg stap 1 | 7, 8 | Volgorde van regels, controle 2 | Voorspelt, schrijft, steekt op |
| 0:17 | Uitleg stap 2 | 9, 10 | Het slotje van TLS, controle 3 | Voorspelt, schrijft, steekt op |
| 0:23 | Uitleg stap 3 | 11, 12 | De tunnel van een VPN, controle 4 | Voorspelt, schrijft, steekt op |
| 0:28 | Voordoen | 13 | Adviseert voor Daan op café-wifi | Zegt de volgende vraag mee |
| 0:31 | Begeleide inoefening | 14 | Ik doe, wij doen, jij doet; controle 5 | Werkblad opdracht 1 |
| 0:36 | Zelfstandig werken | 15 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 16, 17 | Exit-ticket, vooruitblik | Vult briefje in |

Tijdsom: 3 (voorkennis) + 7 (ontdekken) + 1 (doelen) + 6 (stap 1) + 6 (stap 2) + 5 (stap 3) + 3 (voordoen) + 5 (begeleid) + 10 (zelfstandig) + 4 (afsluiting) = 50 minuten.

**Loopt de les uit:** eerst vervalt slide 10 (controle 3 over het slotje): ik zeg de grens van TLS in één zin bij slide 9. Daarna vervalt slide 12 (controle 4); de vraag staat in het exit-ticket. Dan kort ik het zelfstandig werken in tot opdracht 2. Ontdekken en exit-ticket sla ik nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten (controle 1).** Eén ophaalvraag uit L4.1: een bedrag verandert onderweg, welke eigenschap raakt dat? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (integriteit).
- Wie A kiest (vertrouwelijkheid), denkt aan lezen. Wie C kiest (beschikbaarheid), denkt aan tegenhouden: het bericht komt hier wel aan, maar anders.
- Bij veel foute briefjes van L4.1 op vraag 1 laat ik één minuut `BriefReis` zien (slide 4 van L4.1: lezen, veranderen, vervalsen, tegenhouden met de eigenschap erbij) voor ik verder ga.
- Vervolgvraag, mondeling: "Welke aanval raakt de beschikbaarheid, en welke maatregel zou je daar bedenken?" Overgang: "Vandaag drie maatregelen."

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen doet de leerling iets.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Op de koppen (Van uit internet, poort uit transport) kun je beslissen met regels (zelf ontdekt) | Nog geen volgorde, nog geen naam; de poort zelf is bekend uit L1.2 |
| 1 | 7, 8 | De eerste regel die past, wint; onderaan blokkeren | De inhoud van pakketjes |
| 2 | 9, 10 | Het slotje belooft drie dingen en heeft een grens | Hoe een certificaat is ondertekend |
| 3 | 11, 12 | Een VPN verlegt wie meekijkt | Soorten VPN, aanbieders |

**Ontdekken (slide 3 tot en met 5, 7 minuten).**

1. Slide 3, 1 minuut: "Je bent de portier. Je leest alleen de koppen van elk pakketje: Van en Aan, en de poort." Ik vraag eerst: "Wat was een poort ook alweer?" (L1.2: het nummer in de kop transport dat zegt welk programma het stuk krijgt; één antwoord uit de klas is genoeg.) Dan schrijf ik op het bord: 443 beveiligd web (HTTPS), 80 gewoon web, 22 beheer op afstand, 25 e-mail versturen, 3389 bureaublad op afstand. Dit zijn de poorten van de programma's op de server; de poort van de browser van de bezoeker (50312 in L1.2) telt hier niet.
2. Slide 4, 5 minuten: zes pakketjes en de wens van de school (iedereen mag de beveiligde site, alleen 10.0.0.5 mag beheren, de rest niet). In tweetallen schrijft elke leerling per pakketje toelaten of blokkeren op het wisbordje, en daarna de regels die hij gebruikte. Dan klik ik de besluiten één voor één en laat de klas eerst tonen.
3. Slide 5: "Een firewall beslist met regels over de koppen." Een leerling noemt de onderste regel: "al het andere blokkeren".

Vragen die helpen: "Welke regel gebruikte je bij pakketje 4?", "Wat doe je met een pakketje waar je geen regel voor hebt?", "Welke koppen lees je, en welke kop niet (toepassing)?"

## Voordoen (hardop denken)

**Slide 13, 3 minuten.** Daan werkt in een café en wil een bestand van school ophalen. Eén klik per vraag; ik stel steeds dezelfde vier vragen. Bij klik 3 en 4 laat ik de klas eerst zelf antwoorden.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Eerst: wat is de dreiging? Daan zit op een wifi die van een vreemde is. Dus iemand kan meelezen en iets veranderen. Dat zijn vertrouwelijkheid en integriteit." |
| 2 | "Welke maatregel hoort daarbij? Het slotje: versleuteld, niet veranderd, de naam klopt. Haalt hij toch een bestand van school op, dan kan een VPN erbij." |
| 3 | "Wat dekt het? De tussenman ziet alleen onzin, en kan zichzelf niet de school noemen, want hij heeft geen certificaat op die naam." |
| 4 | "En wat niet? Een nepsite heeft ook een slotje. En als er al iets kwaadaardigs op zijn laptop staat, helpt een tunnel niet. Elke maatregel heeft een grens, en die noem ik erbij." |

Afsluitende zin: "Dreiging, maatregel, wat dekt het, wat niet. Die vier vragen gebruiken jullie nu zelf, en in de eindopdracht weer."

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment antwoordt iedereen tegelijk op een wisbordje; ik ga pas verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 2 | Het bedrag verandert onderweg: welke eigenschap? | B (integriteit) | voorkennis | Eén minuut BriefReis uit L4.1 |
| 2 | 8 | Beheerder 10.0.0.5, poort 22: wat doet deze firewall? | A (blokkeren) | 1 | Slide 7, pakketje 3, een leerling draait de volgorde om |
| 3 | 10 | Slotje bij inlog-bank-sam.example: wat weet je zeker? | B (verbinding veilig en naam klopt met certificaat) | 2 | Slide 9, klik 4 |
| 4 | 12 | VPN op café-wifi: wie ziet je sites? | D (de VPN-aanbieder) | 3 | Slide 11, klik 1 en 2 naast elkaar |
| 5 | 14 | Welke maatregel helpt niet tegen een tussenman op de wifi? | C (een firewall op de server) | 3 | Opdracht 1d samen: waar zit de tussenman, waar de firewall? |

**Begeleide inoefening (slide 14, 5 minuten), werkblad opdracht 1.** Ik doe 1a voor met mijn vier vragen. Wij doen 1b en 1c in tweetallen. Jij doet 1d alleen; dat is de wisbordvraag van slide 14 (controle 5). Bij 1c zeg ik: "Poort 22 staat in de kop transport. Wat leest de firewall, en wat niet?"

Wat de foute antwoorden betekenen:

- Moment 2, antwoord B: de leerling zoekt de beste regel in plaats van de eerste. Antwoord D: "preciezer gaat voor" is het misverstand van deze les: alleen de volgorde telt. Antwoord C: niet de server beslist, de firewall.
- Moment 3, antwoord A: slot leest hij als "echt". Antwoord C of D: de verbinding is veilig, wat de site met je gegevens doet is iets anders.
- Moment 4, antwoord A: kent het effect niet. Antwoord B: denkt dat een VPN anoniem maakt. Antwoord C: mist dat de VPN-server ertussen zit.
- Moment 5, antwoord A of B: ziet de maatregel als niet-werkend omdat hij "ingewikkeld" is. Antwoord D: helpt wel, alleen niet altijd mogelijk.

## Zelfstandig werken

**Slide 15, 10 minuten.** Alleen starten als moment 4 en 5 goed gingen. Anders eerst 1d samen en de tijd inkorten tot 6 minuten.

| Opdracht | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- |
| 2a tot en met d | Firewall: zes pakketjes, een regel toevoegen, volgorde | in de les | in de les | 5 |
| 2e | Firewallregel met een netwerk (/24, L2.1) | huiswerk | huiswerk | 2 |
| 3 | Het slotje: wat weet Sam zeker, wat niet | in de les | in de les | 4 |
| 4 | VPN: wie ziet wat, wanneer wel of niet | huiswerk | huiswerk | 4 |
| 5 | Python: de firewall als functie | extra | extra | 15 (computer, opstarten meegeteld) |
| 6 | Waarom kan een tussenman geen certificaat krijgen (vwo) | niet | huiswerk | 6 |

Huiswerk: havo opdracht 2e en 4, ongeveer 6 minuten. Vwo opdracht 2e, 4 en 6, ongeveer 12 minuten. Opdracht 5 is extra en heeft een computer nodig.

## Afsluiting (exit-ticket)

**Slide 16, 4 minuten.** Vier vragen op een briefje, naam erop, inleveren bij de deur:

1. Schrijf één firewallregel in de vorm "doe dit, als Van ..., poort ...": iedereen mag de beveiligde site zien. Wat komt als laatste regel? (doel 1)
2. Noem drie dingen die het slotje belooft. (doel 2)
3. Wat verandert er door een VPN, en wat niet? (doel 3)
4. Wat snap je nog niet helemaal?

Na de les sorteer ik de briefjes op vraag 3. In L4.3 komt elke maatregel terug in het advies, en bij te veel foute antwoorden herhaal ik daar de vier vragen van slide 13.

**Slide 17, vooruitblik.** "Ontwerp zelf een netwerk, en beveilig het." L4.3 is de eindopdracht en begint met een ophaalvraag op de vier vragen van de voordoen (dreiging, maatregel, wat dekt het, wat niet).

## Differentiatie havo/vwo

- **Havo:** met regels beslissen, de drie beloften van het slotje, de tunnel van een VPN, en per aanval één maatregel met één grens.
- **Vwo:** daarnaast waarom een certificaat een tussenman tegenhoudt (opdracht 6, met de publieke en private sleutel uit E2.2), en bij elk advies meer dan één maatregel afwegen.
- **Sneller klaar (beide):** opdracht 5, de firewall als Python-functie.
- **Meer steun nodig:** de vier vragen op een hulpkaartje; opdracht 1d samen met mij.

## Misconcepties

| Misconceptie | Hoe je hem herkent | Wat helpt |
| --- | --- | --- |
| De meest precieze regel wint | Antwoord D bij moment 2 | Slide 7: de eerste die past wint, de volgorde is alles |
| Een firewall ziet wat er in een pakketje zit | "Dan ziet hij toch dat het een virus is" | Hij leest de koppen internet en transport (L1.2); het bericht zit in de laag toepassing en is bij HTTPS versleuteld |
| Een slotje betekent dat de site te vertrouwen is | Antwoord A bij moment 3 | Slide 9, klik 4: een nepsite kan een slotje hebben |
| Het certificaat hoort bij het adres, dus een ander adres is niet erg | "De tussenman stuurt mij naar zijn adres" | Slide 9, klik 3: het certificaat hoort bij de naam; een ander adres met die naam krijgt geen geldig certificaat |
| Een VPN maakt je onzichtbaar | Antwoord B bij moment 4 | Slide 11, klik 2: het vertrouwen verschuift |
| Één maatregel lost alles op | "Ik zet een firewall en dan is het veilig" | De vier vragen: wat dekt het, wat niet? |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- L4.2` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Computers met Python voor opdracht 5 (mag huiswerk zijn).
- Slide 7, 9 en 11 gebruiken de eigen onderdelen `FirewallSpoor`, `SlotBeeld` en `Tunnel`. Het beeld hangt alleen aan het kliknummer, dus vooruit, terug en springen geven hetzelfde.
- De adressen zijn verzonnen: 203.0.113.x, 198.51.100.x en 192.0.2.x zijn de bereiken die in RFC 5737 voor voorbeelden zijn gereserveerd, 10.0.0.x is een intern bereik. De poorten 22, 80, 443 en 3389 zijn de gangbare nummers (IANA).
- Bronnen voor de docent: RFC 8446 (TLS 1.3, 2018) voor TLS; NIST SP 800-77 (richtlijn voor VPN, 2005, nakijken: actuele versie) voor het begrip VPN. nakijken: de leerlingtekst blijft op hoofdlijnen.
- Deze les toont geen foutmelding. Opdracht 5 draait op elke Python 3.

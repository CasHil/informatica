# Lesplan L4.2: Een netwerk beveiligen: TLS, firewall en VPN

Jij bent de portier van het schoolnetwerk. Zes pakketjes staan voor de deur, en je mag alleen naar de buitenkant kijken. Wie laat je binnen? De leerlingen schrijven op welke regels ze gebruikten, en dat is hun eerste firewall. Daarna onderzoeken ze wat het slotje in de browser belooft en wat een VPN doet. Bij elke maatregel vertellen ze ook waar hij niet tegen helpt.

| | |
| --- | --- |
| **Code** | L4.2 |
| **Domein** | L Netwerken (keuzethema), subdomein L4 Netwerksecurity |
| **Eindtermen** | L4 (maatregelen tegen inbreuk op een netwerk adviseren: wat een maatregel doet, bij welke aanval hij hoort en wat hij niet dekt) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | L4.1 Aanvallen op een netwerk: afluisteren, vervalsen, platleggen |
| **Volgende les** | L4.3 Eindopdracht: een netwerk ontwerpen en beveiligen |
| **Voorkennis** | een tussenstation kan lezen, veranderen, vervalsen en tegenhouden, passief of actief, en welke eigenschap het raakt (L4.1); versleutelen, HTTPS, publieke en private sleutel (E2.2); hash (E2.3, alleen als vergelijking bij TLS); firewall als naam en updates en back-up als maatregel (E2.3); de kop internet met Van en Aan, de kop transport met de poort en TCP als protocol van die laag (L1.2); een netwerk als begin van het adres met /n, zoals /24 (L2.1); een naam die via DNS een adres wordt (L2.2); dictionary en lijst (D1.16, alleen opdracht 5) |

**Waar deze les op voortbouwt.** L1.2 gaf de koppen en de poort, en verwees voor de firewall naar deze les. Nieuw zijn de vaste nummers 443, 22 en 3389. Een firewallregel mag een heel netwerk noemen met /n (L2.1, opdracht 2e tot en met 2g), en het certificaat hoort bij de naam en niet bij het adres (L2.2, slide 9 klik 3).

E2.2 en E2.3 noemden HTTPS, de firewall en de tweede stap al. Hier komt bij hoe een firewall met regels en volgorde beslist, wat het slotje naast versleutelen belooft, en wat een VPN wel en niet doet. Niet in deze les: hoe TLS sleutels wisselt (alleen op hoofdlijnen in opdracht 6, vwo), inbraakdetectie, antivirus en zelf een firewall instellen.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. met een lijst firewallregels **beslissen** wat er met een pakketje gebeurt en zeggen wat een firewall niet ziet (toepassen). Je laat het zien bij controle 2, opdracht 2a en exit-ticket vraag 1.
2. **uitleggen** wat het slotje van TLS belooft (versleuteld, niet veranderd, echte naam) en wat het niet zegt (begrijpen). Je laat het zien bij controle 3, opdracht 3 en exit-ticket vraag 2.
3. **uitleggen** wat een VPN doet en bij een aanval uit L4.1 een maatregel **kiezen**, met de grens ervan (toepassen). Je laat het zien bij controle 4 en 5 en exit-ticket vraag 3.

De doelen komen op slide 6, na de portier: de klas ontdekt eerst zelf dat je op de koppen kunt beslissen met regels. Elke maatregel heeft een grens; wie die kent, kan in L4.3 een goed advies geven.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over L4.1 (controle 1), vraag over /24 | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 5 | De portier met zes pakketjes, dan de naam firewall | Beslist in tweetallen, schrijft de regels op |
| 0:10 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:11 | Uitleg: volgorde van regels, controle 2 | 7, 8 | De eerste regel die past, wint | Voorspelt |
| 0:17 | Uitleg: het slotje, controle 3 | 9, 10 | Drie beloften en een grens | Voorspelt |
| 0:23 | Uitleg: de VPN, controle 4 | 11, 12 | Wie kijkt er nog mee? | Voorspelt |
| 0:28 | Voordoen | 13 | Adviseert Daan op café-wifi | Zegt de vragen mee |
| 0:31 | Begeleide inoefening, controle 5 | 14 | Doet rij a voor, b en c samen, d alleen | Opdracht 1 |
| 0:36 | Zelfstandig werken | 15 | Loopt rond, begint bij de twijfelaars | Opdracht 2a tot en met 2d en 3 |
| 0:46 | Afsluiting | 16, 17 | Exit-ticket, vooruitblik op L4.3 | Vult het briefje in |

Het langste stuk uitleg achter elkaar is slide 7 of slide 9: elk ongeveer 4 minuten, met een voorspelling bij elke klik.

> **Loopt de les uit?** Sla eerst slide 10 over en noem de grens van TLS in één zin bij slide 9. Is dat niet genoeg, sla dan slide 12 over (de vraag staat ook in het exit-ticket) en laat de klas alleen opdracht 2 doen. Sla het ontdekken en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Een bedrag verandert onderweg. Welke eigenschap raakt dat? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B, integriteit.
- A (vertrouwelijkheid): denkt aan lezen.
- C (beschikbaarheid): denkt aan tegenhouden, maar het bericht komt wel aan, alleen anders.

Ging vraag 1 van het L4.1-briefje vaak fout? Laat dan één minuut de animatie van slide 5 van L4.1 zien. Vraag daarna mondeling (L2.1): "Hoeveel adressen heeft een netwerk met /24?" Goed is 256; wie 24 zegt, leest /24 als een aantal. Dat heb je nodig bij opdracht 2e tot en met 2g.

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Op de koppen (Van en poort) kun je beslissen met regels (zelf ontdekt) | Volgorde, de naam firewall |
| 1 | 7, 8 | De eerste regel die past, wint; onderaan staat blokkeren | De inhoud van pakketjes |
| 2 | 9, 10 | Het slotje belooft drie dingen en heeft een grens | Hoe een certificaat is ondertekend |
| 3 | 11, 12 | Een VPN verlegt wie er meekijkt | Soorten VPN, aanbieders |

**Slide 3 tot en met 5, 7 minuten.**

1. **Slide 3, 1 minuut.** "Je bent de portier en leest alleen de koppen: Van, Aan en de poort." Vraag wat een poort ook alweer was (L1.2) en schrijf de vaste nummers op het bord: 443, 80, 22, 25 en 3389. Het gaat om de poorten van de server, niet om die van de browser.
2. **Slide 4, 5 minuten.** Zes pakketjes en de wens van de school: iedereen mag de beveiligde site op, alleen 10.0.0.5 mag beheren, de rest niet. Tweetallen schrijven per pakketje toelaten of blokkeren op, en daarna de regels die ze gebruikten. Klik dan de besluiten een voor een, nadat de klas het wisbordje heeft laten zien.
3. **Slide 5.** "Een firewall beslist met regels over de koppen." Laat een leerling de onderste regel noemen: al het andere blokkeren. Vraag op het wisbordje: "Ziet een firewall of er een virus in het bericht zit, ja of nee?" Goed: nee, hij leest alleen de koppen (controle 1a).

Bij slide 7 let de klas op de eerste regel die past; laat iemand uitleggen waarom pakketje 4 bij regel 3 uitkomt. Bij slide 9 zeg je dat het certificaat bij de naam hoort (L2.2); laat iemand uitleggen wat het slotje van een nepsite wel en niet zegt. Bij slide 11 let de klas op wie het verkeer nog kan lezen.

## Voordoen (hardop denken)

**Slide 13, 3 minuten.** Daan werkt in een café en wil een bestand van school ophalen. Stel bij elke klik een van de vier vragen; laat de klas bij klik 3 en 4 eerst zelf antwoorden.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Wat is de dreiging? De wifi is van een vreemde, dus iemand kan meelezen en iets veranderen: vertrouwelijkheid en integriteit." |
| 2 | "Welke maatregel hoort daarbij? Het slotje: versleuteld, niet veranderd, de naam klopt. Voor een bestand van school kan een VPN erbij." |
| 3 | "Wat dekt het? De tussenman ziet alleen onleesbare tekens, en kan zich niet voor de school uitgeven: hij heeft geen certificaat op die naam." |
| 4 | "En wat niet? Een nepsite heeft ook een slotje. En staat er al iets kwaadaardigs op zijn laptop, dan helpt een tunnel niet." |

Sluit af met: "Dreiging, maatregel, wat dekt het, wat niet. Die vier vragen gebruiken jullie nu zelf, en in de eindopdracht weer."

## Begeleide inoefening en controle van begrip

Bij elke controle antwoordt iedereen tegelijk op het wisbordje. Ga pas verder als ongeveer 80% het goed heeft; anders doe je wat in de laatste kolom staat.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 2 | Het bedrag verandert onderweg: welke eigenschap? | B (integriteit) | voorkennis | Eén minuut de animatie van slide 5 uit L4.1 |
| 1a | 5 | Ziet een firewall of er een virus in het bericht zit? (ja of nee) | Nee | 1 | Slide 5: de portier leest alleen Van en poort |
| 2 | 8 | Beheerder 10.0.0.5, poort 22: wat doet deze firewall? | A (blokkeren) | 1 | Slide 7, pakketje 3: laat een leerling de volgorde omdraaien |
| 3 | 10 | Slotje bij inlog-bank-sam.example: wat weet je zeker? | B (verbinding veilig, naam klopt met certificaat) | 2 | Slide 9, klik 4 |
| 4 | 12 | VPN op café-wifi: wie ziet je sites? | D (de VPN-aanbieder) | 3 | Slide 11, klik 1 en 2 naast elkaar |
| 5 | 14 | Welke maatregel helpt niet tegen een tussenman op de wifi? | C (een firewall op de server) | 3 | Rij d samen: waar zit de tussenman, waar de firewall? |

Wat foute antwoorden betekenen:

- Moment 1a, ja: ziet een firewall als virusscanner.
- Moment 2: B zoekt de beste regel in plaats van de eerste. D denkt dat de preciezere regel voorgaat, maar alleen de volgorde telt. C: niet de server beslist, maar de firewall.
- Moment 3: A leest het slotje als "echt". C of D: de verbinding is veilig, maar wat de site met je gegevens doet, is iets anders.
- Moment 4: A kent het effect niet. B denkt dat een VPN anoniem maakt. C mist dat de VPN-server ertussen zit.
- Moment 5: A of B vindt de maatregel te ingewikkeld en denkt daarom dat hij niet werkt. D helpt wel, maar kan niet altijd.

**Slide 14, 5 minuten, opdracht 1.** Doe rij a voor met de vier vragen. De klas doet rij b en c in tweetallen en d alleen; d is controle 5. Vraag bij rij c: "Poort 22 staat in de kop transport. Wat leest de firewall, en wat niet?"

## Zelfstandig werken

**Slide 15, 10 minuten.** Begin pas als controle 4 en 5 goed gingen. Zo niet, doe eerst 1d samen en kort het zelfstandig werken in tot 6 minuten.

- Wat: opdracht 2a tot en met 2d en 3, voor havo en vwo.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp.
- Hulp: eerst je buur, dan de docent.
- Klaar: opdracht 2e tot en met 2g, of opdracht 5 als je een computer hebt.

| Opdracht | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- |
| 2a tot en met 2d | Zes pakketjes, een regel toevoegen, de volgorde | in de les | in de les | 5 |
| 2e tot en met 2g | Een regel met een netwerk (/24, L2.1) | thuis | thuis | 2 |
| 3 | Wat belooft het slotje, en wat niet? | in de les | in de les | 4 |
| 4 | Wie ziet wat met en zonder VPN? | thuis | thuis | 4 |
| 5 | De firewall als Python-functie | extra | extra | 15, met computer |
| 6 | Waarom een tussenman geen certificaat krijgt | niet | thuis | 6 |

Vraag bij opdracht 2 "Hoe controleer je dat?" en bij 3 "Wat is je volgende stap?". Geef geen cijfer. **Huiswerk:** havo 2e tot en met 2g en 4 (6 minuten); vwo 2e tot en met 2g, 4 en 6 (12 minuten).

## Afsluiting (exit-ticket)

**Slide 16, 4 minuten.** Vier vragen op een briefje met naam:

1. Schrijf een firewallregel in de vorm "doe dit, als Van ..., poort ...": iedereen mag de beveiligde site zien. Welke regel komt als laatste? (doel 1; goed: toelaten, elk, 443, en als laatste blokkeren, elk, elk)
2. Noem drie dingen die het slotje belooft. (doel 2; goed: versleuteld, niet veranderd, de naam klopt)
3. Wat verandert er door een VPN, en wat niet? (doel 3; goed: wie meekijkt, verschuift naar de VPN-aanbieder; een site wordt er niet veiliger van)
4. Wat snap je nog niet helemaal?

Noteer na de les per vraag het percentage goed. Is bij een vraag minder dan 80% goed, neem dan aan het begin van L4.3 één minuut voor de vier vragen van slide 13.

**Slide 17.** "Ontwerp zelf een netwerk, en beveilig het." Dat is de eindopdracht L4.3.

## Differentiatie havo/vwo

- **Havo:** beslist met firewallregels, kent de drie beloften van het slotje en de tunnel van een VPN, en noemt per aanval één maatregel met één grens.
- **Vwo:** legt ook uit waarom een certificaat een tussenman tegenhoudt (opdracht 6, met de sleutels uit E2.2) en weegt bij elk advies meer dan één maatregel af.
- **Sneller klaar:** opdracht 5.
- **Meer steun nodig:** rij d van opdracht 1 samen met de docent, met de vier vragen ernaast.

## Misconcepties

| Begrip | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- |
| Firewall | Regels over de koppen internet en transport; de eerste regel die past, beslist | Poort 22 alleen voor 10.0.0.5 | Een programma dat in een bericht naar virussen zoekt |
| Slotje (TLS) | Belooft drie dingen: versleuteld, niet veranderd, de naam klopt | `https://` met een certificaat op de naam van de bank | Een bewijs dat de site te vertrouwen is |
| VPN | Een versleutelde tunnel naar een server van de VPN-aanbieder | Op café-wifi alles door de tunnel naar school | Een manier om anoniem te worden |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een slotje betekent dat de site te vertrouwen is | Controle 3, antwoord A | Zeg bij slide 9 dat het certificaat bij de naam hoort; laat iemand uitleggen wat het slotje van een nepsite wel en niet zegt | Slide 9, klik 4: een nepsite kan ook een slotje hebben | [von Zezschwitz e.a. (2022)](https://research.google/pubs/it-builds-trust-with-the-customers-exploring-user-perceptions-of-the-padlock-icon-in-browser-ui/), samenvatting en §IV.A: 89% had misconcepties; 74% dacht "the website is secure" |
| Een VPN maakt je onzichtbaar | Controle 4, antwoord B | Bij slide 11 let de klas op wie het verkeer nog kan lezen | Slide 11, klik 2: het vertrouwen verschuift naar de aanbieder | [Story e.a. (2021)](https://doi.org/10.2478/popets-2021-0049), §4.7.1, thema Overconfidence |
| Eén maatregel lost alles op | "Ik zet een firewall en dan is het veilig" | De vier vragen van slide 13: dreiging, maatregel, wat dekt het, wat niet | De vierde vraag: wat dekt het niet? | [Thompson e.a. (2018)](https://digitalcommons.kennesaw.edu/jcerp/vol2018/iss1/5), Discussion: satisficing |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Computers met Python voor opdracht 5; de code draait op elke Python 3.
- Slide 7, 9 en 11 zijn animaties; terugklikken werkt.
- De adressen zijn voorbeeldadressen: 203.0.113.x, 198.51.100.x en 192.0.2.x zijn daarvoor gereserveerd (RFC 5737), 10.0.0.x is een intern bereik. De poorten 22, 80, 443 en 3389 zijn de gangbare nummers (IANA).
- Bronnen voor de docent: RFC 8446 (TLS 1.3, 2018) en NIST SP 800-77 Rev. 1 (Guide to IPsec VPNs, 2020) (bron: https://csrc.nist.gov/pubs/sp/800/77/r1/final, geraadpleegd 2026-12-08). De leerlingtekst blijft op hoofdlijnen.

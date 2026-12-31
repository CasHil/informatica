# Lesplan N1.4: Kwetsbare mensen: phishing en andere trucs

Honderd medewerkers krijgen een nepmail, en elk van hen klikt maar in één op de twintig gevallen. Hoe groot is de kans dat het ergens misgaat? Bijna zeker, en dat verwacht niemand. De klas ziet het gebeuren bij een klein en een groot bedrijf. De leerlingen rekenen het na, onderscheiden drie soorten menselijke fouten en kiezen per soort iets wat echt helpt.

| | |
| --- | --- |
| **Code** | N1.4 |
| **Domein** | N Security (keuzethema), subdomein N1 Risicoanalyse |
| **Eindtermen** | N1 (risico's, bedreigingen en kwetsbaarheden analyseren, technisch en menselijk: hier de menselijke kant, met de kans), F4 (socio-technische maatregelen relateren aan menselijke factoren) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | N1.3 Kwetsbare software: hoe een aanvaller binnenkomt |
| **Volgende les** | N1.5 Een risicoanalyse maken |
| **Voorkennis** | uit F4.1: de hefboom haast en stop, controleer, meld, en dat schaamte meldingen tegenhoudt; uit F4.2: het vierogenprincipe, minste rechten en dat de veilige weg de makkelijkste moet zijn; uit E2.1: vertrouwelijkheid; uit N1.1: kwetsbaarheid (een zwakke plek in het systeem, ook een mens, zie plek 1 en 9 van de fietsenstalling en de kantine-app) en aanvaller; uit N1.3: een programma dat zijn invoer vertrouwt en injectie (alleen in één zin als overgang); machtsverheffen met `**` en een functie met `return` (D1.4, D1.11) |

N1.3 eindigde met de vraag "wat als de zwakke plek een mens is?"; dat is deze les. F4.1 leerde misleiding herkennen en F4.2 leerde dat de veilige weg de makkelijkste moet zijn. Nieuw zijn drie dingen: de kans dat in een groep minstens één persoon een misser maakt, drie soorten menselijke fouten (misleiding, vergissing, omweg) en een maatregel die bij de oorzaak past. N1.5 voegt het gevolg toe en maakt er een risico van; die les begint met dezelfde som als exit-vraag 1.

**Alleen defensief.** De bakkerij, de namen en de berichten bestaan niet echt. Leerlingen rekenen kansen uit, delen fouten in en kiezen maatregelen; ze schrijven nergens zelf een misleidend bericht. Zegt een leerling "dan stuur ik zo'n bericht naar een klasgenoot", zeg dan dat dat niet de opdracht is en dat zo'n bericht iemand echt schade kan doen.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. de kans dat minstens één van n mensen een misser maakt **berekenen** met 1 − (1 − p)^n (toepassen). Je ziet het bij moment 2, exit-vraag 1 en werkblad opdracht 1.
2. een menselijke fout **indelen** als misleiding, vergissing of omweg en de oorzaak noemen (begrijpen). Je ziet het bij moment 3, exit-vraag 2 en werkblad opdracht 2.
3. bij elke soort een maatregel **kiezen** die bij de oorzaak past, en zeggen welke maatregel niet past (toepassen). Je ziet het bij moment 4 en 5 en exit-vraag 2 en 3.

De doelen komen pas op slide 6: de klas ziet eerst zelf dat het grote bedrijf elke keer misgaat, voordat de som en de naam komen.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Moment 1, een mondelinge vraag over `**` | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 5 | Kans bij 100 mensen laten gokken, de campagne op slide 4 | Gokt, voorspelt per klik of het misgaat |
| 0:10 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:11 | Uitleg: de kans | 7 tot 10 | De kansbalk, de som in Python, moment 2, training | Voorspelt per klik, rekent mee |
| 0:19 | Uitleg: drie soorten | 11 en 12 | Drie soorten fouten en oorzaken, moment 3 | Koppelt voorbeelden aan soorten |
| 0:23 | Voordoen | 13 en 14 | Denkt hardop bij Daan en de klantenlijst, moment 4 | Voorspelt de soort, zegt de vraag voor |
| 0:29 | Begeleide inoefening | 15 | Ik doe, wij doen, jij doet, moment 5 | Werkblad opdracht 2a en 2b, wisbordje |
| 0:33 | Zelfstandig werken | 16 | Loopt rond, begint bij wie twijfelde | Werkblad, eigen route |
| 0:45 | Afsluiting | 17 en 18 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is 5 minuten: slide 7 en 8 samen, en het voordoen op slide 13. In beide voorspelt de klas bij elke klik.

> **Loopt de les uit?** Maak van slide 10 een mondelinge opmerking bij slide 7: "En als iedereen veel beter oplet? Probeer 1 op 100." Kort het zelfstandig werken in tot 9 minuten: havo doet 1a, 1b, 2c en 2d, vwo 1c, 1d en 3a. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Moment 1: een bericht geeft haast. Wat is stap 1? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B, stoppen en niets aanklikken (F4.1: stop, controleer, meld).
- A: de leerling geeft toe aan de druk, en precies dat wil het bericht.
- C: de leerling stuurt het door zonder te controleren.
- D: de leerling stopt wel, maar meldt niet, dus de volgende ontvanger krijgt hetzelfde.

Daarna mondeling: "Wat geeft `2 ** 3` in Python?" Acht; wie 6 zegt, verwart `**` met `*`, dus schrijf ze naast elkaar op het bord. Overgang: "Vorige les las een programma zijn invoer als opdracht. Een mens kan dat ook." Zat vraag 2 van het N1.3-exit-ticket onder 80%, zeg dan nog één zin: injectie is gegevens die als opdracht gelezen worden.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Bij een groot bedrijf gaat een bericht elke keer mis, ook als iedereen meestal goed oplet | Som, naam |
| 1 | 7 tot 10 | De kans op minstens één misser is 1 − (1 − p)^n; training verlaagt p, maar niet tot nul | Waarom vermenigvuldigen mag (vwo, opdracht 4c) |
| 2 | 11 en 12 | Drie soorten menselijke fouten, elk met een eigen oorzaak | Binnenstaanders, psychologie |
| 3 | 13 en 14 | De maatregel moet de fout opvangen in het ontwerp, niet alleen om opletten vragen | Welke techniek (N2), risico (N1.5) |

**Slide 3, 2 minuten.** "Elke medewerker let 19 van de 20 keer goed op. Het nepbericht gaat naar 100 medewerkers. Hoe groot is de kans dat het bij minstens één lukt?" Tel de gokken op het bord; bijna iedereen kiest 5% of 25%. Zeg nog niet wat goed is, en zeg tot slide 5 niets over kans of formule.

**Slide 4, 4 minuten.** Links een bakkerij met 10 mensen, rechts een keten met 100; elke klik is een nieuw nepbericht naar allebei, en blauwe stippen klikten. Vraag voor elke klik: "Gaat het deze keer mis, links? En rechts?" De klas steekt een duim omhoog of omlaag; na acht klikken is het links 3 van de 8 keer misgegaan en rechts 8 van de 8.

**Slide 5, 1 minuut.** "Eén misser is genoeg." Een leerling zegt het in eigen woorden. Vraag: "Welke persoon is hier dom?" Niemand: ze klikken maar 1 op de 20 keer.

**Slide 7, 3 minuten.** De klas voorspelt bij elke klik de blauwe balk en let op hoe snel die groeit. Een leerling legt uit waarom 2 mensen niet precies 10% geven.

**Slide 8, 2 minuten.** Zet de balken naast de som: de kans dat niemand klikt is 0,95 keer zichzelf, zo vaak als er mensen zijn, en "minstens één" is één min dat. Doe rij 1 voor: "`0.95 ** 10` is 0,5987, dus één min dat is 0,4013: dezelfde 40% als op de balk." Haakt iemand af, doe het dan nog eens met 2 mensen: `0.95 ** 2` is 0,9025, dus 0,0975.

**Slide 10, 2 minuten.** De tegenwerping: training verlaagt de kans per persoon, maar niet tot nul. Laat voorspellen: ook 1 op 1000 geeft bij 100 mensen nog 9,5% per bericht.

**Slide 11, 3 minuten.** De drie soorten: eerst de namen, dan een klik voor de voorbeelden en een klik voor de oorzaken. De klas bedenkt vóór de eerste klik zelf een voorbeeld per soort.

## Voordoen (hardop denken)

**Slide 13, 5 minuten.** Daan mailt de klantenlijst naar de verkeerde ontvanger. Laat eerst voorspellen welke soort dit is, en klik dan per denkstap: eerst de soort, dan de oorzaak, dan de maatregel. Vanaf klik 3 zegt de klas de vraag voor de volgende klik.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Eerst: wat is geraakt? Een klantenlijst bij de verkeerde persoon. Dat is vertrouwelijkheid." |
| 2 | "Welke soort? Misleidde iemand Daan? Nee. Deed hij het met opzet om tijd te winnen? Nee, hij wilde het goed doen. Dus een vergissing." |
| 3 | "Waarom ging het mis? Het is vrijdag 16:55, en het mailprogramma vult een adres aan dat bijna lijkt op het goede. Dat is een oorzaak in het systeem, niet in Daan." |
| 4 | "Welke maatregel vangt de fout op? Een waarschuwing bij een extern adres, de mail een paar minuten vasthouden, of een tweede paar ogen bij bijlagen met klantgegevens: het vierogenprincipe uit F4.2." |
| 5 | "Welke past niet? 'Let beter op.' Denk aan de 100 mensen: ook bij één fout op de duizend mails blijft er bij genoeg mails een fout over." |

## Begeleide inoefening en controle van begrip

Bij elk moment antwoordt iedereen tegelijk op het wisbordje, en je gaat pas verder bij ongeveer 80% goed. Lukt dat niet, doe dan wat in de laatste kolom staat en geef een extra opgave van hetzelfde soort.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 2 | Een bericht geeft haast. Wat is stap 1? | B (stoppen en niets aanklikken) | voorkennis | Stop, controleer, meld uit F4.1 hardop herhalen |
| 2 | 9 | 10 mensen, elk 10% kans: minstens één? | C (65%) | 1 | De som op het bord, rij voor rij, met 0,9 |
| 2b | 9 | Elke persoon heeft 5% kans. Is 5% de kans op minstens één misser in een groep van 20? (ja of nee) | Nee | 1 | Zeg: 5% geldt voor één persoon; reken de groep met de som van slide 8 |
| 3 | 12 | Sam geeft zijn wachtwoord aan Yara: welke soort? | A (omweg) | 2 | Slide 11, klik 2: de drie oorzaken hardop lezen |
| 3b | 12 | Sam deelt zijn wachtwoord met opzet om tijd te winnen. Is dat een vergissing? (ja of nee) | Nee, een omweg | 2 | Vraag: "Wilde Sam het goed doen, of wist hij dat het niet mocht?" |
| 4 | 14 | De mail gaat naar de verkeerde: welke maatregel? | D (waarschuwing bij een extern adres) | 3 | Terug naar slide 13, klik 5, met de som van slide 10 erbij |
| 5 | 15 | Wachtwoord op een geeltje: welke maatregel? | C (inloggen sneller maken) | 3 | Opdracht 2b samen, met de vraag "Waarom doet Sam dit?" |

Wat de foute antwoorden zeggen:

- Moment 2, A: de kans groeit niet met de groep. B: het antwoord op de omgekeerde vraag (niemand klikt, 35%). D: wel gezien dat het groot is, maar niet gerekend.
- Moment 2b, ja: de leerling neemt de kans van één persoon voor de kans van de groep.
- Moment 3, B: de leerling zoekt een aanvaller, maar niemand misleidt Sam. C: per ongeluk, terwijl Sam het met opzet deed om tijd te winnen.
- Moment 3b, ja: de leerling noemt elke fout een vergissing, ook als iemand het weet en toch doet.
- Moment 4, A: vertrouwen op opletten, wat de som weerlegt. B: verbieden wat nodig is, dan zoeken mensen een omweg. C: een schuldige zoeken, dan melden mensen geen fouten meer (F4.1).
- Moment 5, A of B: vertrouwen op een regel of opletten. D: het symptoom opruimen; morgen hangt het er weer.

**Slide 15, 4 minuten: werkblad opdracht 2.**

- Ik doe, 1 minuut: geval 2a, het telefoontje van "de leverancier". "Soort: misleiding. Oorzaak: haast en autoriteit. Maatregel: terugbellen via het nummer uit het contract, en een nieuw rekeningnummer pas na akkoord van een tweede persoon."
- Wij doen, 1 minuut: geval 2b, Sam en het wachtwoord; de klas zegt soort, oorzaak en maatregel.
- Jij doet, 2 minuten: moment 5, een variant van 2b waarin je alleen de maatregel kiest.

## Zelfstandig werken

**Slide 16, 12 minuten.** Begin pas als moment 4 en 5 goed gingen; anders eerst opdracht 2b klassikaal en 9 minuten zelfstandig werken. In de les is geen computer nodig, wel een rekenmachine. De slide toont de instructie:

- Wat: havo opdracht 1 en 2c tot en met 2e, vwo opdracht 1c, 1d, 3a tot en met 3c, 4a en 4b. Vond je opdracht 2 lastig, begin dan met 2a.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp.
- Hoe lang: 12 minuten, met de timer op de slide.
- Hulp: eerst een hint onder aan het werkblad, dan de buur, dan jij.
- Klaar: opdracht 3d en 3e. Zonder computer maakt de leerling 5a tot en met 5c met de rekenmachine.

| Opdracht | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- |
| 1a en 1b | Kansen berekenen met de rekenmachine | in de les | overslaan | 4 |
| 1c en 1d | 600 mensen, 1% per persoon: kans en betekenis | in de les | in de les | 2 |
| 2c tot en met 2e | Drie gevallen: soort, oorzaak, maatregelen | in de les | huiswerk | 5 |
| 3a tot en met 3c | Een dag in de bakkerij | 3a huiswerk | in de les | 5 |
| 3d en 3e (extra) | Waarom Sam niets zegt | extra | extra | 3 |
| 4a en 4b (vwo) | Vanaf hoeveel mensen 50% en 90%? | niet | in de les | 4 |
| 4c en 4d (vwo) | Waarom het model niet klopt | niet | huiswerk | 3 |
| 5 | De kans in Python | huiswerk | huiswerk | 15 |

De minuten in de les zijn inclusief 1 minuut om te beginnen. Huiswerk is voor havo ongeveer 18 minuten en voor vwo ongeveer 23; wie opdracht 5 niet af krijgt, doet a tot en met c. Wie bij moment 4 of 5 fout zat, werkt de eerste minuten met jou aan opdracht 2b.

Geef feedback op de aanpak: bij opdracht 1 en 2 "Wat is je volgende stap?", bij 3 en 4 "Hoe controleer je dat?". Vwo-leerlingen die bij 4a vastlopen, beginnen bij de balken van slide 7: 14 en 45 liggen daartussen.

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Vier vragen op een briefje met naam, inleveren bij de deur:

1. Hoe groot is de kans dat minstens één van 30 mensen klikt, elk met 2%? De rekenmachine mag. (doel 1, goed: 45%)
2. Thuis inloggen lukt niet. Een medewerker mailt zijn werk naar zijn privéadres, al mag dat niet. Welke soort, en welke maatregel? (doel 2 en 3, goed: omweg; veilig thuiswerken makkelijker maken)
3. Waarom helpt "let beter op" niet tegen vergissingen? (doel 3, goed: bij veel mensen of mails is er altijd een misser, dus het systeem moet de fout opvangen)
4. Wat snap je nog niet helemaal?

Noteer na de les per vraag het percentage goed. Typische fouten bij vraag 1 zijn 2%, 60% en 55%, bij vraag 2 misleiding of vergissing. Is vraag 1 onder 80%, open N1.5 dan met één kansvoorbeeld; is vraag 2 of 3 onder 80%, begin dan met een wisbordvraag over de drie soorten.

**Slide 18, 1 minuut.** Vooruitblik: dit was één deel van een risico, de kans. In N1.5 komt het gevolg erbij en leer je risico's rangschikken.

## Differentiatie havo/vwo

- **Havo:** opdracht 1 en 2 in de les, thuis 3a en opdracht 5. De formule gebruiken met een rekenmachine, de drie soorten indelen en een maatregel kiezen.
- **Vwo:** opdracht 1c, 1d, 3 en 4a en 4b in de les, thuis 2c tot en met 2e, 4c, 4d en opdracht 5. In 4c en 4d lezen ze het model kritisch: gelijke kans en onafhankelijkheid zijn aannames die de echte kans groter of kleiner kunnen maken.
- **Sneller klaar:** opdracht 3d en 3e, of alvast opdracht 5.
- **Meer steun nodig:** opdracht 2a en 2b nog eens, met de vragen "Wist de persoon dat het niet mocht?" en "Wie zette hem onder druk?".

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| De kans bij een groep | kans op minstens één misser | De kans dat in een groep van n mensen minstens één een misser maakt | 40% bij 10 mensen met 5% per persoon | De 5% van één persoon |
| Vergissing | vergissing | Je wilt het goed doen en het gaat per ongeluk mis | Noor typt 5000 in plaats van 500 | Sam die zijn wachtwoord met opzet deelt |
| Omweg | omweg | Je kent de regel en kiest een makkelijker weg, omdat de veilige weg te lastig is | Een klantenlijst op een usb-stick omdat inloggen op afstand niet werkt | Een telefoontje dat je onder druk zet |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De kans dat in een groep minstens één persoon een misser maakt, is makkelijk verkeerd in te schatten (bijvoorbeeld 10 keer de kans bij één) | 100% of 50% bij moment 2 | Bij elke klik van de balk eerst laten gokken (slide 7) | Bij twee mensen is het 9,8% in plaats van 10% | [Kaplar e.a. (2021)](https://doi.org/10.1186/s40594-021-00279-y), taak 5 (R/W balls) en bespreking van de resultaten |
| Onveilig gedrag komt doordat mensen dom of onvoorzichtig zijn | "Dat zou mij niet gebeuren" | Op slide 5 vragen wie er dom is | De kans hoort bij de situatie (haast, vermoeidheid), niet bij domheid | [Adams en Sasse (1999)](https://tlseminar.github.io/docs/usersnotenemy.pdf), blz. 42 |
| Strengere regels lossen een omweg op | B bij moment 4, opdracht 2d | Bij elke omweg eerst vragen waarom iemand het doet | Maak de veilige weg makkelijker | [Adams en Sasse (1999)](https://tlseminar.github.io/docs/usersnotenemy.pdf), blz. 43 en 45 |
| Wie fouten bestraft, krijgt minder fouten | C bij moment 4 | Over de oorzaak praten, niet over schuld | Mensen melden dan geen fouten meer (F4.1) | [Adams en Sasse (1999)](https://tlseminar.github.io/docs/usersnotenemy.pdf), blz. 45 |
| Een goede medewerker trapt er niet in | 5% of 25% bij slide 3 | Eerst laten gokken, dan pas de som | Slide 4: acht keer dezelfde 5%, en het grote bedrijf gaat elke keer mis | [Jindeel (2019)](https://hdl.handle.net/11299/206168), §5.4.9; [Geraci (2021)](https://hdl.handle.net/11299/219389), §4.1.4 |

## Materiaal

- De [dia's](slides.md). Slide 4, 7, 11 en 13 gaan per klik, ook terug.
- Het [werkblad](werkblad.md), één per leerling. Deel het pas uit bij slide 15: het kader met de formule verklapt anders de ontdekking. De hints staan achteraan.
- Wisbordjes, stiften, briefjes voor het exit-ticket en rekenmachines; de telefoon blijft dicht.
- Een computer met Python, thuis, voor opdracht 5.
- De klikken op slide 4 zijn vooraf getrokken met kans 5% en staan vast. De kansen per persoon (5%, 1%, 0,1%) zijn rekenvoorbeelden, geen metingen; cijfers over hoeveel inbraken door mensen komen, verschillen per bron en staan daarom niet in de les.

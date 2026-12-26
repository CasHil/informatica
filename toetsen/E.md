# Toetsvragen E: Architectuur

## E1.1-1 (T1, havo en vwo)

Zet elk onderdeel van een spelcomputer in de goede laag: fysiek, logisch of toepassing.

1. De controller.
2. Het besturingssysteem.
3. Een racespel.
4. De chip met het werkgeheugen.

### Antwoord

- (1) Drie goed.
- (1) Alle vier goed: 1 fysiek, 2 logisch, 3 toepassing, 4 fysiek.

## E1.1-2 (T2, havo en vwo)

Een fabrikant van printers brengt een nieuw stuurprogramma uit. Daardoor kan elk programma op je laptop ook dubbelzijdig afdrukken. Welke laag verandert? Leg uit waarom de andere twee lagen niet hoeven te veranderen.

### Antwoord

- (1) De logische laag: het stuurprogramma stuurt het apparaat aan.
- (1) De printer zelf blijft hetzelfde. Dat is de fysieke laag.
- (1) De programma's vragen alleen aan de laag eronder om af te drukken. Hoe dat gebeurt, hoeven ze niet te weten.

## E1.1-3 (R, havo en vwo)

Wat hoort er in de logische laag van een computer?

- A. De programma's waar de gebruiker mee werkt.
- B. De software die de onderdelen aanstuurt.
- C. De onderdelen die je kunt aanraken.

### Antwoord

- (1) B

## E1.2-1 (T1, havo en vwo)

Een processor heeft twee vakjes, A en B. In het geheugen staat op adres 5 het getal 4 en op adres 6 het getal 10. Schrijf na elke regel op wat er in A en B staat. Wat staat er aan het eind op adres 5?

1. `LEES 6 naar A`
2. `LEES 5 naar B`
3. `A = A + B`
4. `SCHRIJF A naar 5`

### Antwoord

- (1) Na regel 2: A is 10 en B is 4.
- (1) Na regel 3: A is 14 en B blijft 4.
- (1) Op adres 5 staat 14.

## E1.2-2 (T2, havo en vwo)

Een spel slaat je voortgang alleen op als je een kampvuur bereikt. Je hebt na het laatste kampvuur nog drie munten gepakt. Dan is de accu leeg. Wat ben je kwijt en wat niet? Leg uit met de namen van de onderdelen.

### Antwoord

- (1) De drie munten ben je kwijt. Alles tot en met het kampvuur is er nog.
- (1) De munten stonden alleen in het werkgeheugen, en dat is leeg zonder stroom.
- (1) Bij het kampvuur ging de voortgang naar de opslag, en die bewaart gegevens zonder stroom.

## E1.2-3 (R, havo en vwo)

Wat is het verschil tussen een adres en de inhoud van een geheugenvakje?

### Antwoord

- (1) Het adres is het nummer van het vakje.
- (1) De inhoud is het getal dat in het vakje staat.

## E1.2-4 (I, havo en vwo)

Een advertentie zegt: "Met onze schijf van 2 terabyte kun je dertig programma's tegelijk open hebben." Beoordeel dat.

### Antwoord

- (1) De schijf is opslag. Daar blijven programma's bewaard, ook als ze niet open zijn.
- (1) Hoeveel programma's vlot tegelijk open kunnen zijn, hangt af van het werkgeheugen. Een programma dat draait, staat daar.

## E1.3-1 (R, havo en vwo)

Een processor herhaalt bij elke opdracht drie stappen. Noem ze in de goede volgorde. Waar houdt de teller het nummer van bij?

### Antwoord

- (1) Ophalen, decoderen en uitvoeren.
- (1) De teller houdt het nummer bij van de cel met de volgende opdracht.

## E1.3-2 (T1, havo en vwo)

Een machine rekent in A. `LAAD n` zet de inhoud van cel n in A. `TEL n` telt de inhoud van cel n erbij op en `AFTREK n` trekt die ervan af. `BEWAAR n` zet A in cel n.

| cel | inhoud |
| --- | --- |
| 0 | `LAAD 7` |
| 1 | `TEL 7` |
| 2 | `AFTREK 8` |
| 3 | `BEWAAR 9` |
| 4 | `STOP` |
| 7 | 6 |
| 8 | 5 |
| 9 | 0 |

De teller begint op 0. Schrijf A op na de cellen 0, 1 en 2. Wat staat er aan het eind in cel 9?

### Antwoord

- (1) Na cel 0 is A 6 en na cel 1 is A 12.
- (1) Na cel 2 is A 7, en dat komt in cel 9.

**Veelgemaakte fout.** De getallen 7 en 8 zelf optellen en aftrekken. Dat zijn nummers van cellen.

## E1.3-3 (T2, havo en vwo)

Een machine rekent in A. `LAAD n` zet de inhoud van cel n in A, `TEL n` telt de inhoud van cel n op bij A en `SPRING n` zet de teller op n.

| cel | inhoud |
| --- | --- |
| 0 | `LAAD 6` |
| 1 | `TEL 7` |
| 2 | `SPRING 1` |
| 3 | `STOP` |
| 6 | 10 |
| 7 | 2 |

De teller begint op 0. Uit welke cellen komen de eerste zes opdrachten? Wat staat er dan in A? Komt de machine ooit bij `STOP`?

### Antwoord

- (1) Uit de cellen 0, 1, 2, 1, 2, 1.
- (1) A is 16: 10 en drie keer 2 erbij.
- (1) Nee. De sprong gaat steeds terug naar cel 1, dus cel 3 komt nooit aan de beurt.

## E1.3-4 (I, vwo)

In een geheugen staan opdrachten en getallen door elkaar. Iemand vergeet `STOP` na de laatste opdracht. In de cel erna staat het getal 7. Leg uit wat de machine doet en waarom zij niet merkt dat het fout gaat.

### Antwoord

- (1) De teller gaat gewoon één verder, dus de machine haalt de 7 op alsof het een opdracht is.
- (1) Opdrachten en getallen staan in hetzelfde geheugen. De machine kijkt niet naar de bedoeling, alleen naar de cel die de teller aanwijst.

## E1.4-1 (R, havo en vwo)

Noem de vier taken van het besturingssysteem.

### Antwoord

- (1) Twee goed.
- (1) Alle vier goed: de processor verdelen, het geheugen verdelen, bestanden beheren en apparaten aansturen.

## E1.4-2 (T1, havo en vwo)

Een laptop heeft één processor met één kern. Je belt met beeld en tegelijk maakt een ander programma een back-up. Leg uit hoe het kan dat allebei doorlopen.

### Antwoord

- (1) Het besturingssysteem geeft de programma's om de beurt de processor.
- (1) De beurten zijn zo kort en wisselen zo snel dat het tegelijk lijkt.

## E1.4-3 (T2, havo en vwo)

Een spel wil trillen als je botst. De maker van het spel weet niet welke trilmotor er in jouw telefoon zit. Leg uit hoe het trillen toch werkt, met de drie lagen in de goede volgorde.

### Antwoord

- (1) Het spel zit in de toepassingslaag en vraagt alleen: trillen.
- (1) Het besturingssysteem, in de logische laag, weet hoe deze motor werkt en stuurt hem aan.
- (1) De motor, in de fysieke laag, trilt.

## E1.5-1 (T1, havo en vwo)

Amir heeft een programma dat vertaald is naar machinecode voor de processor in een laptop. Op een tablet met een ander soort processor werkt het niet. Leg uit waarom niet. Wat is er nodig om het op de tablet te laten werken?

### Antwoord

- (1) Machinecode hoort bij één soort processor. De tablet kent deze instructies niet.
- (1) De broncode moet opnieuw vertaald worden, voor de processor van de tablet.

## E1.5-2 (I, havo en vwo)

Een onderzoeker probeert elke paar minuten een kleine verandering in een programma uit. Een bedrijf verkoopt een programma dat op duizenden dezelfde computers zo snel mogelijk moet rekenen. Kies voor allebei een interpreter of een compiler en geef een reden.

### Antwoord

- (1) De onderzoeker: een interpreter. Na elke verandering kan het programma meteen draaien, zonder eerst alles te vertalen.
- (1) Het bedrijf: een compiler. Er wordt één keer vooraf vertaald, dus tijdens het draaien kost dat geen tijd meer.

## E1.5-3 (R, havo en vwo)

Python vertaalt een programma eerst naar een tussenvorm. Hoe heet die, en wat voert die daarna uit?

### Antwoord

- (1) Bytecode.
- (1) Een interpreter voert de bytecode uit.

## E1.6-1 (T1, havo en vwo)

Een foto is in 6 pakketjes geknipt. Ze komen aan in de volgorde 2, 1, 3, 6, 5. Beschrijf wat de ontvanger doet.

### Antwoord

- (1) De ontvanger legt de pakketjes op volgorde van hun nummer.
- (1) Pakketje 4 ontbreekt. De ontvanger vraagt alleen dat opnieuw, en plakt daarna alles aan elkaar.

## E1.6-2 (T1, havo en vwo)

Welke netwerklaag is aan zet? Kies uit toepassing, transport, internet en verbinding.

1. Een bericht wordt in genummerde stukjes geknipt.
2. Een pakketje gaat over wifi naar de router in de gang.
3. Een pakketje krijgt het adres van de ontvanger.

### Antwoord

- (1) Twee goed.
- (1) Alle drie goed: 1 transport, 2 verbinding, 3 internet.

## E1.6-3 (I, havo en vwo)

Een klasgenoot zegt: "Versturen in pakketjes is omslachtig. Stuur een film gewoon in één stuk." Geef twee redenen waarom pakketjes handiger zijn.

### Antwoord

- (1) Als er iets verloren gaat, hoeft alleen dat ene pakketje opnieuw, niet de hele film.
- (1) Pakketjes van verschillende mensen kunnen om en om over dezelfde kabel. Eén film houdt dan niet alles bezet. Ook goed: pakketjes kunnen een andere route nemen als er een kapot is.

## E1.7-1 (T1, havo en vwo)

Welke van deze kunnen een IPv4-adres zijn? Leg bij elk uit waarom wel of niet.

1. `10.0.0.256`
2. `198.51.100.7`
3. `192.168.1`

### Antwoord

- (1) Alleen 2: vier getallen van 0 tot en met 255.
- (1) 1 niet, want 256 is te groot. 3 niet, want het zijn maar drie getallen.

## E1.7-2 (T2, havo en vwo)

Een pakketje met bestemming `203.0.113.9` komt aan bij router R1.

| router | bestemming begint met | stuur door naar |
| --- | --- | --- |
| R1 | 203.0 | R2 |
| R1 | iets anders | R4 |
| R2 | 203.0.113 | R3 |
| R2 | iets anders | R4 |
| R3 | 203.0.113 | de ontvanger |

Langs welke routers gaat het? De verbinding tussen R1 en R2 gaat kapot. Bij welke router moet iemand de tabel aanpassen?

### Antwoord

- (1) R1, R2 en R3.
- (1) Bij R1, want die stuurt het pakketje naar R2.
- (1) Elke router kent alleen de volgende stap. De regel `203.0` in R1 moet dus naar een andere router wijzen, en die moet verder kunnen, bijvoorbeeld R4.

## E1.7-3 (I, havo en vwo)

Een site is niet te bereiken als je de naam typt. Typ je het IP-adres van de server, dan komt de site wel. Wat werkt er niet? Leg uit hoe je dat weet.

### Antwoord

- (1) DNS werkt niet, of de naam staat niet goed in de tabel. Het omzetten van de naam in een adres lukt niet.
- (1) Met het adres lukt het wel, dus de server en de route ernaartoe werken.

## E1.8-1 (T1, havo en vwo)

Splits `https://winkel.example.org/fietsen/rood.html` in schema, host en pad. Welk deel zoekt DNS op?

### Antwoord

- (1) Het schema is `https`, de host is `winkel.example.org` en het pad is `/fietsen/rood.html`.
- (1) De host.

## E1.8-2 (T2, havo en vwo)

Een pagina bestaat uit HTML, één bestand met opmaak en vier plaatjes, allemaal in eigen bestanden. Hoeveel verzoeken zijn er nodig? Waarom vraagt de browser niet alles tegelijk op? Eén plaatje komt terug met statuscode 404. Wat zie je dan?

### Antwoord

- (1) 6 verzoeken.
- (1) De browser weet pas welke bestanden nodig zijn als die de HTML gelezen heeft.
- (1) De pagina komt wel, maar op de plek van dat ene plaatje ontbreekt het. De server heeft het bestand niet gevonden.

## E1.8-3 (I, havo en vwo)

Een server antwoordt met `HTTP/1.1 404 Not Found`. Iemand zegt: "De server is kapot." Beoordeel dat.

### Antwoord

- (1) Niet waar: de server heeft geantwoord, dus die werkt.
- (1) 404 betekent dat het pad niet bestaat. De fout zit in het pad dat gevraagd is, of de pagina is weg.

## E1.9-1 (T1, havo en vwo)

In welke laag zit de storing? Kies uit fysiek, logisch en toepassing.

1. Alleen de agenda-app loopt steeds vast.
2. Sinds een update van het besturingssysteem maakt geen enkele app meer geluid.
3. De kabel van de oplader is gebroken.

### Antwoord

- (1) Twee goed.
- (1) Alle drie goed: 1 toepassing, 2 logisch, 3 fysiek.

## E1.9-2 (T2, havo en vwo)

In een app van een sportclub tik je op "Aanmelden voor training". Beschrijf de reis van die tik door de lagen, tot en met het programma op de server.

### Antwoord

- (1) Op de telefoon gaat de tik van het scherm via het besturingssysteem omhoog naar de app.
- (1) De app stuurt een verzoek omlaag: via het besturingssysteem naar de antenne, en dan over het netwerk.
- (1) Op de server gaat het verzoek van de netwerkkaart via het besturingssysteem omhoog naar het programma van de club.

## E1.9-3 (I, havo en vwo)

Een bezorgapp doet het bij niemand meer. Andere apps op dezelfde telefoons werken gewoon, ook als ze internet gebruiken. Waar zit de storing waarschijnlijk: op de telefoons, in het netwerk of op de server? Leg uit hoe je de andere twee uitsluit.

### Antwoord

- (1) Op de server, want alle gebruikers hebben er last van.
- (1) De telefoons niet: andere apps werken. Het netwerk niet: andere apps gebruiken datzelfde internet.

## E2.1-1 (T1, havo en vwo)

Welke eigenschap is in gevaar: vertrouwelijkheid, integriteit of beschikbaarheid?

1. Iemand verandert het rekeningnummer op een factuur.
2. De site van een ziekenhuis ligt plat door een aanval.
3. Een lijst met adressen van klanten staat open op internet.

### Antwoord

- (1) Twee goed.
- (1) Alle drie goed: 1 integriteit, 2 beschikbaarheid, 3 vertrouwelijkheid.

## E2.1-2 (T2, havo en vwo)

Uit een onbewaakte auto wordt een laptop gestolen. Er staat een lijst op met medische gegevens, zonder versleuteling en zonder kopie ergens anders. Welke twee eigenschappen zijn geraakt? In welke laag zit de zwakke plek?

### Antwoord

- (1) Vertrouwelijkheid: de dief kan de lijst lezen.
- (1) Beschikbaarheid: de eigenaar kan er zelf niet meer bij.
- (1) De fysieke laag, want iemand kon het apparaat zelf meenemen.

## E2.1-3 (R, havo en vwo)

Wat betekent integriteit van gegevens?

- A. Alleen wie het mag, kan de gegevens zien.
- B. Je kunt bij de gegevens als het nodig is.
- C. De gegevens kloppen en zijn niet stiekem veranderd.

### Antwoord

- (1) C

## E2.2-1 (T1, havo en vwo)

Een Caesar-sleutel schuift elke letter een aantal plekken op in het alfabet. Versleutel `MAAN` met sleutel 4. Ontsleutel `ERRP` met sleutel 3.

### Antwoord

- (1) `QEER`
- (1) `BOOM`

## E2.2-2 (T2, havo en vwo)

Een journalist wil dat vreemden een geheime tip kunnen sturen. Op de site van de krant zet de journalist een sleutel. Welke sleutel is dat: de publieke of de private? Wat doet een tipgever ermee? Waarom is het niet erg dat een aanvaller de sleutel ook ziet?

### Antwoord

- (1) De publieke sleutel.
- (1) De tipgever versleutelt de tip met die sleutel en stuurt het resultaat op.
- (1) Met de publieke sleutel kun je alleen op slot doen. Openen kan alleen met de private sleutel, en die blijft bij de journalist.

## E2.2-3 (I, havo en vwo)

Je krijgt een bericht met een link naar `https://jouw-bank-inloggen.example.net`. Een vriend zegt: "Er staat een slotje bij, dus je kunt daar veilig inloggen." Beoordeel dat.

### Antwoord

- (1) Het slotje betekent alleen dat de verbinding versleuteld is: iemand onderweg kan niet meelezen.
- (1) Het zegt niet of de site eerlijk is. Ook een oplichter kan HTTPS gebruiken, en die krijgt dan je wachtwoord.

## E2.2-4 (I, vwo)

Een bedrijf zegt: "Onze versleuteling is veilig, want niemand weet hoe die werkt." Beoordeel dat en gebruik de Caesar-sleutel als voorbeeld.

### Antwoord

- (1) Een methode blijft niet lang geheim. Veiligheid moet daarom komen van de sleutel.
- (1) Er moeten zoveel mogelijke sleutels zijn dat proberen niet lukt.
- (1) Caesar heeft er maar 25. Wie de methode raadt, probeert ze zo allemaal.

## E2.3-1 (T1, havo en vwo)

Een site bewaart van elk account een zout en een hash. Leg uit hoe de site controleert of jij het goede wachtwoord intikt.

### Antwoord

- (1) De site maakt van het ingetikte wachtwoord met het bewaarde zout opnieuw een hash.
- (1) Is die gelijk aan de bewaarde hash, dan klopt het wachtwoord.

## E2.3-2 (T2, havo en vwo)

Een computer probeert 10 miljard wachtwoorden per seconde. Een willekeurig wachtwoord heeft 6 kleine letters: dat zijn ongeveer 309 miljoen mogelijkheden. Hoe lang duurt het om ze allemaal te proberen? Er komen 2 kleine letters bij. Hoeveel keer zo lang duurt het dan? Leg uit waarom.

### Antwoord

- (1) 309 miljoen gedeeld door 10 miljard is ongeveer 0,03 seconde.
- (1) Voor elke letter erbij zijn er 26 keer zoveel mogelijkheden.
- (1) Met 2 letters erbij duurt het 26 × 26 = 676 keer zo lang, ongeveer 21 seconden.

## E2.3-3 (T1, havo en vwo)

Noem bij elk geval een technische maatregel. Kies uit back-up, updates en een tweede stap bij het inloggen.

1. Een wachtwoord is uitgelekt en iemand probeert ermee in te loggen.
2. De schijf van een server gaat kapot.
3. Er zit een bekende fout in een programma.

### Antwoord

- (1) Twee goed.
- (1) Alle drie goed: 1 een tweede stap, 2 een back-up, 3 updates.

## E2.3-4 (I, havo en vwo)

Een bedrijf maakt elke nacht een back-up en zegt: "Als iemand onze klantgegevens steelt, zetten we de back-up terug. Dan is er niets aan de hand." Beoordeel dat.

### Antwoord

- (1) Een back-up helpt als gegevens weg of kapot zijn. Dat gaat over beschikbaarheid en integriteit.
- (1) Bij diefstal is de vertrouwelijkheid geraakt. De dief heeft de gegevens nog steeds, ook na het terugzetten.

## E2.3-5 (R, havo en vwo)

Wat doet zout bij het bewaren van wachtwoorden?

### Antwoord

- (1) Het zorgt dat twee gelijke wachtwoorden een verschillende hash krijgen.

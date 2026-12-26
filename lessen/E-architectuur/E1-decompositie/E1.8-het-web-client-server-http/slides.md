---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "E1.8 Hoe een website op je scherm komt"
info: Informatica havo/vwo, domein E Architectuur, subdomein E1 Decompositie.
layout: cover
---

# Hoe een website op je scherm komt

Wat zegt je browser echt?

<!--
Les E1.8. Vorige les: adressen, namen en routes (E1.7). Volgende les: een app ontleden, alle lagen samen (E1.9).
Klaarleggen: werkblad E1.8 (één per leerling, met de afgedrukte uitwisselingen; uitdelen bij slide 16), een los briefje per tweetal, wisbordjes, briefjes voor het exit-ticket.
Liever live: een computer met Python of de ontwikkelaarstools van een browser (zie lesplan, Materiaal). Alles staat ook op papier in het werkblad.
-->

---
clicks: 1
---

# Sam typt www.example.nl. Wat gebeurt er eerst?

<Keuze :opties="['Het pakketje gaat naar de server', 'De naam wordt opgezocht bij DNS', 'De pagina verschijnt', 'Een router kiest de weg']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:04). Ophaalvraag uit E1.7. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: B. Eerst een adres, dan pas een pakketje. Wie A of D kiest, slaat de opzoekstap over: een router kan niets met een naam (rollenspel van vorige les).
Wie C kiest, ziet alleen het eindresultaat.
Tweede vraag mondeling, uit E1.6: "Een pakketje heeft een kop en een inhoud. Wat staat er in de kop?" (Aan en Van, en het stuknummer). Ik wacht minstens drie seconden en kies de leerling met een naamstokje.
Was bij vraag 3 van het exit-ticket van E1.7 minder dan 80% goed, dan vraag ik mondeling: "Welk deel van het adres leest een router?" (het begin).
Ik koppel door: "Het pakketje is er. Maar wat staat erin? Dat gaan we nu zien."
-->

---

# De server stuurde dit terug. Wat vroeg de browser?

```text
HTTP/1.1 200 OK
Content-Type: text/html
Content-Length: 1256

<!doctype html>
<html>
<head>
    <title>Example Domain</title>
...
```

Schrijf met je buur op een briefje wat de browser stuurde.

<!--
ONTDEKKEN (0:04 tot 0:12). Dit is (afgekort) wat example.com terugstuurt als je de site opent. Nog geen woorden als verzoek, client of statuscode.
Opdracht in tweetallen, 3 minuten: "Schrijf op een briefje het bericht dat de browser stuurde om dit terug te krijgen. Zo kort mogelijk, maar de server moet weten wat je wilt."
Ik loop rond en luister: wie schrijft "geef me example.com" en wie noemt een pagina? Ik kies drie briefjes voor de klas: één kort, één met pagina, één met de computernaam.
Vragen die helpen: "Wat moet de server weten?" "Welke van de twee is voldoende?"
Dit is een vereenvoudigd voorbeeld, uit het hoofd opgeschreven en niet gemeten: het echte antwoord van example.com heeft meer kopregels en andere waarden. Dat zeg ik hardop.
Liever live: ik laat het script uit het werkblad (opdracht 7) in de klas draaien en toon de uitvoer. Deze slide is de terugval.
-->

---
clicks: 1
---

# Dit was het verzoek: drie regels tekst

```text
GET / HTTP/1.1
Host: example.com
Accept-Encoding: identity
```

<v-click>

```text
HTTP/1.1 200 OK
Content-Type: text/html
Content-Length: 1256
```

</v-click>

Een vereenvoudigd en ingekort voorbeeld.

<!--
ONTDEKKEN (nog 0:04 tot 0:12, minuut 7 tot 9). Eerst alleen het verzoek. De klas vergelijkt het met de briefjes: wat hadden jullie, wat niet? "GET" betekent: geef mij. "/" is de pagina (de voorpagina). "Host" is de computer.
Klik 1: het begin van het antwoord komt eronder. Ik vraag: "Waar staat in het antwoord dat het gelukt is?" De klas wijst: de eerste regel, het getal 200.
Beide zijn gewone tekst. Niemand hoeft het te raden: de browser en de server hebben afgesproken hoe die tekst eruitziet.
Die afspraak heet HTTP: dat zeg ik pas op de volgende slide.
Dit verzoek is wat het Python-script uit het werkblad (opdracht 7) stuurt. Het antwoord is een vereenvoudigd voorbeeld, niet gemeten. Een browser stuurt meer regels mee (bijvoorbeeld welke taal je wilt), maar de eerste twee zijn dezelfde.
Vraagt iemand naar regel 3? "Stuur de pagina gewoon, niet ingepakt." Die regel mag je vergeten.
-->

---
layout: statement
build: words
---

# Een browser vraagt. Een server <Marker>antwoordt</Marker>

<!--
ONTDEKKEN (0:12). De ontdekking in één zin. Nu de namen: de browser is de client (degene die vraagt), de computer met de website is de server, het bericht van de browser is het verzoek, het bericht terug is het antwoord. De afspraak over hoe die berichten eruitzien heet HTTP.
Eén zin over lagen: de browser is een programma in de toepassingslaag (E1.1), en HTTP is de afspraak van die laag (de laag toepassing uit E1.6). In E1.9 zetten we alles in lagen.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Een URL in drie delen opdelen
- Pad, host en statuscode aanwijzen
- Uitleggen waarom een pagina meer verzoeken kost

</Stagger>

<!--
DOELEN (0:12 tot 0:13). Waarom: elke app die iets van internet haalt, praat zo. Wie de berichten kan lezen, ziet waarom een pagina niet laadt.
Per doel staat het werkwoord op de slide, de rest zeg ik: je laat het zien door een URL te splitsen, in een uitwisseling pad, host en code aan te wijzen, en de stappen van de browser te ordenen met een reden.
Doel 1 controleren we met controle 2. Doel 2 met controle 1, 3 en 5. Doel 3 met controle 4.
-->

---
clicks: 5
---

# Verzoek en antwoord: twee stukjes tekst

<HttpGesprek />

<!--
UITLEG stap 1 (0:13 tot 0:17). Eén nieuw idee: de opbouw van verzoek en antwoord. Bij elke klik wijs ik één ding aan.
Klik 1: "De browser stuurt een verzoek." Klik 2: "Drie dingen: GET is de methode, wat wil ik. /over.html is het pad, welke pagina. Host is de computer." Klik 3: "Het antwoord." Klik 4: "De eerste regel, de statusregel. 200 betekent gelukt." Klik 5: "Daaronder wat de server nog meer weet, en na de lege regel de pagina zelf."
Nog niet: andere methoden dan GET, cookies, wat de rest van de kopregels doet.
Let op: /over.html is een voorbeeldpagina; op de vorige slide ging het om de voorpagina.
-->

---
clicks: 1
---

# Welke regel zegt welke pagina je wilt?

```text
GET /over.html HTTP/1.1
Host: example.com
Accept: text/html
```

<Keuze :opties="['GET /over.html HTTP/1.1', 'Host: example.com', 'Accept: text/html', 'HTTP/1.1 200 OK']" :goed="0" />

<!--
CONTROLE 1 (0:17 tot 0:18). De bordjes gaan tegelijk omhoog, daarna klik ik. Goed: A, het pad staat in de eerste regel.
Wie B kiest, haalt computer en pagina door elkaar: Host zegt welke computer, het pad welke pagina op die computer.
Wie C kiest, leest Accept als pagina; het zegt alleen welk soort inhoud de browser aankan.
Wie D kiest, kijkt naar het antwoord in plaats van het verzoek: wie stuurt wat?
Heeft minder dan 80% het goed, dan speel ik slide 7, klik 2, nog eens af en laat ik een leerling de drie gemarkeerde delen aanwijzen.
Controlevraag, duim omhoog of omlaag (moment 1b): "Is HTTP/1.1 200 OK een verzoek?" (nee)
-->

---
clicks: 3
---

# Een URL heeft drie delen

<UrlDelen />

<!--
UITLEG stap 2 (0:18 tot 0:22). Eén nieuw idee: de drie delen van een URL. De klas voorspelt eerst: "Wat is wat?" Daarna klik ik.
Klik 1: schema. "https" is de afspraak waarmee de browser praat. Dat de s voor versleuteld staat, komt in E2.2; nu is het alleen de afspraak. Daar ga ik nu niet verder op in.
Klik 2: host, "www.example.nl". Dit is wat de browser bij DNS opzoekt (vorige les).
Klik 3: pad, "/nieuws/sport.html". Dit staat achter GET in het verzoek.
Ik koppel terug: host gaat naar DNS, pad gaat naar de server.
Nog niet: poorten, queryparameters, ankers.
-->

---
clicks: 1
---

# Welk deel van de URL zoekt DNS op?

`https://www.example.nl/nieuws/sport.html`

<Keuze :opties="['https://', '/nieuws/sport.html', 'www.example.nl', '.html']" :goed="2" />

<!--
CONTROLE 2 (0:22 tot 0:23). Doel 1. Goed: C, de host.
Wie B kiest, wil het pad opzoeken: het pad gaat in het verzoek naar de server, DNS kent alleen computernamen.
Wie A kiest, verwart de afspraak met de computer. Wie D kiest, kijkt naar de bestandsnaam.
Heeft minder dan 80% het goed, dan speel ik slide 9, klik 2 en 3, nog eens af en vraag ik bij elk deel: "Wie krijgt dit, DNS of de server?"
Controlevraag, duim omhoog of omlaag (moment 2b): "Is www.example.nl alleen al een URL?" (nee)
Wie klaar is, denkt alvast na: waarom staat Host nog in het verzoek, als het pakketje al bij de server komt? Dat is opdracht 5a.
-->

---
clicks: 4
---

# Wat betekenen deze codes?

<Voorspel :breed="90" :rijen="[
  { code: '200', uit: 'gelukt', bij: 'hier is de pagina' },
  { code: '301', uit: 'elders', bij: 'verplaatst: kijk op een ander adres' },
  { code: '404', uit: 'fout', bij: 'niet gevonden: de pagina bestaat niet' },
  { code: '500', uit: 'kapot', bij: 'serverfout: de server zelf is stuk' },
]" />

<!--
UITLEG stap 3 (0:23 tot 0:26). De klas voorspelt eerst: ik zeg een code, de klas zegt wat ze denkt dat het betekent en daarna klik ik. De klas let op het eerste cijfer van elke code. Een leerling verklaart waarom 404 een fout van de vrager is. Bij 404 weten bijna alle leerlingen het al.
Eén nieuw idee: de statuscode in de eerste regel van het antwoord zegt of het gelukt is. Alleen de vier codes die ze vaak tegenkomen.
Nog niet: 403, 401, 502 en alle andere codes.
Zegt iemand dat een oude link niet jouw fout is? Klopt. De 4 zegt alleen: de server werkt, maar wat je vraagt is er niet. Dat geldt ook voor het patroon op de volgende slide.
-->

---
clicks: 4
---

# Het eerste cijfer zegt het meeste

<Stagger :at="1">

- 2xx: gelukt
- 3xx: kijk ergens anders
- 4xx: de vraag was fout
- 5xx: de server is stuk

</Stagger>

<!--
UITLEG stap 3 (0:26 tot 0:27). Het patroon achter de codes. Bij elke klik komt één regel. "Bij 4 ligt het aan de vrager: een typfout in het pad. Bij 5 ligt het aan de server: jij kunt niets anders doen dan wachten."
Dit patroon helpt bij een code die ze nog nooit gezien hebben.
-->

---
clicks: 1
---

# Je typt een pad dat niet bestaat. Welke code?

<Keuze :opties="['200', '301', '500', '404']" :goed="3" />

<!--
CONTROLE 3 (0:27 tot 0:28). Goed: D (404), de server werkt, maar de pagina is er niet.
Wie C kiest, denkt dat elke fout een serverfout is: 5 betekent dat de server zelf stuk is, 4 dat de vraag niet klopt.
Wie B kiest, verwart verplaatst en weg. Wie A kiest, leest niet wat de vraag zegt.
Heeft minder dan 80% het goed, dan doe ik slide 12 nog eens en vraag ik: "Wie heeft de fout gemaakt, jij of de server?"
Controlevraag, duim omhoog of omlaag (moment 3b): "Is Content-Length een statuscode?" (nee)
-->

---
clicks: 4
---

# Eén pagina is meer dan één verzoek

<Waterval />

<!--
VOORDOEN (0:28 tot 0:33). Bij elke klik hoort één denkstap. Zo ziet het tabblad Netwerk in een browser eruit. Als het kan, laat ik het daarna live zien (F12 in de browser, tabblad Netwerk).
Klik 0: "Ik typ www.example.nl/nieuws.html. Wat doet de browser?"
Klik 1: "Eerst DNS: de naam moet een adres worden. Dat is nog geen HTTP." Klik 2: "Nu het verzoek om de HTML. Hij leest die pas als hij binnen is, want daar staat wat er nog meer nodig is."
Klik 3: "In de HTML staan drie bestanden: een stijlbestand, een logo en een foto. Voor elk stuurt de browser een nieuw verzoek. Die lopen tegelijk." Klik 4: "Nu is alles binnen en is de pagina compleet. De tekst zie je vaak al eerder, plaatjes komen erbij. Eén pagina, vier verzoeken."
Vóór klik 3 laat ik de klas voorspellen welke verzoeken er nu komen. De klas let op welk verzoek pas begint nadat de HTML binnen is. Een leerling verklaart waarom dat niet eerder kon. Ik zeg erbij: de browser weet niet vooraf welke bestanden erbij horen; dat leest hij in de HTML.
-->

---
clicks: 1
---

# Een pagina: HTML, stijlbestand, twee plaatjes. Hoeveel verzoeken?

<Keuze :opties="['1', '3', '4', '5']" :goed="2" />

<!--
CONTROLE 4 (0:33 tot 0:34). Doel 3. Goed: C (4). Eén voor de HTML, één voor het stijlbestand, twee voor de plaatjes. DNS is geen HTTP-verzoek.
Wie A kiest, denkt dat één pagina één verzoek is: dan ga ik terug naar slide 14, klik 3.
Wie B kiest, vergeet de HTML zelf. Wie D telt de DNS-opzoeking mee.
Heeft minder dan 80% het goed, dan speel ik de waterval nog eens af en telt de klas bij elke klik de verzoeken.
-->

---
clicks: 1
---

# Samen: wat zegt dit antwoord?

```text
GET /nieuws/spoort.html HTTP/1.1
Host: www.example.nl

HTTP/1.1 404 Not Found
Content-Type: text/html

<h1>Pagina niet gevonden</h1>
```

<Keuze :opties="['De server is kapot', 'De server werkt, de pagina bestaat niet', 'DNS vond de naam niet', 'De pagina is verplaatst']" :goed="1" />

<!--
BEGELEIDE INOEFENING en CONTROLE 5 (0:34 tot 0:38). Werkblad opdracht 1.
Ik doe (1a, op het bord, hardop): een 200-uitwisseling. "Ik zoek de eerste regel van het verzoek: GET, het pad is /nieuws.html. Dan de host: www.example.nl. Het antwoord begint met 200: gelukt."
Wij doen (1b, in tweetallen, 1,5 minuut): een 301 met een regel Location. Wat betekent 3, en waar gaat de browser nu naartoe? Loopt iemand vast, dan help ik met een vraag: "Wat weet je nu al?"
Jij doet (1c, alleen, 1,5 minuut): deze 404. Daarna schrijven ze het op het wisbordje en klik ik: goed is B. Het pad bevat een typefout (spoort).
Wie A kiest, leest 4xx als serverfout. Wie C kiest, haalt DNS erbij: dan was er geen antwoord gekomen, maar een foutmelding van de browser zelf. Wie D kiest, leest 404 als 301.
Heeft minder dan 80% het goed, dan doen we 1c klassikaal op het bord.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: opdracht 2, 3 en 4
- Vwo: opdracht 2, 3 en 5
- De eerste twee minuten werk je alleen
- Vast? Eerst je buur, dan ik

Klaar? Opdracht 3e. Thuis havo: 6. Thuis vwo: 5c, 6 en 7.

<Timer :minuten="8" />

<!--
ZELFSTANDIG WERKEN (0:38 tot 0:46). Begin pas als controle 4 en 5 goed gingen. Zo niet, dan doe ik eerst 1c klassikaal.
Ik zeg wat er op de slide staat en wijs de timer aan.
Opdracht 2 tot en met 4 kunnen op papier. Opdracht 6 (ontwikkelaarstools) en 7 (Python) hebben een computer nodig: dat is huiswerk of voor wie klaar is.
Moment 4 fout: samen opdracht 4a en 4c. Moment 5 fout: samen opdracht 1c. Daarna loop ik rond en vraag ik bij opdracht 2 en 3 "Hoe controleer je dat?" en bij 4 en 5 "Wat is je volgende stap?".
-->

---

# Wat neem je mee uit deze les?

`https://www.example.nl/nieuws.html`

1. Splits deze URL in drie delen
2. Wat betekent 404? Wie maakte de fout?
3. Waarom kost één pagina meerdere verzoeken?
4. Wat snap je nog niet helemaal?

<!--
EXIT-TICKET (0:46 tot 0:49). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur.
Antwoorden: 1. Schema https, host www.example.nl, pad /nieuws.html (doel 1). 2. Niet gevonden: de server werkt, maar de pagina bestaat niet; de vraag klopte niet (doel 2). 3. De HTML noemt andere bestanden (plaatjes, stijl); voor elk stuurt de browser een nieuw verzoek (doel 3).
Na de les noteer ik per antwoord het percentage. Is bij vraag 2 minder dan 80% goed, dan stel ik aan het begin van E1.9 één extra mondelinge vraag: "Bij een 4xx ligt het aan de vrager en bij een 5xx aan de server. Welke is 404?"
-->

---
layout: end
---

# Nu ontleden we een hele app

Volgende les: een app in lagen

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik op E1.9: je kent nu de onderdelen (apparaat, besturingssysteem, netwerk, adres, server). In E1.9 ontleden we een app in de drie lagen en laten we zien hoe die samenwerken.
-->

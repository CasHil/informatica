# Antwoorden E1.8: Het web, client, server en HTTP

## Opdracht 1

**a.** Pad: /nieuws.html. Host: www.example.nl. Statuscode: 200. Gelukt: ja.

**b.** 3xx betekent: kijk ergens anders. De pagina is verhuisd (301: voorgoed verplaatst). De browser stuurt een nieuw verzoek: `GET /nieuw.html HTTP/1.1`, met dezelfde Host: www.example.nl. De nieuwe plek staat in de regel Location.

**c.** Pad: /nieuws/spoort.html. De vrager maakte de fout (4xx): de server werkt, maar die pagina bestaat niet. Bedoeld was waarschijnlijk /nieuws/sport.html (typefout in "spoort").

Veelgemaakte fouten:
- De leerling zegt dat de server kapot is. Dan was de code 5xx geweest. Terug naar slide 12.
- De leerling haalt de Host en het pad door elkaar. Host is de computer, het pad de pagina op die computer.

## Opdracht 2

**a.**

| URL | schema | host | pad |
| --- | --- | --- | --- |
| https://www.example.nl/nieuws/sport.html | https | www.example.nl | /nieuws/sport.html |
| http://example.com/ | http | example.com | / |
| https://school.example.nl/rooster/klas4.html | https | school.example.nl | /rooster/klas4.html |

**b.** Regel 1: `GET /nieuws/sport.html HTTP/1.1`. Regel 2: `Host: www.example.nl`.

Veelgemaakte fouten: het schema in de Host zetten (`Host: https://www.example.nl`); de host in de eerste regel zetten in plaats van het pad.

## Opdracht 3

**a.** 404. **b.** 500. **c.** 301. **d.** 200.

**e.** 5xx: de server heeft het probleem. (503 betekent dat de server tijdelijk niet beschikbaar is; de letterlijke betekenis hoeft de leerling niet te kennen, het eerste cijfer volstaat.)

Veelgemaakte fout: 500 bij a. De leerling denkt dat elke fout een serverfout is. Bij 404 klopt de vraag niet.

## Opdracht 4 (havo)

**a.** 5 verzoeken.

**b.** `/plaatje.jpg` gaf 404: dat bestand staat niet (onder dat pad) op de server. De pagina laadt, maar op de plek van het plaatje zie je een leeg vakje of een kapot plaatje.

**c.** `/rooster.html`, de HTML. Daarin staan de namen van de andere bestanden, dus de browser weet pas na het lezen welke verzoeken nodig zijn.

**d.** Alle vier de andere (stijl.css, logo.png, klas.js, plaatje.jpg): de namen staan in de HTML. Pas na het lezen weet de browser dat ze nodig zijn.

## Opdracht 5 (vwo)

**a.** Eén server (één adres) kan veel websites tegelijk bedienen. Het adres brengt het pakketje bij de server; de regel Host vertelt welke website bedoeld is. Zonder Host kan de server niet kiezen.

**b.** De namen van de plaatjes staan in de HTML. Zolang de HTML niet binnen is, weet de browser niet welke bestanden er nodig zijn.

**c.** Achter elkaar: 1 + 20 = 21 verzoeken × 50 ms = **1050 ms**. Eerst de HTML (50 ms), daarna 20 bestanden in groepen van vijf: 20 ÷ 5 = 4 rondes × 50 ms = 200 ms. Totaal 50 + 200 = **250 ms**. In het echt hangt de tijd ook af van de grootte van de bestanden en van de snelheid van de verbinding; hier is dat bewust weggelaten.

## Opdracht 6

Met een echte browser verschilt het. Voor example.com verwacht je: eerste verzoek statuscode 200, en meestal weinig verzoeken (bij de voorpagina vaak één of twee). Kopregels zoals Content-Type of Content-Length staan erbij. Controleer zelf wat de leerling opschrijft; er is geen vast antwoord. (nakijken: bij de proef in de klas kan de site zijn aangepast.)

## Opdracht 7

**a.** Verwacht: 200 OK, een kopregel Content-Type met text/html en het begin van een HTML-pagina met de titel "Example Domain". Het programma is gecontroleerd tegen een lokale server: het verzoek dat Python stuurt is `GET / HTTP/1.1`, `Host: example.com` en `Accept-Encoding: identity`. Dat is hetzelfde als op slide 4.

**b.** Verwacht: 404 (niet gevonden). (nakijken: bij example.com kan dit veranderen, bijvoorbeeld in een 3xx of een eigen foutpagina.) Waar het om gaat: een pad dat niet bestaat geeft 4xx, geen 5xx.

## Exit-ticket

1. Schema `https`, host `www.example.nl`, pad `/nieuws.html`. (doel 1)
2. 404 betekent: niet gevonden. De server werkt, maar de pagina bestaat niet. De vraag (het pad) klopte niet, dus de fout zit bij de vrager. (doel 2)
3. In de HTML staan de namen van andere bestanden (plaatjes, stijl). Voor elk bestand stuurt de browser een nieuw verzoek. (doel 3)

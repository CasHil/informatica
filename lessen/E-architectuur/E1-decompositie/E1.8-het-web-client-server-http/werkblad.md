# Werkblad E1.8: Het web, client, server en HTTP

Naam: ............................................  Klas: ..............

Alle websites en adressen op dit blad zijn verzonnen of horen bij het voorbeelddomein example.com en example.nl. Een uitwisseling bestaat uit het verzoek van de browser (bovenaan) en het antwoord van de server (onderaan).

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## Opdracht 1: een uitwisseling lezen

**a. (ik doe)**

```text
GET /nieuws.html HTTP/1.1
Host: www.example.nl

HTTP/1.1 200 OK
Content-Type: text/html
Content-Length: 2048

<!doctype html> ...
```

Pad: ............................  Host: ............................  Statuscode: ............  Gelukt? ............

**b. (wij doen)**

```text
GET /oud.html HTTP/1.1
Host: www.example.nl

HTTP/1.1 301 Moved Permanently
Location: http://www.example.nl/nieuw.html
Content-Length: 0
```

Wat betekent de 3 aan het begin van de code? ..................................................

Wat gaat de browser nu doen? Schrijf de eerste regel van het nieuwe verzoek op: ..................................................

**c. (jij doet)**

```text
GET /nieuws/spoort.html HTTP/1.1
Host: www.example.nl

HTTP/1.1 404 Not Found
Content-Type: text/html

<h1>Pagina niet gevonden</h1>
```

Welk pad vroeg de browser? ............................  Wie maakte de fout, de server of de vrager? ............................

Welke pagina bedoelde de gebruiker waarschijnlijk? ............................

## Opdracht 2: een URL in delen

**a.** Zet elke URL in drie delen.

| URL | schema | host | pad |
| --- | --- | --- | --- |
| `https://www.example.nl/nieuws/sport.html` | | | |
| `http://example.com/` | | | |
| `https://school.example.nl/rooster/klas4.html` | | | |

**b.** Schrijf de twee eerste regels van het verzoek voor de eerste URL. Het verzoek begint met GET, dan het pad, dan HTTP/1.1. De tweede regel begint met Host:

Regel 1: ............................................

Regel 2: ............................................

## Opdracht 3: statuscodes

Welke code hoort bij welke situatie? Kies uit 200, 301, 404 en 500.

**a.** Je typt een pad waar geen pagina staat: ........

**b.** De server loopt vast door een fout in zijn eigen programma: ........

**c.** De pagina is verhuisd naar een ander adres: ........

**d.** Alles gaat goed: ........

**e. (extra)** Een server geeft 503 terug. Bij welke groep hoort dat (2xx, 3xx, 4xx of 5xx), en wie heeft het probleem? ............................

## Opdracht 4: een pagina laden (havo)

De ontwikkelaarstools van een browser laten alle verzoeken van één pagina zien. Dit overzicht is verzonnen. De kolommen zijn: methode, pad, statuscode.

```text
GET  /rooster.html   200
GET  /stijl.css      200
GET  /logo.png       200
GET  /klas.js        200
GET  /plaatje.jpg    404
```

**a.** Hoeveel verzoeken zijn er voor deze ene pagina? ........

**b.** Welk verzoek is mislukt, en wat betekent dat voor wat je ziet? ..................................................

**c.** Welk verzoek moest als eerste, en waarom? ..................................................

**d. (extra)** Welke verzoeken kon de browser pas doen nadat hij de HTML had gelezen? Leg uit.

## Opdracht 5: verder denken (vwo)

**a.** In het verzoek staat een regel Host, terwijl het pakketje al het adres van de server draagt. Waarom is die regel toch nodig? Denk aan een server met meer dan één website.

**b.** Waarom kan de browser de plaatjes niet tegelijk met de HTML opvragen?

**c. (thuis)** Elk verzoek duurt 50 ms. Een pagina heeft één HTML-bestand en daarna 20 andere bestanden. Hoe lang duurt het laden als alles achter elkaar gaat? En als de browser steeds vijf bestanden tegelijk ophaalt? Reken alleen met de wachttijd van 50 ms per verzoek.

## Opdracht 6: kijk zelf mee in je browser (extra, computer)

1. Open example.com in je browser.
2. Open de ontwikkelaarstools (meestal F12 of rechtermuisknop, Inspecteren) en kies het tabblad Netwerk.
3. Laad de pagina opnieuw.

Schrijf op: de statuscode van het eerste verzoek ........, het aantal verzoeken ........, en één kopregel van het antwoord ............................

## Opdracht 7: laat Python het verzoek sturen (extra, thuis)

Voer dit programma uit (Python 3, geen extra pakket nodig). Het stuurt hetzelfde verzoek als op de slide en print het antwoord.

```python
import http.client

verbinding = http.client.HTTPConnection("example.com")
verbinding.request("GET", "/")
antwoord = verbinding.getresponse()
print(antwoord.status, antwoord.reason)
for naam, waarde in antwoord.getheaders():
    print(naam + ":", waarde)
print(antwoord.read().decode()[:200])
```

**a.** Welke statuscode krijg je? Welke kopregels staan er?

**b.** (traceren) Verander `"/"` in `"/bestaat-niet"`. Voorspel eerst welke statuscode je krijgt, en voer het dan uit.

**Geen internet of geblokkeerd?** Dan werkt het programma niet. Gebruik dan deze voorbeelduitvoer bij a. Het is een vereenvoudigd voorbeeld, niet echt gemeten: bij een echte uitvoer staan meer kopregels (bijvoorbeeld de datum) en kunnen de waarden anders zijn.

```text
200 OK
Content-Type: text/html
Content-Length: 1256
<!doctype html>
<html>
<head>
    <title>Example Domain</title>
```

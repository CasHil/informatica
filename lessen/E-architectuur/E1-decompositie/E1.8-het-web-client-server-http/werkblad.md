# Werkblad E1.8: Hoe een website op je scherm komt

Naam: ............................................  Klas: ..............

De websites op dit blad zijn voorbeelden: example.com en example.nl.

## Opdracht 1: lees een uitwisseling

Browser en server praten met elkaar volgens de afspraak HTTP. Bovenaan staat steeds het verzoek van de browser, daaronder het antwoord van de server.

**a.** Vul in.

```text
GET /nieuws.html HTTP/1.1
Host: www.example.nl

HTTP/1.1 200 OK
Content-Type: text/html
Content-Length: 2048

<!doctype html> ...
```

Pad: ............................  Host: ............................  Statuscode: ............  Gelukt? ............

**b.** Wat betekent de 3 aan het begin van de statuscode? En wat is de eerste regel van het volgende verzoek van de browser?

```text
GET /oud.html HTTP/1.1
Host: www.example.nl

HTTP/1.1 301 Moved Permanently
Location: http://www.example.nl/nieuw.html
Content-Length: 0
```

De 3 betekent: ..................................................

Het volgende verzoek: ..................................................

**c.** Vul in.

```text
GET /nieuws/spoort.html HTTP/1.1
Host: www.example.nl

HTTP/1.1 404 Not Found
Content-Type: text/html

<h1>Pagina niet gevonden</h1>
```

Pad: ............................  Wie maakte de fout, de server of de vrager? ............................

Welke pagina bedoelde de gebruiker waarschijnlijk? ............................

## Opdracht 2: splits een URL in delen

**a.** Splits elke URL in drie delen.

| URL | schema | host | pad |
| --- | --- | --- | --- |
| `https://www.example.nl/nieuws/sport.html` | | | |
| `http://example.com/` | | | |
| `https://school.example.nl/rooster/klas4.html` | | | |

**b.** Schrijf de eerste twee regels van het verzoek voor de eerste URL.

> **Zo begint een verzoek.** Regel 1: `GET`, dan het pad, dan `HTTP/1.1`. Regel 2: `Host:` en dan de host.

Regel 1: ............................................

Regel 2: ............................................

## Opdracht 3: welke statuscode?

Schrijf bij elke situatie de statuscode. Kies uit 200, 301, 404 en 500.

**a.** Je typt een pad waar geen pagina staat: ........

**b.** De server loopt vast door een fout in zijn eigen programma: ........

**c.** De pagina is verhuisd naar een ander adres: ........

**d.** Alles gaat goed: ........

**e. (extra)** Een server geeft 503 terug. Wie heeft het probleem, de server of de vrager? ............................

## Opdracht 4: wat haalt de browser op? (havo)

De ontwikkelaarstools van een browser laten alle verzoeken van één pagina zien. Per regel: de methode, het pad en de statuscode.

```text
GET  /rooster.html   200
GET  /stijl.css      200
GET  /logo.png       200
GET  /klas.js        200
GET  /plaatje.jpg    404
```

**a.** Hoeveel verzoeken zijn er voor deze ene pagina? ........

**b.** Welk verzoek is mislukt? Wat zie je daardoor op de pagina? ..................................................

**c.** Welk verzoek moest als eerste? Waarom? ..................................................

**d. (extra)** Welke verzoeken kon de browser pas doen nadat hij de HTML had gelezen? Waarom?

## Opdracht 5: denk verder (vwo)

**a.** In het verzoek staat een regel Host, terwijl het pakketje al het adres van de server draagt. Waarom is die regel toch nodig? Denk aan een server met meer dan één website.

**b.** Waarom kan de browser de plaatjes niet tegelijk met de HTML opvragen?

**c.** Elk verzoek duurt 50 milliseconden (ms). Een pagina heeft één HTML-bestand en daarna 20 andere bestanden. Hoe lang duurt het laden als alles achter elkaar gaat? En als de browser na de HTML steeds vijf bestanden tegelijk ophaalt?

## Opdracht 6: kijk mee in je browser (extra)

Je hebt een computer nodig.

1. Open example.com in je browser.
2. Open de ontwikkelaarstools (meestal F12 of rechtermuisknop, Inspecteren) en kies het tabblad Netwerk.
3. Laad de pagina opnieuw.

Vul in.

Statuscode van het eerste verzoek: ........  Aantal verzoeken: ........

Eén kopregel van het antwoord (een regel als `Content-Type: text/html`): ............................

## Opdracht 7: laat Python het verzoek sturen (extra)

Dit programma stuurt hetzelfde verzoek als de browser en print het antwoord. Je hebt een computer met internet nodig.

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

**a.** Schrijf eerst je voorspelling op: welke statuscode krijg je? Voer het programma daarna uit. Welke kopregels staan er?

**b.** Verander `"/"` in `"/bestaat-niet"`. Welke statuscode verwacht je? Schrijf je voorspelling op en voer het programma daarna uit.

> **Werkt het niet?** Zonder internet werkt het programma niet. Gebruik dan bij a deze ingekorte uitvoer. Een echte uitvoer heeft meer kopregels, en de waarden kunnen anders zijn.

```text
200 OK
Content-Type: text/html
Content-Length: 1256
<!doctype html>
<html>
<head>
    <title>Example Domain</title>
```

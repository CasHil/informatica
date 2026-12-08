# Werkblad L1.1: Afspraken om te kunnen praten

Naam: ............................................  Klas: ..............

Alle namen, adressen en berichten op dit blad zijn verzonnen.

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## Ontdekken: briefjes (voor de les, doe pas mee als de docent het zegt)

**Ronde 1.** Schrijf de reservering zo kort mogelijk op, alleen met cijfers en de naam. Schuif het blad naar je buurman. Hij vult het formulier in.

Briefje: ........................................................................

| naam | datum | tijd | aantal personen |
| --- | --- | --- | --- |
| | | | |

**Ronde 2.** De klas heeft een vorm afgesproken. Schrijf de afspraak hier op: ........................................................................

Briefje (Yara, 5 juni, 12:15 uur, 2 personen): ........................................................................

| naam | datum | tijd | aantal personen |
| --- | --- | --- | --- |
| | | | |

## Het protocol BESTEL (nodig bij alle opdrachten)

Een klant bestelt pannenkoeken bij een server. Elke pannenkoek kost 3 euro.

**Formaat**

- Elk bericht is één regel.
- Een bericht begint met een opdracht in hoofdletters: `HOI`, `BESTEL` of `DAG`.
- `HOI naam`, `BESTEL aantal soort` en `DAG`: de delen staan los van elkaar met een spatie.
- Het aantal is één cijfer van 1 tot en met 9.
- De server antwoordt `OK` of `OK prijs` (3 euro keer het aantal), of `FOUT reden`. Op `DAG` antwoordt hij `DAG`.

**Volgorde**

- De klant begint. Na elk bericht van de klant komt één antwoord van de server.
- Eerst `HOI`, en maar één keer.
- Daarna `BESTEL`, zo vaak je wilt.
- `DAG` sluit het gesprek af. Daarna mag er niets meer.

## Opdracht 1: een gesprek schrijven

**a. (voorbeeld)** Sam bestelt 2 jam.

| nr | wie | bericht |
| --- | --- | --- |
| 1 | klant | `HOI Sam` |
| 2 | server | `OK` |
| 3 | klant | `BESTEL 2 jam` |
| 4 | server | `OK 6` |
| 5 | klant | `DAG` |
| 6 | server | `DAG` |

**b.** Yara bestelt 5 appel. Schrijf het hele gesprek.

| nr | wie | bericht |
| --- | --- | --- |
| 1 | klant | |
| 2 | server | |
| 3 | klant | |
| 4 | server | |
| 5 | klant | |
| 6 | server | |

**c.** Daan bestelt eerst 4 kaas en daarna nog 1 spek. Schrijf alle berichten op een eigen regel, ook de antwoorden van de server. Hoeveel berichten zijn dat? Wat betaalt Daan in totaal?

Berichten: ........................  Totaal: ........ euro

## Opdracht 2: berichten controleren (havo)

Het gesprek is net begonnen en `HOI` is gelukt. Zet bij elk bericht geldig of fout. Bij fout: welke regel van het formaat is geschonden?

| bericht | geldig of fout | welke regel? |
| --- | --- | --- |
| `HOI Noor` | | |
| `HOI Noor Jansen` | | |
| `BESTEL 9 wafel` | | |
| `BESTEL 0 wafel` | | |
| `Bestel 3 wafel` | | |
| `BESTEL 3` | | |

## Opdracht 3: de volgorde in een gesprek

**a.** Gesprek A. Welk bericht van de klant komt op het verkeerde moment? Welke regel van de volgorde is geschonden?

| nr | wie | bericht |
| --- | --- | --- |
| 1 | klant | `HOI Sam` |
| 2 | server | `OK` |
| 3 | klant | `BESTEL 2 jam` |
| 4 | server | `OK 6` |
| 5 | klant | `HOI Sam` |
| 6 | server | `FOUT volgorde` |

Bericht: ........  Regel: ..................................................

**b.** Gesprek B. Welke berichten van de klant komen op het verkeerde moment? Zeg bij elk waarom.

| nr | wie | bericht |
| --- | --- | --- |
| 1 | klant | `BESTEL 2 jam` |
| 2 | server | `FOUT volgorde` |
| 3 | klant | `HOI Sam` |
| 4 | server | `OK` |
| 5 | klant | `DAG` |
| 6 | server | `DAG` |
| 7 | klant | `BESTEL 1 kaas` |
| 8 | server | `FOUT volgorde` |

Berichten: ........  Waarom: ..................................................

**c.** Verander gesprek A zodat het klopt: schrijf berichten 5 en 6 opnieuw. De klant bestelt dan 1 kaas.

Bericht 5 (klant): ........................  Bericht 6 (server): ........................

## Opdracht 4: een eigen protocol ontwerpen (vwo in de les, havo huiswerk)

Een slimme deurbel stuurt een melding naar je telefoon. Je telefoon kan de deur openen. Ontwerp een protocol voor dit gesprek.

1. Welke berichten zijn er, en hoe ziet elk bericht eruit (formaat)? Bedenk er minstens drie.
2. Wie begint, wie antwoordt waarop, en wanneer stopt het gesprek (volgorde)?
3. Schrijf een voorbeeldgesprek dat klopt.
4. Schrijf twee berichten die fout zijn: één met een fout in het formaat en één met een fout in de volgorde.

## Opdracht 5: een server in Python (huiswerk)

De functie `antwoord` bekijkt één bericht en geeft het antwoord van de server. Ze kijkt alleen naar het formaat.

```python
def antwoord(bericht):
    delen = bericht.split(" ")
    opdracht = delen[0]
    if opdracht == "HOI" and len(delen) == 2:
        return "OK"
    if opdracht == "BESTEL" and len(delen) == 3:
        aantal = delen[1]
        if aantal.isdigit() and 1 <= int(aantal) <= 9:
            return "OK " + str(3 * int(aantal))
        return "FOUT aantal"
    if opdracht == "DAG" and len(delen) == 1:
        return "DAG"
    return "FOUT bericht"
```

**a. (traceren)** Wat geeft de functie terug? Voorspel eerst, controleer daarna op de computer.

| aanroep | verwacht antwoord |
| --- | --- |
| `antwoord("HOI Sam")` | |
| `antwoord("BESTEL 4 kaas")` | |
| `antwoord("BESTEL vier kaas")` | |
| `antwoord("bestel 4 kaas")` | |
| `antwoord("DAG nu")` | |

**b. (schrijven)** Voeg de opdracht `KAART` toe. Zonder woorden erachter. De server antwoordt `OK appel jam kaas spek`. Test met `antwoord("KAART")` en `antwoord("KAART nu")`.

**c. (vwo, schrijven)** De functie `antwoord` let niet op de volgorde. Schrijf `praat(gesprek, bericht)` die dat wel doet. De lijst `gesprek` bevat de opdrachten die al goed zijn gegaan. Je functie roept `antwoord` aan, geeft `FOUT volgorde` terug als de volgorde niet klopt, en voegt anders de opdracht aan `gesprek` toe. Test met een lege lijst en het gesprek uit opdracht 3b.

## Opdracht 6: een echt protocol lezen (vwo, extra voor havo)

Een mailprogramma stuurt een bericht met het protocol SMTP. De tekst is ingekort en vertaald, de adressen zijn verzonnen.

```text
server  220 mail.example.org klaar
klant   HELO pc.example.nl
server  250 Hello pc.example.nl
klant   MAIL FROM:<sam@example.nl>
server  250 OK
klant   RCPT TO:<yara@example.org>
server  250 OK
klant   DATA
server  354 Typ de tekst, eindig met een punt op een regel
klant   Hoi Yara, tot vanavond!
klant   .
server  250 OK
klant   QUIT
server  221 Tot ziens
```

**a.** Wie begint dit gesprek? Hoe verschilt dat van BESTEL?

**b.** Wat is het formaat van de antwoorden van de server?

**c.** De klant stuurt `RCPT TO` voordat hij `MAIL FROM` stuurde. Wat verwacht je dat de server doet? Is dat een fout in het formaat of in de volgorde?

**d.** Waarom kan een mailserver van het ene bedrijf met een mailserver van een ander bedrijf praten?

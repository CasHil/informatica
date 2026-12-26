# Werkblad L1.1: Protocollen: afspraken tussen computers

Naam: ............................................  Klas: ..............

## Ontdekken: schrijf een briefje

Begin pas als je docent het zegt.

**Ronde 1.** Schrijf de reservering zo kort mogelijk op: alleen cijfers en de naam. Schuif het blad daarna naar je buur. Je buur vult het formulier in.

Briefje: ........................................................................

| naam | datum | tijd | aantal personen |
| --- | --- | --- | --- |
| | | | |

**Ronde 2.** Schrijf de vorm op die de klas heeft afgesproken: ........................................................................

Schrijf het briefje volgens die vorm (Yara, 5 juni, 12:15 uur, 2 personen): ........................................................................

| naam | datum | tijd | aantal personen |
| --- | --- | --- | --- |
| | | | |

## Het protocol BESTEL

Je hebt dit protocol bij alle opdrachten nodig. Een klant bestelt pannenkoeken bij een server. Elke pannenkoek kost 3 euro. De soort is de vulling, zoals jam of kaas.

**Formaat**

- Elk bericht is één regel.
- Een bericht begint met een opdracht in hoofdletters: `HOI`, `BESTEL` of `DAG`.
- De berichten zijn `HOI naam`, `BESTEL aantal soort` en `DAG`. Tussen de delen staat een spatie.
- Het aantal is één cijfer van 1 tot en met 9.
- De server antwoordt `OK`, `OK prijs` (3 euro keer het aantal) of `FOUT reden`. Op `DAG` antwoordt hij `DAG`.

**Volgorde**

- De klant begint. Op elk bericht van de klant volgt één antwoord van de server.
- Eerst komt `HOI`, en maar één keer.
- Daarna komt `BESTEL`, zo vaak als de klant wil.
- `DAG` sluit het gesprek af. Daarna mag er niets meer komen.

## Opdracht 1: Schrijf een gesprek

**a.** Lees het voorbeeld: Sam bestelt 2 jam.

| nr | wie | bericht |
| --- | --- | --- |
| 1 | klant | `HOI Sam` |
| 2 | server | `OK` |
| 3 | klant | `BESTEL 2 jam` |
| 4 | server | `OK 6` |
| 5 | klant | `DAG` |
| 6 | server | `DAG` |

**b.** Yara bestelt 5 appel. Schrijf het hele gesprek op.

| nr | wie | bericht |
| --- | --- | --- |
| 1 | klant | |
| 2 | server | |
| 3 | klant | |
| 4 | server | |
| 5 | klant | |
| 6 | server | |

**c.** Daan bestelt eerst 4 kaas en daarna nog 1 spek. Schrijf het hele gesprek op, met elk bericht op een eigen regel.

.................................................................................................

.................................................................................................

**d.** Hoeveel berichten zijn het, de antwoorden van de server meegeteld? ........

**e.** Hoeveel euro betaalt Daan in totaal? ........

## Opdracht 2: Controleer berichten (havo)

Kijk alleen naar het formaat van elk bericht, niet naar de volgorde. Schrijf bij elk bericht "geldig" of "fout". Schrijf bij een fout op welke regel van het formaat niet klopt.

| bericht | geldig of fout | welke regel? |
| --- | --- | --- |
| `HOI Noor` | | |
| `HOI Noor Jansen` | | |
| `BESTEL 9 wafel` | | |
| `BESTEL 0 wafel` | | |
| `Bestel 3 wafel` | | |
| `BESTEL 3` | | |

## Opdracht 3: Zoek fouten in de volgorde

Gesprek A:

| nr | wie | bericht |
| --- | --- | --- |
| 1 | klant | `HOI Sam` |
| 2 | server | `OK` |
| 3 | klant | `BESTEL 2 jam` |
| 4 | server | `OK 6` |
| 5 | klant | `HOI Sam` |
| 6 | server | `FOUT volgorde` |

**a.** Welk bericht van de klant komt in gesprek A op het verkeerde moment? Bericht nr. ........

**b.** Schrijf op welke regel van de volgorde niet klopt.

.................................................................................................

Gesprek B:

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

**c.** Welke twee berichten van de klant komen in gesprek B op het verkeerde moment? Bericht nr. ........ en ........

**d.** Schrijf bij elk van die twee berichten op waarom het niet mag.

.................................................................................................

**e.** Herstel gesprek A: de klant bestelt in bericht 5 nu 1 kaas. Schrijf bericht 5 en 6 opnieuw op.

Bericht 5 (klant): ........................  Bericht 6 (server): ........................

## Opdracht 4: Ontwerp een protocol voor een deurbel

Een slimme deurbel stuurt een melding naar je telefoon. Met je telefoon kun je de deur openen.

**a.** Bedenk minstens drie berichten. Schrijf bij elk op hoe het eruitziet (het formaat).

.................................................................................................

**b.** Schrijf op wie begint, wie waarop antwoordt en wanneer het gesprek stopt (de volgorde).

.................................................................................................

**c.** Schrijf een voorbeeldgesprek dat klopt.

.................................................................................................

**d.** Schrijf een bericht op met een fout in het formaat. ........................................

**e.** Schrijf een bericht op met een fout in de volgorde. ........................................

## Opdracht 5: Programmeer een server in Python

De functie `antwoord` bekijkt één bericht en geeft het antwoord van de server. Ze kijkt alleen naar het formaat. `isdigit()` geeft `True` als de tekst alleen uit cijfers bestaat.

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

**a.** Voorspel wat de functie teruggeeft.

| aanroep | jouw voorspelling |
| --- | --- |
| `antwoord("HOI Sam")` | |
| `antwoord("BESTEL 4 kaas")` | |
| `antwoord("BESTEL vier kaas")` | |
| `antwoord("bestel 4 kaas")` | |
| `antwoord("DAG nu")` | |

**b.** Controleer je voorspellingen op de computer. Wijs bij elk antwoord dat anders is dan je voorspelling de regel aan die dat antwoord geeft.

**c.** Voeg de opdracht `KAART` toe, zonder woorden erachter. De server antwoordt dan `OK appel jam kaas spek`.

**d.** Test je code met `antwoord("KAART")` en `antwoord("KAART nu")`.

**e.** (vwo) De functie `antwoord` let niet op de volgorde. Schrijf een functie `praat(gesprek, bericht)` die dat wel doet:

- `gesprek` is een lijst met de opdrachten die al goed zijn gegaan;
- de functie roept eerst `antwoord` aan;
- klopt de volgorde niet, dan geeft ze `FOUT volgorde` terug;
- klopt alles, dan zet ze de opdracht in `gesprek` en geeft ze het antwoord terug.

Test `praat` met een lege lijst en de berichten van de klant uit gesprek B (opdracht 3).

## Opdracht 6: Lees een echt protocol (vwo)

Een mailprogramma verstuurt een bericht met het protocol SMTP. De tekst is ingekort en vertaald. De adressen zijn voorbeelden.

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

**a.** Wie begint dit gesprek? ........................

**b.** Schrijf op hoe dat verschilt van BESTEL.

.................................................................................................

**c.** Beschrijf het formaat van de antwoorden van de server.

.................................................................................................

**d.** Stel: de klant stuurt `RCPT TO` voordat hij `MAIL FROM` heeft gestuurd. Wat doet de server volgens jou?

.................................................................................................

**e.** Is dat een fout in het formaat of in de volgorde? ........................

**f.** Leg uit waarom de mailserver van het ene bedrijf met de mailserver van een ander bedrijf kan praten.

.................................................................................................

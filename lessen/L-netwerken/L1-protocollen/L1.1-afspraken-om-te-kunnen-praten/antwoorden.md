# Antwoorden L1.1: Protocollen: afspraken tussen computers

## Ontdekken

Ronde 1 heeft geen goed antwoord. Veel leerlingen schrijven iets als `3-4 4 Noor 19.30` of `4 3 4 1930`, en de buur leest 3 april of 4 maart, en haalt personen en datum door elkaar. Ronde 2: de afspraak van de klas, bijvoorbeeld `naam;dag-maand;tijd;personen`, dus `Yara;5-6;12:15;2`. Elke vorm is goed, als iedereen dezelfde gebruikt.

## Opdracht 1

**a.** (R) Het voorbeeld van Sam; niets in te vullen.

**b.** (T1) Yara bestelt 5 appel. De prijs is 3 × 5 = 15.

| nr | wie | bericht |
| --- | --- | --- |
| 1 | klant | `HOI Yara` |
| 2 | server | `OK` |
| 3 | klant | `BESTEL 5 appel` |
| 4 | server | `OK 15` |
| 5 | klant | `DAG` |
| 6 | server | `DAG` |

**c.** (T1) `HOI Daan`, `OK`, `BESTEL 4 kaas`, `OK 12`, `BESTEL 1 spek`, `OK 3`, `DAG`, `DAG`.

**d.** (T1) **8** berichten.

**e.** (T1) 12 + 3 = **15** euro. Ook goed: 5 stuks × 3 euro.

Veelgemaakte fouten: de antwoorden van de server vergeten (dan tel je 4 berichten), kaas en spek in één `BESTEL` zetten (er past één soort in een bericht) en `HOI` zonder naam.

## Opdracht 2

(T1) Alle zes de berichten.

| bericht | geldig of fout | welke regel? |
| --- | --- | --- |
| `HOI Noor` | geldig | |
| `HOI Noor Jansen` | fout | `HOI` heeft precies één woord erachter (de naam); hier zijn het er twee |
| `BESTEL 9 wafel` | geldig | 9 mag nog (1 tot en met 9) |
| `BESTEL 0 wafel` | fout | het aantal is 1 tot en met 9, dus 0 mag niet |
| `Bestel 3 wafel` | fout | de opdracht moet in hoofdletters staan |
| `BESTEL 3` | fout | de soort ontbreekt: `BESTEL` heeft aantal én soort |

Veelgemaakte fouten: `BESTEL 9 wafel` fout noemen ("9 is veel"); `HOI Noor Jansen` geldig noemen omdat er wel een naam staat.

## Opdracht 3

**a.** (T1) Bericht **5** (`HOI Sam`).

**b.** (T1) Eerst komt `HOI`, en maar één keer. De server antwoordt dus terecht `FOUT volgorde`.

**c.** (T2) Bericht **1** en **7**.

**d.** (T2) Bericht 1 komt vóór `HOI`, maar eerst moet `HOI` komen. Bericht 7 komt na `DAG`, en daarna mag er niets meer. De antwoorden van de server (2 en 8) kloppen.

**e.** (T2) Bericht 5 (klant): `BESTEL 1 kaas`. Bericht 6 (server): `OK 3`.

Veelgemaakte fouten: bericht 3 of 4 aanwijzen omdat er een prijs in staat, bij c alleen bericht 7 zien (bericht 1 is ook fout) en de server de schuld geven.

## Opdracht 4

(I) Er is geen vaste oplossing. Let op vier dingen: (a) minstens drie berichten met een vaste vorm, (b) duidelijk wie begint en wanneer het stopt, (c) een voorbeeldgesprek dat de eigen regels volgt, (d en e) een formaatfout en een volgordefout die echt verschillen.

Voorbeeld:

- a. Formaat: de deurbel stuurt `BEL uur:minuut` (bijvoorbeeld `BEL 14:05`). De telefoon antwoordt `OPEN` of `NEE`. Na `OPEN` stuurt de deurbel `GEOPEND`. Opdrachten in hoofdletters, losse delen met een spatie.
- b. Volgorde: de deurbel begint met `BEL`. De telefoon antwoordt `OPEN` of `NEE`. Na `OPEN` volgt `GEOPEND`; na `NEE` of `GEOPEND` is het gesprek voorbij.
- c. Voorbeeldgesprek: `BEL 14:05`, `OPEN`, `GEOPEND`.
- d. Formaatfout: `BEL middag` (de tijd moet uur:minuut zijn).
- e. Volgordefout: `GEOPEND` als eerste bericht (de deurbel begint met `BEL`).

Veelgemaakte fouten: alleen de berichten noemen en niet zeggen wie wanneer praat (dat is de volgorde); een voorbeeldgesprek dat de eigen regels schendt; twee fouten van hetzelfde soort.

## Opdracht 5

**a.** (T1)

| aanroep | antwoord |
| --- | --- |
| `antwoord("HOI Sam")` | `OK` |
| `antwoord("BESTEL 4 kaas")` | `OK 12` |
| `antwoord("BESTEL vier kaas")` | `FOUT aantal` |
| `antwoord("bestel 4 kaas")` | `FOUT bericht` |
| `antwoord("DAG nu")` | `FOUT bericht` |

`"vier".isdigit()` is `False`, daarom `FOUT aantal`. Kleine letters zijn een andere opdracht dan `BESTEL`, dus de laatste `return` wordt gebruikt. `DAG nu` heeft twee delen, `DAG` hoort er één te hebben.

**b.** (T1) Zie a. Wijst een leerling een verkeerde regel aan, loop dan het bericht samen langs: eerst de opdracht (`delen[0]`), dan het aantal `delen`, dan de controle van het cijfer.

**c.** (T2) Voeg toe vóór de laatste `return`:

```python
    if opdracht == "KAART" and len(delen) == 1:
        return "OK appel jam kaas spek"
```

**d.** (T1) `antwoord("KAART")` geeft `OK appel jam kaas spek`, `antwoord("KAART nu")` geeft `FOUT bericht`.

**e.** (vwo) (I)

```python
def praat(gesprek, bericht):
    antw = antwoord(bericht)
    if antw.startswith("FOUT"):
        return antw
    opdracht = bericht.split(" ")[0]
    if "DAG" in gesprek:
        return "FOUT volgorde"
    if opdracht == "HOI" and len(gesprek) > 0:
        return "FOUT volgorde"
    if opdracht != "HOI" and len(gesprek) == 0:
        return "FOUT volgorde"
    gesprek.append(opdracht)
    return antw
```

Gesprek B met een lege lijst: `BESTEL 2 jam` geeft `FOUT volgorde`, `HOI Sam` geeft `OK`, `DAG` geeft `DAG` en daarna geeft `BESTEL 1 kaas` `FOUT volgorde`. De functie controleert eerst het formaat en dan de volgorde; de lijst onthoudt wat al gebeurd is. Uitgevoerd met `python3`.

Veelgemaakte fouten: het bericht aan de lijst toevoegen vóór de controle, waardoor een foutief bericht de toestand verandert; `gesprek = []` binnen de functie zetten, zodat de functie niets onthoudt.

## Opdracht 6

**a.** (T1) De server, met `220`.

**b.** (T1) Bij BESTEL begint de klant. Elk protocol heeft zijn eigen volgorde.

**c.** (T1) Een getal van drie cijfers (`220`, `250`, `354`, `221`) gevolgd door een korte tekst. Het getal is voor de computer, de tekst is voor mensen.

**d.** (T2) De server weigert, met foutcode 503: verkeerde volgorde van opdrachten. Bron: J. Klensin (2008), Simple Mail Transfer Protocol, RFC 5321 (sectie 4.2.2).

**e.** (T2) In de volgorde: het bericht zelf heeft een goed formaat.

**f.** (I) Allebei volgen ze dezelfde openbare standaard (RFC 5321). Het merk of het bedrijf doet er niet toe.

## Opdracht 7

**a.** (T2) De server denkt dat de tekst klaar is bij die punt. De rest van de mail leest hij als opdrachten, en die snapt hij niet of hij voert ze uit.

**b.** (I) Een goede afspraak: begint een regel met een punt, dan zet het mailprogramma er een punt voor. De server haalt bij zo'n regel de eerste punt weer weg. Een regel met `.` gaat dus als `..` en komt aan als `.`. Een regel met `..` gaat als `...` en komt aan als `..`. Zo doet SMTP het echt. Bron: J. Postel (1982), RFC 821, sectie 4.5.2 (https://freesoft.org/CIE/RFC/821/23.htm); de opvolger RFC 5321 heeft dezelfde sectie.

Goed is elk idee waarbij de server de oude regel altijd kan terugkrijgen. Veelgemaakte fouten: een ander eindteken kiezen (dat kan ook in een mail staan) en alleen een regel met precies één punt veranderen (dan is `..` niet meer te onderscheiden).

## Exit-ticket

1. (R) Doel 1. Een protocol is een afspraak over het formaat (hoe een bericht eruitziet) en de volgorde (wie wanneer wat zegt). Goed is beide noemen; alleen "een afspraak" is te weinig. Veelgemaakte antwoorden: "een afspraak" zonder meer, "een programma" of "een soort taal".
2. (T1) Doel 2. Fout: het aantal moet een cijfer van 1 tot en met 9 zijn, 12 is er twee. De server antwoordt `FOUT aantal`. Veelgemaakte antwoorden: "geldig" omdat er een getal staat, of "fout" met als reden de hoofdletters of de volgorde.
3. (T2) Doel 3. Allebei volgen ze dezelfde openbare standaard, dus het merk maakt niet uit. Veelgemaakte antwoorden: "ze zijn van hetzelfde merk", "de router vertaalt het" of "de telefoon raadt het".
4. Open vraag, geen label. Noteer wat leerlingen zeggen en gebruik het aan het begin van L1.2.

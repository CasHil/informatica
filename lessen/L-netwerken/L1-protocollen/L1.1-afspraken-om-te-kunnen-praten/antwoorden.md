# Antwoorden L1.1: Afspraken om te kunnen praten

## Ontdekken

Er is geen goed antwoord op ronde 1: elk briefje is goed zolang je weet wat de schrijver bedoelde. Verwacht: veel leerlingen schrijven `3-4 4 Noor 19.30` of `4 3 4 1930`; de buurman leest 3 april of 4 maart, personen of datum. Ronde 2: de afspraak van de klas, bijvoorbeeld `naam;dag-maand;tijd;personen`, dus `Yara;5-6;12:15;2`. Elke vorm is goed, als iedereen dezelfde gebruikt.

## Opdracht 1

**a.** (R) Het voorbeeld van Sam, dat de klas samen bekijkt.

**b.** (T1) Yara bestelt 5 appel. De prijs is 3 × 5 = 15.

| nr | wie | bericht |
| --- | --- | --- |
| 1 | klant | `HOI Yara` |
| 2 | server | `OK` |
| 3 | klant | `BESTEL 5 appel` |
| 4 | server | `OK 15` |
| 5 | klant | `DAG` |
| 6 | server | `DAG` |

**c.** (T1) Daan: `HOI Daan`, `OK`, `BESTEL 4 kaas`, `OK 12`, `BESTEL 1 spek`, `OK 3`, `DAG`, `DAG`. Dat zijn **8 berichten**. Totaal 12 + 3 = **15 euro**.

Veelgemaakte fouten: de antwoorden van de server vergeten (dan tel je 4 berichten); `BESTEL 5 kaas` in één bericht (de afspraak geeft één soort per BESTEL); HOI zonder naam. Het totaal klopt ook als je alle stuks optelt: 4 + 1 = 5 stuks, 5 × 3 = 15 euro.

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

**a.** (T1) Bericht **5** (`HOI Sam`). Regel: eerst `HOI`, en maar één keer. De server antwoordt dan terecht `FOUT volgorde`.

**b.** (T2) Berichten **1** en **7**. Bericht 1 komt voor `HOI`: eerst `HOI`. Bericht 7 komt na `DAG`: daarna mag er niets meer. De antwoorden van de server (2 en 8) kloppen, ze zijn zelf geen fout.

**c.** (T2) Bericht 5 (klant): `BESTEL 1 kaas`. Bericht 6 (server): `OK 3`.

Veelgemaakte fouten: bericht 3 of 4 aanwijzen omdat er een prijs in staat; bij b alleen bericht 7 zien (bericht 1 begint al fout); de server beschuldigen.

## Opdracht 4

(I) Er is geen vaste oplossing; controleer op deze punten: (1) minstens drie soorten berichten met een vaste vorm, (2) duidelijk wie begint en wanneer het stopt, (3) een voorbeeldgesprek dat de eigen regels volgt, (4) een formaatfout en een volgordefout die echt anders zijn.

Voorbeeld:

- Formaat: de deurbel stuurt `BEL uur:minuut` (bijvoorbeeld `BEL 14:05`). De telefoon antwoordt `OPEN` of `NEE`. Na `OPEN` stuurt de deurbel `GEOPEND`. Opdrachten in hoofdletters, losse delen met een spatie.
- Volgorde: de deurbel begint met `BEL`. De telefoon antwoordt `OPEN` of `NEE`. Na `OPEN` volgt `GEOPEND`; na `NEE` of `GEOPEND` is het gesprek voorbij.
- Voorbeeldgesprek: `BEL 14:05`, `OPEN`, `GEOPEND`.
- Formaatfout: `BEL middag` (het uur moet uur:minuut zijn). Volgordefout: `GEOPEND` als eerste bericht (de deurbel begint met `BEL`).

Veelgemaakte fouten: alleen de berichten noemen en niet zeggen wie wanneer praat (dat is de volgorde); een voorbeeldgesprek dat de eigen regels schendt; twee fouten van hetzelfde soort.

## Opdracht 5

**a.** (T1)

| aanroep | verwacht antwoord |
| --- | --- |
| `antwoord("HOI Sam")` | `OK` |
| `antwoord("BESTEL 4 kaas")` | `OK 12` |
| `antwoord("BESTEL vier kaas")` | `FOUT aantal` |
| `antwoord("bestel 4 kaas")` | `FOUT bericht` |
| `antwoord("DAG nu")` | `FOUT bericht` |

`"vier".isdigit()` is `False`, daarom `FOUT aantal`. Kleine letters zijn een andere opdracht dan `BESTEL`, dus de laatste `return` wordt gebruikt. `DAG nu` heeft twee delen, `DAG` hoort er één te hebben.

**b.** (T2) Voeg toe vóór de laatste `return`:

```python
    if opdracht == "KAART" and len(delen) == 1:
        return "OK appel jam kaas spek"
```

`antwoord("KAART")` geeft `OK appel jam kaas spek`, `antwoord("KAART nu")` geeft `FOUT bericht`.

**c. (vwo)** (I)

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

Gesprek 3b met een lege lijst: `BESTEL 2 jam` geeft `FOUT volgorde`, `HOI Sam` geeft `OK`, `DAG` geeft `DAG`, daarna geeft `BESTEL 1 kaas` `FOUT volgorde`. Eerst controleren we het formaat, daarna de volgorde; de lijst onthoudt wat al gebeurd is. Uitgevoerd met `python3`: de uitvoer klopt met dit antwoord.

Veelgemaakte fouten: het bericht aan de lijst toevoegen vóór de controle, waardoor een foutief bericht de toestand verandert; `gesprek = []` binnen de functie zetten, zodat de functie niets onthoudt.

## Opdracht 6

**a.** (T1) De server begint, met `220`. Bij BESTEL begint de klant. Elk protocol heeft zijn eigen volgorde.

**b.** (T1) Een getal van drie cijfers (`220`, `250`, `354`, `221`) gevolgd door een korte tekst. Het getal is voor de computer, de tekst is voor mensen.

**c.** (T2) De server weigert. In SMTP is dat een foutcode over de volgorde (503). Het is een fout in de volgorde, want het bericht zelf heeft een goed formaat. Bron: J. Klensin (2008), Simple Mail Transfer Protocol, RFC 5321 (sectie 4.2.2).

**d.** (I) Allebei volgen ze dezelfde openbare standaard (RFC 5321). Het merk of het bedrijf doet er niet toe.

## Exit-ticket

1. (R) Doel 1. Een protocol is een afspraak over het formaat (hoe een bericht eruitziet) en de volgorde (wie wanneer wat zegt). Goed is beide noemen; alleen "een afspraak" is te weinig. Veelgemaakte antwoorden: "een afspraak" zonder meer, "een programma" of "een soort taal".
2. (T1) Doel 2. Fout: het aantal moet een cijfer van 1 tot en met 9 zijn, 12 is er twee. De server antwoordt `FOUT aantal`. Veelgemaakte antwoorden: "geldig" omdat er een getal staat, of "fout" met als reden de hoofdletters of de volgorde.
3. (T2) Doel 3. Allebei volgen ze dezelfde openbare standaard, dus het merk maakt niet uit. Veelgemaakte antwoorden: "ze zijn van hetzelfde merk", "de router vertaalt het" of "de telefoon raadt het".
4. Open vraag, geen label. Noteer wat leerlingen zeggen en gebruik het aan het begin van L1.2.

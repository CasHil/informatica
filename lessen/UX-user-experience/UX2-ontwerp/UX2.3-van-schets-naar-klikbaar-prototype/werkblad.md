# Werkblad UX2.3: Van schets naar klikbaar prototype

Naam: ............................................  Klas: ..............

Je werkt in een tweetal, met het ontwerpidee uit je reis (UX2.2).

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## Opdracht 1: code lezen (op papier, huiswerk)

Hier is een stukje van het bestand van Fietsklaar.

```
<section class="scherm" id="tijd">
  <h1>Kies een tijd</h1>
  <a class="knop" href="#gegevens">Woensdag 16:00</a>
  <a class="knop stil" href="#start">Terug</a>
</section>
```

**a.** (traceren) Welke naam heeft dit scherm? ........................

**b.** (traceren) Waar leidt de knop Terug heen? ........................

**c.** (uitleggen) Wat moet je in het bestand zeker hebben, zodat de knop Woensdag 16:00 werkt?

........................................................

## Opdracht 2: het bestand aanpassen (met de docent, schrijven)

1. Maak een kopie van `klikbaar.html` en noem hem `fietsklaar-v1.html`.
2. Open hem met een dubbelklik in de browser. Tik door alle schermen.
3. Open hem nu met Kladblok (Windows) of TextEdit (Mac): rechtermuisknop, Openen met.
4. **Ik doe:** verander "Afspraak maken" in "Plan een afspraak". Opslaan, de browser verversen (F5).
5. **Wij doen:** voeg een scherm toe.
   - Kopieer het blok van `<section ... id="klaar">` tot en met `</section>` en plak het eronder.
   - Geef het de naam `mislukt` en de titel "Die tijd is net weg".
   - Laat de knop Donderdag 10:00 in het scherm `tijd` wijzen naar `#mislukt`.
6. **Jij doet:** laat de knop in `mislukt` terugleiden naar `tijd`.
7. Controle: wat zie je na een tik op Donderdag 10:00? ........................

Gaat er iets mis? Kijk eerst naar de twee namen: het scherm en de knop. Ze moeten precies hetzelfde zijn, zonder spatie en met kleine letters.

## Opdracht 3: schets en schermenlijst van jullie idee

**a. Schets (ongeveer 2 minuten, op papier).** Een stap uit je reis wordt een of meer schermen. Teken per scherm een kader met de naam erboven (kleine letters, geen spaties). Teken per knop een pijl naar het kader waar de knop heen leidt, en schrijf de knoptekst bij de pijl. Havo: minstens drie schermen. Vwo: minstens vier, met een scherm voor mislukt.

**b. Schermenlijst (ongeveer 2 minuten).** Elke pijl uit je schets is een rij.

| Scherm (naam) | Wat staat erop | Knop | Leidt naar |
| --- | --- | --- | --- |
| start | | | |
| | | | |
| | | | |
| | | | |
| | | | |
| | | | |

Het ontwerpidee uit mijn reis zit in scherm: ............ Het meetteken dat ik hier kan tellen: ............

## Opdracht 4: bouw het in je bestand (schrijven)

Gebruik een eigen kopie van `klikbaar.html`. Pas teksten en namen aan en voeg schermen toe, zoals bij opdracht 2. Het scherm `start` blijft het eerste scherm.

Zet een vinkje als het klopt:

- [ ] Elk scherm uit de lijst staat in het bestand.
- [ ] Elke knop uit de lijst leidt naar het goede scherm.
- [ ] Ik heb alle schermen aangetikt in de browser.

## Opdracht 5: de twee controlevragen

**Vraag 1.** (traceren) Leidt elke knop naar een scherm dat bestaat? Schrijf per knop op waar hij heen leidt en of dat scherm bestaat.

| Knop | Leidt naar | Bestaat dat scherm? |
| --- | --- | --- |
| | | |
| | | |
| | | |
| | | |

**Vraag 2.** (traceren) Wijst er een knop naar elk scherm, behalve `start`? Zet per scherm de knop die ernaar wijst.

| Scherm | Knop die ernaar wijst |
| --- | --- |
| | |
| | |
| | |

**Mijlpaal 2** (docent): ........  Alle knoppen leiden naar bestaande schermen, elk scherm behalve `start` heeft een knop die ernaar wijst, en het bestand heeft minstens drie schermen (vwo vier).

## Opdracht 6: foutenjacht (huiswerk)

Dit is een schermenlijst van een andere app (een klimhal, verzonnen). De schermen zijn: start, kiesles, gegevens, betaald, mislukt.

| Scherm | Knop | Leidt naar |
| --- | --- | --- |
| start | Boek een les | kiesles |
| kiesles | Maandag 17:00 | gegevens |
| kiesles | Dinsdag 18:00 | gegevens |
| gegevens | Betaal | betaald |
| gegevens | Annuleer | begin |
| betaald | Naar het begin | start |

**a.** (traceren) Er zijn twee fouten. Zoek ze met de twee controlevragen. Schrijf op: welke vraag, en wat is er mis.

Fout 1: ........................................................

Fout 2: ........................................................

**b.** (schrijven) Hoe repareer je ze? ........................................................

## Opdracht 7: het script (vwo, huiswerk)

Het script `padcheck.py` leest een bestand en doet dezelfde twee controles.

**a.** (uitleggen) Open `padcheck.py` en lees het (de regels met `re.` hoef je niet te begrijpen: ze zoeken de namen). Welke twee dingen haalt het uit het bestand? ........................

**b.** (traceren) Verander in een kopie van je bestand één naam achter `href="#` en draai `python3 padcheck.py jouwbestand.html`. Schrijf op wat het meldt, en voorspel het eerst.

**c.** (uitleggen) Hier zijn vier schermen: start wijst naar b, b wijst naar start, c wijst naar d, d wijst naar c. Wat meldt padcheck? Is dat terecht? Leg uit welke fout het script niet vindt.

........................................................

## Exit-ticket (op een los briefje)

1. Op je schets wijst een pijl van scherm `tijd` naar scherm `gegevens`, bij de knop Woensdag 16:00. Schrijf de rij van de schermenlijst en de `href`.
2. Een knop wijst naar `bevestigd`, het scherm heet `klaar`. Wat gebeurt er?
3. Wat is een onbereikbaar scherm?
4. Wat snap je nog niet?

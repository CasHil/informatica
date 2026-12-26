# Werkblad UX2.3: Van schets naar klikbaar prototype

Naam: ............................................  Klas: ..............

**Dit leer je.** Je maakt van een tekening een app waarop een ander kan tikken.

Je werkt in een tweetal, met het ontwerpidee uit je reis van de vorige les. Een prototype is een voorbeeld van een app waarop je kunt tikken.

> **Zo werkt het bestand.** Elk blok `<section class="scherm" id="naam">` is één scherm; de naam staat achter `id=`. Elke knop is `<a class="knop" href="#naam">Tekst</a>`; de naam achter het hekje is het scherm waar de knop heen leidt. De twee namen moeten precies gelijk zijn: kleine letters, geen spaties.

Geen computer thuis? Teken de extra schermen op papier, met de schermenlijst. Je bouwt ze in de volgende les.

## Opdracht 1: lees de code van één scherm

Deze opdracht maak je thuis. Hier is een stukje van het bestand van Fietsklaar.

```
<section class="scherm" id="tijd">
  <h1>Kies een tijd</h1>
  <a class="knop" href="#gegevens">Woensdag 16:00</a>
  <a class="knop stil" href="#start">Terug</a>
</section>
```

**a.** Welke naam heeft dit scherm? ........................

**b.** Naar welk scherm leidt de knop Terug? ........................

**c.** Wat moet er in het bestand staan, zodat de knop Woensdag 16:00 werkt?

........................................................

## Opdracht 2: pas het bestand aan

De docent deelt `klikbaar.html` uit.

1. Maak een kopie van `klikbaar.html` en noem hem `fietsklaar.html`.
2. Open de kopie met een dubbelklik in de browser. Tik door alle schermen.
3. Open de kopie nu met Kladblok (Windows) of TextEdit (Mac): rechtermuisknop, Openen met. Zie je op een Mac geen code? Kies in Teksteditor Instellingen, dan "Open en bewaar", en zet aan dat HTML-bestanden als HTML-code worden getoond. Open het bestand opnieuw.
4. Verander "Afspraak maken" in "Plan een afspraak". Sla op en ververs de browser (F5).
5. Voeg een scherm toe:
   - Kopieer het blok van `<section ... id="klaar">` tot en met `</section>` en plak het eronder.
   - Geef het de naam `mislukt` en de titel "Die tijd is net weg".
   - Laat de knop Donderdag 10:00 in het scherm `tijd` wijzen naar `#mislukt`.
6. Verander in het scherm `mislukt` de zin in "Kies een andere tijd." en de tekst op de knop in "Terug". Laat die knop terugleiden naar `tijd`.
7. Voorspel: wat zie je als je op Donderdag 10:00 tikt? ........................
8. Tik op Donderdag 10:00. Wat zie je? ........................

Gaat er iets mis? Vergelijk de naam van het scherm met de naam achter het hekje van de knop.

## Opdracht 3: maak een schets en een schermenlijst van jullie idee

**a.** Teken jullie schermen op papier. Teken per scherm een kader met de naam erboven. Teken per knop een pijl naar het kader waar de knop heen leidt, met de knoptekst bij de pijl. Havo: minstens drie schermen. Vwo: minstens vier, met een scherm voor mislukt.

**b.** Vul de schermenlijst in. Die heeft per knop een rij. Elke pijl uit je schets is een rij.

| Scherm (naam) | Wat staat erop | Knop | Leidt naar |
| --- | --- | --- | --- |
| start | | | |
| | | | |
| | | | |
| | | | |
| | | | |
| | | | |

**c.** In welk scherm zit het ontwerpidee uit jullie reis? ........................

**d.** Welk meetteken kun je in dat scherm tellen? ........................

## Opdracht 4: bouw jullie schermen in het bestand

Maak een kopie van `fietsklaar.html` en noem hem `eigen-app.html`. Gebruik de schermen die er al staan: pas teksten, namen en knoppen aan. Gebruik je een scherm niet? Haal dan het hele blok weg, van `<section` tot en met `</section>`. Nieuwe schermen maak je thuis. Het scherm `start` blijft het eerste scherm.

Zet een vinkje als het klopt:

- [ ] Na het huiswerk: elk scherm uit de lijst staat in het bestand.
- [ ] Elke knop uit de lijst leidt naar het goede scherm.
- [ ] We hebben alle schermen aangetikt in de browser.

> **De twee controlevragen.** 1 Leidt elke knop naar een scherm dat bestaat? Zo niet, dan is het een **doodlopende knop**: de tester tikt en er gebeurt niets. 2 Wijst er een knop naar elk scherm, behalve `start`? Zo niet, dan is het een **onbereikbaar scherm**: de tester kan het nooit zien.

## Opdracht 5: controleer jullie prototype

**a.** Schrijf per knop op waar hij heen leidt, en of dat scherm bestaat.

| Knop | Leidt naar | Bestaat dat scherm? |
| --- | --- | --- |
| | | |
| | | |
| | | |
| | | |
| | | |
| | | |
| | | |
| | | |

**b.** Schrijf per scherm, behalve `start`, de knop op die ernaar wijst.

| Scherm | Knop die ernaar wijst |
| --- | --- |
| | |
| | |
| | |
| | |

**Mijlpaal 2** (handtekening docent): ........  Alle knoppen leiden naar een bestaand scherm, naar elk scherm behalve `start` wijst een knop, en het bestand heeft minstens drie schermen (vwo: vier).

## Opdracht 6: zoek de fouten in de app van een klimhal

Deze opdracht maak je thuis. Dit is de schermenlijst van de app van een klimhal. De schermen zijn: start, kiesles, gegevens, betaald, mislukt.

| Scherm | Knop | Leidt naar |
| --- | --- | --- |
| start | Boek een les | kiesles |
| kiesles | Maandag 17:00 | gegevens |
| kiesles | Dinsdag 18:00 | gegevens |
| gegevens | Betaal | betaald |
| gegevens | Annuleer | begin |
| betaald | Naar het begin | start |

**a.** Er zitten twee fouten in. Zoek ze met de twee controlevragen. Schrijf bij elke fout welke vraag hem vindt en wat er mis is.

Fout 1: ........................................................

Fout 2: ........................................................

**b.** Hoe repareer je de twee fouten? ........................................................

## Opdracht 7: laat een script je pad controleren (extra)

Dit is huiswerk voor vwo. De docent deelt `padcheck.py` uit. Het script leest een bestand en stelt dezelfde twee controlevragen. De regels met `re.` hoef je niet te begrijpen: ze zoeken de namen.

**a.** Open `padcheck.py` en lees het. Welke twee dingen haalt het uit het bestand? ........................

**b.** Verander in een kopie van je bestand één naam achter `href="#`. Voorspel: wat meldt het script? ........................

**c.** Controleer je eigen bestand met het script. Zet `padcheck.py` en je bestand in één map. Open `padcheck.py` in Thonny. Verander `"klikbaar.html"` in de naam van jouw bestand en klik op de groene startknop. Wat meldt het? ........................

Een bestand heeft vier schermen: start wijst naar b, b wijst naar start, c wijst naar d en d wijst naar c.

**d.** Wat meldt het script bij dit bestand? ........................

**e.** Is dat terecht? Leg uit welke fout het script niet vindt.

........................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Kijk bij a in de eerste regel van het blok.
- **Opdracht 1, hint 2.** Kijk bij b en c achter het hekje van de knop.
- **Opdracht 2, hint 1.** Zie je geen verandering? Controleer of je hebt opgeslagen en ververst.
- **Opdracht 2, hint 2.** Controleer of je het hele blok hebt gekopieerd, tot en met `</section>`.
- **Opdracht 3, hint 1.** Wat ziet je persona als eerste? Teken dat kader.
- **Opdracht 3, hint 2.** Loop je scenario na. Waar moet je persona iets kiezen of intikken?
- **Opdracht 4, hint 1.** Pas één scherm aan en tik het meteen aan.
- **Opdracht 5, hint 1.** Bij a: zoek elke naam uit "Leidt naar" in je schermen.
- **Opdracht 5, hint 2.** Bij b: zoek elke schermnaam in de kolom "Leidt naar".
- **Opdracht 6, hint 1.** Vergelijk de kolom "Leidt naar" met de vijf schermen boven de tabel.
- **Opdracht 6, hint 2.** Vergelijk ook andersom: ga de vijf schermen een voor een langs.
- **Opdracht 7, hint 1.** Zoek in het script de twee regels met `findall`.
- **Opdracht 7, hint 2.** Bij e: begin als tester op `start`. Waar kun je allemaal komen?

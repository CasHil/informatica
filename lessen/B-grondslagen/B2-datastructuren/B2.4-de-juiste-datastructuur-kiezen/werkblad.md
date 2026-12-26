# Werkblad B2.4: De juiste datastructuur kiezen

Naam: ............................................  Klas: ..............

**Dit leer je.** Je kiest hoe je gegevens bewaart, en rekent uit welke keuze het minste werk kost.

> **De kostentabel.** Dit zijn de stappen bij **n = 10 000** elementen, geteld zoals bij rij en keten en bij bomen. De keten is de gekoppelde lijst uit de les over rij en keten, met alleen een kop. De boom is een zoekboom in balans met 14 niveaus. De elementen in de rij en de keten staan niet op volgorde. "Kan niet" betekent: de structuur heeft die bewerking niet.

| Bewerking | Rij | Keten | Boom |
| --- | --- | --- | --- |
| Zoeken op waarde | 10 000 | 10 000 | 14 |
| Opvragen op index | 1 | 10 000 | kan niet |
| Toevoegen, plek maakt niet uit | 1 | 2 | 15 |
| Voorin invoegen | 10 001 | 2 | kan niet |

Tupels en records staan niet in de tabel. Ze bewaren één ding met een vast aantal gegevens: een gegeven opvragen kost 1 stap, toevoegen kan niet.

> **Zo reken je een mix uit.** Vermenigvuldig per bewerking het aantal keer met de stappen per keer, en tel alles op. De structuur met de minste stappen wint. Reken steeds met 10 000 elementen, ook als er elementen bij komen.

## Opdracht 1: kies samen een structuur

**a.** Vul per geval in: de vorm van de gegevens, de bewerking die het vaakst voorkomt en de structuur die je kiest.

| Geval | Vorm | Vaakste bewerking | Structuur |
| --- | --- | --- | --- |
| Webwinkel: 20 000 keer per dag zoeken op productnaam, in 10 000 producten; er komen steeds producten bij | veel producten met een naam | zoeken op waarde | Zoekboom in balans |
| Eén leerling met naam, klas en cijfer | | | |
| Toernooi met 8 teams in vaste volgorde, één keer doorlopen | | | |

**b.** Hoeveel stappen kost de webwinkel met een rij? En met een zoekboom in balans?

Rij: ................ Zoekboom: ................

## Opdracht 2: reken een mix uit

Reken bij elke mix de totalen uit en zet een kruisje bij de winnaar. Kan een structuur het niet, schrijf dan "kan niet".

**a.** Alarmlijst: 2000 keer toevoegen, 5 keer zoeken.

| | Rij | Keten | Boom |
| --- | --- | --- | --- |
| totaal | | | |

**b.** Chat met de nieuwste bovenaan: 3000 keer voorin invoegen, 100 keer opvragen op index.

| | Rij | Keten | Boom |
| --- | --- | --- | --- |
| totaal | | | |

**c.** Scorebord: 10 000 keer opvragen op index, 20 keer toevoegen.

| | Rij | Keten | Boom |
| --- | --- | --- | --- |
| totaal | | | |

## Opdracht 3: kijk naar de vorm van de gegevens

Vul bij elke situatie de vorm in en kies een structuur: tupel, record, rij, keten of boom. Schrijf in een paar woorden waarom.

| Situatie | Vorm | Structuur | Waarom |
| --- | --- | --- | --- |
| a. De mappen op een schijf | | | |
| b. De plek van een school op de kaart: breedtegraad en lengtegraad | | | |
| c. Eén leerling met naam, klas en cijfer | | | |
| d. De top 10 van een hitlijst | | | |
| e. Een logboek van 10 000 regels waar steeds de nieuwste regel voorin komt | | | |
| f. Een telefoonboek van 10 000 namen waarin je vaak een nummer zoekt en waar steeds namen bij komen | | | |

## Opdracht 4: kies de elegantste manier

Een school bewaart van elke leerling de naam, de klas en het cijfer. Sam zit in 4a en heeft een 7.

**a.** Bewaar Sam op drie manieren in Python: als rij `sam_rij = ["Sam", "4a", 7]`, als tupel `sam_tupel = ("Sam", "4a", 7)` en als record `sam_record`, een dictionary met de velden `naam`, `klas` en `cijfer`.

```python



```

**b.** Schrijf per manier op wat je typt om het cijfer van Sam te krijgen.

Rij: ................ Tupel: ................ Record: ................

**c.** Welke manier laat het best zien wat de 7 is? ................

**d.** Iemand verwisselt in `sam_rij` de klas en het cijfer. Wat gaat er dan mis?

................................................................

**e.** Wat doet Python bij `sam_tupel[2] = 8`? Waarom kan dat handig zijn?

................................................................

**f.** Bewaar deze gegevens in Python in de structuur die het best past, en test met `print`. Heb je geen computer, schrijf de code dan op papier.
1. de top 3 van je favoriete nummers, in volgorde;
2. de plek (4, 7) op een raster van een spel;
3. de mappen Documenten met daarin School en Foto's, en in School de mappen Informatica en Wiskunde.

   Een map is een record met een naam en een rij mappen. Vul de map School aan:

   ```python
   documenten = {
       "naam": "Documenten",
       "mappen": [
           {"naam": "Foto's", "mappen": []},
           {"naam": "School", "mappen": []},
       ],
   }
   ```

   Extra: schrijf de regel die `"Wiskunde"` uit `documenten` haalt en print.

Zeg bij elk waarom je die structuur koos.

## Opdracht 5: vergelijk de zoekboom met een gesorteerde rij (vwo)

Een zoekboom in balans is snel. Maar hij heeft een zwakke plek, en er is een andere manier om snel te zoeken: een gesorteerde rij met binair zoeken. Bij 10 000 elementen:

| Bewerking | Gesorteerde rij | Zoekboom, scheef |
| --- | --- | --- |
| Zoeken op waarde | 14 | 10 000 |
| Toevoegen op de goede plek | 10 015 | 10 001 |

De gesorteerde rij zoekt met binair zoeken: hoogstens 14 stappen: je kunt 10 000 dertien keer halveren (dat is ⌊log₂ 10 000⌋ = 13), plus 1. Toevoegen is eerst de plek zoeken (14 stappen) en dan in het ergste geval 10 000 keer opschuiven en 1 keer neerzetten: 10 015 stappen. Een scheve zoekboom is een keten geworden: zoeken kost hoogstens 10 000 stappen, toevoegen 10 000 knopen bekijken en 1 maken, zoals bij de scheve boom in de les over bomen.

Een telefoonboek wordt 1000 keer doorzocht en krijgt 10 keer een naam erbij. Met de kostentabel kost dat: boom in balans 14 150, rij 10 000 010 en keten 10 000 020 stappen.

**a.** Reken het telefoonboek uit voor de gesorteerde rij en voor de scheve zoekboom.

**b.** Zet alle vijf de totalen op volgorde, van weinig naar veel stappen.

**c.** Stel dat je z keer zoekt en t keer toevoegt. Schrijf het totaal op voor de rij uit de kostentabel (niet gesorteerd) en voor de gesorteerde rij. Bij welke verhouding tussen z en t wint de gesorteerde rij?

................................................................

**d.** Voeg de getallen 1, 2, 3, 4, 5 in die volgorde toe aan een lege zoekboom. Teken de boom.

**e.** Hoeveel stappen kost het zoeken naar de 5?

**f.** Wat is dus de zwakke plek van de zoekboom? Hoe vermijd je die?

................................................................

## Opdracht 6: bedenk drie klussen (extra)

Bedenk drie klussen, elk een mix van twee of drie bewerkingen uit de kostentabel: één waarbij de rij wint, één waarbij de keten wint en één waarbij de boom wint. Reken ze alle drie uit. Bedenk bij elke mix een situatie waarin hij echt voorkomt.

Bestaat er ook een mix met zoeken waarin de keten van de boom wint? Reken het uit. Wint die keten dan ook van de rij?

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Stel eerst de vraag: is het één ding, of zijn het er veel?
- **Opdracht 1, hint 2.** Bij b: zoek in de kostentabel op wat één keer zoeken kost. Doe dat keer 20 000.
- **Opdracht 2, hint 1.** Welke twee getallen uit de kostentabel horen bij de bewerkingen in deze klus?
- **Opdracht 2, hint 2.** Reken eerst elke bewerking apart: aantal keer maal stappen. Tel daarna op.
- **Opdracht 2, hint 3.** Voorbeeld: 10 keer voorin invoegen kost bij de keten 10 × 2 = 20 stappen.
- **Opdracht 3, hint 1.** Heeft het een vast aantal gegevens, staat het op volgorde, of zit het in elkaar?
- **Opdracht 4, hint 1.** Een rij en een tupel vraag je op met een index. Een record vraag je op met een veldnaam.
- **Opdracht 4, hint 2.** Bij f: een map bevat mappen. Geef elke map een naam en een rij met mappen erin.
- **Opdracht 5, hint 1.** Reken zoals bij opdracht 2: 1000 keer zoeken en 10 keer toevoegen.
- **Opdracht 5, hint 2.** Bij c: schrijf voor beide rijen *z × ... + t × ...* op. Vul daarna een paar getallen in.
- **Opdracht 6, hint 1.** Welke bewerking is bij de rij goedkoop? En bij de keten? En bij de boom?

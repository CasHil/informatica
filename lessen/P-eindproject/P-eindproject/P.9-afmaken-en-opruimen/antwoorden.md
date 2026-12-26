# Antwoorden P.9: Eindproject 9: afmaken en opruimen

Het voorbeeld: Eva, Tim en Mo maakten de voorraadhulp voor Dewi, de beheerder van de schoolkantine.

## De map (slide 4)

(T1) Het programma start met C (`voorraad_nieuw2_def.py`); de tests zijn E (`test.py`). Dat kun je niet raden: alleen de maker weet het, en dat is de les. Opgeruimd: een README, `voorraadhulp.py` en `test_voorraadhulp.py`, met in de README de regel `python voorraadhulp.py`.

## Opdracht 1 (voorbeeld)

**a.** (T1)

| Taak | Schatting | Keer 1,5 | Werkelijk | Klopte keer 1,5? |
| --- | --- | --- | --- | --- |
| Hoofdletters negeren | 10 | 15 | 14 | ja, 1 minuut over |
| Fout bij aantal afvangen | 10 | 15 | 12 | ja, 3 minuten over |
| Menu: gekocht erbij | 6 | 9 | 9 | precies |
| Eenheid tonen | 8 | 12 | 10 | ja, 2 minuten over |

Samen: schatting 34, keer 1,5 is 51, werkelijk 45. Zonder de factor was de planning 11 minuten te krap geweest; met de factor was er 6 minuten over.

Controleer dat de werkelijke tijd uit het bouwlogboek van P.8 komt, niet uit het hoofd.

**b.** (T1) Bijvoorbeeld: "Alles duurde ongeveer een derde langer dan we schatten. Keer 1,5 was iets te veel, en de reserve hadden we niet nodig."

**c.** (I) Bij deze groep werkte de vuistregel, maar één groep bewijst geen regel. In een volgend project meet je opnieuw.

## Opdracht 2

(T2) Eigen antwoord. Goed: alle taken uit P.8 staan erop, met af of open. Wat open is en de hoofdtaak niet blokkeert, heeft een reden en een zin voor de gebruiker. Voorbeeld: "De zoekfunctie bouwen we niet: er staan 80 producten, en daar blader je in een halve minuut doorheen. Blader met kiezen 1." Fout: "Dat is te moeilijk" (een reden over de maker, niet over de gebruiker). Nieuwe ideeën staan apart, niet in het plan.

## Opdracht 3 (voorbeeld: slide 9)

(T2) De code en de tests zijn uitgevoerd in Python 3.11. De tests zijn `bestel() == ["melk"]`, dan `verkoop("cola", 26)` met als uitvoer `Bijna op: cola`, dan `bestel() == ["melk", "cola"]`. De volgorde telt: de verkoop verandert de voorraad (cola gaat van 30 naar 4).

| Stand | Wat veranderde | Test 1 | Test 2 | Test 3 |
| --- | --- | --- | --- | --- |
| 0 | begin: de 5 staat twee keer in de code | groen | groen | groen |
| 1 | `MINIMUM = 5` bovenaan, twee keer `< MINIMUM` | groen | groen | groen |
| 2 | functie `is_bijna_op` met `>` (fout) | rood: kreeg `["cola"]` | rood: niets gemeld | rood: kreeg `[]` |
| 3 | dezelfde stap met `<` | groen | groen | groen |
| 4 | `n`, `a`, `l` worden `naam`, `aantal`, `lijst` | groen | groen | groen |

Waarom rood bij `>`: melk (4) is niet groter dan 5, dus melk staat er niet in; cola (30) wel, dus test 1 krijgt `["cola"]`. Na de verkoop is cola 4, en dat is niet groter dan 5: test 2 meldt niets en test 3 krijgt `[]`.

De tests veranderen in stand 4 niet mee: ze roepen alleen `verkoop` en `bestel` aan, en die namen blijven gelijk.

## Opdracht 4 (voorbeeld: slide 12)

(T2)

```markdown
# Voorraadhulp
Voor Dewi van de kantine. Toont wat je moet bestellen.

## Starten
Typ in de map: python voorraadhulp.py

## Een levering invoeren
Kies 2, typ de naam en het aantal.

## Wat het nog niet kan
Zoeken in de lijst. Blader dan met kiezen 1.
```

Een goede README geeft op elke vraag antwoord in een kop of alinea. De startregel is exact en uitgevoerd, de hoofdtaak staat in de woorden van de gebruiker, en wat het niet kan staat erin, met wat de gebruiker dan doet. Fout: de README legt functies uit, of belooft iets wat het product niet kan.

(vwo) "Voor ontwikkelaars", voorbeeld:

```markdown
## Voor ontwikkelaars
voorraadhulp.py bevat het programma, test_voorraadhulp.py de tests.
Voer de tests uit met: python test_voorraadhulp.py
Wijzig je iets? Eerst alle tests, daarna pas vastleggen.
```

## Opdracht 5 en 6

Eigen antwoord. Bij opdracht 5 heeft elk punt een besluit; het product herstel je alleen als de fout de hoofdtaak blokkeert. Bij opdracht 6 staan er namen en een moment.

## Opdracht 7 (extra)

(I) Eigen antwoord. Voorbeeld bij de voorraadhulp: verander in `is_bijna_op` de `<` in `<=`. Alle drie de tests blijven groen, want geen enkel aantal is precies 5. De nieuwe test: verkoop 25 cola, zodat er 5 over zijn; `bestel()` moet dan `["melk"]` blijven. Goed is elke verandering die het gedrag echt verandert, met een test die daarna faalt.

## Controlemomenten

- Controle 1 (T1): D (opschrijven als idee voor later). A: "even" bestaat niet, elke functie kost testen en uitleg. B: de README belooft iets wat er niet is. C: je belooft Dewi iets wat je misschien niet haalt.
- Controle 2 (T1): A (de laatste stap terugdraaien). Voor de stap was alles groen, dus de fout zit in die stap.
- Controle 3 (T1): C (typ in de map: python voorraadhulp.py). Dat kan de lezer doen.

## Mijlpaal 9a: de bevroren lijst

Af als alle drie kloppen:

1. Alle taken uit P.8 staan op de lijst, met af of open; in opdracht 1 staat de werkelijke tijd naast de schatting (havo: minstens drie taken, vwo: alle taken).
2. Wat open is en de hoofdtaak niet blokkeert, heeft een reden en een zin voor de gebruiker.
3. Nieuwe ideeën staan apart, niet in het plan.

Steekproef op mijlpaal 8: de eisenlijst en de functiekaarten kloppen met wat gebouwd is, en een opmerking die bleef liggen, staat bij "nu niet" met een reden.

## Mijlpaal 9b: het product af

1. Alle tests slagen; laat er één uitvoeren die jij aanwijst.
2. De map bevat alle bestanden die het programma nodig heeft, één testbestand, een README, eventueel een map `oud`.
3. De groep heeft het lijstje van de testende groep, met een besluit per punt.
4. Een regelvraag over de code van elk lid. Niveau 0: weet het niet. Niveau 1: leest de regel voor. Niveau 2: legt uit wat de regel doet en waarom hij daar staat. Niveau 3: zegt ook wat er gebeurt als je hem weglaat of verandert, of waarom hij bij het opruimen veranderde.

## Exit-ticket

1. (R, doel 1) **Wel: fouten herstellen (zeker die de hoofdtaak blokkeren), opruimen, de README. Niet: nieuwe functies.** Een idee gaat op de lijst voor later. Fout: "nog even een kleine functie".
2. (T1, doel 2) **De laatste stap terugdraaien.** Voor de stap was alles groen, dus de fout zit in de stap. Bij opruimen mag wat het programma doet niet veranderen: de test heeft gelijk. Fout: de test aanpassen of weghalen.
3. (R, doel 3) **Wat is het en voor wie; hoe start je het; hoe doe je de hoofdtaak; wat kan het niet.** Fout: "wat de code doet".
4. Namen en een moment: de echte gebruiker, of iemand uit een andere groep die het meest op de doelgroep lijkt. Fout: "iemand uit mijn klas", zonder naam of moment.

## Veelgemaakte fouten

- Opruimen terwijl er tests falen: herstel eerst de test of de fout.
- Alles in één keer opruimen: bij een rode test weet je niet welke verandering het was.
- De test aanpassen na een rode uitslag: bij opruimen heeft de test gelijk.
- Een README die alleen op de laptop van de maker klopt: de testende groep start het product uit de gedeelde versie.
- Nieuwe functies na het bevriezen: "Staat het op de lijst? Dan valt er iets af."

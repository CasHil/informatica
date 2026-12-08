# Antwoorden P.9: Bouwronde 4, afmaken en opruimen

Het voorbeeld is verzonnen: Noor, Daan en Yara maakten de voorraadhulp voor Dewi, de beheerder van de schoolkantine.

## De map (slide 4)

(T1) Welk bestand start het programma? C (`voorraad_nieuw2_def.py`). De tests zijn E (`test.py`). Dat kun je niet raden: alleen de maker weet het. Wie een andere letter schreef, deed een gokje; dat is de les. Opgeruimd: `README.md`, `voorraadhulp.py`, `test_voorraadhulp.py`, met in de README de regel `python voorraadhulp.py`.

## Het opruimen (slide 9)

(T2) De code en de tests zijn uitgevoerd in Python 3.11. De tests: `bestel() == ["melk"]`, daarna `verkoop("cola", 26)` met als uitvoer `Bijna op: cola`, daarna `bestel() == ["melk", "cola"]`. De tests moeten in deze volgorde, omdat de verkoop de voorraad verandert (cola gaat van 30 naar 4).

| Stand | Wat veranderde | Test 1 | Test 2 | Test 3 |
| --- | --- | --- | --- | --- |
| 0 | begin: de 5 staat twee keer in de code | groen | groen | groen |
| 1 | `MINIMUM = 5` bovenaan, twee keer `< MINIMUM` | groen | groen | groen |
| 2 | functie `is_bijna_op` met `>` (fout) | rood: kreeg `["cola"]` | rood: niets gemeld | rood: kreeg `[]` |
| 3 | dezelfde stap met `<` | groen | groen | groen |
| 4 | `n`, `a`, `l` worden `naam`, `aantal`, `lijst` | groen | groen | groen |

Waarom rood bij `>`: melk (4) is niet groter dan 5, dus melk staat er niet in; cola (30) is groter dan 5, dus cola staat er wel in: test 1 krijgt `["cola"]`. Na de verkoop is cola 4, dus niemand is "bijna op" voor `>`: test 2 meldt niets en test 3 krijgt `[]`.

Waarom de tests niet mee veranderen in stand 4: ze roepen alleen `verkoop` en `bestel` aan, en die namen veranderen niet.

## Controle-antwoorden

- Controle 1 (T1): D (opschrijven als idee voor later). A is "even": elke functie kost testen en uitleg. B belooft in de README iets wat niet bestaat. C belooft iets aan Dewi dat je misschien niet haalt.
- Controle 2 (T1): A (laatste stap terugdraaien). Voor de stap was alles groen, dus de fout zit in die stap.
- Controle 3 (T1): C (typ in de map: python voorraadhulp.py). De lezer kan het doen.

## De README van de voorraadhulp (slide 12)

Voorbeeld bij deel C (T2: een README schrijven voor een nieuw product).

```markdown
# Voorraadhulp
Voor Dewi van de kantine. Toont wat je moet bestellen.

## Starten
Typ in de map: python voorraadhulp.py

## Een levering invoeren
Kies 2, typ de naam (kleine letters) en het aantal.

## Wat het nog niet kan
Zoeken in de lijst. Blader dan met kiezen 1.
```

Wat telt als een goede README: elke vraag heeft een kop of een alinea; de startregel is exact en uitgevoerd; de hoofdtaak staat in de woorden van de gebruiker; wat het niet kan staat erin, met wat de gebruiker dan doet. Fout: de README legt functies uit (dat is voor het vwo-stuk "Voor ontwikkelaars"), of belooft iets wat het product niet kan.

Vwo, "Voor ontwikkelaars", voorbeeld:

```markdown
## Voor ontwikkelaars
voorraadhulp.py bevat het programma, test_voorraadhulp.py de tests.
Draai de tests met: python test_voorraadhulp.py
Wijzig je iets? Eerst alle tests, daarna pas vastleggen.
```

## Schatting tegen werkelijk (deel A, T1, voorbeeld met verzonnen getallen)

| Taak | Schatting | Keer 1,5 | Werkelijk | Klopte keer 1,5? |
| --- | --- | --- | --- | --- |
| Hoofdletters negeren | 10 | 15 | 14 | ja, 1 minuut over |
| Fout bij aantal afvangen | 10 | 15 | 12 | ja, 3 minuten over |
| Menu: gekocht erbij | 6 | 9 | 9 | precies |
| Eenheid tonen | 8 | 12 | 10 | ja, 2 minuten over |

Samen: schatting 34, keer 1,5 is 51, werkelijk 45. Zonder de factor was de planning 11 minuten te kort geweest; met de factor 6 minuten ruim. Een goede zin: "Onze schattingen waren ongeveer een derde te laag; keer 1,5 was iets te veel, en de reserve is niet nodig geweest." Vwo: dat zegt dat de vuistregel hier werkte, maar dat één groep geen wet bewijst; bij een volgend project meet je weer.

Controle bij het beoordelen: werkelijk is aangekruist in het logboek van P.8 (deel C), niet uit het hoofd.

## Mijlpaal P.9a: de bevroren lijst (deel A, T2)

Af als alle drie kloppen:

1. Alle taken uit P.8 staan op de lijst, met af of open, en de werkelijke tijd bij de schatting.
2. Wat open staat en niet kritiek is, heeft een reden en een zin voor de gebruiker. Voorbeeld: "De zoekfunctie bouwen we niet: er staan 80 producten en blader je er in een halve minuut doorheen. Blader met kiezen 1." Fout: "dat is te moeilijk" (een reden over de maker, niet over de gebruiker).
3. Nieuwe ideeën staan op een aparte lijst, niet in het plan.

Steekproef op mijlpaal 8: de eisenlijst en de functiekaarten kloppen met wat is gebouwd; een gelaten opmerking staat bij "nu niet" met een reden.

## Mijlpaal P.9b: het product af (deel B en C, T2)

1. Alle tests staan op groen; ik laat er één draaien die ik aanwijs.
2. De map bevat één programma, één bestand met tests, de README en eventueel `oud`.
3. De groep heeft van de testende groep een lijstje, en per punt een besluit: README aanpassen, product herstellen (alleen als de hoofdtaak blokkeert) of bekend gebrek.
4. Regelvraag over de code van het lid, naar keuze. Niveau 0: weet het niet. Niveau 1: leest de regel voor. Niveau 2: legt uit wat de regel doet en waarom hij daar staat. Niveau 3: zegt ook wat er gebeurt als je hem weglaat of verandert, of waarom hij bij het opruimen is veranderd.

## Exit-ticket

1. (R, doel 1) **Wel: fouten herstellen (zeker de blokkerende), opruimen, de README. Niet: nieuwe functies.** Een idee gaat op de lijst voor later. Fout: "nog even een kleine functie".
2. (T1, doel 2) **De laatste stap terugdraaien.** Voor de stap was alles groen, dus de fout zit in de stap, en bij opruimen mag het gedrag niet veranderen: de test heeft gelijk. Fout: de test aanpassen of weghalen.
3. (R, doel 3) **Wat is het en voor wie; hoe start je het; hoe doe je de hoofdtaak; wat kan het niet.** Fout: "wat de code doet".
4. (geen label: regelt de testers) Namen en een moment: de echte gebruiker, of een klasgenoot uit een andere groep die de doelgroep het best benadert. Fout: "iemand uit mijn klas" zonder naam of moment. Een groep zonder testers: aanspreken (zie het lesplan van P.10).

## Veelgemaakte fouten

- Opruimen zonder groene tests: eerst de test of de fout herstellen, daarna opruimen.
- Een grote opruimbeurt in één keer: bij een rode test weet je niet welke verandering het was. Eén stap, alle tests.
- De test aanpassen na een rode uitslag: bij opruimen heeft de test gelijk.
- Een README die klopt op de laptop van de maker: de testende groep start het product uit de gedeelde versie.
- Nieuwe functies na het bevriezen: "staat het op de lijst? Dan valt er iets af."

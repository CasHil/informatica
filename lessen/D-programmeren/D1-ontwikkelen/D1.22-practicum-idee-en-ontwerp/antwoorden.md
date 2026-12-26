# Antwoorden D1.22: Eigen programma 1: idee, eisen en ontwerp

Bij een eigen programma bestaat er niet één goed antwoord. Hier staat wat ik nodig heb om een ontwerp te beoordelen: het ingevulde ontwerp van de uitleenlijst, de criteria voor mijlpaal 1, per idee uit het menu een voorbeeld, en de antwoorden op het exit-ticket. Het beoordelingsmodel van het hele practicum staat in de [antwoorden van D1.25](../D1.25-practicum-afronden/antwoorden.md).

Van elk idee uit het menu is de kern gebouwd en uitgevoerd met Python 3, met alleen wat de leerlingen hebben gehad. De kernen zijn 30 tot 37 regels lang en staan in de [antwoorden van D1.23](../D1.23-practicum-kern-bouwen/antwoorden.md).

## Het voorbeeld uit de les: de uitleenlijst

**Stap 1.** Een programma dat bijhoudt welke spullen ik heb uitgeleend en aan wie. Voor mezelf: ik weet dan wie mijn rekenmachine heeft.

**Stap 2, de kern**

| nr | Het programma … | Test |
| --- | --- | --- |
| K1 | vraagt wat ik uitleen en aan wie, en zet dat in de lijst | ik typ `fiets` en `Sam`; in de lijst staat daarna een regel met fiets en Sam |
| K2 | toont alle spullen met een nummer | met drie spullen in de lijst zie ik drie regels, genummerd 1, 2 en 3 |
| K3 | zegt hoeveel spullen één persoon van mij heeft | Noor heeft er twee: ik typ `Noor` en zie 2. Randgeval: ik typ `Sam`, die heeft niets, en zie 0 |

Het menu dat terugkomt tot ik `s` typ, is hier geen eigen eis: het is de manier waarop ik de drie eisen bedien, en het blijft in het hoofdprogramma. Een tweetal dat het wel als K4 opschrijft, doet niets fout.

**Uitbreidingen:** U1 hoofdletters in namen maken niet uit; U2 afvinken wat terug is; U3 de lijst bewaren in een bestand. De wens "een herinnering sturen" valt af: dat kan niet met wat we hebben geleerd.

**Stap 3, de gegevens.** Een lijst van dictionaries. Eén spul:

```python
{"wat": "boek", "wie": "Noor"}
```

**Stap 4, de deeltaken.** Uitleenlijst: vraag een spul, toon de lijst, tel per persoon. Het menu (een lus met keuzes) blijft in het hoofdprogramma.

**Stap 5, de functiekaarten**

| naam | erin | eruit | eis |
| --- | --- | --- | --- |
| `vraag_spul` | niets | één spul (een dictionary) | K1 |
| `toon_lijst` | de lijst met spullen | niets, laat zien | K2 |
| `tel_spullen` | de lijst met spullen, een naam | een getal | K3 |

Dit ontwerp voldoet aan de basiseisen van havo zodra er een bibliotheek of een bestand bij komt (uitbreiding U3). Voor vwo is een vierde functie nodig; die komt bij U3 (`lees_spullen` en `bewaar_spullen`).

## Mijlpaal 1: wanneer teken ik af?

**Idee en kern (in practicum deel 1).** Ja op alle drie:

1. De kern heeft drie of vier eisen, en elke eis begint met "Het programma".
2. Met alleen de kern heb je al iets wat werkt. Er zit geen eis in die afhangt van een uitbreiding.
3. Het tweetal kan zeggen welke gegevens het programma moet onthouden.

**Het ontwerp (in practicum deel 2 of in D1.23).** Ja op alle vier:

1. Bij minstens één kern-eis staat een test met een invoer en een verwachte uitkomst. (De andere tests zijn huiswerk.)
2. Er staat één voorbeeld van de gegevens, uitgeschreven met echte waarden.
3. Elke functie heeft een kaart met erin en eruit, en bij elke functie staat wie hem typt.
4. Het planningsblad en de afspraken zijn ingevuld.

Het ontwerp hoeft niet volmaakt te zijn. Ik stuur alleen terug als het tweetal er volgende les op vastloopt: een kern die te groot is, gegevens die ontbreken, of functies zonder erin en eruit.

**Veelgemaakte fouten in ontwerpen**

- De kern is het hele programma. Ik laat het tweetal de helft doorschuiven naar de uitbreidingen.
- Eisen die je niet kunt testen: "het spel is leuk", "het werkt snel".
- Eisen die code beschrijven: "het programma heeft een while-lus".
- Eén functie die alles doet (`speel_spel`, erin niets, eruit niets). Vraag: "Welke stukken hiervan kun je los testen?"
- Functies die alleen printen. Voor de basiseisen moeten minstens twee functies iets teruggeven. Vraag: "Welke functie rekent iets uit? Wat geeft hij terug?"
- Bij de gegevens staat alleen "een lijst", zonder voorbeeld. Zonder voorbeeld blijkt pas bij het typen dat de structuur niet past.
- Een dictionary waar het tweetal met een lus doorheen wil. Dat heeft alleen vwo gezien (D1.16, opdracht 6). Havo kiest dan een lijst van dictionaries.

## Het menu: voorbeelden per idee

Dit zijn voorbeelden, geen norm. Een ander ontwerp dat aan de criteria voldoet, is goed.

| Idee | Gegevens (één voorbeeld) | Functies van de kern: naam (erin; eruit) |
| --- | --- | --- |
| 1 Woordjes overhoren | lijst van dictionaries: `{"nl": "hond", "en": "dog"}` | `overhoor` (één woord; `True` of `False`), `overhoor_alles` (de lijst; de score), `geef_oordeel` (score, aantal; een tekst) |
| 2 Cijferoverzicht | lijst van dictionaries: `{"vak": "wiskunde", "cijfer": 6.5}` | `vraag_cijfer` (niets; één cijfer als dictionary), `toon_cijfers` (de lijst; niets, laat zien), `gemiddelde` (de lijst; een getal) |
| 3 Kantinekassa | dictionary met prijzen: `{"broodje": 2.50, "soep": 1.75}`; de bestelling is een lijst van dictionaries: `{"product": "broodje", "aantal": 2}` | `vraag_bestelling` (niets; de bestelling), `bereken_totaal` (de bestelling; een getal), `toon_bon` (de bestelling; niets, laat zien) |
| 4 Stembus | lijst van dictionaries: `{"naam": "pretpark", "stemmen": 0}` | `toon_opties` (de lijst; niets, laat zien), `tel_stemmen` (de lijst; een getal), `zoek_winnaar` (de lijst; een naam) |
| 5 Dobbelspel | een lijst met de punten per beurt: `[9, 0, 14]` | `gooi` (niets; een getal van 1 tot en met 6), `speel_beurt` (het totaal tot nu toe; de punten van de beurt), `tel_op` (de lijst; het totaal) |
| 6 Tekstavontuur | de rugzak is een lijst met teksten: `["sleutel", "lamp"]` | `kies` (een vraag en twee keuzes; de gekozen tekst), `zit_in` (de rugzak, een voorwerp; `True` of `False`), `toon_rugzak` (de rugzak; niets, laat zien) |

Opmerkingen bij de ideeën:

- **Woordjes overhoren** lijkt op de quiz van D1.19. Dat is goed voor wie steun nodig heeft. Een dictionary `{"hond": "dog"}` ligt voor de hand, maar met een lus door een dictionary lopen heeft alleen vwo gezien.
- **Cijferoverzicht:** het gemiddelde van een lege lijst geeft een `ZeroDivisionError`. Dat is een mooi randgeval voor de tests van les 2.
- **Kantinekassa:** de prijzen staan als constante bovenaan (D1.20). Een product dat niet bestaat, geeft een `KeyError`; eerst vragen met `in` (D1.16).
- **Stembus:** een stem met een nummer dat niet bestaat, geeft een `IndexError`. Het weigeren van zo'n stem is een goede eerste uitbreiding.
- **Dobbelspel:** havo voldoet met `random` aan de eis "bestand of bibliotheek". Vwo heeft een bestand nodig (een record) en een lijst van dictionaries; dat kan met een lijst van spelers: `{"naam": "Sam", "punten": 0}`.
- **Tekstavontuur:** het verhaal groeit snel uit de hand. Drie plekken is genoeg voor de kern. Voor vwo: de plekken in een lijst van dictionaries (`{"naam": "schuur", "tekst": "…", "voorwerp": "sleutel"}`).

**Zo haalt elk idee de basiseisen.** De kernen hierboven hebben drie functies en nog geen bestand of bibliotheek (alleen het dobbelspel gebruikt `random`). Wat er bij de uitbreidingen bij moet komen:

| Idee | Havo: een bestand of een bibliotheek | Vwo: een lijst van dictionaries, een tekstbestand, een vierde functie |
| --- | --- | --- |
| 1 Woordjes overhoren | `random.shuffle` voor een willekeurige volgorde | de woorden lezen uit een bestand (`lees_woorden`) |
| 2 Cijferoverzicht | de cijfers wegschrijven naar een bestand, één per regel | de cijfers bewaren en bij de start weer inlezen (`lees_cijfers`, `bewaar_cijfers`) |
| 3 Kantinekassa | de bon naar een bestand schrijven | de bon in een bestand (`bewaar_bon`); de bestelling is al een lijst van dictionaries |
| 4 Stembus | de uitslag naar een bestand schrijven | de uitslag bewaren (`bewaar_uitslag`) |
| 5 Dobbelspel | heeft `random` al | een lijst van spelers als dictionaries, en een record in een bestand |
| 6 Tekstavontuur | toeval met `random`, of de afloop naar een bestand schrijven | de plekken als lijst van dictionaries, de afloop in een bestand |

Voor havo is alleen schrijven naar een bestand genoeg; dat is D1.18. Een lijst van dictionaries teruglezen uit een bestand vraagt `split(";")`, en dat heeft alleen vwo gehad (D1.18, opdracht 6). Hoe dat moet, staat op het werkblad van D1.24 onder "Gegevens bewaren in een bestand". Een havo-tweetal dat zijn gegevens wil teruglezen, kiest een lijst met teksten of gebruikt dat stuk, met de afspraak dat beide leerlingen elke regel ervan kunnen uitleggen.

**Een eigen idee** keur ik goed als het met alleen tekst werkt, de kern in één les te bouwen is, en er een lijst of dictionary nodig is. Twijfel ik, dan vraag ik het tweetal de drie kern-eisen hardop te zeggen. Lukt dat niet binnen een minuut, dan kiezen ze uit het menu. Ideeën die ik afwijs: alles met plaatjes, geluid of internet, en spellen waarvan de regels niet in drie zinnen passen.

## De controlemomenten

- **Slide 2:** B (R). **Slide 8:** C (T1). **Slide 9:** A (T2). **Slide 11:** B (T2). De betekenis van de foute antwoorden staat in de notities bij de slides.
- **Slide 3:** A, B en D. Een ander derde element is goed als het klein is en al iets doet (bijvoorbeeld E). C als eerste keuze is niet goed: zonder toevoegen valt er niets te bewaren.

## Stap 7 (extra)

(I) Goed is een invoer met de functie die hem moet opvangen, bijvoorbeeld: een cijfer `zeven` in woorden, bij `vraag_cijfer`. Of: het gemiddelde van een lege lijst, bij `gemiddelde`. Niet alles kan de klas al opvangen; dat opschrijven is ook goed.

## Exit-ticket

1. (T2, doel 1) Bijvoorbeeld (cijferoverzicht): "Het programma geeft het gemiddelde van alle cijfers." Test: de cijfers 6 en 8 staan in de lijst, ik kies `g` en zie 7.0. Veelgemaakte fouten: een eis zonder getal of invoer ("het programma rekent goed"), een wens ("het moet leuk zijn") en een test zonder verwachte uitkomst.
2. (T1, doel 2) Bijvoorbeeld: `gemiddelde`, erin de lijst met cijfers, eruit een getal. Fout: "eruit: print het gemiddelde". Dan kan het hoofdprogramma er niets meer mee. Andere veelgemaakte fout: geen erin of eruit noemen, of de gegevens als "erin" schrijven.
3. (T1, doel 3) Aan het eind van les 2 werkt de kern (mijlpaal 3). Goed is ook: "het geraamte en twee van de drie functies", als het tweetal dat zo gepland heeft. Veelgemaakte fouten: "alles" (te groot voor één les) en een antwoord zonder naam van de typer.
4. Eigen antwoord. Wat ik vaak lees: "Mag ik thuis verder?" Ja, en dan krijgt je partner het programma vóór de volgende les, en staat in je logboek wat je deed.

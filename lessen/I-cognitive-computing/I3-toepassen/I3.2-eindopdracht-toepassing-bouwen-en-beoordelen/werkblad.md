# Werkblad I3.2: Eindopdracht, een toepassing bouwen en beoordelen

Namen: ............................................  Klas: ..............

Inleverdata (de docent vult in): mijlpaal 2 op ............ , mijlpaal 3 op ............ , alles ingeleverd op ............ , gesprek op ............ .

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## De opdracht

Je bouwt een toepassing met een model dat je zelf traint, en je beoordeelt hem. Je levert in:

1. het programma (met je data),
2. het beoordelingsverslag (sjabloon hieronder),
3. je logboek.

Je eigen voorbeelden zijn je trainingsdata. De voorbeelden van een ander tweetal zijn je testdata (zoals in I2.4 en I3.1).

Je werkt in een tweetal. Het beoordelingsgesprek en het logboek zijn voor ieder apart. Hoe zwaar de opdracht meetelt voor je schoolexamen, staat in het PTA van de school.

## Kies een route

**Route A: tekeningen (schrijven).** Je gebruikt je eigen `leer.py` en `voorbeelden.txt` uit I3.1. Kies twee letters of tekens, maak eigen tekeningen, en schrijf een programma dat een tekening vraagt en zegt welke het is, met zekerheid en "weet ik niet zeker". Voorbeeld: `herken_tekening.py` in de map `materiaal`.

**Route B: berichten (schrijven).** Je gebruikt `model.py` en `tekst.py` uit de map `materiaal`. Kies twee onderwerpen (bijvoorbeeld sport en school, of eten en muziek). Maak berichten in het formaat `label|bericht`, train het model, en schrijf een programma dat een bericht vraagt en zegt bij welk onderwerp het hoort. Voorbeeld: `herken_bericht.py`.

**Eigen idee.** Mag, als de data uit getallen of tekst bestaan, het model hetzelfde blijft en de drie vragen kloppen. Laat het eerst aan de docent zien.

## Planblad (mijlpaal 1, in de les)

**Probleem in één zin:** ........................................................................

**De drie vragen** (zoals in I2.6):

| vraag | antwoord |
| --- | --- |
| 1 Kun je de regel opschrijven? | |
| 2 Zijn er veel goede voorbeelden? Van wie komen ze? | |
| 3 Wat kost een verkeerde uitkomst, en wie wordt erdoor geraakt? | |
| Conclusie: regels, model of mens (met hulp van een model)? | |

**Het plan in vier regels:**

1. Probleem en keuze: ........................................................................
2. Data: wij maken ...... voorbeelden per klasse; ...... voorbeelden van een ander tweetal gebruiken we voor de test.
3. Test: we noteren de score op onze trainingsdata én op de testdata van een ander tweetal, en verklaren minstens één fout.
4. Grens: als het model niet zeker is, dan ........................................................................

**Planning** (havo ongeveer 3 uur thuis, vwo ongeveer 4 uur):

| stap | wie | wanneer | tijd |
| --- | --- | --- | --- |
| Data maken | | | 45 of 60 minuten |
| Model en toepassing bouwen | | | 45 minuten |
| Testen op andermans data | | | 30 of 45 minuten |
| Verslag schrijven | | | 60 of 75 minuten |

## De mijlpalen

| Mijlpaal | Wat de docent ziet | Paraaf en datum |
| --- | --- | --- |
| 1 Plan goedgekeurd | planblad met de drie vragen, vier regels en planning | |
| 2 Het model werkt | eigen data, model getraind, de toepassing geeft antwoord én zekerheid, "weet ik niet zeker" werkt | |
| 3 Getest | score op eigen en andermans data, minstens één fout verklaard | |
| 4 Ingeleverd en besproken | verslag, programma, data en logboek ingeleverd, gesprek geweest | |

## Eisen aan je programma

| | havo | vwo |
| --- | --- | --- |
| Data | minstens 8 voorbeelden per klasse, eigen werk | minstens 12 voorbeelden per klasse, eigen werk |
| Toepassing | vraagt een invoer, geeft een antwoord met zekerheid, zegt "weet ik niet zeker" | idem, en de drempel voor "weet ik niet zeker" is onderzocht (wat gebeurt er bij een andere drempel?) |
| Test | score op eigen en andermans data, minstens één fout verklaard | idem, plus een verwarringstabel en één verbetering met een meting |
| Vooroordeel | één groep of soort invoer die het model kan benadelen, met bewijs of een onderbouwde verwachting | analyse met cijfers: score per groep, en een voorstel voor toezicht door een mens |

## Sjabloon beoordelingsverslag

Schrijf per kop een korte tekst. Een A4 volstaat voor havo, anderhalf A4 voor vwo. Plaats cijfers en een tabel waar het kan.

**1. Probleem en keuze.** Welk probleem lost je toepassing op? Beantwoord de drie vragen. Waarom een model en geen regels?

**2. De data.** Hoeveel voorbeelden per klasse? Wie maakte ze? Wat zit er niet in (wie of wat ontbreekt)?

**3. De toepassing.** Wat doet het programma, stap voor stap? Wat doet het bij "weet ik niet zeker", en bij welke drempel?

**4. De test.** De score op je trainingsdata en op de testdata (andermans data), in een tabel. Wat zegt het verschil? Is je model overfit? (vwo: verwarringstabel)

**5. Fouten.** Welke fout maakt het model? Welk gewicht of welk kenmerk verklaart dat? Wat heb je geprobeerd, en wat gebeurde er? (vwo: de meting)

**6. Vooroordelen en grenzen.** Wie of wat benadeelt het model? Hoe weet je dat? Waarvoor zou je het model niet gebruiken? Wie moet er kunnen nakijken en herstellen?

**7. Terugblik.** Wat ging goed? Wat doe je de volgende keer anders? Welke hulp had je (ook van een chatbot), en waarvoor?

## Zelfcontrole voor je inlevert

Zet een vinkje als het klopt.

- [ ] De score op de testdata (andermans data) staat in het verslag, naast die op je trainingsdata.
- [ ] Minstens één fout is verklaard met een gewicht of een kenmerk.
- [ ] De herkomst van de data staat erbij, en wat ontbreekt.
- [ ] Het programma zegt "weet ik niet zeker" als het model twijfelt.
- [ ] Er staat een grens in het verslag: waarvoor niet gebruiken, en wie moet kunnen nakijken.
- [ ] Je kunt elke regel code uitleggen, ook als een chatbot hielp.
- [ ] Het logboek is bijgehouden en de hulp staat erin.

## Logboek (ieder apart)

| datum | wat deed ik | wat deed mijn partner | welke hulp (ook chatbot) |
| --- | --- | --- | --- |
| | | | |
| | | | |
| | | | |
| | | | |

# Lesmodel: hoe elke les is opgebouwd

Elke les in deze map volgt hetzelfde model. Het combineert twee dingen: ontdekkend en visueel leren zoals in de video's van 3Blue1Brown, en zes principes van expliciete instructie. Dit bestand is de norm voor wie een les schrijft of naloopt, mens of AI. Waarom de les zo is opgebouwd, met de theorie erachter (semantische golf, conceptcheckvragen, PRIMM, scaffolding, flow), staat voor docenten in [Zo werken de lessen](zo-werken-de-lessen.md). Botsen de twee, dan geldt dit bestand.

## De zes principes

| # | Principe | Wat het betekent in een les | Waar je het terugziet |
| --- | --- | --- | --- |
| 1 | **Voorkennis activeren** | De les begint met iets wat de leerling al weet of heeft meegemaakt: een ophaalvraag of een ervaring van buiten school. Minstens één ophaalvraag reikt terug naar een eerdere unit, niet alleen naar de vorige les (spreiding). De eerste les van een unit opent met een overzichtsslide: wat komt er en hoe hangt het samen. In programmeerlessen is de opener bij voorkeur een traceervraag. | Lesplan: "Voorkennis activeren". Deck: de eerste slide na de titel. |
| 2 | **Heldere leerdoelen** | Twee of drie doelen, concreet en meetbaar ("Aan het eind van deze les kan de leerling …"), plus één zin over waarom het ertoe doet. Elk doel heeft één waarneembaar werkwoord ("weten", "kennen", "begrijpen" en "snappen" tellen niet), een succescriterium ("Je laat het zien door …") en een niveau uit de taxonomie van Bloom. Doel, oefening en controle zitten op hetzelfde niveau. Elk doel wordt in de les gecontroleerd. | Lesplan: "Leerdoelen". Deck: slide "Na deze les kun je …". |
| 3 | **Kleine stappen** | Nieuwe stof komt in stappen met elk één nieuw idee. Tussen twee stappen doet de leerling iets. Het lesplan zegt per stap ook wat er bewust nog niet bij komt. De docent legt nooit langer dan 15 minuten achter elkaar uit; daarna doet de leerling iets. | Lesplan: "Uitleg in kleine stappen" (tabel). |
| 4 | **Voordoen, hardop denken** | De docent lost een voorbeeld op en zegt daarbij wat hij denkt. Het lesplan geeft de zinnen letterlijk. Bij code spoor je regel voor regel na en noem je de waarden hardop. | Lesplan: "Voordoen (hardop denken)". Deck: een stap-voor-stap-animatie, één klik per denkstap. |
| 5 | **Begeleide inoefening en controle van begrip** | De klas oefent onder begeleiding (ik doe, wij doen, jij doet). De docent controleert of iedereen het snapt met wisbordjes, gerichte vragen of een exit-ticket, nooit met "zijn er vragen?". De norm: verder als ongeveer 80% het goed heeft. Zit de klas eronder, dan volgen corrigerende feedback en extra oefening voordat ze zelfstandig werken. Het lesplan zegt wat de foute antwoorden betekenen en wat je dan doet. | Lesplan: "Begeleide inoefening en controle van begrip". Deck: slides met `<Keuze>`. |
| 6 | **Zelfstandig werken** | Pas als de begeleide inoefening goed gaat, werken leerlingen alleen. Zo oefenen ze geen fouten in. Havo en vwo hebben een eigen route. De instructie zegt zes dingen (zie "Uitleg, controle en zelfstandig werken"), en de eerste twee minuten werkt iedereen zonder hulp. | Lesplan: "Zelfstandig werken". Werkblad. |

## Ontdekken en beeld

- **Eerst het probleem, dan de naam.** Een les opent waar het kan met een vraag, een spel of een verrassing waar de leerling zelf het idee in ontdekt. De vakterm komt daarna.
- **De leerdoelen mogen na de ontdekking komen**, als ze de ontdekking anders zouden verklappen. Ze staan altijd vóór de uitleg.
- **Elke les heeft minstens één beeld dat het idee draagt**: een animatie of een interactief onderdeel dat de docent bedient en waar de klas op reageert. Geen plaatje ter versiering.
- **Eerst voorspellen, dan kijken.** Voor de docent een animatie afspeelt, zegt de klas wat er gaat gebeuren.
- **Beweging legt uit.** Een animatie laat een volgorde, een verandering of een verband zien. Wat stilstaat net zo duidelijk is, staat stil.
- **Elke demo is voorspellen, waarnemen, verklaren.** Dit geldt ook voor live code, een simulatie en een unplugged-opdracht. De klas voorspelt, ik zeg waar ze op moet letten, ik laat het zien, en een leerling verklaart het verschil. Alleen "kijk maar" is te weinig.
- **Hele taak eerst** (naar keuze). Een les mag openen met de volledige taak, bijvoorbeeld het hele spel of het hele programma, en pas daarna in stukken uit elkaar halen.
- **Minstens één expliciete verbinding per les.** Ik zeg hardop hoe twee dingen samenhangen: twee weergaven van hetzelfde (stroomschema en code, zoekvraag en resultaat), de vorige les en deze, of de stof en de wereld van de leerling. In het lesplan staat dat onder "Uitleg in kleine stappen" in een regel `**Verbinding:**`, met de slide.
- **Een semantische golf.** De uitleg gaat van een concreet voorbeeld naar de vakterm en de regel (inpakken) en meteen weer terug naar een nieuw, concreet voorbeeld (uitpakken). Geen stap blijft alleen abstract: na elke regel volgt een geval waarop de leerling hem toepast.
- **Eén vaste term per begrip.** Ik wissel mijn woorden niet af ("lijst" of "array", "programma" of "algoritme"): wisselend taalgebruik van de docent veroorzaakt misconcepties.

## Vaste onderdelen per les

Een les is een map `lessen/<domein>/<unit>/<code>-<naam>/` met:

| Bestand | Inhoud |
| --- | --- |
| `slides.md` | Het Slidev-deck. Elke slide heeft sprekersnotities met de fase en de tijd. |
| `components/` | Vue-onderdelen die alleen bij deze les horen (animaties, interactieve demo's). |
| `lesplan.md` | Het lesplan met de vaste koppen hieronder. |
| `werkblad.md` | Opdrachten voor de leerling: begeleide inoefening, zelfstandig werk per niveau, extra. |
| `antwoorden.md` | Uitwerkingen van alle opdrachten en het exit-ticket, met veelgemaakte fouten. |

Het lesplan heeft altijd deze koppen, in deze volgorde:

1. `## Leerdoelen`
2. `## Lesverloop in één oogopslag`
3. `## Voorkennis activeren`
4. `## Uitleg in kleine stappen`
5. `## Voordoen (hardop denken)`
6. `## Begeleide inoefening en controle van begrip`
7. `## Zelfstandig werken`
8. `## Afsluiting (exit-ticket)`
9. `## Differentiatie havo/vwo`
10. `## Misconcepties`
11. `## Materiaal`

Onder `## Zelfstandig werken` staat ook wat huiswerk is en hoe lang dat ongeveer duurt, en onder `## Lesverloop in één oogopslag` wat vervalt als de les uitloopt. De controlemomenten zijn genummerd; de sprekersnotities gebruiken dezelfde nummers.

**Inleiding.** Tussen de titel en de tabel staat een inleiding van 30 tot 90 woorden. Ze vertelt een collega die de les niet kent waar het om draait: wat de klas meemaakt, wat ze ontdekt en wat ze daarna kan. Begin met iets uit deze les (het spel, de vraag, het voorbeeld), niet met "In deze les". Geen slidenummers, geen eindtermen en geen huishoudelijke opmerkingen: die staan verderop. De exemplaren zijn B1.3 en, voor een heel domein, `lessen/B-grondslagen/domein.md`.

Daaronder staat een tabel met code, domein, eindtermen, niveau, duur, vorige en volgende les en voorkennis. `scripts/check_lessen.py` controleert dit.

### Wat onder welke kop staat

De elf koppen blijven staan. De regels uit de didactiekronde (december 2026) horen onder deze koppen, als lopende tekst of als subkop met `###`. Er komen geen nieuwe verplichte koppen bij.

| Kop | Dit staat er ook |
| --- | --- |
| Leerdoelen | Per doel een werkwoord, het niveau van Bloom tussen haakjes en "Je laat het zien door …". De doelen-slide toont werkwoord en criterium. |
| Lesverloop in één oogopslag | Daaronder een regel met het langste stuk uitleg achter elkaar (hoogstens 15 minuten). Naar keuze een `### Klassenmanagement` van twee regels: de openingsroutine en de drie stappen bij gedrag (benoem het gedrag, benoem de regel, benoem het gewenste gedrag). |
| Voorkennis activeren | Een ophaalvraag uit een eerdere unit. In programmeerlessen een traceer- of uitlegvraag, met wat een fout antwoord zegt over het niveau van de klas. |
| Uitleg in kleine stappen | De regel `**Verbinding:**`. Bij een demo: wat de klas voorspelt, waarop ze let en wat een leerling verklaart. |
| Voordoen (hardop denken) | De zinnen letterlijk. Bij code: regel voor regel, met de waarden hardop. |
| Begeleide inoefening en controle van begrip | Eén zin over wachttijd en beurten (zie hieronder) en per controlemoment de vervolgactie onder de 80%. |
| Zelfstandig werken | De zes punten van de instructie, de kolom `Soort` in de opdrachtentabel, een feedbackvraag op aanpakniveau en wat leerlingen onder de balk doen. |
| Afsluiting (exit-ticket) | Per vraag het doel, en een regel met de percentages per antwoord die ik na de les invul, met wat dat voor de volgende les betekent. |
| Differentiatie havo/vwo | De opdrachten per route, met het soort taak. |
| Misconcepties | Eerst een kleine tabel `Begrippen`, dan de misconceptietabel met vijf kolommen. |
| Materiaal | Bij een spel of hulpmiddel het doel dat het dient. Naar keuze als laatste onderdeel `### Evaluatie na de les`. |

**Begrippen.** Per kernbegrip van de les (nieuw of lastig) een rij: `Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld`. Hoogstens vier rijen.

**Misconcepties.** Kolommen: `Misconceptie | Herkennen | Voorkomen | Herstellen | Bron`. "Herkennen" is een controlevraag of antwoord uit de les. "Bron" is een link naar onderzoek dat de misconceptie beschrijft (auteur en jaar). Zonder bron geen rij; zie `briefs/misconcepties-bronnen.md`.

**Evaluatie na de les** (naar keuze, voor een les die ik zelf geef). Vul in na de les:

```markdown
### Evaluatie na de les

- Doelen gehaald (exit-ticket): vraag 1 … %, vraag 2 … %
- Wat zag ik van het denken van de leerlingen?
- Drie opvallende momenten:
- Wat verander ik de volgende keer?
```

## Tijdsverdeling van een les van 50 minuten

| Fase | Richttijd |
| --- | --- |
| Voorkennis activeren | 3 tot 5 min |
| Ontdekken | 5 tot 10 min |
| Leerdoelen | 1 tot 2 min |
| Uitleg en voordoen, afgewisseld met controle van begrip | 12 tot 15 min |
| Begeleide inoefening | 5 tot 8 min |
| Zelfstandig werken | 10 tot 15 min |
| Afsluiting met exit-ticket | 3 tot 5 min |

De docent praat nooit langer dan 15 minuten achter elkaar. Ontdekken, uitleg en voordoen horen daarom afgewisseld te worden met iets wat de leerling doet (wisbordvraag, tweetal, opdracht), ook binnen de 12 tot 15 minuten van de uitleg. De instructie voor het zelfstandig werken telt mee in de minuten van het zelfstandig werken.

Practicumlessen en projectlessen wijken hiervan af; het lesplan zegt dan waarom.

## Uitleg, controle en zelfstandig werken

**Controle van begrip**

- **Conceptcheckvragen.** Elk kernbegrip uit de tabel `Begrippen` krijgt in de les minstens één conceptcheckvraag: een korte gesloten vraag die je alleen goed beantwoordt als je het begrip snapt ("Is dit een voorbeeld van …, ja of nee?"). Bouw hem uit de kolommen Voorbeeld en Geen voorbeeld. Elk fout antwoord hoort bij een misconceptie uit de tabel.
- Iedereen antwoordt: op een wisbordje, met stoplichtbekers (groen: ik snap het, oranje: bijna, rood: nee) of op een briefje. Een mondelinge vraag stel ik naast de wisbordjes, niet in plaats ervan.
- Na een vraag wacht ik minstens drie seconden. Bij een vraag die nadenken vraagt, langer. Ik kies de leerling willekeurig (naamstokjes) en laat een goed antwoord door een tweede leerling in eigen woorden herhalen.
- Onder de 80% geef ik eerst corrigerende feedback (een ander voorbeeld, een andere weergave) en een extra opgave. Daarna pas begint het zelfstandig werken. Leerlingen die dan nog onder de balk zitten, werken met mij aan de makkelijkste opdracht.

**De instructie voor zelfstandig werken** zegt zes dingen, in het lesplan én op de slide:

1. wat: welke opdrachten, per route;
2. hoe: alleen of in een tweetal, en de eerste twee minuten zonder hulp;
3. hoe lang: de timer;
4. hulp: eerst je buur, dan de docent;
5. wat er met het werk gebeurt;
6. wat je doet als je klaar bent.

Op de slide staan hoogstens vier korte punten (zeven woorden per punt, dertig woorden samen); de rest zeg ik.

**Hulp in drie stappen.** Eerst een hint in de vorm van een vraag ("Wat moet je doen?", "Hoe controleer je dat?"), dan de eerste stap samen, pas daarna de uitleg. De eerste stappen staan ook als hints op het werkblad, zie "Hints" hieronder. Hulp die de leerling echt nodig heeft, zoals een regel of een formule, staat als kader bij de opdracht.

**Dit leer je.** Onder de regel met naam en klas staat op elk werkblad één zin: `**Dit leer je.** …`, in gewone woorden, hoogstens twintig, zonder de ontdekking te verklappen. De site toont hem ook in de lessenlijst.

**Hints.** Onderaan het werkblad staat `## Hints`, met per opdracht hoogstens drie punten in precies deze vorm: `- **Opdracht 2, hint 1.** …`. De eerste is een vraag of een aanwijzing waar je moet kijken, de laatste doet de eerste stap voor. Een hint verklapt het antwoord niet. De site zet elke hint dichtgevouwen onder zijn opdracht en stopt met bouwen als de vorm niet klopt; op papier staan ze achteraan.

**Extra opdracht.** De laatste opdracht heet `(extra)` en vraagt verder denken, geen meer van hetzelfde.

**Differentiatie.** Elke opdracht in de tabel van "Zelfstandig werken" heeft een soort: `demo` (voordoen), `vastzetting` (oefenen met hetzelfde type), `verdieping` (nieuwe situatie) of `synthese` (zelf iets bouwen of beredeneren). Een les met meerdere routes mag de leerling de route laten kiezen na een zelfcheck met sterren. De routes houden elke leerling in de zone van de naaste ontwikkeling: de opdracht is net te moeilijk om zonder steun te doen, en de steun (voorbeeld, aanvullen, leeg) bouwt af. Zo blijft de uitdaging passen bij wat de leerling kan (flow).

## Lezen, uitleggen, schrijven (programmeerlessen)

Dit onderdeel geldt voor programmeerlessen: alle lessen in domein D en elke les waarvan het werkblad code laat lezen of schrijven. Bij een andere les gelden de regels voor de opdrachten die code bevatten. Beginnende programmeurs leren eerst code nalopen (traceren), dan in woorden uitleggen wat die doet, en pas dan zelf schrijven. Bij een nieuwe constructie, zoals de eerste lus of functie, vallen leerlingen een stap terug.

1. **Opener.** Een traceervraag ("welke waarde heeft `x` hierna?") of een uitlegvraag ("wat doet dit stukje code, in gewone woorden?"). Wie fout naloopt, is nog niet klaar om te schrijven.
2. **Volgorde per nieuwe constructie.** Werkblad en lesplan gaan van traceren via uitleggen naar schrijven. Het lesplan en `antwoorden.md` zeggen welke van de drie een opdracht is; het werkblad niet, want de leerling heeft aan dat label niets.
3. **Afbouwen.** Eerst een uitgewerkt voorbeeld, dan een aanvulopdracht (code met gaten of een deels ingevulde tabel), dan een lege opdracht.
4. **PRIMM.** De volgorde hierboven is het PRIMM-model (Sentance, Waite en Kallia 2019): voorspellen (wat komt er op het scherm?), uitvoeren (draai het en vergelijk), onderzoeken (regel voor regel, met waarden), aanpassen (verander een werkend programma of herstel fouten) en maken (een leeg programma voor een nieuw probleem). Elke nieuwe constructie krijgt minstens één aanpasopdracht vóór de eerste lege opdracht.
5. **Tweetallen.** Bij programmeren werken leerlingen in een tweetal met twee rollen: de bestuurder typt en zegt wat hij doet, de navigator denkt mee en let op fouten. Ze wisselen ongeveer elke 5 minuten. Ik stel de tweetallen samen en leg uit waarom.

## Feedback en toetsing

- **Tijdens het oefenen opmerkingen, achteraf pas cijfers.** Een cijfer naast een opmerking haalt het effect van de opmerking weg. Een les geeft dus geen cijfer.
- **Drie vragen.** Waar ga ik heen (doel en criterium)? Hoe sta ik ervoor? Wat is mijn volgende stap? Feedback gaat over de taak, de aanpak of het zelf sturen van het leren, nooit over de persoon. Het lesplan noemt bij "Zelfstandig werken" minstens één feedbackvraag op het niveau van de aanpak, zoals "Hoe controleer je dat?".
- **RTTI.** Elke vraag van het exit-ticket en elke opdracht op het werkblad krijgt in `antwoorden.md` een label achter de letter, bijvoorbeeld "**a.** (T1)". R is reproductie (iets uit de les herhalen). T1 is toepassing in een bekende situatie (geoefende routine). T2 is toepassing in een nieuwe situatie (zelfde idee, andere vorm). I is inzicht (uitleggen, beredeneren, beoordelen in een onbekende situatie). Een vraag zonder niveau, zoals "Wat snap je nog niet?", krijgt geen label.
- **Toets.** Bij een toets hoort een toetsmatrijs (onderwerpen tegen RTTI-niveau, gewogen naar lestijd) en een antwoordmodel waarmee een collega hetzelfde nakijkt.
- **Exit-ticket als terugkoppeling vooruit.** Na de les noteer ik per antwoord het percentage. De regel in het lesplan zegt wat dat betekent voor het begin van de volgende les.

## Taal

Casper vond veel zinnen stroef (december 2026). Een taalronde over domein B, met Onze Taal en de Woordenlijst als norm, vond steeds dezelfde fouten. Schrijf meteen zo:

- **Geen kommaschakels.** Twee hoofdzinnen krijgen een punt, puntkomma, dubbele punt of "en", "want", "dus" ertussen. Fout: "De kleinste gaat erachter, die wijzer schuift door."
- **Een bijzin vooraan krijgt een komma voor de hoofdzin** ("Wat overblijft, is een terminal"). Geen komma tussen onderwerp en werkwoord in een gewone zin.
- **Docentteksten zijn hele zinnen.** Het lesplan spreekt de docent aan met "je" of in de gebiedende wijs ("Begin pas als …"); de sprekersnotities in `slides.md` zijn in de ik-vorm, want dat is de tekst van de docent zelf. Niet "Klas zegt voor", "Alleen starten als …", "Minder dan 80% goed: slide 4" of een kale infinitief. Wel "De klas zegt het mee", "Heeft minder dan 80% het goed, laat dan slide 4 nog eens zien."
- **Citaten van de docent klinken als gesproken Nederlands** tegen vijftienjarigen, niet als een vertaling.
- **Koppen en lijstpunten blijven kort, maar zijn natuurlijke zinsdelen** met lidwoord: "Het ergste geval", niet "Ergste geval"; "Dat kan, maar …", niet "Kan, maar …".
- **"Dezelfde" of "hetzelfde"**, nooit een kaal "zelfde". De/het-woorden en "die/dat" kloppen.
- **"Voordat"** als voegwoord, niet "voor ik klik". **"Vóór"** met accent als het voorzetsel verwarring geeft.
- **Aaneen:** veelgemaakt, zoekapp, woordenboekapp, klikgestuurd, hulpvragen. **Met streepje:** havo-leerling, vwo-route.
- **Geen leenvertalingen:** "begroting" voor tijd (wel "tijdsindeling"), "Tijdsom" (wel "Samen:" of "Totale tijd:"), "op alfabet" (wel "in alfabetische volgorde"), "buurman" voor een kaart (wel "buur"), "het eerst/het laatst" voor volgorde (wel "als eerste/als laatste"), "steekt op" zonder lijdend voorwerp (wel "houdt het bordje omhoog").
- **Een getal rekent niet:** "wordt eerst uitgerekend". Een zin heeft een onderwerp: "Daarom staat Python alleen … toe".
- **Getallen onder de tien voluit in lopende tekst**, nooit een zin met een cijfer beginnen. Code en uitvoer van code blijven precies zoals ze zijn.

Daarna bleek dat goede spelling niet genoeg is: een kop als "Twee wijzers bewaken het stuk" klopt, maar geen docent zegt het zo. Lees elke slide hardop en loop de checklist in [`briefs/natuurlijk-nederlands.md`](briefs/natuurlijk-nederlands.md) langs: geen vertaalde beeldspraak, wie doet wat, één woord per begrip, koppen die je hardop zou zeggen.

## Checklist voor de reviewer

Een les is klaar als alle punten kloppen.

**Principes**

- [ ] De les opent met een ophaalvraag of ervaring die bij de nieuwe stof hoort, en iedereen moet antwoorden.
- [ ] Er zijn twee of drie leerdoelen, elk met een werkwoord dat je kunt waarnemen, en een "waarom".
- [ ] Elk leerdoel wordt in de les gecontroleerd en komt terug in het exit-ticket of het werkblad.
- [ ] Elke uitlegstap heeft één nieuw idee. Er staan nooit twee nieuwe begrippen op één slide.
- [ ] Het voordoen heeft uitgeschreven hardop-denkzinnen.
- [ ] Er zijn minstens drie controlemomenten waarbij iedereen antwoordt, met de goede antwoorden, de betekenis van foute antwoorden en een vervolgactie.
- [ ] De goede antwoorden van opeenvolgende `<Keuze>`-vragen hebben niet steeds dezelfde letter.
- [ ] Elk leerdoel is na de uitleg gecontroleerd met een moment waarbij iedereen antwoordt of in het exit-ticket. Een voorspelling vóór de uitleg telt niet.
- [ ] Zelfstandig werken begint pas na een controlemoment, en het lesplan zegt wat je doet als dat tegenvalt.
- [ ] De minuten van het zelfstandig werken zijn per opdracht en per route begroot, met opstarten van de computer meegeteld.
- [ ] Elk leerdoel heeft een waarneembaar werkwoord, een niveau van Bloom en "Je laat het zien door …". Doel, oefening en controle zitten op hetzelfde niveau, en de doelen-slide toont werkwoord en criterium.
- [ ] Het lesverloop noemt het langste stuk uitleg achter elkaar, en dat is hoogstens 15 minuten.
- [ ] Er is minstens één ophaalvraag uit een eerdere unit. In een programmeerles is de opener een traceer- of uitlegvraag.
- [ ] Bij elk controlemoment antwoordt iedereen. Er staat nergens "zijn er vragen?", en het lesplan noemt wachttijd en willekeurige beurten.
- [ ] Het lesplan zegt wat de klas onder de 80% krijgt: corrigerende feedback en extra oefening vóór het zelfstandig werken.
- [ ] De instructie voor het zelfstandig werken noemt de zes punten, in het lesplan en op de slide (vier punten, zeven woorden per punt).
- [ ] De opdrachten in "Zelfstandig werken" hebben een soort (demo, vastzetting, verdieping, synthese), en het lesplan noemt een feedbackvraag op het niveau van de aanpak.
- [ ] Het lesplan heeft de regel `**Verbinding:**` met een expliciete verbinding en de slide waar die valt.
- [ ] Elke demo is voorspellen, waarnemen, verklaren, en de sprekersnotities zeggen waarop de klas let.
- [ ] De uitleg is een semantische golf: na elke regel of vakterm volgt een nieuw, concreet voorbeeld waarop de leerling hem toepast.
- [ ] Elk kernbegrip uit `Begrippen` heeft een conceptcheckvraag in de les, gebouwd uit voorbeeld en geen voorbeeld.
- [ ] Het exit-ticket heeft per vraag het doel, en een regel met de percentages per antwoord en wat ik dan aan het begin van de volgende les doe. Beloof niets over de inhoud van de volgende les dat daar niet staat.
- [ ] `antwoorden.md` zet een RTTI-label (R, T1, T2 of I) bij elke vraag van het exit-ticket en elke opdracht van het werkblad.
- [ ] De misconceptietabel heeft de kolommen Misconceptie, Herkennen, Voorkomen, Herstellen en Bron. De tabel `Begrippen` noemt één vaste term per kernbegrip, en de slides en het werkblad gebruiken die term.
- [ ] In een programmeerles gaan de opdrachten per nieuwe constructie van traceren via uitleggen naar schrijven, bouwt de steun af (voorbeeld, aanvullen, leeg), komt er een aanpasopdracht vóór de eerste lege opdracht (PRIMM) en zijn tweetallen met bestuurder en navigator door de docent samengesteld.
- [ ] Het werkblad volgt "Helderheid": één handeling per vraag, geen labels voor de docent, hints onderaan, alles wat de leerling nodig heeft staat erop.
- [ ] Een spel of hulpmiddel in de les noemt het doel dat het dient. Is er geen doel, dan vervalt het.
- [ ] Motivatie: de les zegt waarom de stof ertoe doet (relevantie), heeft een uitdaging op het niveau van de route (uitdaging), laat de leerling ergens kiezen, zoals de route of een extra opdracht (keuze), en geeft binnen de les terugkoppeling (feedback).

**Ontdekken en beeld**

- [ ] De leerling ontdekt het kernidee voordat het een naam krijgt.
- [ ] Er is minstens één animatie of interactief onderdeel dat het idee draagt.
- [ ] Het beeld is hetzelfde bij vooruit klikken, terug klikken en direct naar de slide springen.

**Inhoud**

- [ ] De eindtermen in het lesplan bestaan in `eindtermen.json` en passen bij wat de les doet.
- [ ] De inleiding klopt met de les en is voor deze les geschreven: met een andere titel erboven zou ze niet meer passen.
- [ ] Alles is vakinhoudelijk juist. Code is uitgevoerd, antwoorden zijn nagerekend.
- [ ] Het verschil tussen havo en vwo is benoemd.
- [ ] De les sluit aan op de vorige en de volgende les in `curriculum.md`.
- [ ] Wat de les belooft over de volgende les (bespreken, aftekenen, terugkomen op) staat ook echt in het lesplan van die les.

**Vorm**

- [ ] Nederlands, korte zinnen, "je" en "jij" voor de leerling.
- [ ] De taal volgt de regels onder "Taal": geen kommaschakels, notities in hele zinnen, geen leenvertalingen.
- [ ] Elke slide is één bewering of één vraag. De koptekst is een zin van hoogstens tien woorden.
- [ ] Een slide die naar "regel N" verwijst, toont regelnummers bij de code.
- [ ] De tijden in het lesplan tellen op tot de lesduur.
- [ ] De controlemomenten hebben in de sprekersnotities hetzelfde nummer als in het lesplan.
- [ ] Het lesplan zegt wat vervalt als de les uitloopt, en hoeveel huiswerk elke route ongeveer is.

## Didactiekronde (december 2026)

Zo breng je een bestaande les op één lijn met dit model. Voorbeeld: [B1.3](lessen/B-grondslagen/B1-algoritmen/B1.3-binair-zoeken/lesplan.md). Tags: **[L]** alleen `lesplan.md`, **[S]** ook `slides.md` (sprekersnotities of slide), **[W]** `werkblad.md`, **[A]** `antwoorden.md`.

1. **[L, S] Leerdoelen.** Per doel een waarneembaar werkwoord (geen "weten", "kennen", "begrijpen", "snappen"), het niveau van Bloom tussen haakjes en "Je laat het zien door …". Zet werkwoord en criterium ook op de doelen-slide, in dezelfde lijst (hoogstens vier punten, zeven woorden per punt). Controleer dat een controlemoment of het exit-ticket elk doel op hetzelfde niveau toetst. Klopt dat niet, pas dan het doel aan, niet het exit-ticket.
2. **[L, S-notities] Voorkennis.** Voeg een mondelinge ophaalvraag uit een eerdere unit toe (lesplan en notities van de opener-slide). Gaat de les over code en is de opener geen traceer- of uitlegvraag, maak hem dan wel een traceervraag. Anders laat je de opener staan.
3. **[L] Verbinding.** Voeg onder "Uitleg in kleine stappen" één regel `**Verbinding:**` toe voor een verbinding die de les al maakt (weergave naar weergave, vorige les, leefwereld), met de slide.
4. **[L, S-notities] Demo's.** Staat er een demo of animatie waar de klas eerst voorspelt, zeg dan in de notities waarop de klas let en wie verklaart. Maak geen nieuwe voorspelling als de les er geen heeft.
5. **[L] Voordoen van code (programmeerles).** Zeg in het lesplan dat ik de code regel voor regel naloop en de waarden hardop noem, en wat ik doe als leerlingen afhaken.
6. **[L] Lesverloop.** Voeg een regel toe met het langste stuk uitleg achter elkaar. Is dat meer dan 15 minuten, verplaats dan een controlemoment of de overgang naar een opdracht, en laat de totale 50 minuten gelijk.
7. **[L] Begeleide inoefening.** Zeg in één zin dat iedereen antwoordt, dat ik minstens drie seconden wacht en de beurt willekeurig geef, en dat "zijn er vragen?" niet het controlemoment is. Zorg dat elk controlemoment onder de 80% een vervolgactie heeft.
8. **[L, S] Zelfstandig werken.** Schrijf de zes punten van de instructie (wat, hoe, hoe lang, hulp, wat gebeurt met het werk, wat als je klaar bent) in het lesplan, met twee minuten zonder hulp. Zet ze ook op de "Nu jij"-slide: hoogstens vier punten van zeven woorden en dertig woorden samen, met de bestaande timer. Laat de bestaande routes en minuten staan.
9. **[L] Opdrachtentabel.** Voeg de kolom `Soort` toe (demo, vastzetting, verdieping, synthese). Voeg één feedbackvraag op het niveau van de aanpak toe, en zeg wat leerlingen onder de 80% doen: eerst met mij aan de makkelijkste opdracht.
10. **[W] Werkblad.** Vervangen door de helderheidsronde hieronder: hints onderaan en geen labels op het werkblad. Zet de opdrachten per constructie van traceren via uitleggen naar schrijven als dat zonder herschrijven kan.
11. **[L, A] Exit-ticket.** Zet bij elke vraag het doel. Voeg in het lesplan een regel toe waarin ik na de les het percentage per antwoord noteer ("Goed … %, fout … %") en wat ik dan aan het begin van de volgende les doe. Beloof niets over de inhoud van de volgende les dat daar niet staat. Zet in `antwoorden.md` de veelgemaakte foute antwoorden bij de vraag.
12. **[A] RTTI.** Zet achter elke opdrachtletter en elke exit-ticketvraag in `antwoorden.md` een label: (R), (T1), (T2) of (I). Een vraag als "Wat snap je nog niet?" krijgt geen label.
13. **[L] Misconcepties.** Maak van de tabel `Misconceptie | Herkennen | Voorkomen | Herstellen | Bron`. De oude kolom "Wat helpt" wordt Herstellen. Verzin Voorkomen en Bron niet: een bron is een echte, geopende verwijzing; zonder bron gaat de rij eruit. Voeg boven de tabel een tabel `Begrippen` toe voor de twee of drie kernbegrippen, met één vaste term per begrip. Controleer dat de slides en het werkblad die term gebruiken.
14. **[L] Materiaal.** Noem bij een spel of hulpmiddel het doel dat het dient (bijvoorbeeld "doel 3"). Een Unplugged-regel zegt dat al in "Gebruik": hooguit het doelnummer erbij.
15. **[L, S] Eerste les van een unit:** voeg een overzichtsslide toe (de voorstructurering: wat de unit oplevert en hoe de lessen samenhangen, hoogstens vier punten) direct na de opener, met een regel in het lesplan. **Niet toevoegen** tenzij Casper erom vraagt: `### Klassenmanagement`, `### Evaluatie na de les` en keuze-routes met sterren.
16. **Mag niet veranderen:** de inhoud van de les, code, antwoorden en getallen, het aantal klikken en de `clicks:`-waarden, de indices van `<Keuze>`, de tijden (behalve nodig voor punt 6) en de totale duur van 50 minuten. De rij "Gemaakt door" blijft gelijk.
17. **Controleer.** Draai `python3 scripts/check_lessen.py`. Heb je slides gewijzigd, draai dan `node scripts/kiek.mjs <code>` en kijk naar de gewijzigde slides (overloop, woordgrenzen).

## Helderheid (december 2026)

Casper (12 december 2026): leerlingen en docenten mogen op geen enkel moment twijfelen wat er van ze gevraagd wordt. Duidelijkheid gaat boven alles, en teksten en opdrachten gaan terug naar het minimum. Waar deze regels botsen met iets hierboven, gelden deze.

- **Werkblad.** Eén handeling per vraag, met het werkwoord vooraan. De kop zegt wat je doet; `(vwo)`, `(havo)` of `(extra)` staat in de kop als een opdracht niet voor iedereen is. Geen labels voor de docent (traceren, vastzetting, RTTI, huiswerk). Een regel, formule of voorbeeld die de leerling nodig heeft, staat als kader bij de opdracht. Alles om in te vullen staat op het blad. Hoogstens zeven opdrachten.
- **Lesplan.** De elf koppen blijven. Spreek de docent aan met "je". Elk deel bij een slide begint met `**Slide 8, 6 minuten.**`. Hoogstens drie zinnen per alinea; stappen als genummerde lijst. Niets dubbel, geen verantwoording die de docent niet nodig heeft. Wat vervalt bij tijdgebrek staat als kader `> **Loopt de les uit?** …` onder het lesverloop.
- **Geen "verzonnen".** Een app, persoon of dataset in een voorbeeld hoeft dat label niet.
- **Kleuren.** Decks en visualisaties gebruiken het merk van de site (wit, grijs, zwart en één blauw; `addon/styles/merk.css`). Noem in tekst geen kleur die op het scherm anders is.

De brief voor een ronde over bestaande lessen is [`briefs/helderheid.md`](briefs/helderheid.md); het voorbeeld is B1.3.

Bronnen: learning/teaching-didactics.md in deze repository (TU Delft lerarenopleiding: SL4210, SL4310, SL4315, SL4202, SL4200, SL3462, CS4225).

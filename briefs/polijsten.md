# Brief: polijsten (26 december 2026)

Doel: een docent die deze les nog nooit gaf, heeft na de dia's, het werkblad en het lesplan nul vragen. Een leerling die school lastig vindt, snapt elke zin in één keer en weet altijd wat de volgende stap is, ook als het niet lukt. En een leerling die snel denkt, blijft geboeid.

Lees eerst: `lesmodel.md` en `briefs/natuurlijk-nederlands.md`. De inhoud blijft: dezelfde leerdoelen, dezelfde ontdekking, dezelfde voorbeelden en getallen, tenzij ze fout zijn. **Maak de uitleg makkelijker, niet het denken.** De puzzel en het niveau van de opdrachten blijven staan.

## De vier lezers

Lees elke les vier keer en schrijf bij elke lezing op waar die lezer een vraag heeft. Los elke vraag op die ertoe doet.

1. **Alleen de titel.** Kan iemand zeggen waar de les over gaat? De titels zijn net herzien. Past er een niet bij de les, meld dat in je rapport en verander hem niet zelf.
2. **Een leerling die school lastig vindt.** Kent alleen de eerdere lessen, leest niet graag en haakt af bij een lange zin. Ziet alleen de dia's en het werkblad. Snapt die elke zin meteen? Weet die bij elke opdracht waar het antwoord moet komen, hoeveel en in welke vorm? Wat doet die als het niet lukt?
3. **Een leerling die snel klaar is en zich snel verveelt.** Is er iets te ontdekken? Is het antwoord niet al weggegeven in de titel, de eerste dia of een hint? Ligt er een vervolgopdracht die dieper gaat en geen herhaling is?
4. **Een docent die de les voor het eerst geeft,** met tien minuten voorbereiding. Weet die wat er klaar moet liggen, wat er bij elke dia gebeurt, wat een goed antwoord is, ook bij een open vraag, en wat er vervalt als de tijd op is?

## Wat je doet per bestand

### `slides.md` (en tekst in `components/*.vue`)

- **De titeldia** noemt het onderwerp: de kop is de titel van de les, of het deel voor de dubbele punt als dat alleen al duidelijk is. De regel eronder is de prikkelende vraag of zin die er nu als kop staat, of een andere die nieuwsgierig maakt. Verklap de ontdekking niet.
- Elke dia is te volgen zonder uitleg erbij: je ziet wat je ziet en wat je moet doen. Een open vraag aan de klas zegt hoe je antwoordt ("Schrijf één getal op.").
- De dia met de leerdoelen zegt in gewone woorden wat de leerling straks kan ("De lus met de hand volgen"), geen telegramstijl met een dubbele punt.
- `<Keuze>` heeft geen extra regel nodig als "Schrijf een letter op": de letters zeggen het al, en de docent zegt het. Zet geen `<div style=…>` om tekst voor wat ruimte: het thema regelt de afstand.
- Kop hoogstens tien woorden, tekst eronder hoogstens dertig, lijsten hoogstens vier punten.
- Bekijk de schermafbeeldingen (`blad-*.jpg`). Los op wat lelijk of onleesbaar is: tekst die botst, uitsteekt of te klein is, een lege of scheve dia, een beeld dat iets anders laat zien dan de zin ernaast.
- De dia "Nu jij" toont per route wat je in de les doet en het hele huiswerk (`Thuis havo: 3d en 5. Thuis vwo: 4 en 6.`), gelijk aan het lesplan.
- Notities alleen aanpassen waar ze niet meer kloppen of waar een docent na het lezen nog een vraag heeft.

### `werkblad.md` (de leerling leest)

- Onder de regel `Naam: … Klas: …` komt één zin die begint met `**Dit leer je.**`, in gewone woorden, hoogstens twintig woorden, zonder vakterm die de leerling nog niet kent. De site toont die zin ook in de lessenlijst, dus hij moet los te lezen zijn en mag de ontdekking niet verklappen. Voorbeeld: `**Dit leer je.** Je laat de computer iets herhalen zolang dat nodig is, zonder het zelf steeds over te typen.`
- Eén handeling per vraag, met het werkwoord vooraan, en een plek of vorm voor het antwoord.
- Onderaan komt `## Hints`, met per opdracht waar een leerling kan vastlopen een tot drie hints. Elke hint staat op een eigen regel, precies zo:

  ```markdown
  ## Hints

  Probeer het eerst zelf. Lees daarna één hint tegelijk.

  - **Opdracht 2, hint 1.** Kijk eerst alleen naar de rij met `ronde 1`. Wat is `laag` daar?
  - **Opdracht 2, hint 2.** Tel `laag` en `hoog` op en deel door 2. Rond naar beneden af.
  ```

  Een hint helpt één stap verder en verklapt het antwoord niet. De eerste is een vraag of een aanwijzing waar je moet kijken, de laatste doet de eerste stap voor. De site zet elke hint dichtgevouwen onder de opdracht; op papier staan ze achteraan.
- Geef in een uitlegblok niet het antwoord van een opdracht op hetzelfde blad: neem een ander voorbeeld. Heeft een opdracht iets nodig uit een eerdere les, herhaal dat dan in één regel.
- De snelle route begint niet met overschrijven van wat net op de dia stond.
- De laatste opdracht heet `(extra)` en is een echte volgende uitdaging: een vraag die verder denkt ("Bestaat er een geval waarin …?"), geen langere versie van een eerdere opdracht. Is de extra opdracht er niet of is hij meer van hetzelfde, vervang hem dan, met het antwoord in `antwoorden.md`. Nummers van de andere opdrachten blijven gelijk. Een `(extra)` elders op het blad mag blijven staan.

### `lesplan.md` (de docent leest)

- De site toont bovenaan alleen de leerdoelen, het materiaal en het lesverloop, en vouwt de rest dicht. Zorg dat die drie samen genoeg zijn om de les te plannen: het lesverloop noemt per fase wat de docent doet in hoogstens twaalf woorden, en het materiaal zegt precies wat en hoeveel er klaar moet liggen.
- Beantwoord elke vraag van lezer 4 op de plek waar die opkomt. Schrap daarvoor iets anders: dubbele zinnen, verantwoording, wat al in een tabel staat. Het lesplan wordt niet langer.
- Een code als D1.6 zegt een docent niets. Zet er bij de eerste keer bij wat daar gebeurde.
- **Zinnen per klik staan op één plek: de notities van de slide.** Staat er in het lesplan een tabel met wat je per klik zegt, zet dan wat in de notities ontbreekt daar neer en vervang de tabel door: `De zinnen per klik staan in de notities.` Vaste vragen aan de klas en wat je bij een fout antwoord doet, blijven in het lesplan. Notities verwijzen nooit naar een tabel in het lesplan.
- **De tijden kloppen.** De fasen passen samen in de lesduur, elke route past in de tijd voor zelfstandig werken, en bij "Loopt de les uit?" staat wat vervalt en waarom dat kan.
- Bij het materiaal staat wanneer je het werkblad uitdeelt. Verklapt het blad iets van de ontdekking, dan is dat erna.
- Is er huiswerk met de computer, dan staat er wat een leerling zonder computer thuis doet.
- De kopteksten en de tabelkolommen blijven zoals ze zijn.

### `antwoorden.md`

- Elke vraag heeft een antwoord. Bij een open vraag staat wat een goed antwoord minstens noemt. Reken alles na en draai code die je verandert.

### `verkennen.json`

- `intro` begint met **één vraag van hoogstens twaalf woorden** die de visualisatie beantwoordt, zonder het antwoord weg te geven ("Hoe weinig vakjes heb je nodig?"). Daarna hoogstens twee korte zinnen: wat je ziet en wat je doet. De site toont de vraag groot.
- De hoofdknop heet **Start** aan het begin en daarna **Volgende**. Pas teksten aan die iets anders zeggen.
- Vragen, antwoorden en onderschriften: gewone woorden, één ding per vraag. Slugs, componenten, stappen en instellingen blijven gelijk.

## Taal

Elke zin zou een goede docent zo hardop zeggen tegen een klas van vijftien. Gemiddeld hoogstens twaalf woorden per zin voor de leerling, zestien voor de docent. Geen vertaald Engels, geen naamwoordstijl, geen beeldspraak die je moet uitleggen, geen gedachtestreepjes. Eén woord per begrip, op elke plek hetzelfde.

## Grenzen

- Verander alleen wat beter wordt. Een zin die al goed is, blijft staan. Mik op hoogstens 180 gewijzigde regels per les (toegevoegd plus verwijderd, `git diff --numstat`).
- Feiten: alleen veranderen met een bron die je opent. Kun je iets niet nagaan, meld het dan.
- Alleen de mappen van jouw lessen. Geen `addon/`, `scripts/`, `curriculum.md`, `check_lessen.py`. Geen git, geen builds, geen berichten.
- Niets interns in de tekst en geen vaktermen voor hun les: `python3 scripts/check_lessen.py` moet slagen voor jouw lessen, en `python3 scripts/voorkennis.py <code>` zegt welke woorden een leerling al kent.

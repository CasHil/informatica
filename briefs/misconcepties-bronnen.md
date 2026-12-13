# Brief: een bron bij elke misconceptie (december 2026)

Elke misconceptie in een lesplan krijgt een echte bron: onderzoek dat laat zien dat leerlingen of beginners dit denken of doen. Wat geen bron heeft, gaat eruit. Geen rij met "hypothese" meer.

## Wat telt als bron

- **Ja:** onderzoek naar wat leerlingen of beginners denken: artikelen (ACM SIGCSE, ITiCSE, ICER, Koli Calling, TOCE, Computer Science Education, Informatics in Education, didactische tijdschriften van andere vakken voor wiskunde, natuurkunde of statistiek), proefschriften, concept inventories, overzichtsartikelen en boeken over vakdidactiek. Goede startpunten: Sorva (2012, *Visual Program Simulation in Introductory Programming Education*, bijlage A met ruim 160 programmeermisconcepties), Qian en Lehman (2017, *Students' Misconceptions and Other Difficulties in Introductory Programming*), du Boulay (1986), Kaczmarczyk e.a. (2010), Swidan, Hermans en Smit (2018), Miedema e.a. (SQL, 2021–2022), Taylor e.a. (2014, databases), Hazzan, Lapidot en Ragonis (*Guide to Teaching Computer Science*), de Raspberry Pi Foundation en het NCCE (onderzoeksoverzichten), Grover (red., *Computer Science in K-12*).
- **Ook ja, voor een feitelijke bewering in de rij** (de kolom Herstellen zegt iets over de wereld): de officiële bron zelf, zoals WCAG, een RFC, de wet of een overheidssite.
- **Nee:** blogs, forums, vraag-en-antwoordsites, AI-teksten, en een bron die je niet zelf hebt geopend.

Open elke bron (de tekst, of ten minste de samenvatting en het stuk waar het staat) en controleer dat hij **deze** misconceptie beschrijft, of een die er zo dicht bij ligt dat je de rij in dezelfde woorden kunt laten staan of licht kunt herschrijven. Een bron over het onderwerp in het algemeen is niet genoeg.

## Werkwijze per les

1. Lees `## Misconcepties` in het lesplan.
2. Zoek per rij een bron. Begin bij de startpunten hierboven en zoek daarna gericht (Google Scholar, ACM Digital Library, ERIC, Semantic Scholar). Zoek in het Engels: "misconception", "novice", "students", plus het begrip.
3. **Gevonden:** zet in de kolom `Bron` een link met auteur en jaar: `[Sorva (2012)](https://doi.org/…)`. Gebruik een DOI of een vaste URL. Staat het op een bepaalde pagina of in een bepaalde lijst, zet die erachter: `[Sorva (2012)](…), bijlage A, nr. 17`. Herschrijf de misconceptie licht als de bron haar iets anders beschrijft.
4. **Niet gevonden na echt zoeken** (minstens drie gerichte zoekopdrachten): haal de rij weg.
5. Heeft de tabel geen kolom `Bron` (sommige tabellen hebben er drie): maak er de vijf kolommen `Misconceptie | Herkennen | Voorkomen | Herstellen | Bron` van. Vul `Voorkomen` in met wat de les al doet om het te voorkomen; verzin geen nieuwe lesonderdelen.
6. Blijft er geen rij over, zoek dan één misconceptie uit de literatuur die bij het onderwerp van de les past en waar de les iets mee doet, en zet die erin. Een les zonder enige gedocumenteerde misconceptie (bijvoorbeeld een projectles) krijgt onder de kop één zin: `Voor deze les is geen onderzoek naar misconcepties gevonden.` en geen tabel.
7. Haal zinnen weg als "Alle misconcepties zijn hypotheses uit de praktijk."
8. Noteer elke bron in `feitencheck/misconcepties-<groep>.jsonl`, één regel per rij: `{"les": "D1.5", "misconceptie": "…", "bron": "Sorva (2012)", "url": "…", "waar": "bijlage A, nr. 17", "citaat": "een korte zin uit de bron"}`. Een weggehaalde rij: `{"les": …, "misconceptie": …, "weg": true, "gezocht": ["zoekopdracht 1", …]}`.

## Als een site je blokkeert

ACM, Springer, ResearchGate en sommige universiteitsrepositories weren geautomatiseerde bezoekers. Probeer de blokkade niet te omzeilen. Gebruik deze open routes:

- **OpenAlex** (open API, bedoeld voor geautomatiseerd gebruik): `https://api.openalex.org/works/doi:<DOI>?select=title,publication_year,authorships,abstract_inverted_index,open_access` geeft titel, auteurs, de samenvatting (zet de woorden op volgorde van positie) en `open_access.oa_url`. Zoeken: `https://api.openalex.org/works?search=<woorden>&select=...`.
- **Semantic Scholar API**: `https://api.semanticscholar.org/graph/v1/paper/DOI:<DOI>?fields=title,year,authors,abstract,openAccessPdf`.
- **Open kopieën**: arXiv, de eigen pagina van de auteur, de repository van de universiteit (bijvoorbeeld research.tue.nl, pure.tudelft.nl), CORE (`core.ac.uk`).
- **progmiscon.org** (Chiodini e.a., 2021, *A Curated Inventory of Programming Language Misconceptions*, https://doi.org/10.1145/3430665.3456343): elke misconceptiepagina (`https://progmiscon.org/misconceptions/Python/<Naam>/`) noemt de onderzoeksliteratuur. Citeer de oorspronkelijke studie als je die (of haar samenvatting) hebt geopend, anders de pagina van progmiscon.org zelf.

Een samenvatting is genoeg als ze de misconceptie zelf noemt. Noemt ze alleen het onderwerp, zoek dan verder naar de volledige tekst via de routes hierboven.

## Herstelronde

Een rij die eruit ging omdat de bron niet te openen was, is niet "zonder bron". Zet zo'n rij terug (de oorspronkelijke tekst staat in git, `git show 2ca4d9f4:tooling/projects/informatica/<pad>/lesplan.md`, of in het logbestand) zodra je via een route hierboven een bron vindt die haar beschrijft. Haal de zin "Voor deze les is geen onderzoek naar misconcepties gevonden." weg zodra er weer een rij staat.

## Wat niet verandert

Alleen de sectie `## Misconcepties` van het lesplan. De rest van de les, het werkblad, de slides en de antwoorden laat je staan, ook als een controlevraag elders een weggehaalde misconceptie noemt.

## Controleer

`python3 scripts/check_lessen.py 2>&1 | grep <lescode>` meldt niets voor jouw lessen.

## Verslag

Hoogstens 150 woorden: per domein hoeveel rijen een bron kregen en hoeveel eruit gingen, de vijf bronnen die je het meest gebruikte, en wat je niet kon oplossen.

## Herstelronde: werkwijze (december 2026)

Per les in jouw groep:

1. **Geblokkeerd:** zoek in het logbestand van de les de rijen met `"weg": true` waarvan de bron niet te openen was (Cloudflare, 403, betaalmuur, inlog, limiet). Zoek opnieuw via de open routes hierboven en zet de rij terug als je een bron vindt.
2. **"Geen onderzoek gevonden":** staat die zin in de les, zoek dan gericht naar minstens één gedocumenteerde misconceptie over het onderwerp van de les, eerst bij de weggehaalde rijen van die les, anders een nieuwe uit de literatuur waar de les iets mee doet (Herkennen en Herstellen verwijzen dan naar bestaande controlevragen of slides). Laat de zin alleen staan als je echt niets vindt, en noteer dan in het log wat je zocht.
3. **Zwakke bronnen:** een rij waarvan de bron het onderwerp uitlegt maar niet laat zien dat leerlingen of gebruikers dit denken (een analogie, de mening van de auteur zonder onderzoek, een beschrijving van het vak zelf), krijgt een betere bron of gaat eruit. Bekende gevallen: C5.1, H1.2, H1.4 en H3.1 (Sorva over objecten als analogie), O1.5 (Kempton), de rijen met Rague (2010), G1.6 (Cook, Clay Mathematics Institute).
4. **Preprints:** heeft een preprint (arXiv) inmiddels een gepubliceerde versie, citeer dan die.
5. Werk het logbestand bij: nieuwe of herstelde rijen als gewone regels, en zet bij een rij die terugkomt `"hersteld": true`.

Laat de rest van de les staan. Draai `python3 scripts/check_lessen.py 2>&1 | grep <lescode>`.

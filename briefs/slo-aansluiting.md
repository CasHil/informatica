# Brief: the course follows the SLO handreiking, nothing more and nothing missing

Casper's decision (12 December 2026): the SLO *Handreiking schoolexamen informatica havo/vwo* (<https://www.slo.nl/handreikingen/havo-vwo/handreiking-se-info-hv/>) is the source of truth for the course and its visualisations. Content beyond it is removed. Concepts the handreiking names for the kernprogramma get lesson material and, where a picture helps, a page on `/visualisaties/`.

Read first: `AGENTS.md` (this project: "Read first", "Building a lesson" and "Rules"), `lesmodel.md`, `briefs/verkennen.md` and `briefs/nieuwe-vis.md` (visualisation pages and new components), `briefs/natuurlijk-nederlands.md` and `briefs/taal.md` (Dutch).

## What the handreiking names per kern subdomain

Concept words as the handreiking writes them (checked 12 December 2026):

- **B1 Algoritmen:** algoritme, opeenvolging, keuze, herhaling, recursie, flowchart (ISO 5807-symbolen), pseudocode, variabelen, correctheid, precondities, postconditie, testen, efficiënter, rekentijd, complexiteit. Out of scope: proving an algorithm correct.
- **B2 Datastructuren:** "een aantal belangrijke datastructuren: tupels, records, rijen, lijsten en bomen"; datatype, elementaire datatypen, veldnamen, index, knopen, takken, wortel, bladeren, zoekalgoritmen. Compare on elegance and efficiency.
- **B3 Automaten:** eindige automaat, toestanden, begintoestand, eindtoestand, overgang, input; examples verkeerslicht and snoepautomaat.
- **B4 Grammatica's:** grammatica, alfabet, woord, productieregels, BN-vorm, (syntax)diagrammen, terminale en niet-terminale symbolen.
- **C1–C3:** doelstelling, informatie- en gegevensverwerking, identificatie, opslaan, zoeken, manipuleren, transporteren, tupel, rij, lijst. Gegevensmodelleren is outside the programme.
- **C4 Standaardrepresentaties:** talstelsel, grondtal, binair, decimaal, hexadecimaal, Romeinse getallen, kleurcode, geluidsfragment, sampelen, compressie, pixel- of bitmaprepresentatie, vectorrepresentatie, lossy, lossless, informatieverlies, notenschrift. Character encoding schemes (ASCII, Unicode) are outside the programme.
- **C5 Gestructureerde data:** relationele model, XML, zoektaal, SQL, Query by Example, XML-zoektaal.
- **D1–D2:** imperatieve taal, paradigma, opeenvolging, keuze, herhaling, variabelen, constanten, toewijzing, controlestructuren, procedures, functies, parameters, debuggen, correctheid, efficiëntie, leesbaarheid, commentaar, lay-out, betekenisvolle namen.
- **E1 Decompositie:** the three levels fysiek, logisch, toepassingen. Fysiek: werkgeheugen, processor, achtergrondgeheugen, rand- en netwerkapparaten, verbindingen; Von Neumann-architectuur. Logisch: operating system, talen/compilers, DBMS, netwerk. Toepassingen: toepassingsprogramma's, databases, webdiensten. "De TCP/IP-architectuur voor netwerken kent vijf lagen en de OSI-architectuur zelfs zeven."
- **E2 / F4 Security:** vertrouwelijkheid, integriteit, beschikbaarheid, onloochenbaarheid, SQL-injectie, DDoS-aanval, firewalls, onderscheppen, versleuteling, symmetrische en asymmetrische (public key) encryptie, risicoanalyse, maatregelen van vier soorten (preventie, detectie, repressie, correctie), schijfcrashes, phishing, wachtwoorddiscipline, virus, kwaadaardige software, USB-sticks; F4 relates threats and socio-technical measures to human factors.
- **F1 Usability:** heuristiek, vuistregel, gebruikersinterface, the ten heuristics of Nielsen.
- **F2 Maatschappelijke aspecten:** market pull, technology push, digitale fotografie, tablet, internetwinkelen, deeleconomie, internet of things, filterbubble, cyberpesten; place developments historically.
- **F3 Privacy:** privacy, big data, gestructureerde en ongestructureerde data, (koop)gedrag voorspellen, the constitution.
- **A3/A4:** samenwerken (waterval, agile, Scrum); beroepscodes, ethische dilemma's, the VRI gedragscode, vertrouwelijk omgaan met gegevens.

The keuzedomeinen (G–R) only have broad eindtermen; leave their scope as it is unless your task says otherwise.

## How to add a concept

- Prefer extending the closest existing lesson: a slide or two, a step in the lesson plan, a task on the worksheet with its answer. Keep the lesson within its time (see `lesmodel.md`); trim something less central if needed.
- Add a `/visualisaties/` page when a picture or interaction makes the concept click, following `briefs/nieuwe-vis.md`. A new component should also be used on the slide that teaches the concept.
- A new lesson only when your task says so. Follow "Building a lesson" in `AGENTS.md` and add it to `curriculum.md`.
- Keep lesson codes as they are now, even when your task mentions a later renumbering: Casper's coordinator renumbers at the end.

## Checks

- `python3 scripts/check_lessen.py` reports nothing for your lessons.
- `node scripts/kiek.mjs <code>` for every lesson whose slides you changed: no errors, no overflow; look at the screenshots of changed slides.
- `node scripts/vis-test.mjs <codes> --stil --kiek 1,3` → 0 problems; look at the screenshots of new pages (copy them to your own folder first; other agents share `dist/`).
- Do not commit, build the site or deploy. Touch only the lessons and files in your task.

## Report back

Per concept: where it now lives (lesson, slide, page) and what changed. Anything skipped, and anything you are unsure about.

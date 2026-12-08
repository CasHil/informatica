# Natuurlijk Nederlands op de slides

Casper vond na de eerste taalronde (domein B, PR 152) nog steeds zinnen stroef, vooral op de slides. Een voorbeeld uit B1.3: "Twee wijzers bewaken het stuk, één kijkt in het midden". Die zin is grammaticaal goed, maar geen Nederlander zegt het zo: het is beeldspraak die uit het Engels lijkt vertaald. De eerste ronde keek naar spelling en regels. Deze ronde kijkt naar de vraag: **zou een goede Nederlandse docent dit zo hardop zeggen tegen een havo 4-klas, en snapt een vijftienjarige het meteen?**

Deze checklist komt bovenop de regels onder "Taal" in [`lesmodel.md`](../lesmodel.md). Die blijven gelden.

## Bronnen (geraadpleegd 8 december 2026)

- Onze Taal, Taalloket, thema "Duidelijk schrijven": https://onzetaal.nl/taalloket/thematisch-taaladvies/duidelijk-schrijven
- Onze Taal, "Lengte van zinnen": gemiddeld 15 tot 20 woorden is vaak prima, boven de 30 wordt het voor bijna iedereen lastig, en alleen zinnen van tien woorden klinkt kinderachtig. https://onzetaal.nl/taalloket/lengte-van-zinnen
- Onze Taal, "Tangconstructie": houd bij elkaar wat bij elkaar hoort, knip de zin of zet de bijzaak in een bijzin. https://onzetaal.nl/taalloket/tangconstructie
- Onze Taal-tijdschrift, "De bonte wereld van de hedendaagse anglicismen" (september 2022): leenvertalingen, betekenisontleningen en Engelse constructies. https://onzetaal.nl/tijdschrift/september-2022/artikel/de-bonte-wereld-van-de-hedendaagse-anglicismen
- Team Taaladvies Vlaanderen, "Nominaliseringen": werkwoorden maken duidelijk wie wat doet. https://www.vlaanderen.be/team-taaladvies/taaladviezen/teksten-schrijven/formulering/woordgebruik-nominaliseringen
- Stichting Lezen & Schrijven, checklist "Lekker Duidelijk Schrijven" (oktober 2025): kernboodschap eerst, actieve zinnen, één woord per begrip, geen beeldspraak, neem de lezer serieus. https://www.lezenenschrijven.nl/sites/default/files/2025-10/202510_LES_checklist_LekkerDuidelijkSchrijven_V6.pdf

## De checklist

Lees elke kop, elk lijstpunt, elk bijschrift en elke tekst in een component **hardop**. Struikel je, of klinkt het als een vertaling, dan herschrijf je het.

1. **Geen vertaalde beeldspraak.** Een ding "bewaakt", "kijkt", "gooit weg", "leunt op", "landt" of "leeft" alleen als een Nederlander het ook zo zegt. Zeg anders letterlijk wat er gebeurt. "Twee wijzers bewaken het stuk" wordt "Tussen laag en hoog kan het getal nog staan". "Elke vraag gooit de helft weg" wordt "Met elke vraag valt de helft af".
2. **Geen leenvertalingen of Engelse betekenissen.** Bijvoorbeeld "dit is waarom", "dit is hoe", "aan het einde van de dag", "maakt sense", "een beslissing maken" (wel: nemen), "een keuze nemen" (wel: maken), "missen" voor "ontbreken", "realiseren" voor "beseffen", "adresseren", "het zegt hier", "meer en meer", "in twee minuten" voor "over/binnen twee minuten", "succesvol", "eindigt op" voor "komt uit op".
3. **Wie doet wat?** Kies een onderwerp dat iets doet en een actief werkwoord. Geen naamwoordstijl: "het uitvoeren van de controle vindt plaats" wordt "je controleert".
4. **Werkwoorden dicht bij het onderwerp**, geen tangconstructie. Knip een lange zin liever in tweeën.
5. **Korte zinnen, maar niet kinderachtig.** Op een slide hoogstens één bijzin per zin. In de notities is 15 tot 20 woorden gemiddeld prima. Laat de lezer niet terugspringen.
6. **Een kop is een zin of een vraag die je hardop zou zeggen.** Geen samengeperste notatie ("Hoeveel vergelijkingen erbij?"), maar ook geen krantenkop met een rare metafoor. Een kop mag een volledige korte zin zijn.
7. **Eén woord per begrip, ook in een animatie.** Gebruik de vaste termen van de cursus ("index" voor een plek in een lijst, "methode", "toestand"). Wissel niet tussen "plek", "positie" en "index" op dezelfde slide.
8. **Woorden die een vijftienjarige kent.** Een vakterm leg je uit bij het eerste gebruik; daarna gebruik je hem gewoon. Vermijd formele en ouderwetse woorden (dient te, middels, teneinde, derhalve, betreffende, alsook, tevens).
9. **Zeg het positief.** Geen dubbele ontkenning, en liever "alleen als" dan "niet tenzij".
10. **Duidelijke signaalwoorden** tussen zinnen: want, dus, maar, daarna, daarom. Niet alleen een dubbele punt die de lezer zelf moet invullen.
11. **Notities zijn gesproken Nederlands.** Hele zinnen met "ik" voor de docent. Een citaat van de docent klinkt als iets wat je echt zegt in de klas.
12. **Inhoud blijft hetzelfde.** Herschrijf de vorm, nooit de feiten, de code, de getallen, de antwoorden of de volgorde van de slides. Past de nieuwe zin niet binnen de limieten (kop tien woorden, lijstpunt zeven woorden), zoek dan een kortere formulering.

## Werkwijze voor een agent

Doe per les:

1. Lees `slides.md` helemaal, ook de sprekersnotities, en alle Nederlandse tekst in `components/*.vue` (labels, bijschriften, knoppen, zinnen die een animatie toont).
2. Loop de checklist langs per slide. Verander alleen wat beter moet. Een zin die al natuurlijk is, laat je staan.
3. Citeert `lesplan.md`, `werkblad.md` of `antwoorden.md` een kop of zin die je veranderde, pas die plek dan aan zodat ze gelijk blijven (`grep` op de oude tekst). Raak die bestanden verder niet aan.
4. Verander geen code, geen `clicks:`, `v-click`, `:goed`, getallen of Vue-logica. Alleen tekst tussen aanhalingstekens of in de template.
5. Draai `python3 scripts/check_lessen.py` vanuit `tooling/projects/informatica`.
6. Rapporteer per les het aantal aanpassingen en de twee of drie duidelijkste als "oud -> nieuw".

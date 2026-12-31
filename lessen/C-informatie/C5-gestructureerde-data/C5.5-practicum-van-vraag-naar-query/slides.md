---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "C5.5 Practicum SQL: van vraag naar query"
info: Informatica havo/vwo, domein C Informatie, subdomein C5 Gestructureerde data.
layout: cover
---

# Practicum SQL: van vraag naar query

Welke film is het populairst?

<!--
OPENING (voor 0:00). Les C5.5. Vorige les: C5.4 SQL: tabellen combineren met JOIN. Volgende les: C5.6 Gegevens in bestanden: CSV, JSON en XML.
Dit is een practicumles: korte uitleg, dan zestien minuten werken aan eigen vragen. Een computer is nodig in de tweede helft.
Klaarleggen: wisbordjes en stiften, werkblad C5.5 (één per leerling, met de beoordeling achterop), exit-tickets.
Computers: map met vraag.py en filmhuis.sql (staat in de lesmap); laat ze tijdens de begeleide inoefening al starten.
-->

---
clicks: 1
---

# Welk vak ontbreekt in dit resultaat?

```sql
SELECT vakken.naam, COUNT(*) AS aantal
FROM cijfers
JOIN vakken ON cijfers.vak_id = vakken.vak_id
GROUP BY vakken.naam;
```

<Keuze :opties="['Wiskunde', 'Engels', 'Informatica', 'Biologie']" :goed="3" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit C5.4 (schooldb): een JOIN houdt alleen rijen met een partner. Wisbordjes, tegelijk omhoog, dan klikken.
Goed: D. Biologie heeft geen cijfers, dus geen partner in cijfers, dus geen rij. Resultaat: Engels 6, Informatica 8, Wiskunde 10.
Wie een ander vak kiest, kijkt naar de tabel vakken en niet naar de JOIN: terug naar de blauwe rijen van C5.4.
Tweede vraag mondeling, uit C1.1: "Een bioscoop telt hoeveel kaartjes er vandaag zijn verkocht. Welk doel is dat: bewaren, terugvinden, samenvatten of besturen?" (samenvatten: er wordt geteld). Wie "terugvinden" zegt, denkt aan één rij opzoeken.
Dan: "Vandaag is er geen schooldatabase: een filmhuis, en jullie krijgen de vragen in gewone woorden."
-->

---
layout: statement
---

# Welke film is het populairst?

Wat bedoel je? Schrijf met je buur één precieze vraag op.

<!--
ONTDEKKEN (0:03 tot 0:06). Tweetallen, 3 minuten, op papier. Nog geen database, alleen de vraag.
Opdracht: "Je moet dit uitzoeken met het kassasysteem van het filmhuis. Schrijf in één zin een vraag zo precies op dat een computer er niets aan hoeft te raden."
Loop rond. Verzamel straks drie verschillende opvattingen van de klas (meeste kaartjes, meeste geld, beste beoordeling zijn de gebruikelijke). Zeg niet dat het er drie zijn.
Op het werkblad staan de tabellen nog niet: ik laat ze de database pas zien als de vragen precies zijn.
-->

---
clicks: 3
---

# Welke film wint, volgens jou?

<Populair />

<!--
ONTDEKKEN (0:06 tot 0:10). Eerst een paar opvattingen uit de klas ophalen, dan klikken. Eén klik per opvatting.
Zeg waarop de klas let: de film verandert, de vraag niet. Na de laatste klik verklaart een leerling waarom de winnaar per opvatting verschilt.
Klik 1: meeste kaartjes: Pixelpret (447). Klik 2: meeste opbrengst: Zilveren Maan (4004 euro). Klik 3: hoogste gemiddelde sterren: Stofjes (4,45; 67 beoordelingen).
Vraag na klik 3: "Welke film is nu echt het populairst?" Antwoord: dat hangt af van wat jij met het antwoord wilt. Eén vraag in gewone woorden, drie vragen aan de database.
Opdracht aan de klas: wie wil weten welke film hij vaker moet draaien, wie voor een prijsverhoging en wie voor een tevredenheidsrapport? Dat zijn drie gebruikers met elk een eigen vraag; het doel is steeds samenvatten (C1).
Kijk of een leerling een andere opvatting had (meeste verschillende klanten, meeste voorstellingen): ook goed, als hij zegt wat hij telt.
-->

---
layout: statement
build: words
---

# Eerst de vraag <Marker>precies</Marker> maken, dan de query

<!--
ONTDEKKEN (0:10). De ontdekking in één zin: een vraag in gewone woorden is nog geen vraag voor een database. Je maakt hem eerst precies: wat tel of toon je, en waarvan?
CONTROLE 0 op het wisbordje: "Is 'Welke film is het populairst?' een precieze vraag, ja of nee?" Goed: nee, de vraag zegt niet wat je telt. Wie ja zegt, denkt dat één vraag één goed antwoord heeft. Vraag: "Wat tel je dan, en uit welke tabel?"
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Een vage vraag precies maken
- Een query bouwen die klopt
- Je antwoord controleren en het doel noemen

</Stagger>

<!--
DOELEN (0:11 tot 0:12). De doelen komen na de ontdekking: de klas heeft het zelf gemerkt.
Waarom dit ertoe doet: dit is wat het examenprogramma bij C5 vraagt: een informatiebehoefte vertalen in een zoekopdracht. In het echt komt een vraag nooit als query binnen.
Per doel een werkwoord en hoe je het laat zien: dat zijn de criteria, ik kom er bij het exit-ticket en het inleverblad op terug.
Doel 3 heeft twee kanten: controleren, en zeggen wie het antwoord waarvoor gebruikt (C1: het doel van de gegevensverwerking).
Niet in deze les: HAVING, subqueries en LIKE. Wie het mist, krijgt het in een keuzethema (G, H).
-->

---

# Het filmhuis heeft vijf tabellen

| tabel | kolommen | verwijst naar |
| --- | --- | --- |
| `films` | film_id, titel, genre, duur_min, jaar | |
| `zalen` | zaal_id, naam, stoelen | |
| `klanten` | klant_id, voornaam, woonplaats | |
| `voorstellingen` | voorstelling_id, film_id, zaal_id, datum, tijd, prijs | films, zalen |
| `kaartjes` | kaartje_id, voorstelling_id, klant_id, sterren | voorstellingen, klanten |

<!--
UITLEG (0:12 tot 0:13). Dit is context, geen nieuw idee: de klas kent tabellen, primaire sleutels en verwijzingen uit C5.1.
Laat zien hoe je de route leest: "kaartjes verwijst naar voorstellingen, en voorstellingen verwijst naar films. Dus van een kaartje naar een film loop je via de voorstelling."
Een voorstelling is een film in een zaal op een datum en tijd. Een kaartje is van een klant voor een voorstelling; sterren (1 tot 5) geeft de bezoeker bij het weggaan op een zuil.
De database heeft 13 films, 3 zalen, 60 klanten, 56 voorstellingen en 1814 kaartjes: het is groter dan schooldb, dus je kunt niet meer zien of een antwoord klopt door de tabel te lezen.
-->

---

# Vier vragen brengen je van vraag naar query

1. Wat wil ik zien? (SELECT)
2. Waar staat het? (FROM, JOIN)
3. Welke rijen? (WHERE)
4. Tellen of ordenen? (GROUP BY, ORDER BY)

Daarna altijd: klopt het?

<!--
UITLEG stap 1 (0:13 tot 0:14). Eén nieuw idee: een vaste volgorde van vragen. Dit is geen nieuwe SQL: elke vraag hoort bij onderdelen die ze al kennen.
"Waar staat het?" is de lastige: de gegevens zitten vaak in meer dan één tabel. Dan loop je langs de verwijzingen, zoals op de vorige slide.
Niet nodig: alles in één keer goed krijgen. Je mag de vragen in elke volgorde stellen; ze helpen je om niets te vergeten.
-->

---
clicks: 5
---

# Zo bouw je een query uit een vraag

<VraagNaarQuery />

<!--
VOORDOEN, hardop denken (0:14 tot 0:18). Eén klik per denkstap. De vraag: hoeveel kaartjes zijn er per film verkocht, de meeste bovenaan?
Klik 1: "Hoeveel kaartjes: ik tel kaartjes. Dus ik begin bij de tabel kaartjes, met COUNT(*)."
Klik 2: "Per film: ik wil één rij per film. Dus de titel in SELECT, en dezelfde kolom in GROUP BY."
Klik 3: "De titel staat niet in kaartjes. Wat verwijst waarnaar? Kaartjes naar voorstellingen, voorstellingen naar films. Twee keer JOIN, elke keer met ON."
Klik 4: "De meeste bovenaan: ORDER BY aantal DESC."
Klik 5: "Klopt het? Als ik alle aantallen optel, moet er 1814 uitkomen: zoveel kaartjes zijn er. Dat controleer ik met SELECT COUNT(*) FROM kaartjes. Ik kijk ook naar de bovenste regel: Pixelpret 447. Dat is wat we net zagen."
Ik loop de query regel voor regel na en zeg de waarden hardop. Wie afhaakt, ziet eerst de route van slide 7 terug.
Zeg het woord "controle" hardop als een stap: dat is doel 3.
Als de som niet klopt: een JOIN zonder goede ON-regel (te veel) of een JOIN die rijen kwijtraakt (te weinig). Daar komt de klas straks op terug.
-->

---
clicks: 1
---

# Je wilt bij elk kaartje de titel van de film

Welke tabellen heb je nodig?

<Keuze :opties="['kaartjes en films', 'kaartjes, voorstellingen en films', 'kaartjes en klanten', 'films en zalen']" :goed="1" />

<!--
CONTROLE 1 (0:18 tot 0:20). Doel 2. Wisbordjes, tegelijk omhoog, dan klikken.
Goed: B. Er is geen verwijzing van kaartjes naar films: je loopt via voorstellingen.
Wie A kiest, ziet een directe verbinding die niet bestaat: terug naar de tabel met "verwijst naar" op slide 7.
Wie C of D kiest, kijkt naar tabellen die niet op de route liggen. Vraag: "Waar staat de titel? Waar het kaartje?"
Minder dan 80% goed: nog één route op het bord: van een kaartje naar de zaal.
CONTROLE 1b op het wisbordje: "Is 'het ziet er goed uit' een controle, ja of nee?" Goed: nee, een controle is een tweede weg naar hetzelfde antwoord, zoals een som die moet kloppen. Wie ja zegt, denkt dat een query die werkt ook klopt.
-->

---
clicks: 1
---

# Per woonplaats het aantal klanten, meeste bovenaan

Wat komt er na GROUP BY?

<Keuze :opties="['COUNT(*)', 'klanten.voornaam', 'klanten.woonplaats', 'klanten.klant_id']" :goed="2" />

<!--
CONTROLE 2 (0:20 tot 0:22). Doel 2. Wisbordjes, dan klikken.
Goed: C. "Per woonplaats" betekent: één rij per woonplaats, dus daarop groepeer je. COUNT(*) staat in SELECT en telt per groep.
Wie A kiest, zet het getal bij GROUP BY: dat is wat je wilt weten, niet waar je op groepeert.
Wie D kiest, groepeert op iets wat voor elke klant anders is: dan krijg je één rij per klant en staat er overal 1. Wie B kiest, groepeert op voornaam: dan krijg je één rij per voornaam (20 rijen met overal 3), niet per woonplaats.
Minder dan 80% goed: het woord "per" onderstrepen in de vraag: het woord na "per" is de kolom bij GROUP BY.
CONTROLE 2b op het wisbordje: "Is 'om het te weten' een doel van een vraag, ja of nee?" Goed: nee, een doel zegt wie het antwoord gebruikt en waarvoor: terugvinden of samenvatten. Wie ja zegt, denkt dat het doel er niet toe doet.
-->

---
clicks: 1
---

# Hoeveel rijen geeft vraag 2.2?

Datum, tijd en zaal van elke voorstelling van Pixelpret.

<Keuze :opties="['3', '9', '12', '56']" :goed="1" />

<!--
BEGELEIDE INOEFENING en CONTROLE 3 (0:22 tot 0:28). Werkblad vraag 1.1, 2.1 en 2.2. Laat de computers nu starten: map met vraag.py en filmhuis.sql, zie Materiaal.
1.1 ik doe (1 minuut): films langer dan twee uur. Ik stel de vier vragen hardop en schrijf de query op het bord.
2.1 wij doen (2 minuten): hoeveel voorstellingen heeft elke zaal? Help wie twijfelt met een vraag: "Wat weet je nu al?" De klas zegt de regels voor; het resultaat is Blauw 30, Groen 6, Rood 20.
2.2 jij doet (2 minuten): alleen, op papier of op de computer. Dan wisbordjes: hoeveel rijen? Dan klikken.
Zie je ORDER BY datum AND tijd? Dat geeft geen foutmelding, maar het sorteert niet op datum en tijd. Het moet een komma zijn.
Goed: B (9). Pixelpret heeft negen voorstellingen. Wie 3 zegt, telt de zalen; wie 12 zegt, de films; wie 56, alle voorstellingen: de WHERE ontbreekt.
Minder dan 80% goed: 2.2 samen op het bord opbouwen met de vier vragen voor de klas losgaat.
-->

---

# Zo wordt je werk beoordeeld

| Criterium | Twee punten als |
| --- | --- |
| Vraag | je zegt welke gegevens, tabellen en rijen |
| Query | hij werkt en het antwoord klopt |
| Controle | een tweede manier laat zien dat het klopt |
| Doel | je zegt wie het antwoord waarvoor gebruikt |

<!--
PRACTICUM, de eerste minuut (0:28 tot 0:29). Leg de beoordeling uit; die staat achterop het werkblad.
Iedereen kiest drie vragen, één uit elk niveau, en levert voor elke vraag vier dingen in: de precieze vraag, de query, hoe je weet dat het klopt, en het doel.
Per vraag 0, 1 of 2 punten per criterium. Drie vragen met vier criteria: maximaal 24 punten.
Voorbeeld van "doel" bij de vraag over de populairste film: "De bedrijfsleider wil weten welke film hij vaker moet draaien. Hij gebruikt het aantal kaartjes."
Het doel is terugvinden (rijen laten zien) of samenvatten (tellen, optellen). Dat is C1.
-->

---

# Nu jij: kies drie vragen en werk

- Havo: 1.2 of 1.3, 2.3, dan 3.1 of 3.2
- Vwo: begin met niveau 3 en 4, de rest thuis
- Alleen, eerste twee minuten zonder hulp
- Vast? Lees een hint, dan je buur

Klaar? Dan 5.1.

Thuis: maak je vragen af. Vwo: niveau 1 en 2.

<Timer :minuten="16" />

<!--
ZELFSTANDIG WERKEN (0:29 tot 0:45). Begin pas als controle 3 goed ging. Anders bouw ik eerst 2.2 samen op en kort ik de tijd in.
Ik zeg de zes punten: wat (de vragen per niveau), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (een hint op het werkblad, dan je buur, dan ik), het werk (je levert per vraag het inleverblad in) en klaar (vraag 5.1).
Wie bij controle 2 of 3 onder de balk zat, werkt eerst met mij aan 1.2. Daarna vraag ik "Wat is je volgende stap?" en "Hoe controleer je dat?".
Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Vragen die ik stel: "Welk woord staat na per?" "Waar staat dat gegeven?" "Hoe weet je dat het klopt?"
Geef geen query. Geef de vier vragen terug. Een leerling die vastloopt op een foutmelding: lees hem samen voor; meestal is het een tabelnaam of ON-regel.
In 16 minuten haalt havo niveau 1, niveau 2 en het begin van niveau 3. Vwo werkt aan niveau 3 en 4. Wat niet af is, is huiswerk: havo ongeveer 25 minuten, vwo ongeveer 40. Inleveren aan het begin van C5.6 (daar staat de eerste minuut voor).
-->

---

# Laat zien wat je meeneemt

1. Maak "Welke film is het beste?" precies
2. Waar wonen de bezoekers van Zilveren Maan? Welke tabellen heb je nodig?
3. Je telt 2000 kaartjes, er zijn er 1814. Wat doe je?
4. Wat snap je nog niet helemaal?

<!--
EXIT-TICKET (0:45 tot 0:49). Op een briefje, naam erop, inleveren bij de deur.
1 is doel 1: elke precieze opvatting is goed (meeste kaartjes, hoogste gemiddelde sterren) als de leerling zegt wat hij telt of middelt en uit welke tabel.
2 is doel 2: films, voorstellingen, kaartjes en klanten (vier tabellen).
3 is doel 3: vergelijk met SELECT COUNT(*) FROM kaartjes (1814); te veel rijen betekent meestal een ON-regel die ontbreekt of niet klopt, of een kolom die twee keer meetelt.
Na de les noteer ik per antwoord het percentage. Heeft minder dan 80% vraag 3 goed, dan loop ik aan het begin van C5.6 één voorbeeld van een te hoge telling door. Ik lees de briefjes ook voor het nakijken van het practicum.
-->

---
layout: end
---

# Gegevens staan niet altijd in een database

Volgende les: CSV, JSON en XML

<!--
AFSLUITING (0:49). Vooruitblik op C5.6. Tot nu toe zaten de gegevens in een database met tabellen en SQL. Veel gegevens reizen als bestand: een CSV, een JSON of een XML. Wat is het verschil, en wanneer kies je wat?
-->

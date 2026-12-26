---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "B2.2 Tupels en records: gegevens die bij elkaar horen"
info: Informatica havo/vwo, domein B Grondslagen, subdomein B2 Datastructuren.
layout: cover
---

# Tupels en records

Wat betekent het getal 214?

<!--
Les B2.2. Vorige les: array of gekoppelde lijst (B2.1). Volgende les: bomen (B2.3).
Klaarleggen: wisbordjes en stiften, werkblad B2.2 (één per leerling), briefjes voor het exit-ticket. Computers alleen voor wie opdracht 6 of 7 thuis wil proberen.
-->

---
clicks: 1
---

# Wat print dit programma?

```python
leerling = {"naam": "Noor", "klas": "4a", "kluisnummer": 214}
rij = ["Noor", "4a", 214]
print(leerling["klas"], rij[1])
```

<Keuze :opties="['Een foutmelding', 'Noor 4a', '4a 4a', '4a Noor']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit D1.13 en D1.16: een lijst opvragen met een index, een dictionary met een sleutel. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed is C: beide keren komt "4a" uit, de ene keer met de sleutel "klas", de andere keer met index 1.
Wie A kiest, denkt dat een dictionary en een lijst niet samen in één print mogen, of leest `rij[1]` niet. Wie B kiest, haalt de volgorde van de print of de twee waarden door elkaar. Wie D kiest, begint bij 1 te tellen.
Tweede vraag, mondeling, een traceervraag uit D1.17 (een eerdere unit): `leerlingen = [{"naam": "Noor"}, {"naam": "Daan"}]` en `print(leerlingen[1]["naam"])`. "Wat komt eruit?" Daan. Ik wacht minstens drie seconden en kies een leerling met een naamstokje.
Derde vraag, mondeling, uit B2.1: "Hoeveel stappen kost het om index 500 uit een rij van 1000 namen op te vragen?" Eén.
Ik zeg erbij: "Twee manieren om dezelfde gegevens op te schrijven, en je merkt het verschil pas als je zoekt. Daar gaat de les over."
-->

---
layout: statement
---

# Welk getal is de breedtegraad?

`(52.37, 4.89)`

Schrijf op: het eerste, het tweede of weet ik niet.

<!--
ONTDEKKEN (0:03 tot 0:05). De klas voorspelt eerst. Iedereen schrijft op het wisbordje: het eerste getal, het tweede getal, of weet ik niet. Op mijn teken tegelijk omhoog.
De meeste leerlingen weten het niet, of raden. Dat is de bedoeling. Ik zeg: "Dit zijn de gegevens van Amsterdam. Wie het goed had, wist het uit zijn hoofd, want er staat nergens wat wat is. Het eerste getal is de breedtegraad, het tweede de lengtegraad. Dat is een afspraak."
Ik zeg waarop de klas let in de volgende slide: wat er gebeurt als de volgorde omdraait.
Ik noem het woord tupel nog niet.
-->

---
clicks: 4
---

# Een groepje waarden in een vaste volgorde

<TupelDoos />

<!--
ONTDEKKEN (0:05 tot 0:09). Eén klik per stap. Vóór elke klik voorspelt de klas op het wisbordje wat er gaat gebeuren; ik zeg waarop ze letten.
Klik 0 (voor ik klik): twee waarden, een vaste volgorde. "Zo'n groepje heet een tupel."
Klik 1: de twee getallen zijn omgedraaid. Vraag: "Welke plek is het nu?" De Indische Oceaan. Een leerling verklaart waarom de volgorde hier deel van de betekenis is. Waarop de klas let: de labels blijven staan, de getallen wisselen.
Klik 2: een rij met temperaturen. Vraag: "Waarin verschilt dit van de plek?" Veel waarden van hetzelfde soort. Bij een tupel hoort elke plek bij iets anders (breedte, lengte). Bij een rij zegt de index alleen welke dag het is.
Klik 3: er komt een dag bij, de rij groeit. Klik 4: hetzelfde bij het tupel mislukt: een foutmelding. "Een tupel heeft een vaste lengte."
Ik zeg erbij: in Python kan een lijst ook verschillende soorten bevatten, en een tupel ook veel waarden. Dat verschil is een afspraak over wat je ermee wilt: een tupel is een vaste groep, een rij is bedoeld om te groeien.
Eén idee per slide: de naam record komt pas op de volgende slides.
-->

---
layout: statement
---

# Wat is hier 214?

`("Noor", "4a", "2010-03-14", 214, 7.4, True)`

Bedenk het met je buur. Wat zijn de andere waarden?

<!--
ONTDEKKEN (0:09 tot 0:11). Tweetallen, twee minuten, schrijven op het wisbordje of op papier. Ik loop rond en luister.
Zes gegevens van één leerling in een tupel. De meeste tweetallen raden: naam, klas, geboortedatum; dan 214 (kluisnummer? leerlingnummer? aantal punten?), 7.4 (gemiddeld cijfer) en True (aanwezig? geslaagd?). Dat ze verschillende antwoorden hebben bij 214 en True, is het punt: zonder namen raad je.
Ik zeg: "Hoe zou je het oplossen zodat niemand hoeft te raden?" Veel leerlingen zeggen: een naam erbij. Dat is het idee van de volgende slide. Ik zeg het woord record nog niet.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Zeggen of iets een tupel, record of rij is
- Een record met veldnamen schrijven
- De structuur kiezen die past, en zeggen waarom

</Stagger>

<!--
DOELEN (0:11 tot 0:12). Na de ontdekking, want de klas heeft net zelf gemerkt dat je zonder namen moet raden.
Per doel een werkwoord en hoe je het laat zien: bij het eerste noem je bij vijf gegevens de soort en een reden; bij het tweede schrijf je een record met veldnamen en datatypes; bij het derde kies je een structuur en verdedig je die in één zin. Ik kom hier bij het exit-ticket op terug.
Waarom dit ertoe doet: elke app bewaart dingen die bij elkaar horen, zoals een leerling, een boek of een plek op de kaart. De manier waarop je ze opschrijft, bepaalt hoe makkelijk je programma te lezen is en hoe snel er iets misgaat. Eindterm B2: datastructuren vergelijken op elegantie en efficiëntie. Vandaag de elegantie: hoe duidelijk is de structuur?
-->

---
clicks: 4
---

# Een record: elke waarde heeft een naam

<RecordKaart />

<!--
UITLEG stap 1 (0:12 tot 0:16). Eén nieuw idee: de veldnaam. Eén klik per stap. Vóór elke klik voorspelt de klas wat er verandert.
Klik 0: dezelfde zes waarden als net, nu met vraagtekens. "Wie kan zeggen wat 214 is?"
Klik 1: de veldnamen. "Nu hoeft niemand te raden." Het woord: een record is een groep waarden met veldnamen. Eén vaste term: veldnaam (bij een dictionary heet dat een sleutel; dat zeg ik bij de Python-slide).
Klik 2: bij elk veld het datatype. Ik zeg: "Elk veld heeft zijn eigen datatype. Dat mag per veld anders zijn, en dat is een groot verschil met een rij: daar is alles van hetzelfde soort." De vier elementaire datatypen: tekst (`str`), geheel getal (`int`), kommagetal (`float`), waar of onwaar (`bool`). De datum bewaren we hier als tekst.
Klik 3: dezelfde gegevens als dictionary in Python. "De veldnamen zijn de sleutels." Opvragen met de naam: `leerling["klas"]`.
Klik 4: naam en klas wisselen van plaats. Voorspellen: "Wat geeft `leerling[1]` nu?" Noor, en je wilde de klas. Het record geeft nog steeds de klas. Waarop de klas let: een nummer hangt af van de volgorde, een naam niet. Een leerling verklaart waarom dat bij het record geen probleem is.
Verbinding: het tupel van de vorige slide en het record hebben dezelfde gegevens; alleen de namen zijn erbij gekomen.
-->

---
clicks: 1
---

# Welk datatype heeft het veld kluisnummer (214)?

<Keuze :opties="['tekst', 'geheel getal', 'kommagetal', 'waar of onwaar']" :goed="1" />

<!--
CONTROLE 1 en 1b (0:16 tot 0:17), doel 2. Wisbordjes, tegelijk omhoog.
Goed is B: 214 is een geheel getal (`int`). Bij het veld "kluisnummer" op de vorige slide hoort dat type, omdat er geen komma in staat.
Wie A kiest, kijkt naar het nummer als label en niet naar het type van de waarde. Zeg: "Een telefoonnummer bewaar je vaak als tekst, want je rekent er niet mee. Een kluisnummer van een kluis in de gang is hier een geheel getal. Beide kunnen; hier is het de keuze van de slide."
Wie C kiest, ziet de komma niet: 214 heeft geen decimalen. Wie D kiest, haalt het veld uit de rij door elkaar: dat was `aanwezig`.
CONTROLE 1b (wisbordje): "Is '7.4', met aanhalingstekens, een kommagetal? Ja of nee." Goed: nee, wat tussen aanhalingstekens staat, is tekst.
Heeft minder dan 80% het goed, laat dan slide 7 klik 2 nog eens zien en laat de klas bij elk veld het datatype hardop zeggen.
-->

---
clicks: 3
class: code-compact
---

# Tupel en record in Python

```python {all|1-3|5-7|9-11}{lines:true}
plek = (52.37, 4.89)
breedte, lengte = plek
print(plek[0])

leerling = {"naam": "Noor", "klas": "4a", "kluisnummer": 214}
print(leerling["klas"])
leerling["klas"] = "4b"

leerlingen = [leerling,
              {"naam": "Daan", "klas": "4b", "kluisnummer": 87}]
print(leerlingen[1]["naam"])
```

<!--
UITLEG stap 2 (0:17 tot 0:21). Eén nieuw idee: de schrijfwijze in Python. Ik loop de code regel voor regel na en zeg de waarden hardop.
Klik 1 (regel 1 tot 3): een tupel schrijf je met ronde haken. Je vraagt een waarde op met een index, `plek[0]` is 52.37. Regel 2 is nieuw: uitpakken. "`breedte, lengte = plek` zet de eerste waarde in `breedte` en de tweede in `lengte`. Dat kan alleen als het aantal klopt." Een tupel kun je niet veranderen: `plek[0] = 53.0` geeft een `TypeError` (werkblad opdracht 3).
Klik 2 (regel 5 tot 7): een record is een dictionary. De veldnamen zijn de sleutels. "Bij een dictionary zeggen we sleutel, bij een record veldnaam: dezelfde naam voor hetzelfde ding, uit D1.16 of uit deze les." Opvragen met de naam, en veranderen met een toekenning: een record is wel te veranderen, een tupel niet.
Klik 3 (regel 9 tot 11): een rij van records. Dit kennen ze uit D1.17 en B2.1: een lijst van dictionaries. `leerlingen[1]` pakt het tweede record, `["naam"]` daarbinnen het veld. "Eerst de index, dan de veldnaam."
Niet aan bod: `namedtuple` (extra, werkblad opdracht 7) en dictionaries met andere sleutels dan tekst.
Als een leerling afhaakt, schrijf ik de zin op het bord: "plek is een tupel, leerling is een record, leerlingen is een rij van records".
-->

---
clicks: 1
---

# Welke regel geeft de klas van Noor?

`leerling = {"naam": "Noor", "klas": "4a"}`

<Keuze :opties="['leerling[1]', 'leerling.klas', 'leerling(\'klas\')', 'leerling[\'klas\']']" :goed="3" />

<!--
CONTROLE 2, 2b en 2c (0:21 tot 0:22), doel 1 en 2. Wisbordjes, tegelijk omhoog.
Goed is D: een veld van een dictionary vraag je op met de veldnaam tussen vierkante haken.
Wie A kiest, gebruikt een index. Dat werkt bij een tupel en een rij, niet bij een dictionary (KeyError: 1). Wie B kiest, schrijft de punt-notatie van een klasse: dat kent alleen wie D1.26 heeft gehad en werkt hier niet. Wie C kiest, behandelt het record als een functie: ronde haken zijn voor functies en tupels.
CONTROLE 2b (wisbordje): "Is ['Noor', '4a'] een record? Ja of nee." Goed: nee, een record heeft veldnamen.
CONTROLE 2c (wisbordje): "Is ('Noor', '4a', 214) een rij? Ja of nee." Goed: nee, in een rij staan waarden van hetzelfde soort.
Heeft minder dan 80% het goed, laat dan slide 9 klik 2 nog eens zien en laat de klas de veldnaam in de haken inkleuren.
-->

---
clicks: 2
class: code-compact
---

# Alleen vwo: een record als klasse

```python {all|1-5|7-8}{lines:true}
class Leerling:
    def __init__(self, naam, klas, kluisnummer):
        self.naam = naam
        self.klas = klas
        self.kluisnummer = kluisnummer

noor = Leerling("Noor", "4a", 214)
print(noor.klas)
```

<!--
UITLEG stap 2, vwo-uitbreiding (geen eigen minuten in het schema; havo slaat deze slide over). Eén nieuw idee: dezelfde gegevens in een klasse, voor wie D1.26 heeft gehad.
Klik 1 (regel 1 tot 5): de klasse zegt welke velden elke leerling heeft: dat zijn de attributen. Een klasse is een recept voor een record.
Klik 2 (regel 7 en 8): `noor.klas` in plaats van `noor["klas"]`. Voordeel: een typfout als `noor.kals` geeft meteen een AttributeError, en je editor kent de namen. Nadeel: je moet de klasse eerst schrijven; een dictionary kun je ter plekke maken. Bij een klein programma is de dictionary genoeg.
Werkblad opdracht 6 is hier het vervolg.
Havo: ik klik direct door naar de volgende slide.
-->

---
clicks: 4
---

# Een boek bewaren: drie vragen

<Stagger :at="1">

- Dezelfde soort waarden? Nee: tekst, getal, ja of nee
- Een vast aantal? Ja, vier: tupel of record
- Een vaste afspraak over de volgorde? Nee

</Stagger>

<div v-click="4" class="les-bijschrift" style="font-size: 30px; color: var(--c-ink)">

Dus: een record, met veldnamen.

</div>

<!--
VOORDOEN, hardop denken (0:22 tot 0:26). Opdracht: "Een bibliotheek bewaart een boek: titel, auteur, jaar van uitgave en of het is uitgeleend. Welke structuur kies ik?" Ik denk hardop, de klas denkt mee. Elke klik is één vraag.
Klik 1: "Eerst vraag ik: zijn de waarden van hetzelfde soort? Titel is tekst, het jaar is een getal, uitgeleend is ja of nee. Dus nee: verschillende soorten. Dan past een rij minder goed."
Klik 2: "Dan: weet ik hoeveel waarden het zijn, en blijft dat zo? Ja, vier. Ik ga er niet vanzelf een bij zetten. Dus een vaste groep: een tupel of een record."
Klik 3: "Is er een vaste afspraak over de volgorde, zoals bij x en y? Nee. Bij `boek[2]` weet over een jaar niemand meer dat dat het jaar is. Ik wil namen."
Klik 4: "Dus een record. In Python een dictionary: `{"titel": ..., "auteur": ..., "jaar": 1998, "uitgeleend": False}`." Ik schrijf het op het bord. Veldnamen, en per veld het datatype: tekst, tekst, geheel getal, waar of onwaar.
Dan: "Hoe bewaar ik álle boeken van de bibliotheek? Dat zijn er veel, van hetzelfde soort: een rij van records." Een leerling zegt het in eigen woorden. Dit is de verbinding met B2.1: de rij uit de vorige les is de verpakking, het record is wat erin zit.
Ik zeg erbij dat dit geen vaste regel is maar een manier van denken: bij twijfel kies je de structuur die voor de lezer het duidelijkst is. Dat is elegantie.
-->

---
clicks: 1
---

# 1000 berichten: elk met afzender, tekst en tijd

Hoe bewaar je ze?

<Keuze :opties="['Een rij van records', 'Eén record met 1000 velden', 'Eén tupel met afzender, tekst en tijd', 'Een rij zonder veldnamen']" :goed="0" />

<!--
CONTROLE 3 en 3b (0:26 tot 0:27), doel 1 en 3. Wisbordjes, tegelijk omhoog.
Goed is A: elk bericht is een record (drie velden, verschillende soorten), en 1000 berichten van hetzelfde soort vormen samen een rij.
Wie B kiest, maakt van de berichten één record: dat is voor één bericht, niet voor 1000, en met 1000 veldnamen kun je niets opzoeken. Wie C kiest, bewaart één bericht: de vraag gaat over alle. Wie D kiest, mist de veldnamen en moet onthouden welk getal wat is, precies de fout van de ontdekking.
CONTROLE 3b (wisbordje): "Is [18, 21, 19], de temperaturen van drie dagen, een tupel? Ja of nee." Goed: nee, een tupel is een vaste groep; deze lijst kan groeien met een dag, dus het is een rij.
Heeft minder dan 80% het goed, ga dan terug naar slide 12 en laat de klas de drie vragen voor de berichten beantwoorden.
-->

---

# Samen: tupel, record of rij?

<KiesStructuur :aantal="5" />

<!--
BEGELEIDE INOEFENING en CONTROLE 4 (0:27 tot 0:32), doel 1 en 3. Bij elke situatie schrijft de klas eerst op het wisbordje: tupel, record of rij. Op mijn teken tegelijk omhoog. Pas daarna kies ik het antwoord op de slide en lees ik de reden voor.
Situatie 1 doe ik voor (ik doe): "Een punt op de kaart. Vast aantal? Ja, twee. Een vaste afspraak over de volgorde? Ja: eerst de breedtegraad, dan de lengtegraad. Een tupel."
Situatie 2 en 3 in tweetallen, twee minuten (wij doen): de temperaturen (een rij) en de leerling (een record).
Situatie 4 en 5 alleen (jij doet), wisbordjes tegelijk omhoog: de robot op het raster (tupel) en het product (record).
Waarop de klas let: de drie vragen van de vorige slide. Een leerling verklaart bij elke situatie het antwoord met die vragen.
Goede antwoorden: 1 tupel, 2 rij, 3 record, 4 tupel, 5 record. Heeft minder dan 80% situatie 4 en 5 goed, dan doen we de drie vragen voor situatie 4 en 5 hardop met de klas voordat het zelfstandig werken begint.
Wat de foute antwoorden betekenen: wie bij 4 "rij" kiest, ziet twee getallen van hetzelfde soort en vergeet dat de plek van elke waarde een eigen betekenis heeft (x, y). Wie bij 3 "tupel" kiest, vergeet dat er voor naam, klas en cijfer geen vaste volgorde is afgesproken, dus je hebt namen nodig. Wie bij 2 "record" kiest, ziet "dagen" als velden, terwijl het aantal per maand verschilt.
De andere drie situaties staan op de visualisatiepagina en kunnen thuis.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: opdracht 1, 2, 3 en 4
- Vwo: opdracht 2b, 3, 4, 5b en 5c
- Eerste twee minuten: geen hulp
- Vast? Hint, dan buur, dan ik

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Klaar? Havo: opdracht 5a. Vwo: opdracht 5d. Thuis havo: 5a en 5b. Thuis vwo: 5a, 5d en 6.

</div>

<Timer :minuten="13" />

<!--
ZELFSTANDIG WERKEN (0:32 tot 0:45). Ik begin pas als controle 3 en 4 goed gingen. Ging controle 4 slecht, dan doe ik opdracht 1 eerst klassikaal op het bord en wordt opdracht 4 voor havo huiswerk.
Ik zeg de zes punten: wat (de route), hoe (alleen, op papier; de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (hints onderaan het werkblad, buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (havo opdracht 5a, vwo opdracht 5d, op papier).
Tijdsindeling: havo opdracht 1 (3 minuten), 2 (4), 3 (3) en 4 (3). Bij vwo kost slide 11 2 minuten; het zelfstandig werken duurt dan 11 minuten: 2b (1), 3 (2), 4 (3), 5b (2) en 5c (3).
Wie bij controle 3 of 4 onder de 80% zat, werkt eerst met mij aan opdracht 1. Ik loop eerst langs de leerlingen die bij controle 1 of 2 twijfelden. Feedbackvragen: bij opdracht 2 en 3 "Hoe controleer je dat?", bij opdracht 4 en 5 "Wat is je volgende stap?".
-->

---

# Laat zien wat je meeneemt

1. Tupel, record of rij? Een plek op een raster (x is 3, y is 5), de prijzen van een bon, een speler met naam en score
2. Schrijf een fiets als record: merk, kleur, aantal versnellingen
3. 500 leerlingen met naam en klas: welke structuur, waarom?

<!--
EXIT-TICKET (0:45 tot 0:49). Op een briefje, naam erop, inleveren bij de deur. Onderaan schrijft de leerling wat hij nog niet snapt.
Vraag 1 (doel 1): een plek is een tupel (vaste groep, twee getallen in een vaste volgorde), de prijzen van een bon zijn een rij (veel waarden van hetzelfde soort, het aantal verschilt), een speler met naam en score is een record (vast aantal, geen vaste afspraak over de volgorde, dus namen nodig). Elk antwoord met een reden.
Vraag 2 (doel 2): `fiets = {"merk": "Gazelle", "kleur": "rood", "versnellingen": 7}`. Veldnamen als tekst, de waarden met de goede datatypes (tekst, tekst, geheel getal). Eigen merk en kleur zijn goed.
Vraag 3 (doel 3): een rij van records. Veel leerlingen van hetzelfde soort (een rij), elke leerling met naam en klas als veldnamen (records).
Na de les noteer ik per antwoord het percentage. Wie bij vraag 1 de speler als rij of tupel schrijft, mist de veldnamen. Wie bij vraag 3 "een record" schrijft, mist dat er 500 zijn.
-->

---
layout: end
---

# Wat als de gegevens een boom vormen?

Volgende les: bomen

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik op B2.3. Een leerling heeft een record, een klas is een rij van records. Maar sommige gegevens horen niet in een rij: een mappenstructuur, een stamboom. Daar past een boom bij. Dat is B2.3.
-->

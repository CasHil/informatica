---
theme: ../../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "H3.2 Bronnen combineren met SPARQL"
info: Informatica vwo, keuzethema H Databases, subdomein H3 Linked data.
layout: cover
transition: slide-left
---

# Eén vraag aan alle bronnen

SPARQL

<!--
Les H3.2 (alleen vwo). Vorige les: H3.1 Linked data. Dit is de laatste les van thema H.
Klaarleggen: wisbordjes en stiften, werkblad H3.2 (één per leerling), exit-tickets.
Voor de demo op slide 15: een terminal in de map van de les met sparql.py, school.ttl, club.ttl en gemeente.ttl (geen internet nodig).
-->

---
clicks: 1
---

# Wat zegt deze regel Turtle?

`ex:leerling9 ex:speeltBij ex:rijnoord .`

<Keuze :opties="['rijnoord speelt bij leerling9', 'leerling9 ligt in rijnoord', 'leerling9 speelt bij rijnoord', 'rijnoord is een leerling']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:04). Ophalen uit H3.1: een triple lezen, onderwerp, predicaat, object, van links naar rechts.
Iedereen schrijft een letter, op mijn teken tegelijk omhoog. Daarna klikken. Goed: C.
Wie A kiest, draait onderwerp en object om: terug naar de pijl van H3.1. Wie B of D kiest, leest het predicaat niet mee.
Daarna mondeling, om C5.2 op te halen: "Wat deed SELECT in SQL, en wat deed WHERE?" (SELECT: welke kolommen je wilt zien. WHERE: welke rijen.) Ik wacht minstens drie seconden, kies met een naamstokje en laat een tweede leerling het in eigen woorden herhalen. Dat komt vandaag terug.
-->

---

# Welke leerlingen spelen bij een club in Utrecht?

```turtle {lines:true}
ex:rijnoord ex:ligtIn ex:utrecht .
ex:domtoren ex:ligtIn ex:utrecht .
ex:zwaluwen ex:ligtIn ex:houten .
ex:leerling7 ex:speeltBij ex:rijnoord .
ex:leerling9 ex:speeltBij ex:rijnoord .
ex:leerling31 ex:speeltBij ex:zwaluwen .
```

<!--
ONTDEKKEN (0:04 tot 0:07). Dit is een deel van de gegevens van de sportclubs (werkblad opdracht 0). In tweetallen, drie minuten, antwoord op papier. Ik zeg niets over SPARQL of patronen.
Antwoord: leerling7 en leerling9. Domtoren heeft in deze regels geen spelers, Zwaluwen ligt in Houten.
Loop rond en let op HOE ze zoeken: bijna iedereen zoekt eerst de clubs in Utrecht en daarna wie daar speelt. Vraag: "In welke volgorde zocht je?"
-->

---

# Hoe heten die leerlingen?

```turtle {lines:true}
ex:leerling12 ex:naam "Sam" .
ex:leerling31 ex:naam "Noor" .
ex:leerling7 ex:naam "Daan" .
ex:leerling9 ex:naam "Yara" .
```

<!--
ONTDEKKEN (0:07 tot 0:10). Dit is een deel van de gegevens van de school: een andere bron. De namen staan niet bij de club.
Antwoord: Daan en Yara. Vraag: "Hoeveel keer moest je zoeken, en wat gebruikte je van de vorige stap?" (Drie stappen: clubs in Utrecht, spelers van die clubs, namen van die spelers. Elke stap gebruikt het antwoord van de vorige.)
Zeg: de feiten stonden in twee bronnen en jullie hebben ze zonder tabel of JOIN aan elkaar geknoopt. Het adres leerling7 is de draad.
-->

---
layout: statement
build: words
---

# Een vraag is een feit <Marker>met een gat</Marker>

<!--
ONTDEKKEN (0:10 tot 0:12). Zeg: "Welke club ligt in Utrecht? Dat is het feit ?club ligtIn utrecht, met een gat op de plek van de club." Laat twee leerlingen hun eigen volgorde van zoeken zeggen als een rij feiten met gaten.
Nu krijgt het een naam: een patroon met een variabele. De taal waarmee je zulke patronen schrijft heet SPARQL. Uitspraak: "sparkel".
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Voorspellen: hoeveel rijen een query geeft
- Schrijven: patronen voor een vraag
- Uitleggen: welke variabele koppelt, en waarom

</Stagger>

<!--
DOELEN (0:12 tot 0:13). De doelen komen bewust na de ontdekking.
Per doel een werkwoord en hoe je het laat zien. Dat zijn de criteria: ik kom er bij de controlemomenten en het exit-ticket op terug.
Waarom dit ertoe doet: gemeenten, musea en kennisbanken publiceren gegevens als triples. Met één vraag kun je gegevens uit verschillende bronnen bij elkaar halen, zonder dat iemand ze eerst in één tabel stopt.
Bewust niet vandaag: gegevens toevoegen of wijzigen, en alle uitbreidingen van SPARQL.
-->

---
clicks: 1
---

# Een vraagteken staat voor wat je zoekt

<PatroonSpoor :patronen="[['?club', 'ex:ligtIn', 'ex:utrecht']]" />

<!--
UITLEG stap 1 (0:13 tot 0:16). Eén nieuw idee: een patroon is een triple waarin een deel een variabele is (begint met een vraagteken). De variabele is het gat uit de ontdekking.
Voor de klik: "Welke feiten passen op dit patroon? Wat komt er in de tabel?" Laat de klas voorspellen. Zeg waarop ze let: welke feiten passen en wat er per feit in de tabel komt. Na klik 1 verklaart een leerling waarom zwaluwen niet past.
Klik 1: "Ik loop alle feiten uit alle bronnen langs. Past het feit? Dan zet ik de waarde van ?club in de tabel. ?club ligtIn utrecht: rijnoord past, domtoren past, zwaluwen niet, want dat ligt in Houten. Twee rijen."
Zeg erbij: elke rij van de tabel is een manier om de variabelen in te vullen zodat het patroon een bestaand feit wordt. Bewust nog niet: de schrijfwijze (volgende slide) en twee patronen.
-->

---
clicks: 4
---

# Zo schrijf je het patroon op

```sparql {all|1|2|3-5|4}{lines:true}
PREFIX ex: <http://example.org/>
SELECT ?club
WHERE {
  ?club ex:ligtIn ex:utrecht .
}
```

<!--
UITLEG stap 2 (0:16 tot 0:19). Eén nieuw idee: de schrijfwijze. Eén klik per onderdeel, ik zeg bij elk de SQL-tegenhanger uit C5.2.
Klik 1 (regel 1): "PREFIX ex: is de afkorting voor het begin van het adres, zoals @prefix in Turtle. Maar let op: in SPARQL staat er geen apenstaartje voor en geen punt achter." (Dat is de meest gemaakte fout.)
Klik 2 (regel 2): "SELECT: welke variabelen wil ik terug zien. Zoals de kolommen in SQL."
Klik 3 (regel 3 tot 5): "WHERE: tussen de accolades staan de patronen. Zoals de voorwaarde in SQL."
Klik 4 (regel 4): "Het patroon zelf, zoals je het net zag. Elk patroon sluit af met een punt."
Bewust niet: DISTINCT, FILTER, ORDER BY, LIMIT (werkblad, verdieping).
-->

---
clicks: 1
---

# Hoeveel rijen levert deze query op?

```turtle
ex:leerling12 ex:woontIn ex:utrecht .
ex:leerling31 ex:woontIn ex:houten .
ex:leerling7 ex:woontIn ex:utrecht .
ex:leerling9 ex:woontIn ex:zeist .
```

```sparql
SELECT ?x WHERE { ?x ex:woontIn ex:utrecht . }
```

<Keuze :opties="['1', '2', '3', '5']" :goed="1" />

<!--
CONTROLE 1 (0:19 tot 0:20). Wisbordjes, tegelijk omhoog. Doel 1. Gegevens: de vier regels op de slide (ook op werkblad opdracht 0). Goed: B, twee rijen (leerling12 en leerling7).
Wie A kiest, telt alleen Sam of vergeet leerling7. Wie C kiest, telt Yara mee (die woont in Zeist, dat is een andere plaats). Wie D kiest, telt alle leerlingen: het patroon filtert, het geeft niet alles.
Minder dan 80% goed: terug naar slide 7 en alle feiten met woontIn langslopen.
-->

---
clicks: 3
---

# Dezelfde variabele op twee plekken koppelt

<PatroonSpoor :patronen="[['?club', 'ex:ligtIn', 'ex:utrecht'], ['?leerling', 'ex:speeltBij', '?club']]" :markeer="{ var: '?club', vanaf: 3 }" />

<!--
UITLEG stap 3 en VOORDOEN (0:20 tot 0:25). Eén nieuw idee: komt dezelfde variabele in twee patronen voor, dan moet er op beide plekken hetzelfde staan. Zo koppel je.
Voor de klik: "Dit zijn de twee stappen van de ontdekking. Hoeveel rijen verwacht je?" Laat de klas voorspellen (twee: domtoren heeft geen spelers). Zeg waarop ze let: de kolom ?club en de twee patronen. Na klik 3 verklaart een leerling waarom domtoren wegvalt.
Ik loop de query regel voor regel na en noem de waarden hardop; haken leerlingen af, dan loop ik de feiten een voor een langs op het bord.
Klik 1: "Eerste patroon. ?club ligtIn utrecht. Twee clubs. Dat is wat we al wisten."
Klik 2: "Tweede patroon. Ik pak de rij met rijnoord en zoek: wie speelt bij rijnoord? leerling7 en leerling9. Nu domtoren: wie speelt bij domtoren? Niemand. Die rij valt weg. Twee rijen."
Klik 3: "Kijk naar de kolom ?club en naar de twee patronen. ?club staat op twee plekken. Dat is de draad. Waar dezelfde variabele staat, moet dezelfde waarde staan. Geen JOIN, geen ON: het is dezelfde variabele."
Zeg dit zelf hardop bij de klikken: "Welk patroon komt nu? Welke feiten passen? Wat blijft over?"
-->

---
clicks: 1
---

# Hoeveel rijen levert deze query op?

```sparql
SELECT ?leerling ?club WHERE {
  ?leerling ex:speeltBij ?club .
  ?club ex:ligtIn ex:houten .
}
```

<Keuze :opties="['1', '2', '3', '4']" :goed="0" />

<!--
CONTROLE 2 (0:25 tot 0:26). Wisbordjes. Doel 1. Goed: A, één rij (leerling31 bij zwaluwen).
Wie B kiest, telt de club en de speler als twee rijen (zwaluwen en leerling31): één rij is één manier om alle variabelen in te vullen. Wie C of D kiest, telt alle spelers (vier spelen ergens): hij laat het tweede patroon het eerste niet beperken.
Minder dan 80% goed: slide 10, klik 2 nog eens, nu met Houten in plaats van Utrecht.
-->

---
clicks: 1
---

# Welke variabele koppelt de patronen?

```sparql
SELECT ?leerling ?club WHERE {
  ?leerling ex:speeltBij ?club .
  ?club ex:ligtIn ex:utrecht .
}
```

<Keuze :opties="['?leerling', 'ex:speeltBij', 'ex:utrecht', '?club']" :goed="3" />

<!--
CONTROLE 3 (0:26 tot 0:27). Wisbordjes. Doel 3. Goed: D. ?club staat in beide patronen.
Wie A kiest, kiest de variabele die maar op één plek staat. Wie B kiest, ziet geen verschil tussen variabele en predicaat. Wie C kiest, kiest een vast adres: dat is een patroon met een vaste waarde, geen koppeling. (Gegevens van slide 3. De tabel heeft twee rijen.)
Vraag door: "Waarom werkt het als beide bronnen ex:rijnoord schrijven?" (dezelfde adressen, zoals H3.1).
Minder dan 80% goed: slide 10, klik 3.
-->

---
clicks: 4
---

# De query noemt geen bron

<PatroonSpoor :patronen="[['?leerling', 'ex:speeltBij', '?club'], ['?club', 'ex:ligtIn', '?plaats'], ['?plaats', 'ex:inProvincie', 'ex:provincieUtrecht'], ['?leerling', 'ex:naam', '?naam']]" />

<!--
UITLEG stap 4 (0:27 tot 0:30). Eén nieuw idee: de query hoeft niet te weten uit welke bron een feit komt. Vraag: "Welke leerlingen spelen bij een club in de provincie Utrecht, en bij welke club?"
Voor de klik: "Drie bronnen: school, club, gemeente. Wat gaat dit worden?" Laat de klas voorspellen: welke bron hoort bij welk patroon? Zeg waarop ze let: welke kolom bij elke klik erbij komt. Na klik 4 verklaart een leerling waarom Mees afvalt.
Klik 1: "?leerling speeltBij ?club. Feiten van de club. Vier spelers."
Klik 2: "?club ligtIn ?plaats. Ook de club. Rijnoord en Zwaluwen en IJsselstreek."
Klik 3: "?plaats inProvincie provincieUtrecht. Nu de gemeente: Zwolle valt weg, die ligt in Overijssel. Dus Mees valt af."
Klik 4: "?leerling naam ?naam. Nu de school. Drie namen: Daan, Yara en Noor. Mees is al bij klik 3 afgevallen."
Zeg: "In de query staat nergens school, club of gemeente. De gemeenschappelijke adressen doen het werk. Voeg ik morgen een vierde bron toe die ex:utrecht gebruikt, dan telt die vanzelf mee."
De tabel groeit met elke klik een kolom.
-->

---
clicks: 1
---

# Een vierde bron gebruikt ook ex:utrecht

Wat doet de query van net?

<Keuze :opties="['Je moet de bron noemen', 'Je moet een JOIN toevoegen', 'Passende feiten tellen vanzelf mee', 'Alleen dezelfde naam werkt']" :goed="2" />

<!--
CONTROLE 4 (0:30 tot 0:31). Wisbordjes. Doel 3. Goed: C.
Wie A of B kiest, denkt nog in tabellen: dat is JOIN uit C5.4, hier is dat de gedeelde variabele. Wie D kiest, gaat uit van de naam: het adres telt.
Voeg toe: dit werkt alleen als de bronnen dezelfde adressen gebruiken. Hebben ze dat niet afgesproken, dan heb je een extra feit nodig dat zegt dat twee adressen hetzelfde ding zijn (owl:sameAs uit H3.1 opdracht 5).
Minder dan 80% goed: slide 13 klik 3 nog eens.
-->

---

# Schrijf de patronen op je wisbordje

1. Welke clubs liggen in Houten?
2. Wie speelt bij een club in Houten?
3. Hoe heten spelers van clubs in Zwolle?

<!--
BEGELEIDE INOEFENING en CONTROLE 5 (0:31 tot 0:35). Werkblad opdracht 1.
Ik doe 1 op het bord: "Welke clubs liggen in Houten? Dat is het patroon: ?club ligtIn houten." (SELECT ?club WHERE { ?club ex:ligtIn ex:houten . })
Wij doen 2: samen, twee patronen. De klas zegt: eerst de clubs, dan de spelers. Welke variabele staat in beide? (?club.) Daarna draai ik hem in de terminal: python3 sparql.py vraag.rq school.ttl club.ttl gemeente.ttl (uitkomst: leerling31).
Jij doet 3 alleen op het wisbordje, steek op wat je hebt: drie patronen, ?club ligtIn zwolle, ?leerling speeltBij ?club, ?leerling naam ?naam. Daarna ook in de terminal: uitkomst "Mees".
Controle 5 (iedereen schrijft en laat zien): goed als het patroon met ?club of ?leerling dubbel staat. Wie het tweede en derde patroon niet koppelt (twee verschillende variabelen), heeft het koppelen nog niet: terug naar slide 10, klik 3.
Minder dan 80% goed: opdracht 1 klassikaal afmaken en zelfstandig werken met 3 minuten verkorten.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Basis: opdracht 2 en 3
- Verdieping: opdracht 3 en 4
- Eerste twee minuten: geen hulp
- Vast? Hulpkaart, dan buur, dan ik

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Klaar? Opdracht 5 en 6. Ik kijk mee.

</div>

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:35 tot 0:45). Alleen starten als controle 4 en 5 goed gingen.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (hulpkaart, buur, ik), het werk (ik kijk mee; wat niet af is en opdracht 5 en 6 doe je thuis) en klaar (opdracht 5 en 6).
Wie bij controle 4 of 5 fout had, werkt eerst met mij aan opdracht 2. Daarna loop ik rond en vraag ik "Wat is je volgende stap?" of "Hoe controleer je dat?". Opdracht 5 en 6 zijn huiswerk (computer nodig).
-->

---

# Laat zien wat je meeneemt

1. Schrijf het patroon: welke leerlingen wonen in Zeist?
2. Wat levert dit op? `?l ex:speeltBij ?c . ?c ex:ligtIn ex:zwolle .` (SELECT ?c)
3. Welke variabele koppelt, en waarom werkt dat?
4. Wat snap je nog niet helemaal?

<!--
EXIT-TICKET (0:45 tot 0:49). Op een briefje, naam erop, inleveren bij de deur.
Antwoord 1 (doel 2): ?leerling ex:woontIn ex:zeist . Antwoord 2 (doel 1): ijsselstreek, één rij. Antwoord 3 (doel 3): ?c, want dezelfde variabele op twee plekken betekent dezelfde waarde, en het werkt omdat beide bronnen hetzelfde adres gebruiken.
Na de les noteer ik per vraag het percentage goed en fout. Dit is het laatste exit-ticket van thema H. Is minder dan 80% goed bij 3: de les over variabelen nog eens kort herhalen bij het inleveren van het werkblad.
-->

---
layout: end
---

# Afspraken over adressen maken koppelen mogelijk

Thuis: opdracht 6, verdieping ook 5

<!--
AFSLUITING (0:49 tot 0:50). Zeg: het hele web kan zo een gegevensbron worden, als we afspreken welk adres bij welk ding hoort. Dat is het idee van linked data. Er is geen volgende les in dit thema; wie door wil, doet opdracht 7 thuis (een echte kennisbank).
-->

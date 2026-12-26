---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "H3.2 SPARQL: gegevens uit meer bronnen combineren"
info: Informatica havo/vwo, keuzethema H Databases, subdomein H3 Linked data.
layout: cover
---

# Gegevens uit meer bronnen combineren

Drie bronnen en maar één vraag. Lukt dat?

<!--
Les H3.2. Vorige les: H3.1 Linked data. Dit is de laatste les van thema H.
Ik leg klaar: wisbordjes en stiften, werkblad H3.2 (één per leerling) en exit-tickets.
Voor de demo op slide 15 heb ik een terminal nodig in de map van de les met sparql.py, school.ttl, club.ttl en gemeente.ttl (internet is niet nodig).
-->

---
clicks: 1
---

# Wat zegt deze regel Turtle?

`ex:leerling9 ex:speeltBij ex:rijnoord .`

<Keuze :opties="['rijnoord speelt bij leerling9', 'leerling9 ligt in rijnoord', 'leerling9 speelt bij rijnoord', 'rijnoord is een leerling']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:04). Ophalen uit H3.1: een triple lezen, onderwerp, predicaat, object, van links naar rechts.
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik. Goed: C.
Wie A kiest, draait onderwerp en object om. Dan ga ik terug naar de pijl van H3.1. Wie B of D kiest, leest het predicaat niet mee.
Daarna vraag ik mondeling, om C5.2 op te halen: "Wat deed SELECT in SQL, en wat deed WHERE?" (SELECT: welke kolommen je wilt zien. WHERE: welke rijen.) Ik wacht minstens drie seconden, kies met een naamstokje en laat een tweede leerling het in eigen woorden herhalen. Dat komt vandaag terug.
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

Zoek met z'n tweeën. Schrijf je antwoord op papier.

<!--
ONTDEKKEN (0:04 tot 0:07). Dit is een deel van de gegevens van de sportclubs. De klas werkt in tweetallen, drie minuten, en schrijft het antwoord op kladpapier. Het werkblad deel ik pas uit bij slide 15: daar staat de oplossing al op. Ik zeg niets over SPARQL of patronen.
Antwoord: leerling7 en leerling9. Domtoren heeft in deze regels geen spelers en Zwaluwen ligt in Houten.
Ik loop rond en let erop hoe ze zoeken: bijna iedereen zoekt eerst de clubs in Utrecht en daarna wie daar speelt. Ik vraag: "In welke volgorde zocht je?"
-->

---

# Hoe heten die leerlingen?

```turtle {lines:true}
ex:leerling12 ex:naam "Sam" .
ex:leerling31 ex:naam "Noor" .
ex:leerling7 ex:naam "Daan" .
ex:leerling9 ex:naam "Yara" .
```

Schrijf de namen op.

<!--
ONTDEKKEN (0:07 tot 0:10). Dit is een deel van de gegevens van de school: een andere bron. De namen staan niet bij de club.
Antwoord: Daan en Yara. Ik vraag: "Hoeveel keer moest je zoeken, en wat gebruikte je van de vorige stap?" (Drie stappen: clubs in Utrecht, spelers van die clubs, namen van die spelers. Elke stap gebruikt het antwoord van de vorige.)
Ik zeg: de feiten stonden in twee bronnen en jullie hebben ze zonder tabel of JOIN aan elkaar geknoopt. Het adres leerling7 is de draad.
-->

---
layout: statement
build: words
---

# Een vraag is een feit <Marker>met een gat</Marker>

<!--
ONTDEKKEN (0:10 tot 0:12). Ik zeg: "Welke club ligt in Utrecht? Dat is het feit ?club ligtIn utrecht, met een gat op de plek van de club." Twee leerlingen zeggen hun eigen volgorde van zoeken als een rij feiten met gaten.
Nu krijgt het een naam: een patroon met een variabele. De taal waarmee je zulke patronen schrijft heet SPARQL. Uitspraak: "sparkel".
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Voorspellen hoeveel rijen een vraag geeft
- Een vraag schrijven als patronen
- Uitleggen hoe een variabele bronnen koppelt

</Stagger>

<!--
DOELEN (0:12 tot 0:13). De doelen komen na de ontdekking.
Per doel een werkwoord en hoe je het laat zien. Dat zijn de criteria: ik kom er bij de controlemomenten en het exit-ticket op terug.
Waarom dit ertoe doet: gemeenten, musea en kennisbanken publiceren gegevens als triples. Met één vraag kun je gegevens uit verschillende bronnen bij elkaar halen, zonder dat iemand ze eerst in één tabel stopt.
Gegevens toevoegen of wijzigen en alle uitbreidingen van SPARQL komen vandaag niet aan bod.
-->

---
clicks: 1
---

# Een vraagteken staat voor wat je zoekt

<PatroonSpoor :patronen="[['?club', 'ex:ligtIn', 'ex:utrecht']]" />

Een woord met `?` ervoor heet een variabele.

<!--
UITLEG stap 1 (0:13 tot 0:16). Eén nieuw idee: een patroon is een triple waarin een deel een variabele is (begint met een vraagteken). De variabele is het gat uit de ontdekking.
Vóór de klik vraag ik: "Welke feiten passen op dit patroon? Wat komt er in de tabel?" De klas voorspelt. Ik zeg waarop ze let: welke feiten passen en wat er per feit in de tabel komt. Na klik 1 legt een leerling uit waarom zwaluwen niet past.
Klik 1: "Ik loop alle feiten uit alle bronnen langs. Past het feit? Dan zet ik de waarde van ?club in de tabel. ?club ligtIn utrecht: rijnoord past, domtoren past, zwaluwen niet, want dat ligt in Houten. Twee rijen."
Ik zeg erbij: elke rij van de tabel is een manier om de variabelen zo in te vullen dat het patroon een bestaand feit wordt. De schrijfwijze (volgende slide) en twee patronen komen later.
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

Zo'n hele vraag heet een query.

<!--
UITLEG stap 2 (0:16 tot 0:19). Eén nieuw idee: de schrijfwijze. Bij elke klik hoort één onderdeel, en ik zeg erbij wat de tegenhanger in SQL is (uit C5.2).
Klik 1 (regel 1): "PREFIX ex: is de afkorting voor het begin van het adres, zoals @prefix in Turtle. Maar let op: in SPARQL staat er geen apenstaartje voor en geen punt achter." (Dat is de fout die het vaakst wordt gemaakt.)
Klik 2 (regel 2): "SELECT: welke variabelen wil ik terug zien. Zoals de kolommen in SQL."
Klik 3 (regel 3 tot 5): "WHERE: tussen de accolades staan de patronen. Zoals de voorwaarde in SQL."
Klik 4 (regel 4): "Het patroon zelf, zoals je het net zag. Elk patroon sluit af met een punt."
DISTINCT, FILTER, ORDER BY en LIMIT komen er niet bij (werkblad, vwo).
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
CONTROLE 1 (0:19 tot 0:20). De klas houdt de wisbordjes tegelijk omhoog. Doel 1. Gegevens: de vier regels op de slide. Goed: B, twee rijen (leerling12 en leerling7).
Wie A kiest, telt alleen Sam of vergeet leerling7. Wie C kiest, telt Yara mee (die woont in Zeist, een andere plaats). Wie D kiest, telt alle leerlingen. Het patroon filtert, het geeft niet alles.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 7 en lopen we alle feiten met woontIn langs.
Controle 1b, mondeling: "Is ex:rijnoord ex:ligtIn ex:utrecht een patroon, ja of nee?" Goed: nee, want er is geen variabele. Ik wacht minstens drie seconden en kies een leerling met een naamstokje.
-->

---
clicks: 3
---

# Dezelfde variabele op twee plekken koppelt de patronen

<PatroonSpoor :patronen="[['?club', 'ex:ligtIn', 'ex:utrecht'], ['?leerling', 'ex:speeltBij', '?club']]" :markeer="{ var: '?club', vanaf: 3 }" />

<!--
UITLEG stap 3 en VOORDOEN (0:20 tot 0:25). Eén nieuw idee: komt dezelfde variabele in twee patronen voor, dan moet er op beide plekken hetzelfde staan. Zo koppel je.
Vóór de klik vraag ik: "Dit zijn de twee stappen van de ontdekking. Hoeveel rijen verwacht je?" De klas voorspelt (twee: domtoren heeft geen spelers). Ik zeg waarop ze let: de kolom ?club en de twee patronen. Na klik 3 legt een leerling uit waarom domtoren wegvalt.
Ik loop de query regel voor regel na en noem de waarden hardop. Haken leerlingen af, dan loop ik de feiten één voor één langs op het bord.
Klik 1: "Eerste patroon. ?club ligtIn utrecht. Twee clubs. Dat is wat we al wisten."
Klik 2: "Tweede patroon. Ik pak de rij met rijnoord en zoek: wie speelt bij rijnoord? leerling7 en leerling9. Nu domtoren: wie speelt bij domtoren? Niemand. Die rij valt weg. Twee rijen."
Klik 3: "Kijk naar de kolom ?club en naar de twee patronen. ?club staat op twee plekken. Dat is de draad. Waar dezelfde variabele staat, moet dezelfde waarde staan. Geen JOIN, geen ON: het is dezelfde variabele."
Bij de klikken zeg ik zelf hardop: "Welk patroon komt nu? Welke feiten passen? Wat blijft over?"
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
CONTROLE 2 (0:25 tot 0:26). De klas gebruikt de wisbordjes. Doel 1. Goed: A, één rij (leerling31 bij zwaluwen).
Wie B kiest, telt de club en de speler als twee rijen (zwaluwen en leerling31). Maar één rij is één manier om alle variabelen in te vullen. Wie C of D kiest, telt alle spelers (vier spelen ergens) en laat het tweede patroon het eerste niet beperken.
Heeft minder dan 80% het goed, dan laat ik slide 10, klik 2, nog eens zien, nu met Houten in plaats van Utrecht.
Controle 2b, mondeling: "Is ex:leerling7 ex:naam Daan een query, ja of nee?" Goed: nee, want dat is een Turtle-regel. Een query heeft PREFIX, SELECT en WHERE.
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
CONTROLE 3 (0:26 tot 0:27). De klas gebruikt de wisbordjes. Doel 3. Goed: D. ?club staat in beide patronen.
Wie A kiest, kiest de variabele die maar op één plek staat. Wie B kiest, ziet geen verschil tussen variabele en predicaat. Wie C kiest, kiest een vast adres. Dat is een patroon met een vaste waarde, geen koppeling. (Gegevens van slide 3. De tabel heeft twee rijen.)
Ik vraag door: "Waarom werkt het als beide bronnen ex:rijnoord schrijven?" (dezelfde adressen, zoals in H3.1).
Heeft minder dan 80% het goed, dan laat ik slide 10, klik 3, nog eens zien.
Controle 3b, mondeling: "Is ex:utrecht een variabele, ja of nee? En ?club?" Goed: nee, en ja. Een variabele begint met een vraagteken.
-->

---
clicks: 4
---

# Wie speelt in de provincie Utrecht?

<PatroonSpoor :patronen="[['?leerling', 'ex:speeltBij', '?club'], ['?club', 'ex:ligtIn', '?plaats'], ['?plaats', 'ex:inProvincie', 'ex:provincieUtrecht'], ['?leerling', 'ex:naam', '?naam']]" />

<!--
UITLEG stap 4 (0:27 tot 0:30). Eén nieuw idee: de query hoeft niet te weten uit welke bron een feit komt. Ik vraag: "Welke leerlingen spelen bij een club in de provincie Utrecht, en bij welke club?"
Vóór de klik vraag ik: "Drie bronnen: school, club, gemeente. Wat gaat dit worden?" De klas voorspelt: welke bron hoort bij welk patroon? Ik zeg waarop ze let: welke kolom bij elke klik erbij komt. Na klik 4 legt een leerling uit waarom Mees afvalt.
Klik 1: "?leerling speeltBij ?club. Feiten van de club. Vier spelers."
Klik 2: "?club ligtIn ?plaats. Ook de club. Rijnoord en Zwaluwen en IJsselstreek."
Klik 3: "?plaats inProvincie provincieUtrecht. Nu de gemeente: Zwolle valt weg, die ligt in Overijssel. Dus Mees valt af."
Klik 4: "?leerling naam ?naam. Nu de school. Drie namen: Daan, Yara en Noor. Mees is al bij klik 3 afgevallen."
Ik zeg: "In de query staat nergens school, club of gemeente. De gedeelde adressen doen het werk. Voeg ik morgen een vierde bron toe die ex:utrecht gebruikt, dan telt die vanzelf mee."
De tabel krijgt bij elke klik een kolom erbij.
-->

---
clicks: 1
---

# Een vierde bron gebruikt ook ex:utrecht

Wat doet de query van net?

<Keuze :opties="['Je moet de bron noemen', 'Je moet een JOIN toevoegen', 'Passende feiten tellen vanzelf mee', 'Alleen dezelfde naam werkt']" :goed="2" />

<!--
CONTROLE 4 (0:30 tot 0:31). De klas gebruikt de wisbordjes. Doel 3. Goed: C.
Wie A of B kiest, denkt nog in tabellen. Dat is de JOIN uit C5.4, en hier is dat de gedeelde variabele. Wie D kiest, gaat uit van de naam, terwijl het adres telt.
Ik zeg erbij dat dit alleen werkt als de bronnen dezelfde adressen gebruiken. Hebben ze dat niet afgesproken, dan heb je een extra feit nodig dat zegt dat twee adressen hetzelfde ding zijn (owl:sameAs uit H3.1 opdracht 5b).
Heeft minder dan 80% het goed, dan laat ik slide 13, klik 3, nog eens zien.
-->

---

# Opdracht 1: schrijf de patronen op

- **a.** Welke clubs liggen in Houten?
- **b.** Wie speelt bij een club in Houten?
- **c.** Hoe heten spelers van clubs in Zwolle?

<!--
BEGELEIDE INOEFENING en CONTROLE 5 (0:31 tot 0:35). Nu deel ik het werkblad uit: opdracht 1.
Ik doe vraag 1 voor op het bord: "Welke clubs liggen in Houten? Dat is het patroon: ?club ligtIn houten." (SELECT ?club WHERE { ?club ex:ligtIn ex:houten . })
Wij doen vraag 2 samen, met twee patronen. De klas zegt: eerst de clubs, dan de spelers. Welke variabele staat in beide? (?club.) Daarna draai ik de query in de terminal: python3 sparql.py -e "PREFIX ex: <http://example.org/> SELECT ?leerling WHERE { ?club ex:ligtIn ex:houten . ?leerling ex:speeltBij ?club . }" school.ttl club.ttl gemeente.ttl (uitkomst: leerling31).
Jij doet vraag 3 alleen op het wisbordje en houdt het omhoog: drie patronen, ?club ligtIn zwolle, ?leerling speeltBij ?club, ?leerling naam ?naam. Daarna ook in de terminal: python3 sparql.py -e "PREFIX ex: <http://example.org/> SELECT ?naam WHERE { ?club ex:ligtIn ex:zwolle . ?leerling ex:speeltBij ?club . ?leerling ex:naam ?naam . }" school.ttl club.ttl gemeente.ttl (uitkomst: "Mees").
Controle 5 (iedereen schrijft en laat zien): goed als ?club of ?leerling in twee patronen staat. Wie het tweede en derde patroon niet koppelt (twee verschillende variabelen), kan het koppelen nog niet. Dan ga ik terug naar slide 10, klik 3.
Heeft minder dan 80% het goed, dan maken we opdracht 1 samen af en kort ik het zelfstandig werken met 3 minuten in.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: opdracht 2 en 3
- Vwo: opdracht 3a, 3b en 4
- Eerste twee minuten zonder hulp
- Vast? Eerst je buur, dan ik

Klaar? Thuis havo: 6. Vwo: 5 en 6.

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:35 tot 0:45). Begin pas als controle 4 en 5 goed gingen.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (buur, ik), het werk (ik kijk mee; wat niet af is, doe je thuis) en klaar (havo opdracht 6, vwo opdracht 5 en 6).
Wie bij controle 4 of 5 een fout antwoord had, werkt eerst met mij aan opdracht 2. Daarna loop ik rond en vraag ik "Wat is je volgende stap?" of "Hoe controleer je dat?". Opdracht 6 is huiswerk voor iedereen, opdracht 5 alleen voor vwo (computer nodig).
-->

---

# Wat neem je mee uit deze les?

1. Schrijf het patroon: welke leerlingen wonen in Zeist?
2. Wat levert dit op? `?l ex:speeltBij ?c . ?c ex:ligtIn ex:zwolle .` (SELECT ?c)
3. Welke variabele koppelt, en waarom werkt dat?
4. Wat snap je nog niet helemaal?

<!--
EXIT-TICKET (0:45 tot 0:49). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur.
Antwoord 1 (doel 2): ?leerling ex:woontIn ex:zeist . Antwoord 2 (doel 1): ijsselstreek, één rij. Antwoord 3 (doel 3): ?c, want dezelfde variabele op twee plekken betekent dezelfde waarde, en het werkt omdat beide bronnen hetzelfde adres gebruiken.
Na de les noteer ik per vraag het percentage goed en fout. Dit is het laatste exit-ticket van thema H. Heeft minder dan 80% vraag 3 goed, dan herhaal ik de les over variabelen kort bij het inleveren van het werkblad.
-->

---
layout: end
---

# Met dezelfde adressen koppel je bronnen

Thuis: opdracht 6, vwo ook 5

<!--
AFSLUITING (0:49 tot 0:50). Ik zeg: het hele web kan zo een gegevensbron worden, als we afspreken welk adres bij welk ding hoort. Dat is het idee van linked data. Er is geen volgende les in dit thema; wie door wil, doet opdracht 7 thuis (een echte kennisbank).
-->

---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "D1.19 Een groot programma opdelen in functies"
info: Informatica havo/vwo, domein D Programmeren, subdomein D1 Ontwikkelen.
layout: cover
---

# Een groot programma opdelen in functies

Waar begin je als iets te groot is?

<!--
VOORAF. Les D1.19. Vorige les: bestanden lezen en schrijven (D1.18). Volgende les: leesbare code (D1.20).
Klaarleggen: wisbordjes en stiften (één per tweetal bij het ontdekken, daarna één per leerling), werkblad D1.19, briefjes voor het exit-ticket. Deel het werkblad pas uit bij slide 13. Computers met Python (bijvoorbeeld Thonny) voor het zelfstandig werken.
-->

---
clicks: 1
---

# Welke regel bewaart wat de functie teruggeeft?

```python
def korting(prijs):
    return prijs - 5
```

<Keuze :opties="['<code>korting(20)</code>', '<code>nieuw = korting(20)</code>', '<code>korting(20) = nieuw</code>', '<code>print(korting)</code>']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit D1.11 en D1.12: wat een functie teruggeeft, moet je bij de aanroep opvangen.
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed is B: de aanroep wordt 15, en die waarde gaat in het vakje nieuw.
Wie A kiest, roept de functie aan en gooit de uitkomst weg. Wie C kiest, draait de toekenning om: eerst rechts uitrekenen, dan links bewaren. Wie D kiest, vergeet de haakjes en het argument.
Tweede vraag, mondeling, uit S.2: "Wat deed je in S.2 voordat je het stappenplan voor de robot schreef?" Je splitste het probleem in stukken. Ik wacht minstens drie seconden en kies de leerling met een naamstokje.
Brug: "Vandaag bouwen we een programma uit meerdere functies. De ene functie geeft iets terug, de volgende gaat ermee verder. Deze regel heb je dan steeds nodig."
-->

---
layout: statement
---

# Bouw een quiz. Waar begin je?

Je quiz stelt drie vragen, telt de score en geeft een oordeel. Schrijf met je buur hoogstens vier klussen op, elk met een werkwoord.

<!--
ONTDEKKEN (0:03 tot 0:07). Geen code, geen computer. Eén wisbordje per tweetal.
Opdracht: "Stel, je moet dit programma maken. Het is te groot om in één keer te typen. Welke klussen moet het programma doen? Schrijf er hoogstens vier op. Elke klus begint met een werkwoord." Twee minuten.
Bordjes omhoog. Ik schrijf op het bord wat ik zie: vragen stellen, antwoord nakijken, punten tellen, uitslag laten zien.
Ik vraag door: "Welke klus kun je bouwen zonder dat de rest af is?" "Welke klus is zelf nog groot?"
Ik zeg nog niets over functies.
-->

---
clicks: 3
---

# Welke klus is nog te groot?

<Opdeelboom />

<!--
ONTDEKKEN (0:07 tot 0:11). Mijn versie naast die van de klas op het bord. Eerst voorspellen, dan klikken. De klas let op de verschillen met wat ze zelf op het bordje hadden.
Klik 1: drie klussen. "Lijkt dit op die van jullie?" Verschillen zijn prima: er is niet één goede opdeling.
Klik 2: "Kun je 'stel alle vragen' in een paar regels bouwen?" Laat de klas antwoorden. Nee: er zit een kleinere klus in die steeds terugkomt.
Klik 3: "Alle vragen stellen is steeds opnieuw één vraag stellen. Die kleine klus kan ik wel in een paar regels bouwen."
Vraag voor de volgende slide: "Wat hebben we nu drie keer gedaan?" Een leerling zegt het in eigen woorden: iets groots in kleinere stukken hakken tot elk stuk te doen is.
-->

---
layout: statement
---

# Een groot probleem is een paar <Marker>kleine</Marker> problemen

<!--
ONTDEKKEN (0:11). De zin van de leerlingen. Nu de namen: dit heet opdelen, en elk stuk is een deeltaak.
Link met D1.9: daar bouwde je het raadspel in fasen. Dat was opdelen in de tijd. Vandaag delen we het programma zelf op.
CONTROLE 1 (wisbordje): "Is 'maak een variabele score' een goede deeltaak, ja of nee?" Goed: nee, dat is één regel code; een deeltaak is een klus zoals 'bepaal het oordeel'.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Een probleem opdelen in deeltaken
- Per functie naam, erin en eruit opschrijven
- Uitleggen waarom je eerst voorlopige versies maakt

</Stagger>

<!--
DOELEN (0:11 tot 0:12). De doelen komen na het opdelen van de quiz: de leerlingen hebben het dan al één keer zelf gedaan.
Waarom dit ertoe doet: over drie lessen bouw je vier lessen lang een eigen programma. Dat is te groot om in één keer te overzien. Wie kan opdelen, weet altijd wat de volgende kleine stap is.
-->

---
clicks: 2
---

# Elke deeltaak krijgt een functiekaart

<Opdeelboom :start="3" />

<!--
UITLEG stap 1 (0:12 tot 0:15). Eén nieuw idee: bij elke deeltaak hoort een functie, en van die functie schrijf ik drie dingen op voordat ik code typ: de naam, wat erin gaat, wat eruit komt. Dat noem ik de functiekaart.
Klik 1: de namen. Een functie doet iets, dus de naam begint met een werkwoord: speel, stel, geef. "Toon de uitslag" is twee keer print. Dat is zo klein dat het in het hoofdprogramma blijft.
Vuistregel (beloofd in D1.10): een deeltaak wordt een functie als hij één ding doet en je hem los kunt testen. Heb je het woord "en" nodig om te zeggen wat hij doet, kijk dan of je hem verder kunt opdelen.
Klik 2: erin en eruit. Erin zijn de parameters, eruit is wat return teruggeeft. Ik lees stel_vraag voor: "Er gaat één vraag in. Eruit komt True of False: goed of fout."
speel_quiz roept zelf stel_vraag aan. Dat mag: een functie mag een andere functie gebruiken, net zoals hij print gebruikt.
-->

---
clicks: 1
---

# geef_oordeel maakt van je score een zin. Wat gaat erin?

<Keuze :opties="['De score en het aantal vragen', 'De lijst met vragen', 'Het antwoord van de speler', 'Niets']" :goed="0" />

<!--
CONTROLE 2 (0:15 tot 0:16). Wisbordjes, tegelijk omhoog. De boom is nu uit beeld: de leerling moet zelf bedenken wat de functie nodig heeft.
Goed is A: voor "Alles goed" moet de functie weten hoeveel vragen er waren.
Wie B kiest, geeft meer mee dan nodig: de functie hoeft de vragen niet te kennen. Wie C kiest, haalt geef_oordeel en stel_vraag door elkaar. Wie D kiest, denkt dat de functie zelf bij het vakje score kan. Terug naar D1.12: gegevens gaan erin via de parameters.
Vervolgvraag mondeling: "En wat komt eruit?" Een tekst. "Print de functie die tekst zelf?" Nee: hij geeft hem terug.
Heeft minder dan 80% het goed, dan ga ik terug naar de vorige slide en lezen we de kaart van geef_oordeel samen.
-->

---
clicks: 2
---

# Schrijf eerst het hoofdprogramma

Dat zijn de regels buiten de functies. Doe alsof die al bestaan. Met voorlopige versies heet het een geraamte.

<Bouwplaats />

<!--
UITLEG stap 2 en VOORDOEN, hardop denken (0:16 tot 0:21). Eén nieuw idee: ik begin bovenaan. Ik schrijf het hoofdprogramma met aanroepen van functies die er nog niet zijn, en geef elke functie een voorlopige versie.
Stand 0: "Ik begin niet bij de moeilijkste functie, maar bovenaan. Ik doe alsof de functies al bestaan. Ik lees mijn boom van links naar rechts. Stel alle vragen: daar komt een score uit, die vang ik op. Bepaal het oordeel: daar gaan score en aantal in. En dan twee keer print." Op regel 1 staat de lijst met drie vragen; die past niet op de slide.
Voor klik 1: "Wat gebeurt er als ik dit nu uitvoer?" De klas let op de melding die Python geeft. Klik: NameError. Een leerling verklaart waarom: Python kent speel_quiz niet.
Klik 2: "Ik geef elke functie een voorlopige versie: de goede naam, de goede parameters, en één regel die iets teruggeeft van de goede soort. Een getal voor de score, een tekst voor het oordeel."
"Het programma draait. Het doet nog niets nuttigs, maar het geraamte staat. Vanaf nu werkt mijn programma altijd."
-->

---
clicks: 1
---

# geef_oordeel moet een tekst teruggeven. Welke voorlopige versie klopt?

<Keuze :opties="['<code>return &quot;nog niet af&quot;</code>', '<code>print(&quot;nog niet af&quot;)</code>', '<code>return</code>', 'Het blok leeg laten']" :goed="0" />

<!--
CONTROLE 3 (0:21 tot 0:23). Wisbordjes, tegelijk omhoog.
Goed is A: een voorlopige versie geeft iets terug van de soort die de kaart belooft. Hier een tekst.
Wie B kiest, haalt print en return door elkaar (D1.11): de functie geeft dan None terug, en het hoofdprogramma print None.
Wie C kiest: een kale return geeft ook None terug.
Wie D kiest: na een def moet een ingesprongen blok komen, anders krijg je een IndentationError.
Heeft minder dan 80% het goed, dan voer ik versie B uit. Zet dit klaar:
def geef_oordeel(score, aantal):
    print("nog niet af")
print(geef_oordeel(3, 3))
Er komt eerst nog niet af, en dan None.
-->

---
clicks: 4
---

# Maak één functie af en test hem los

<Bouwplaats :start="2" />

<!--
UITLEG stap 3 en VOORDOEN (0:23 tot 0:27). Eén nieuw idee: ik maak één functie tegelijk af, en test die los van de rest voordat ik verder ga.
Klik 1: "Ik begin met geef_oordeel. Die kan ik testen zonder de rest: ik roep hem zelf aan met getallen waarvan ik de uitkomst al weet. Drie van de drie moet Alles goed zijn, twee van de drie Voldoende en nul Nog even oefenen." Een test heeft een invoer en een verwachte uitkomst, net als in D1.9.
Wie vooruitloopt: "Bedenk een foute geef_oordeel die toch slaagt voor de test (3, 3)." Bijvoorbeeld een functie die altijd "Alles goed!" teruggeeft.
Klik 2: "Nu het hele programma weer. De score is nog de voorlopige 0, maar het oordeel is echt."
Klik 3: "Dan stel_vraag. Ik test hem met de eerste vraag en typ het goede antwoord. Er komt True uit, en bij een fout antwoord False."
Ik loop de regels van het hoofdprogramma één voor één na en noem de waarden hardop. Voor klik 4: "Wat is er nog voorlopig?" De klas let op wat nog niet af is; een leerling verklaart het. Klik: "speel_quiz bepaalt de score. Daarvoor gebruikt hij stel_vraag. Nu werkt alles."
"Gaat er iets mis, dan weet ik waar: in de functie die ik het laatst heb veranderd."
-->

---
clicks: 1
---

# Het geraamte draait. Wat doe je nu?

<Keuze :opties="['Alle functies afmaken, dan testen', 'Eén functie afmaken en los testen', 'De voorlopige versies weghalen', 'Het hoofdprogramma opnieuw schrijven']" :goed="1" />

<!--
CONTROLE 4 (0:27 tot 0:28). Wisbordjes, tegelijk omhoog.
Goed is B. Wie A kiest, bouwt weer alles in één keer: bij een fout weet je dan niet in welke functie hij zit.
Wie C kiest: dan kent Python de namen niet meer en krijg je de NameError terug. Wie D kiest: het hoofdprogramma is juist klaar.
Heeft minder dan 80% het goed, dan ga ik terug naar de vorige slide en laat ik klik 1 en 2 opnieuw zien.
-->

---
clicks: 1
---

# Samen: deel het cijferrapport op

Werkblad opdracht 1. Eerst de boom, dan de kaarten, dan het hoofdprogramma.

<p v-click>Schrijf op je wisbordje de regel die <code>gemiddelde</code> aanroept.</p>

<!--
BEGELEIDE INOEFENING en CONTROLE 5 (0:28 tot 0:34). Werkblad opdracht 1.
1a, de boom: de eerste deeltaak vul ik op het bord in en de klas zegt wat ik moet opschrijven (ik doe). De andere twee in tweetallen (wij doen). Bordjes omhoog met de drie deeltaken: reken het gemiddelde uit, tel de onvoldoendes, bepaal of Sam over is. Andere woorden zijn goed als elke deeltaak één ding doet. "Maak het rapport" is het hele probleem, geen deeltaak. Bij "reken uit en print" laat ik het woord "en" aanwijzen.
Vraag: "Welke eis van de opdracht hoort bij welke deeltaak? Is er een eis over?"
1b, de kaarten: gemiddelde samen, de andere twee in tweetallen.
1c, het hoofdprogramma: alleen (jij doet). Dan klikken: de regel op het wisbordje.
Goed: gem = gemiddelde(cijfers). Een andere naam voor het vakje is ook goed.
Wie gemiddelde(cijfers) zonder toekenning schrijft, gooit de uitkomst weg. Wie gemiddelde() schrijft, vergeet wat erin gaat. Wie def ervoor zet, haalt definiëren en aanroepen door elkaar.
Heeft minder dan 80% het goed, dan doen we 1c samen op het bord. Het zelfstandig werken begint dan bij opdracht 2a met mijn hoofdprogramma.
-->

---

# Nu jij: bouw het rapport stap voor stap

- Havo: opdracht 2
- Vwo: opdracht 4
- Eerste twee minuten alleen, zonder hulp
- Vast? Lees een hint, vraag je buur

Thuis havo: 3. Thuis vwo: 2, 3 en 5. Klaar? Opdracht 6.

<Timer :minuten="12" />

<!--
ZELFSTANDIG WERKEN (0:34 tot 0:46). Ik begin pas als controle 5 goed ging.
Havo doet opdracht 2 op de computer: het geraamte overtypen, uitvoeren, dan één functie tegelijk afmaken en testen. Vwo doet opdracht 4 op papier.
Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Ik let op wie alles tegelijk typt en pas aan het eind uitvoert: "Wanneer heb je voor het laatst uitgevoerd?"
Ik zeg wat er op de slide staat en wijs de timer aan. Wat niet af is, en wat huiswerk is, doe je thuis.
Wie bij controle 5 fout had, werkt eerst met mij aan opdracht 2a. Ik vraag bij het rondlopen "Hoe controleer je dat?".
De hints staan op het werkblad. Helpt een hint en je buur niet, dan kom ik.
Opdracht 3 is huiswerk voor iedereen. Vwo maakt ook opdracht 2 en 5 thuis.
-->

---

# Laat zien wat je meeneemt

Een programma telt een boodschappenlijst op en zegt of je genoeg geld hebt.

1. Deel het op in drie deeltaken
2. Kies één deeltaak. Schrijf naam, erin en eruit op
3. Waarom maak je eerst een voorlopige versie?
4. Wat snap je nog niet?

<!--
EXIT-TICKET (0:46 tot 0:50). Op een briefje, naam erop, inleveren bij de deur.
Goed: 1) bijvoorbeeld tel de prijzen op, vergelijk met je geld, toon de uitslag (doel 1); 2) bijvoorbeeld tel_op met lijst prijzen erin en totaal eruit (doel 2); 3) dan draait het hoofdprogramma meteen en kun je één functie tegelijk afmaken en testen (doel 3).
Na de les noteer ik per antwoord het percentage. Wie bij "eruit" een print noemt in plaats van een waarde, haal ik aan het begin van D1.20 erbij: die les opent met de functiekaart. Heeft minder dan 80% vraag 2 goed, dan let ik bij die ophaalvraag extra op deze leerlingen.
-->

---
layout: end
---

# Kan iemand anders jouw code lezen?

Volgende les: leesbare code

<!--
AFSLUITING (0:50, terwijl ik de briefjes ophaal). Vooruitblik op D1.20. Je programma is nu netjes opgedeeld. Maar snapt een klasgenoot over drie weken nog wat erin staat? En jijzelf?
-->

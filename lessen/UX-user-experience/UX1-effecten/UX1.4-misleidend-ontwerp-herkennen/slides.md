---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "UX1.4 Misleidend ontwerp herkennen"
info: Informatica havo/vwo, keuzethema User experience, subdomein UX1 Effecten.
layout: cover
---

# Misleidend ontwerp herkennen

Wie wint bij dit scherm?

<!--
Les UX1.4. Vorige les: haken en beloningen (UX1.3). Volgende les: een bestaande app ontleden (UX1.5).
Klaarleggen: wisbordjes en stiften, werkblad UX1.4 (één per leerling), exit-tickets.
-->

---
clicks: 1
---

# Een app is gratis. Waar verdient hij aan?

<Keuze :opties="['Aan je aandacht: advertenties', 'Aan de download zelf', 'Aan je wachtwoord', 'Een gratis app verdient niets']" :goed="0" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit F2.2: het verdienmodel van aandacht.
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Tweede vraag mondeling, uit F1.2: "Welke vuistregel gaat over ongedaan maken en terug kunnen?" Regel 3, laat de gebruiker de baas zijn. Ik kies de leerling met een naamstokje en wacht minstens drie seconden.
Wie B kiest, denkt aan betaalde apps: de app is gratis, dus er is een ander verdienmodel. Wie C kiest, vergeet dat wachtwoorden verkopen niet mag en geen verdienmodel is.
Brug: "Wie aan jouw aandacht verdient, wil dat jij blijft. Vorige les eindigde met de vraag: wie wil de gewoonte eigenlijk? Vandaag een test die dat vraagt. Eerst voorspellen."
-->

---
clicks: 1
---

# Aanmelden bij Sportvos: 3 schermen. Opzeggen?

Hoeveel schermen denk je? Voorspel het.

<Keuze :opties="['3', '5', '8', '12']" :goed="2" />

<!--
ONTDEKKEN (0:03 tot 0:04). Sportvos is een sportabonnement.
Eerst schrijft iedereen een letter op en gaan de bordjes tegelijk omhoog. Ik tel de verdeling op het bord zonder te zeggen wat goed is. Pas daarna klik ik: 8.
Daarna meteen door naar de volgende slide: nu laat ik het zien.
-->

---
clicks: 11
---

# Tel mee: hoeveel schermen kost opzeggen?

<Opzegdemo />

<!--
ONTDEKKEN (0:04 tot 0:09). Ik zeg waarop de klas let: hoeveel schermen kost het, en wat doet elk scherm met je gevoel. Klik 1 tot en met 3 laat het aanmelden zien, klik 4 tot en met 11 het opzeggen.
Bij elke klik zegt de klas wat ze ziet. Bij klik 7 (scherm "Liever pauzeren?") wijs ik op de grote knop en de kleine tekstlink. Bij klik 8: "Wat doet de zin over de reeks met je gevoel?" (de reeks is de investering uit UX1.3: wat je erin stopt, wordt nu tegen je gebruikt). Bij klik 9 zie je het verplichte formulier, bij klik 10 de korting en pas bij klik 11 de bevestiging per e-mail.
Na klik 11 vraag ik: "Wil jij dat opzeggen zo gaat?" "Wie wil dat het zo gaat?" Een leerling zegt: de app wil dat je blijft, jij wilt weg, en het ontwerp heeft de kant van de app gekozen.
Een leerling verklaart het verschil tussen 3 en 8 schermen. Ik noem het woord misleidend nog niet.
-->

---
layout: statement
build: words
---

# Het ontwerp koos <Marker>de kant</Marker> van de app

<!--
ONTDEKKEN (0:09 tot 0:10). De ontdekking in één zin, net door een leerling gezegd.
Verbind met F1: een vergeten vuistregel is een ongelukje van de ontwerper. Dit is een keuze: de moeite zit er met een reden in. Wie wint er? De app.
-->

---
clicks: 3
---

# Met deze test herken je misleidend ontwerp

<Stagger :at="1">

1. Wat wil de app dat ik doe?
2. Wat zou ik kiezen als ik alles zag?
3. Werkt het ontwerp mij tegen?

</Stagger>

<!--
UITLEG stap 1 (0:10 tot 0:12). Eén nieuw idee: de test. Per klik één vraag, ik pas hem hardop toe op Sportvos.
1: de app wil dat je blijft. 2: ik zou weggaan, want ik wilde opzeggen. 3: ja, de moeite en de reeks werken me tegen.
Nu krijgt het een naam: bij ja op vraag 3 kan dit misleidend ontwerp zijn. Controleer dan of het klopt, of je alles op tijd ziet en of nee zeggen even makkelijk is als ja. Misleidend ontwerp gebruikt hoe mensen denken, doen en voelen om je iets te laten kiezen wat je anders niet had gekozen. Dat is een ontwerpkeuze (UX1.1) met een verwacht effect van de maker dat jij niet wilt: dat je blijft. In het Engels heet het ook wel dark pattern.
Nog niet: de soorten (komen straks) en de wet.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Een ontwerp beoordelen met de test
- Een ontwerp indelen: soort en effect noemen
- Met drie grensvragen eerlijk en misleidend onderscheiden

</Stagger>

<!--
DOELEN (0:12 tot 0:13). De doelen komen na de ontdekking, anders had ik de ontdekking verklapt.
Per doel staan het werkwoord en het criterium op de slide: ik kom er bij de controles en het exit-ticket op terug.
Waarom dit ertoe doet: wie dit herkent, kiest zelf in plaats van dat een scherm kiest. En wie later zelf ontwerpt, weet waar de grens ligt.
-->

---
clicks: 4
---

# Boekingssite Reisbeer: nog maar 1 kamer

<Hotelkaart />

<!--
VOORDOEN, hardop denken (0:13 tot 0:17). Ik klik per denkstap. Eerst een halve minuut: wat doet dit scherm met jou? (de klas zegt: haast).
Klik 1: "Eerste vraag: wat wil de site van mij? Dat ik nu boek. Een site verdient aan een boeking."
Klik 2: "Tweede vraag: wat zou ik doen als ik alles zag? Ik zou rustig vergelijken, ook met andere hotels."
Klik 3: "Derde vraag: werkt het ontwerp mij tegen, dus duwt het me een andere kant op dan ik zelf kies? Ja. De klok en het getal 14 maken me gejaagd."
Klik 4: "Maar wacht. Ik wil ook weten of het klopt. Als ik de pagina herlaad en de klok staat weer op 04:59, dan is de haast nep. Dan is dit niet gewoon een aanbieding, dan is het misleidend. Dit is druk."
Ik zeg erbij: stap 4 is mijn extra controle. Zonder die controle weet ik het niet zeker. Ik noem dat nog niet de grens, dat komt straks.
-->

---
clicks: 1
---

# Leesclub: opzeggen kan alleen dinsdagochtend per telefoon

Aanmelden kost één tik. Is dit misleidend ontwerp?

<Keuze :opties="['Nee: bellen is alleen een beetje lastig', 'Ja: het ontwerp werkt je tegen als je weg wilt', 'Nee: opzeggen kan toch gewoon', 'Ja: bellen is ouderwets en traag']" :goed="1" />

<!--
CONTROLE 1 (0:17 tot 0:19). De tweetallen mogen 10 seconden overleggen. Daarna schrijft iedereen en gaan de bordjes tegelijk omhoog.
Goed: B. Wie A kiest, ziet geen reden achter de moeite: ik vraag "Wie wint bij die belregel?" Wie C kiest, vergeet dat het niet eerlijk wordt doordat het kan (zie opdracht 2). Wie D kiest, kijkt naar het middel en niet naar de test.
Heeft minder dan 80% het goed, dan zet ik nog één voorbeeld met de test op het bord: een proefabonnement dat zonder melding doorloopt.
-->

---
clicks: 3
---

# Er zijn drie soorten, en elk gebruikt een ander effect

<Patronen />

<!--
UITLEG stap 2 (0:19 tot 0:22). Eén nieuw idee: de indeling in drie soorten. Bij elke klik hoort één rij, en ik koppel terug aan UX1.2 (denken, doen, voelen).
1: Moeite. Dat zagen we bij Sportvos: je geeft op omdat opzeggen te veel werk is. Hoofdeffect: doen.
2: Druk. Dat zagen we bij Reisbeer: haast of schaamte. Hoofdeffect: voelen. Een knop als "Nee, ik wil niet slagen" werkt ook zo.
3: Verstopt. Het staat er wel, maar je ziet het niet: het vinkje staat al aan, de kosten staan klein. Hoofdeffect: denken (aandacht en lezen).
Ik zeg: een scherm kan twee soorten tegelijk hebben, en wij zoeken de sterkste. Over wetgeving begin ik nog niet.
-->

---
clicks: 1
---

# Welke soort is "Nee, ik wil niet gezond leven"?

Zo heet de weigerknop naast een grote knop "Ja, start nu".

<Keuze :opties="['Moeite', 'Verstopt', 'Druk', 'Eerlijk']" :goed="2" />

<!--
CONTROLE 2 (0:22 tot 0:24). Wisbordjes, tegelijk omhoog. Tweetallen mogen kort overleggen.
Goed: C (druk). De knop laat je schamen: effect voelen. Wie A kiest, vergeet dat weigeren hier één tik kost, dus geen moeite. Wie B kiest, vergeet dat alles er goed zichtbaar staat. Wie D kiest, ziet dat er niets onwaars staat, maar de tekst werkt op je gevoel; dat is genoeg voor de test.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 10, rij 2.
-->

---
clicks: 1
---

# De lage prijs geldt alleen bij een jaarcontract

Dat staat klein onderaan. Welke soort?

<Keuze :opties="['Verstopt', 'Moeite', 'Druk', 'Eerlijk']" :goed="0" />

<!--
CONTROLE 3 (0:24 tot 0:26). Nu zonder overleg: iedereen schrijft alleen.
Goed: A (verstopt). De prijs klopt, alleen de voorwaarde zie je niet op tijd: effect denken. Wie B kiest, denkt aan de moeite van een jaar vastzitten. Wie C kiest, ziet haast die er niet is. Wie D kiest, zegt: "het staat er toch". Maar de test vraagt of het ontwerp je tegenwerkt, niet of het ergens staat.
Heeft minder dan 80% het goed, dan doen we werkblad opdracht 1B klassikaal voordat ze zelfstandig werken.
-->

---
class: cols-2-slide
---

# Eerlijk overtuigen mag, misleiden niet

<div class="cols-2">
<div>

**Eerlijk**

- "Nog 4 kaarten" en het klopt
- "Sale tot zondag" en hij stopt echt
- Je ziet alles op tijd
- Nee zeggen is even makkelijk als ja

</div>
<div>

**Misleidend**

- De klok springt terug
- "Nog 1 kamer" bij twintig vrije
- Nee zeggen kost 8 schermen

</div>
</div>

<!--
UITLEG stap 3 (0:26 tot 0:28). Eén nieuw idee: de grens. Een bedrijf mag je overtuigen, ook met haast, zolang het waar is en jij vrij nee kunt zeggen.
Drie vragen voor de grens: klopt het? Zie ik alles op tijd? Kan ik even makkelijk nee zeggen als ja?
Een misverstand dat ik voorkom: alle tijdsdruk is misleidend. Dat is niet zo. Een echte deadline is informatie.
-->

---
clicks: 1
---

# Een museum mailt: "Nog 3 dagen open"

Daarna sluit het echt. Misleidend?

<Keuze :opties="['Ja, het zet je onder druk', 'Ja, het museum wil verkopen', 'Alleen als een kaartje duur is', 'Nee, het is waar en nee zeggen blijft makkelijk']" :goed="3" />

<!--
CONTROLE 4 (0:28 tot 0:30). Wisbordjes, tegelijk omhoog.
Goed: D. Wie A kiest, vergeet dat druk pas misleidend is als het niet klopt of als nee zeggen moeilijk wordt. Wie B kiest, vergeet dat elke aanbieder wil verkopen en dat dit het nog niet misleidend maakt. Wie C kiest, koppelt de prijs aan de grens, en die hoort daar niet bij.
Heeft minder dan 80% het goed, dan zet ik de drie grensvragen van slide 13 op het bord en doe ik de vraag opnieuw.
-->

---

# Onlineplatforms mogen niet misleiden met hun schermen

De Digital Services Act (EU, 2022), artikel 25. Een onlineplatform is een site of app zoals sociale media of een marktplaats. Kleine bedrijven vallen erbuiten.

<!--
UITLEG, de regel erbij (0:30 tot 0:31). Ik zeg het in één zin, als feit en niet als antwoord op de vraag wat jij ervan vindt.
Bron: Verordening (EU) 2022/2065, artikel 25. De wet geldt voor alle platforms sinds 17 februari 2024. In Nederland houden de ACM en de Autoriteit Persoonsgegevens toezicht. Lid 2: het geldt niet voor praktijken die al onder de richtlijn oneerlijke handelspraktijken (2005/29/EG) of de AVG vallen. Ik noem twee beperkingen: het gaat om onlineplatforms (sociale media, marktplaatsen), niet om elke app of webshop, en kleine bedrijven zijn uitgezonderd (artikel 19).
Ik zeg erbij: de wet noemt geen volledige lijst met patronen. Daarom is de test van vandaag nuttig: die vraagt naar het effect op jouw keuze.
Voor vwo komt dit terug in opdracht 4.
Ik laat het meteen toepassen: "Een marktplaats met twee medewerkers laat een klok terugspringen. Valt die onder artikel 25?" Iedereen schrijft ja of nee. Goed: nee, kleine bedrijven zijn uitgezonderd. De klok blijft misleidend, alleen deze wet geldt er niet voor. Antwoordt iemand ja, dan vraag ik: "Voor wie geldt artikel 25?"
-->

---

# Werk nu zelf verder op het werkblad

- Havo: 1, 2, 3. Vwo: 1, 2, 4
- Twee minuten alleen. Vast? Hint, buur
- Klaar? Opdracht 5
- Thuis havo: 3. Thuis vwo: 3, 4

<Timer :minuten="14" />

<!--
ZELFSTANDIG WERKEN (0:31 tot 0:45). Begin pas als controle 2, 3 en 4 goed gingen. Gingen ze niet goed, doe dan ook opdracht 1B klassikaal.
Deel nu het werkblad uit. Eerst wij doen, 2 minuten: opdracht 1A samen. Ik stel de drie vragen van de test een voor een, iedereen schrijft op een wisbordje, en ik help met een vraag: "Wat weet je nu al?" Goed: de app wil dat je je aanmeldt, jij wilt zonder schuldgevoel nee kunnen zeggen, het ontwerp duwt, soort druk.
Ik zeg de zes punten: wat (de route; 1A hebben we gedaan, nu 1B, dan 1C en 1D), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst een hint onderaan het blad, dan je buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 5).
Wie bij controle 2, 3 of 4 fout had, werkt eerst met mij aan opdracht 1A. Ik loop eerst langs de leerlingen die bij een controle twijfelden, en vraag steeds: "Wat zeg je bij vraag 3 van de test?"
Opdracht 3 (havo, rest) en opdracht 4 (vwo, rest) zijn huiswerk. Geen computer nodig.
-->

---

# Laat zien wat je meeneemt

1. Spelapp: meldingen "Ja" of "Later". Test.
2. "3 mensen kijken mee" klopt niet. Welke soort, en welk effect?
3. "10 minuten vrij", klopt. Nee: één tik. Misleidend?

<!--
EXIT-TICKET (0:45 tot 0:49). Op een briefje, naam erop, inleveren bij de deur.
Vraag 1 voluit: "Een spelapp vraagt elke dag om meldingen. Er is alleen \"Ja\" en \"Later\". Pas de test toe." Vraag 3 voluit: "\"Je plek blijft 10 minuten vrij\", en dat klopt. Nee zeggen is één tik. Misleidend? Leg uit."
Antwoorden: 1 (doel 1) de app wil meldingen mogen sturen, jij wilt nee kunnen zeggen, ja: er is geen nee. 2 (doel 2) druk, effect voelen: een getal dat niet klopt maakt je gehaast. 3 (doel 3) nee, het klopt en nee zeggen is makkelijk.
Na de les noteer ik per antwoord het percentage. Is minder dan 80% goed bij vraag 3, dan begin ik UX1.5 met één extra voorbeeld van eerlijk overtuigen.
-->

---
layout: end
---

# Elke keuze op een scherm is een ontwerpkeuze

Volgende les: een bestaande app ontleden

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik op UX1.5: dezelfde blik, nu op een hele app met alle effecten.
-->

---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "F1.1 Goed en slecht ontwerp herkennen"
info: Informatica havo/vwo, domein F Interactie, subdomein F1 Usability.
layout: cover
---

# Goed en slecht ontwerp herkennen

Waarom snap je soms niet hoe iets werkt?

<!--
Les F1.1. Vorige les: E2.3 (laatste les van domein E; niets daaruit nodig). Volgende les: F1.2 Tien vuistregels voor een goede interface.
Klaarleggen: wisbordjes en stiften, werkblad F1.1 (één per leerling), briefjes voor het exit-ticket. Geen computers nodig voor de leerlingen; ik bedien de drie voorbeelden op het scherm dat de klas ziet.
-->

---
clicks: 1
---

# Je typt "dertien" als leeftijd. Wat gebeurt er?

Je programma leest je leeftijd met `int(input())`.

<Keuze :opties="['Het rekent door met 13', 'Het stopt met een foutmelding', 'Het vraagt het opnieuw', 'Het maakt er 0 van']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit D1.3. Iedereen schrijft een letter op en houdt het bordje op mijn teken tegelijk omhoog. Pas daarna klik ik.
Goed is B: int("dertien") geeft een ValueError. Wie A kiest, denkt dat Python woorden voor getallen kent. Wie C kiest, beschrijft wat een goed programma zou doen, niet wat dit programma doet. Wie D kiest, verwart int met een standaardwaarde.
Vervolgvraag mondeling, nog geen antwoord geven: "Wie heeft hier de fout gemaakt: de gebruiker of de maker van het programma?" Laat een paar mensen kiezen. Brug: "Dat gaan we vandaag uitzoeken, met drie ontwerpen die niet werken."
Tweede vraag mondeling, uit E2.1 (sla hem over als de klas domein E nog niet had): "Welke drie eigenschappen kan een bedreiging aantasten?" (vertrouwelijkheid, integriteit, beschikbaarheid). Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Een tweede leerling herhaalt het antwoord in eigen woorden.
-->

---

# Drie lessen over goed en slecht ontwerp

- Vandaag: zien wat er misgaat
- Les 2: de problemen een naam geven
- Les 3: zelf een app beoordelen

<!--
OVERZICHT (binnen 0:00 tot 0:03, ongeveer 30 seconden). De voorstructurering van de unit Usability: vandaag kijken we, in F1.2 krijgt wat we zien een naam, in F1.3 beoordeel en verbeter je zelf een interface.
Ik zeg erbij dat de ontwerpen vandaag nog geen regels hebben: de klas ontdekt eerst zelf wat misgaat.
-->

---

# Vul dit formulier in. Wat gaat er mis?

<VerwarrendFormulier />

<!--
ONTDEKKEN voorbeeld 1 (0:03 tot 0:07). Een leerling komt naar voren en vult het formulier in, de klas kijkt mee. Ik zeg niets over de datum.
De leerling typt naam, een datum zoals die hem het eerst invalt (bijvoorbeeld 3 mei 2010 of 3-5-2010), klas, en drukt op Verzenden. Drie seconden gebeurt er niets; dan "Fout 17" en alles is leeg.
Daarna drukt iemand op Wissen: weg, zonder vraag. Laat het nog één keer proberen: de klas roept welke notatie het zou kunnen zijn.
Op het werkblad, opdracht 1, schrijft iedereen bij voorbeeld 1 in eigen woorden: wat ging er mis, en wat dacht je op dat moment? Eén tot twee zinnen. Ik help niet met woorden. Ik loop rond en lees mee: welke woorden kiezen ze? Die gebruik ik straks.
De knop "Toon de verborgen regel" gebruik ik, pas als de klas er echt niet uitkomt.
-->

---

# Wat doen deze pictogrammen?

<Pictogrammen />

<!--
ONTDEKKEN voorbeeld 2 (0:07 tot 0:10). Eerst voorspellen. De klas ziet zes pictogrammen zonder naam. De klas schrijft op het wisbordje wat het tweede, derde en vierde pictogram doet (één woord per pictogram) en houdt het omhoog.
Dan tik ik: de prullenbak archiveert, het kruisje in het vierkant sluit zonder op te slaan, het losse kruisje verwijdert voorgoed. Ik laat handen opsteken: wie had alle drie goed? De meesten niet. De klas let op: welk pictogram ze verkeerd hadden, en wat dat pictogram hun vertelde. Een leerling legt uit waarom ze dat niet konden weten.
Daarna: "Maak een kopie van de notitie." Een leerling doet het via het menu: vier tikken, en de teller loopt mee. Klik op het vraagteken: een pdf van 212 pagina's.
"Toon namen" laat zien hoe het had gekund. De klas schrijft op het werkblad bij voorbeeld 2 in eigen woorden wat er misging.
-->

---

# Hoe krijg je deze deur open?

<Deur />

<!--
ONTDEKKEN voorbeeld 3 (0:10 tot 0:13). Eerst kiezen: de klas schrijft T (trekken) of D (duwen) op het wisbordje en houdt het tegelijk omhoog. Ik tik op "Trek aan de deur": de deur zit dicht. Dan "Duw tegen de deur": hij gaat open.
De klas let op: de vorm van het handvat en de plek van het bordje. Ik vraag: "Waarom kozen de meesten van jullie T?" Een leerling legt het uit. Antwoord: het handvat is een staaf, en zo'n staaf nodigt uit om te trekken.
Ik vraag: "Waar staat dat je moet duwen?" Het bordje "duwen" is klein, tussen vier stickers.
Dan "Betere deur": één plaat met DUWEN erop. Je trekt hier bijna nooit.
Ik vraag de klas: "Wie had hier de fout gemaakt: de bezoeker of de deur?" Daarna schrijft de klas op het werkblad bij voorbeeld 3 in eigen woorden wat er misging.
Ik zeg het woord "uitnodiging" nog niet; dat komt op slide 9.
-->

---
layout: statement
---

# Wat hebben deze drie gemeen?

Zeg het samen in één zin

<!--
ONTDEKKEN afsluiten (0:13 tot 0:14). Elk tweetal zegt in één zin wat formulier, pictogrammen en deur gemeen hebben. Ik vraag drie tweetallen en schrijf hun woorden op het bord. Ik corrigeer niets: de woorden zijn straks mijn aanknopingspunt.
Waarschijnlijke antwoorden: "je weet niet wat je moet doen", "je krijgt geen uitleg", "het ziet eruit als iets anders dan het doet", "het is verwarrend". Alles is goed.
Lukt het niet: "Bij welk voorbeeld wist je niet wat je moest doen? Bij welk wist je niet wat er gebeurde?"
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Een klacht in drie delen beschrijven
- Uitleggen waarom het aan het ontwerp ligt
- Een klacht bij de juiste vraag zetten

</Stagger>

<!--
DOELEN (0:14 tot 0:15). De doelen komen na de voorbeelden: jullie hebben het zelf gezien voor het een naam krijgt.
Per doel een werkwoord en hoe je het laat zien: een klacht opschrijven in drie delen, in twee zinnen uitleggen waarom het aan het ontwerp ligt, en elke klacht onder een van de drie vragen zetten. Dat zijn de criteria voor het exit-ticket.
Waarom dit ertoe doet: iedereen gebruikt dagelijks tientallen ontwerpen, en bijna iedereen denkt dat een verwarrend scherm aan hemzelf ligt. Wie leert zien dat het aan het ontwerp ligt, kan het beter maken. Dat is het begin van de eindterm Usability: interfaces beoordelen en verbeteren. In de volgende twee lessen doen jullie dat met vaste regels.
-->

---

# Gaat het vaak mis? Dan ligt het aan het ontwerp

Het handvat **nodigt uit** om te trekken. Dat is de <Marker>uitnodiging</Marker> van een ontwerp.

<!--
UITLEG stap 1 (0:15 tot 0:18). Eén nieuw idee: een gebruikersfout die vaak voorkomt is een ontwerpfout.
Ik zeg: "De meeste van jullie trokken. Niet omdat jullie dom zijn, maar omdat de vorm van het handvat zegt: trek. Dat heet in het vak een affordance; in het Nederlands zeg ik uitnodiging: wat de vorm je uitnodigt te doen."
Verbinding: terug naar slide 2 (van het programma naar de deur, het is dezelfde soort fout): "Wie maakte daar de fout? Het programma zei niet wat het wilde. Dat was een ontwerpkeuze van de maker."
Wat er nog niet bij komt: een precieze definitie van affordance of signifier; dat is stof voor het keuzethema Usability.
Let op het woord "iedereen": als één leerling de deur verkeerd opent, is dat toeval. Als bijna iedereen het doet, is het het ontwerp.
CONTROLE 1 (doel 2): ik vraag op wisbordjes: "Is een bordje met 'duwen' een uitnodiging van de vorm, ja of nee?" Goed: nee, het bordje is uitleg; een duwplaat is wel een uitnodiging. Wie ja kiest, verwart uitleg met vorm. Onder de 80%: zet de duwplaat (slide 6) naast het bordje.
-->

---
clicks: 1
---

# Iedereen trekt aan een duwdeur. Wat zegt dat?

<Keuze :opties="['Ze letten niet op', 'Dat is toeval', 'Het ontwerp geeft het verkeerde signaal', 'Ze moeten het leren']" :goed="2" />

<!--
CONTROLE 2 (0:18 tot 0:19). Doel 2. De klas houdt de wisbordjes tegelijk omhoog. Pas daarna klik ik.
Goed is C. Wie A kiest, legt de schuld bij de gebruiker: vraag "Hoe vaak moet het gebeuren voor het toeval is?" Wie B kiest, ziet niet dat het patroon het bewijs is. Wie D kiest, vindt dat de gebruiker zich moet aanpassen: "Wie van jullie heeft geleerd hoe je een nieuwe deur opendoet voor je ertegenaan duwde?"
Heeft minder dan 80% het goed, dan ga ik terug naar slide 6 en laat ik "Betere deur" zien.
-->

---
clicks: 3
---

# Een gebruiker heeft steeds drie vragen

<Stagger :at="1">

- Wat kan ik hier doen?
- Wat gebeurt er nu?
- Wat als ik iets fout doe?

</Stagger>

<!--
UITLEG stap 2 (0:19 tot 0:21). Eén nieuw idee: drie vragen waaronder je elk probleem kunt sorteren.
Per klik één vraag, steeds met een voorbeeld uit de les. Vraag 1: de deur (trekken of duwen?). Vraag 2: Verzenden en dan drie seconden niets. Vraag 3: Wissen zonder terug.
Ik zeg: "Dit zijn mijn drie woorden voor wat jullie net zeiden. Het is een ruwe sortering. In F1.2 krijgt elk probleem een scherpere naam."
Nog niet: de tien vuistregels; die komen volgende les.
Ik sluit af met een wisbordvraag: "Je ziet een knop zonder tekst. Welke vraag stel je: 1, 2 of 3?" (goed: 1).
-->

---
clicks: 4
---

# Ik sorteer twee klachten

<Sorteer :van="0" :tot="2" />

<!--
VOORDOEN, hardop denken (0:21 tot 0:24). Per klacht twee kliks: eerst verschijnt de klacht, dan sorteer ik.
Klik 1: "Het handvat zegt: trekken. Het moet duwen. Wat kon de bezoeker hier niet zien? Wat hij met de deur kon doen. Dus: wat kan ik hier doen?"
Klik 2: de klacht gaat naar de eerste kolom. "Ik controleer: gaat het om wat er al staat, of om wat er daarna gebeurt? Het gaat om wat ik zie voor ik iets doe."
Klik 3: "Na Verzenden gebeurt drie seconden niets. Ik heb iets gedaan. Het probleem begint ná mijn actie. Dus: wat gebeurt er nu?"
Klik 4: de klacht gaat naar de tweede kolom. "Vóór mijn actie: kolom 1. Erna, en ik zie niet wat ik verwacht: kolom 2. Kan ik iets fouts kiezen of niet terug: kolom 3."
-->

---
clicks: 8
---

# Nu sorteren jullie vier klachten

<Sorteer :van="2" :tot="6" />

<!--
BEGELEIDE INOEFENING en CONTROLE 3 (0:24 tot 0:28). Doel 3. Per klacht: de klacht verschijnt (eerste klik). Iedereen schrijft 1, 2 of 3 op het wisbordje en houdt het tegelijk omhoog. Twijfelt de klas, dan vraag ik: "Komt het probleem vóór of na jouw actie?" Dan klik ik: de klacht gaat naar zijn kolom.
Klacht 3 (Wissen wist alles): kolom 3. Wie 2 kiest, ziet dat er iets gebeurt, maar de vraag is of je terug kunt.
Klacht 4 (welk pictogram wat doet): kolom 1. Wie 3 kiest, denkt aan de prullenbak die iets anders doet; dat is klacht 5.
Klacht 5 (prullenbak archiveert): kolom 2. Je verwacht dat de notitie verdwijnt, maar er gebeurt iets anders. Dit is een grensgeval: bespreek 30 seconden. Een tweede goede lezing is kolom 1, omdat het pictogram niet zegt wat het doet. Ik sta dat toe als een leerling het uitlegt.
Klacht 6 (een datum typen die niet kan): kolom 3. Het formulier had de fout kunnen voorkomen.
Heeft minder dan 80% klacht 3 en 6 goed, dan sorteren we nog twee klachten uit het formulier samen, voordat ik doorga.
Reserve: "Er staat Geboortedatum, maar niet hoe je hem typt" (1). "Er staat Fout 17 en je weet niet wat er misging" (2).
-->

---
clicks: 1
---

# Je betaalt in een app en ziet niets. Welke vraag?

<Keuze :opties="['Wat als ik iets fout doe?', 'Wat gebeurt er nu?', 'Wat kan ik hier doen?']" :goed="1" />

<!--
CONTROLE 4 (0:28 tot 0:29). Doel 3, een nieuwe situatie. De klas houdt de wisbordjes tegelijk omhoog.
Goed is B: ik deed iets, en ik zie niet wat er gebeurde. Wie A kiest, denkt aan "maar ik weet niet of het gelukt is" als fout; er ging niets mis, er werd alleen niets getoond. Wie C kiest, kijkt naar wat er vóór de actie stond.
Heeft minder dan 80% het goed, dan geef ik nog één voorbeeld: een lift waarvan het knopje niet oplicht na het indrukken.
-->

---

# Een goede klacht heeft drie delen

Wat deed ik? Wat verwachtte ik? Wat gebeurde er?

<!--
UITLEG stap 3 (0:29 tot 0:30). Eén nieuw idee, maar bekend: de melding in drie delen uit D1.24, nu over een ontwerp.
Voorbeeld voor het bord: "Ik tikte op Verzenden. Ik verwachtte een bericht. Er gebeurde drie seconden niets, daarna Fout 17 en een leeg formulier."
Het is een beschrijving van wat er gebeurt, geen oordeel ("het is slecht"). Dat is het verschil tussen je mening en een bevinding.
Nog niet: hoe ernstig een klacht is; dat komt in F1.3.
-->

---
clicks: 1
---

# Welke klacht kan een ontwerper gebruiken?

<Keuze :opties="['Ik vind dit scherm lelijk en raar', 'Ik tikte op de prullenbak en het ging fout, dit is echt slecht', 'Ik snap het niet, het is te moeilijk voor mij', 'Ik tikte op de prullenbak, verwachtte dat de notitie weg was, maar hij stond in het Archief']" :goed="3" />

<!--
CONTROLE 5 (0:30 tot 0:31). Doel 1. De klas houdt de wisbordjes tegelijk omhoog.
Goed is D: wat ik deed, verwachtte en kreeg. A is een smaak, B en C zeggen niet wat je deed, verwachtte en kreeg. Wie A, B of C kiest: vraag "Wat zou de ontwerper dan veranderen?"
Heeft minder dan 80% het goed, dan maken we samen van klacht C een melding in drie delen, voordat ze zelfstandig werken.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: opdracht 2 en 3
- Vwo: opdracht 2b, 2e, 2f en 4
- Vast? Eerst je buur, dan ik
- Thuis havo: 5. Thuis vwo: 3 en 5.

<Timer :minuten="14" />

<!--
ZELFSTANDIG WERKEN (0:31 tot 0:45). Begin pas als controle 3, 4 en 5 goed gingen. Zo niet, doe dan opdracht 2 eerst klassikaal en kort de tijd in.
Ik zeg wat er op de slide staat, zeg dat de eerste twee minuten iedereen alleen werkt, en wijs de timer aan.
Geen computer nodig. Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Wie bij controle 3, 4 of 5 onder de 80% bleef, werkt eerst met mij aan opdracht 2. Ik vraag "Hoe controleer je dat?".
Wie klaar is, begint aan het huiswerk. Daarna mag opdracht 6.
Havo: opdracht 2 (4 minuten) en 3 (8 minuten). Vwo: opdracht 2b, 2e en 2f (2 minuten) en 4 (10 minuten). Huiswerk: opdracht 5 voor iedereen, vwo ook opdracht 3.
-->

---

# Laat zien wat je meeneemt

1. Wat gaat er mis bij zo'n deur? Zeg het in drie delen.
2. Ligt het aan de gebruiker of aan het ontwerp? Leg uit.
3. Sorteer: een app toont na Opslaan niets. Welke vraag?

<!--
EXIT-TICKET (0:45 tot 0:49). Op een briefje, naam erop, inleveren bij de deur.
Vraag 1 meet doel 1: wat ik deed, verwachtte, kreeg. Vraag 2 meet doel 2: bij veel gebruikers is het het ontwerp. Vraag 3 meet doel 3: "Wat gebeurt er nu?"
Ik sorteer de briefjes op vraag 2 en noteer na de les per vraag: goed … %, fout … %. Schrijft meer dan een kwart "de gebruiker", dan begin ik F1.2 met de deur nog een keer.
-->

---
layout: end
---

# Hoe heten deze problemen precies?

Volgende les: tien vuistregels

<!--
AFSLUITING (0:49). Vooruitblik op F1.2. Drie vragen is een ruwe sortering. Een onderzoeker heeft tientallen echte problemen bekeken en er tien regels uit gehaald.
-->

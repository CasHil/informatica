---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "D1.22 Eigen programma 1: idee, eisen en ontwerp"
info: Informatica havo/vwo, domein D Programmeren, subdomein D1 Ontwikkelen.
layout: cover
---

# Eigen programma 1: idee, eisen en ontwerp

Jij mag kiezen wat je maakt. Wat moet het kunnen?

<!--
VOORAF. Les D1.22, de eerste van vier practicumlessen (D1.22 tot en met D1.25). Vorige les: bibliotheken (D1.21). Volgende les: de kern bouwen en testen (D1.23).
Klaarleggen: werkblad D1.22 (één per leerling, ze bewaren het vier lessen), wisbordjes en stiften, briefjes voor het exit-ticket, een pen om af te tekenen.
De lijst met tweetallen hangt bij de deur: leerlingen gaan meteen naast hun partner zitten. Vandaag geen computers.
-->

---
clicks: 1
---

# Je hebt een idee voor een programma. Wat eerst?

<Keuze :opties="['De moeilijkste functie typen', 'Opschrijven wat het moet kunnen', 'Het hoofdprogramma typen', 'Een bibliotheek importeren']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit D1.9 en D1.19.
Iedereen schrijft een letter, op mijn teken tegelijk omhoog. Daarna pas klikken.
Goed is B: eerst wat het moet kunnen, zoals bij het raadspel.
Wie C kiest, noemt de eerste stap van het bouwen (D1.19). Dat is les 2. "Hoe weet je welke functies je aanroept?" Uit het ontwerp.
Wie A kiest, begint midden in het programma. Wie D kiest, kiest gereedschap voordat hij weet wat hij maakt.
Vervolgvraag: "Hoe heette zo'n zin in D1.9, en wanneer was hij goed?" Een eis; goed als je hem kunt testen.
Ophaalvraag uit een eerdere unit (S.2), mondeling: "In S.2 splitste je een probleem in stukken voordat je een stappenplan schreef. Waarom eerst in stukken?" Elk stuk is klein genoeg om te schrijven en te controleren. Ik wacht minstens drie seconden en kies de leerling met een naamstokje.
Brug: "Bij het raadspel gaf ik je de eisen. Deze keer schrijf je ze zelf."
-->

---
clicks: 4
---

# Welke drie wensen bouw je eerst?

<Zeef />

<!--
ONTDEKKEN (0:03 tot 0:06). CONTROLE 1, zonder norm. Mijn programma: de uitleenlijst. Ik leen spullen uit en weet niet meer aan wie.
"Ik heb één les om te bouwen. Welke drie wensen bouw ik als eerste, zodat ik daarna al iets heb waar ik wat aan heb?" Eén wisbordje per tweetal, één minuut, drie letters.
Bordjes omhoog. Eén tweetal licht toe. Dan pas klikken.
Klik 1: A, B en D. Zonder toevoegen en tonen heb ik niets; met tellen doet het iets wat een papiertje niet kan. Een andere derde keuze mag, als hij klein is.
Klik 2: C, E en G kunnen later. "Bewaren voelt belangrijk. Toch kan ik zonder bestand al alles testen."
Klik 3: F kan niet met wat we kennen. Wegstrepen is geen falen.
Voor klik 4 zegt een leerling in eigen woorden wat we deden. Klik 4: de namen kern en uitbreidingen.
-->

---
layout: statement
---

# Eerst de kern, dan de uitbreidingen

De kern is klein en doet al iets nuttigs.

<!--
ONTDEKKEN, de naam (0:06 tot 0:07). Wat je als eerste bouwt, heet de kern. Wat er daarna bij kan, zijn uitbreidingen.
De toets voor de kern: kun je het in één les bouwen, en heb je er dan al iets aan?
De toets voor een uitbreiding: het programma werkt ook zonder.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Een eis opschrijven die je kunt testen
- Zeggen wat er in een functie gaat en wat eruit komt
- Plannen wat na les 2 af is

</Stagger>

<!--
DOELEN (0:07 tot 0:08). Per doel zeg ik hoe je het laat zien: een kern-eis met een test, een functie met erin en eruit, en wat na les 2 af is. Bij het exit-ticket kom ik erop terug.
Waarom dit ertoe doet: je hebt vier lessen. Wie begint met alles wat hij wil, heeft straks een half programma dat niets doet. Wie begint met een kleine kern, heeft na les 2 iets wat werkt.
-->

---

# Vier lessen, vijf mijlpalen

<Route :nu="1" />

<!--
DE ROUTE (0:08 tot 0:10). Uitleg stap 1. Dit plaatje komt elke les terug.
Je werkt in een tweetal aan één programma. De typer typt, de meelezer leest het ontwerp voor en bedenkt de test. Per functie wissel je.
Bij elke mijlpaal laat je iets zien. Vandaag: mijlpaal 1, het ontwerp. Zonder mijlpaal 1 begint les 2 niet.
Het programma en het werkblad lever je in les 4 in voor een cijfer. Hoe ik beoordeel, staat op het werkblad. Het belangrijkste: je moet elke regel van je programma kunnen uitleggen.
Hier zeg ik ook of een AI-hulp mag, en waarvoor (helemaal niet, of alleen voor uitleg zonder code over te nemen). De drie regels over eigen werk staan op het werkblad.
Vragen over het cijfer beantwoord ik straks aan tafel, niet nu.
-->

---
clicks: 4
---

# Het ontwerp past op één blad

<Ontwerpblad />

<!--
VOORDOEN, hardop denken (0:10 tot 0:15). Uitleg stap 2. Het blad is hetzelfde als het werkblad.
Klik 1: "Mijn wensen zijn vaag. Ik maak er eisen van: 'Het programma …', en ik moet het kunnen testen. Hoeveel heeft één persoon? Noor heeft er twee, dan moet er 2 staan."
Klik 2: "Wat moet het programma onthouden? Spullen. Van één spul weet ik wat het is en wie het heeft: een dictionary. Ik heb er veel: een lijst van dictionaries, zoals de kaarten van D1.17. Ik schrijf één voorbeeld helemaal uit."
Klik 3: "De deeltaken, zoals in D1.19. Elke eis is hier één deeltaak: vraag een spul, toon de lijst, tel per persoon. Het menu is een lus met keuzes: dat blijft in het hoofdprogramma."
Voor klik 4: "tel_spullen: wat gaat erin?" De klas voorspelt en let op het verschil tussen print en return; een leerling verklaart daarna waarom toon_lijst niets teruggeeft. Klik 4: "De lijst en een naam, eruit een getal. Bij toon_lijst komt er niets uit: die laat alleen zien. Dat schrijf ik op, dan vergis ik me straks niet tussen print en return."
"Dit blad is mijn bouwtekening. Volgende les typ ik alleen nog wat hier staat."
-->

---
clicks: 1
---

# Welke eis kun je testen?

<Keuze :opties="['Het programma is gebruiksvriendelijk', 'Het programma werkt goed', 'Het programma toont alle spullen met een nummer', 'Het programma gebruikt een for-lus']" :goed="2" />

<!--
CONTROLE 2 (0:15 tot 0:16.30). Wisbordjes, tegelijk omhoog.
Goed is C: ik zet drie spullen in de lijst en verwacht drie regels met 1, 2 en 3.
Wie A of B kiest, schrijft een wens. Daar bedenk je geen invoer met een verwachte uitkomst bij.
Wie D kiest, zegt hoe de code eruitziet. Een eis zegt wat de gebruiker merkt.
Wie klaar is, maakt van A een eis die je wel kunt testen.
Minder dan 80% goed: bij elke optie samen de vraag "Welke invoer geef ik, en wat moet ik dan zien?"
-->

---
clicks: 1
---

# Dobbelspel: welke wens hoort in de kern?

<Keuze :opties="['Gooien tot je stopt of 1 gooit', 'De hoogste score staat in een bestand', 'De computer speelt ook mee', 'Je kiest hoe moeilijk het is']" :goed="0" />

<!--
CONTROLE 3 (0:16.30 tot 0:18). Wisbordjes, tegelijk omhoog. Een ander programma dan het mijne: het dobbelspel van het menu.
Goed is A: zonder beurt is er geen spel.
Wie B kiest: zonder spel is er geen score om te bewaren. Wie C of D kiest: mooi, maar het spel werkt ook zonder. Dat is het kenmerk van een uitbreiding.
Minder dan 80% goed: terug naar slide 3, bij elke wens de vraag "Wat kun je met alleen deze wens?"
-->

---

# Kies je idee en schrijf de eisen

- Werkblad stap 1 en 2, in je tweetal
- Eerste twee minuten: geen hulp
- Vast? Eerst een ander tweetal, dan ik
- Klaar? Per eis een test. Vwo: ook een randgeval

<Timer :minuten="12" />

<!--
PRACTICUM, deel 1 (0:18 tot 0:30). Werkblad stap 1 en 2. Nog niemand typt.
Ik zeg de zes punten: wat (stap 1 en 2: idee, drie kern-eisen, minstens twee uitbreidingen), hoe (in het tweetal, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst een ander tweetal, dan ik), het werk (ik teken af) en klaar (bij elke eis een test; vwo ook een randgeval).
Ik loop langs elk tweetal, een halve minuut per tafel. Mijn vraag: "Kunnen jullie deze kern in één les bouwen?" Bij twijfel schuif ik een eis door naar de uitbreidingen. Paraaf bij "idee en kern".
Om 0:22 heeft elk tweetal een idee. Wie twijfelt, krijgt van mij het idee dat het dichtst bij hun gesprek ligt.
Eigen idee: alleen tekst (input en print), een kern van drie eisen, gegevens in een lijst of dictionary. Anders kiezen uit het menu.
Veel gezien: een kern met zes eisen. "Welke twee kun je weglaten, en werkt het dan nog?"
-->

---
clicks: 1
---

# Elk cijfer heeft een vak en een getal. Welke structuur?

<Keuze :opties="['Twee losse lijsten', 'Eén dictionary per cijfer, in een lijst', 'Eén lange tekst', 'Dertig losse variabelen']" :goed="1" />

<!--
CONTROLE 4 (0:30 tot 0:32). Pen neer. Wisbordjes, tegelijk omhoog. Dit is stap 3 van het werkblad: de gegevens.
Goed is B: één ding met een paar eigenschappen is een dictionary, veel van die dingen is een lijst (D1.17).
Wie A kiest: het kan, maar verschuift er één lijst, dan klopt niets meer (D1.16). Wie C kiest: met een tekst kun je niet rekenen. Wie D kiest: dan kun je er niet met een lus langs.
Minder dan 80% goed: de kaarten van D1.17 op het bord. Eén kaart, een stapel kaarten.
-->

---

# Maak je ontwerp af

- Werkblad stap 3 tot en met 6
- Eerste twee minuten: geen hulp
- Vast? Eerst een ander tweetal, dan ik
- Klaar? Hand omhoog: ik teken af

Thuis: ontwerp en tests afmaken. Vwo: ook een randgeval.

<Timer :minuten="14" />

<!--
PRACTICUM, deel 2 (0:32 tot 0:46). Werkblad stap 3 tot en met 6: gegevens met één voorbeeld, deeltaken in een boom, een functiekaart per functie, planning en afspraken. Wie klaar is, houdt zijn hand omhoog: mijlpaal 1.
Ik zeg de zes punten opnieuw: wat, hoe (typer en meelezer wisselen per stap, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst een ander tweetal, dan ik), het werk (ik teken af; wat niet af is, is huiswerk) en klaar (hand omhoog; wie wacht, schrijft al een eis en een test voor een uitbreiding).
Ik kijk naar drie dingen: is elke kern-eis te testen, staat er één voorbeeld van de gegevens, heeft elke functie een kaart met erin en eruit.
Veel gezien: bij "eruit" staat overal print. "Wat kan het hoofdprogramma met die uitkomst doen?"
Eén leerling schrijft alles: ik geef de ander de pen voor de volgende stap.
Wat ik nu niet afteken, teken ik volgende les af terwijl het tweetal het geraamte typt.
Om 0:44: "Pen neer. Schrijf in je logboek wat af is en wat je thuis doet."
-->

---

# Schrijf in je eentje op een briefje

1. Eén kern-eis van jullie, met een test
2. Eén functie: naam, erin, eruit
3. Wat is af na les 2, en wie typt de eerste functie?
4. Wat is nog onduidelijk?

<!--
EXIT-TICKET (0:46 tot 0:50). Op een briefje, alleen, naam erop, inleveren bij de deur. Ook in een tweetal schrijf je je eigen briefje.
1) Goed als de eis begint met "Het programma" en de test een invoer en een verwachte uitkomst heeft.
2) Bij eruit staat een waarde (een getal, een tekst, een lijst, True of False) of "niets: laat alleen zien".
3) Na les 2 werkt de kern.
Na de les noteer ik per antwoord het percentage. Is vraag 2 onder de 80% goed, dan begin ik de volgende les met één functiekaart op het bord.
Huiswerk: het ontwerp afmaken en bij elke kern-eis een test schrijven. Havo ongeveer 15 minuten, vwo ongeveer 20 minuten (met een randgeval). Typen mag nog niet.
-->

---
layout: end
---

# Volgende les draait je programma al

Na tien minuten, met voorlopige versies

<!--
AFSLUITING (0:50). Vooruitblik op D1.23. Je typt eerst het hoofdprogramma en geeft elke functie een voorlopige versie, zoals in D1.19. Daarna maak je de functies één voor één af.
Neem je werkblad mee: zonder ontwerp kun je volgende les niet beginnen.
-->

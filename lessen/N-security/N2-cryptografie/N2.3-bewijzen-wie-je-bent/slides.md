---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "N2.3 Digitaal bewijzen wie je bent"
info: Informatica havo/vwo, keuzethema N Security, subdomein N2 Maatregelen.
layout: cover
---

# Digitaal bewijzen wie je bent

Een bericht zegt: ik ben Sam. Geloof je dat?

<!--
Les N2.3. Vorige les: N2.2 (twee sleutels). Volgende les: N2.4 (beveiliging organiseren).
Ik leg klaar: per leerling een wisbordje, een stift, een strookje papier (slide 4), het werkblad N2.3 en een briefje voor het exit-ticket.
Het werkblad deel ik pas uit op slide 14. Eerder verklapt het de ontdekking.
-->

---
clicks: 1
---

# Eén teken verandert in de tekst. Wat doet de hash?

<Keuze :opties="['Eén teken van de hash verandert', 'De hash wordt een beetje anders', 'De hash is totaal anders', 'De hash blijft gelijk']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:03). CONTROLE 1. Ophalen uit E2.3: de hash als vingerafdruk. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: C. Een kleine verandering geeft een totaal andere hash (E2.3, de machine).
Wie A of B kiest, denkt dat een kleine verandering een klein gevolg heeft. Ik laat de hashes van "Pizza" en "pizza" uit E2.3 zien als ik die nog heb, of schrijf er twee op het bord: "Pizza" geeft f1295881 en "pizza" geeft 9ed15158 (de eerste 8 tekens). Wie D kiest, verwart de hash met een label.
Tweede ophaalvraag, mondeling, uit E2.3: "Waarom bewaart een site een hash en niet je wachtwoord?" (bij een lek vindt een aanvaller geen wachtwoorden). Ik kies de leerling met een naamstokje, wacht minstens drie seconden en laat een tweede leerling het in eigen woorden herhalen. Dat heb ik straks nodig bij controle 4.
Heeft minder dan 80% het goed, dan laat ik een minuut de hash opnieuw zien voordat ik verderga. Vandaag is dit het gereedschap voor de handtekening.
-->

---
layout: statement
build: lines
clicks: 1
---

# Noor krijgt een open slot. Er staat "van Sam" bij

Hoe weet ze dat het echt van Sam is?

<!--
ONTDEKKEN (0:03 tot 0:04). Eerst staat alleen de situatie er. Na een klik komt de vraag. Dit is de vraag waarmee N2.2 eindigde. In tweetallen een halve minuut, daarna twee of drie ideeën horen (bellen, een foto, iemand die Sam kent).
Ik zeg: "Bewaar die ideeën. Daar komen we in deze les op terug. Eerst een eenvoudiger vraag: hoe weet je dat een briefje echt van Sam is?"
Ik schrijf de ideeën kort op het bord; in stap 2 (certificaat) haal ik ze terug.
-->

---

# Maak een briefje, onderteken het, en ruil

- Schrijf "Geef (naam buur) 5 euro".
- Zet er je handtekening onder.
- Ruil met je buur.
- Verander het bedrag. Valt het op?

<Timer :minuten="3" />

<!--
ONTDEKKEN (0:04 tot 0:08). Elke leerling krijgt één strookje papier, schrijft "Geef <naam van je buur> 5 euro" en zet zijn handtekening eronder. Dan ruilen ze. De ontvanger probeert het bedrag te veranderen zodat niemand het merkt: het strookje overschrijven of met de hand "50" maken. Ik doe dit puur met papier; er zijn geen echte handtekeningen of bedragen.
Ik vraag na 3 minuten: "Lukte het? Wat maakt het zo makkelijk?" De handtekening staat naast de tekst en past bij elk bericht.
Ik vraag: "Hoe maak je een handtekening die niet bij een ander bericht past?" Ik laat de ideeën komen: de handtekening over de tekst heen zetten, per regel tekenen, het bedrag in je handtekening verwerken. Dat laatste is wat we nu gaan doen met een hash.
-->

---
clicks: 5
---

# Een stempel dat van het bericht afhangt

<Stempel />

<!--
ONTDEKKEN (0:08 tot 0:11). Eerst laat ik de klas voorspellen, dan klik ik. Het stempel is de hash van het geheim van Sam en het bericht samen (kersen-42 bestaat niet echt).
Klik 0: "Sam rekent het stempel uit: de hash van zijn geheim en het bericht. aa129398."
Klik 1: "Bank kent het geheim, rekent hetzelfde uit. Gelijk: het komt van Sam en niet veranderd."
Klik 2: ik laat de klas voorspellen: "Eve verandert 'Noor 5' in 'Eve 500' en houdt het stempel. Wat rekent de bank uit?" Een andere hash: 9cfebdf8. Ongeldig.
Klik 3: "Eve kent het geheim niet. Ze kan geen nieuw stempel maken."
Klik 4: eerst laat ik de klas voorspellen: "Wat kan Noor, die het geheim ook kent?" Ze maakt zelf 'Noor 500' met een geldig stempel.
Klik 5: "Wie kan controleren, kan ook maken. Wat willen we? Iedereen mag controleren, alleen Sam mag maken."
De klas let op wie het geheim kent; een leerling verklaart waarom iemand die kan controleren ook kan maken.
Opmerking voor mij: dit is een MAC, in de praktijk gebruikt men HMAC (zie Materiaal). Hier is het een eenvoudig model.
-->

---
layout: statement
build: words
---

# Iedereen <Marker>controleert,</Marker> alleen Sam <Marker>maakt</Marker>

<!--
ONTDEKKEN (0:11 tot 0:12). De ontdekking in één zin. Een leerling zegt: "Dat is het sleutelpaar van vorige les, maar dan andersom." Ik laat dat zo staan: dat is de brug.
Vorige les: iedereen sluit af met het open slot, alleen Sam opent. Nu: alleen Sam sluit af, iedereen opent.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Uitleggen wat een handtekening laat zien
- Uitleggen wat een certificaat wel bewijst
- Inloggen uitleggen en het juiste middel kiezen

</Stagger>

<!--
DOELEN (0:12 tot 0:13). Na het raadspel: de klas heeft het idee net zelf gevonden.
Per doel staat het werkwoord en het criterium op de slide.
Waarom dit ertoe doet: elke keer dat je een app of update installeert of een site opent, draait een handtekening of certificaat mee. Het beantwoordt de vraag "van wie is dit, en is het veranderd?" Bij de maatregel: je kunt een keuze verantwoorden (N2).
-->

---
clicks: 5
---

# Zo onderteken je: sluit de hash af

<Ondertekenen />

<!--
UITLEG stap 1 en VOORDOEN (0:13 tot 0:19). Eén klik per denkstap. Ik zeg elke stap hardop.
Klik 0: "Sam heeft een sleutelpaar, net als vorige les. De private sleutel blijft bij hem, de publieke is voor iedereen. Ik let op: vorige les sloten we af met het open slot. Nu doen we het andersom: Sam sluit af met zijn eigen sleutel."
Klik 1: "Eerst de hash van het bericht: een vingerafdruk. 48719fa9."
Klik 2: "Dan sluit Sam de hash af met zijn private sleutel. Alleen Sam kan dat. Dat is de handtekening."
Klik 3: "Bericht en handtekening reizen samen. Eve ziet ze, maar kan het bericht niet veranderen zonder dat het opvalt."
Klik 4: "Noor doet twee dingen. Eén: ze maakt zelf de hash van het bericht. Twee: ze opent de handtekening met Sams publieke sleutel. Beide 48719fa9. Gelijk, dus van Sam en niet veranderd."
Klik 5: "Eve verandert het bericht. Noors hash is nu 7f80ba98. In de handtekening staat 48719fa9. Niet gelijk: ongeldig. Eve kan geen nieuwe handtekening maken, want ze heeft Sams private sleutel niet."
De klas let op de twee hashes naast elkaar; een leerling verklaart waarom Eve geen nieuwe handtekening kan maken.
Verbinding: bij klik 0 koppel ik de handtekening aan het hangslot van N2.2, dezelfde sleutels maar andersom.
Ik zeg erbij: "De handtekening houdt het bericht niet geheim. Iedereen mag het lezen. Geheim houden is versleutelen, vorige les." Het afsluiten en openen is hier een doosje; hoe het in getallen gaat, is N2.6 (vwo).
-->

---
clicks: 1
---

# Wie maakt Sams handtekening, wie controleert hem?

<Keuze :opties="['Maken: alleen Sam. Controleren: iedereen', 'Maken: iedereen. Controleren: alleen Sam', 'Maken en controleren: alleen Sam', 'Maken en controleren: iedereen']" :goed="0" />

<!--
CONTROLE 2 (0:19 tot 0:20). Doel 1. De bordjes gaan tegelijk omhoog.
Goed: A. Maken met de private sleutel (alleen Sam), controleren met de publieke (iedereen).
Wie B kiest, wisselt de sleutels om: dat was het hangslot van vorige les. Ik teken beide naast elkaar: hangslot, iedereen sluit, alleen Sam opent; handtekening, alleen Sam sluit, iedereen opent.
Wie C kiest, ziet niet dat controleren door iedereen het doel is. Wie D kiest, ziet niet dat alleen de eigenaar mag maken (anders kan Eve ook tekenen).
CONTROLE 2b, doel 1, mondeling op het wisbordje: "Is een plaatje van je naam onder een tekst een digitale handtekening? Ja of nee." Goed: nee. Een plaatje kun je bij elk bericht zetten; een handtekening hangt van het bericht af (slide 4). Wie ja zegt, denkt aan een kopieerbare handtekening.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 8, klik 2 en 4.
-->

---
clicks: 3
---

# Van wie is een open slot?

<Keten />

<!--
UITLEG stap 2 (0:20 tot 0:24). Eén nieuw idee: een certificaat. Eerst laat ik de klas voorspellen bij klik 0: "Noor ziet een slot met 'Sam' erbij. Welk idee van het begin van de les werkt hier echt?" Ik haal de ideeën van slide 3 terug (bellen: kan, maar niet altijd; een foto: te vervalsen).
Klik 1: "Een certificaat is een handtekening van een partij die Noor vertrouwt, onder de naam en het open slot. Zo'n partij heet een certificeringsinstantie. Noor controleert die handtekening met de publieke sleutel van die partij."
Klik 2: "Die partij heeft zelf een certificaat, van een partij hoger. De keten eindigt bij een partij die al in jouw telefoon of browser staat. Daar begint het vertrouwen."
Klik 3: "Eve stuurt haar eigen slot met Sams naam. Niemand die Noor vertrouwt tekent dat. Ze tekent zelf, en dan staat er geen vertrouwde partij in de keten. Noor krijgt een waarschuwing."
Dit is het slotje van HTTPS: de browser controleert het certificaat van de site. Wie L4.2 deed, kent het: dat was "de naam klopt". Nu de reden. Het slotje zegt niet dat de site goed is, alleen dat de naam klopt.
De klas let op waar de keten eindigt; een leerling verklaart waarom Eves certificaat een waarschuwing geeft.
Wat er niet bij komt: hoe een certificaat is opgemaakt (X.509), wat er gebeurt als een partij faalt (alleen vwo, opdracht 4c en 4d).
-->

---
clicks: 1
---

# Eve stuurt een slot met Sams naam. Wat controleert Noor?

<Keuze :opties="['Of het slot er mooi uitziet', 'Of een vertrouwde partij naam en slot heeft ondertekend', 'Of het slot lang genoeg is', 'Niets, een slot is altijd echt']" :goed="1" />

<!--
CONTROLE 3 (0:24 tot 0:25). Doel 2. De bordjes gaan tegelijk omhoog.
Goed: B. Het certificaat is de handtekening van een vertrouwde partij onder naam en slot.
Wie A of C kiest, kijkt naar het slot zelf; het slot bewijst zijn eigenaar niet. Wie D kiest, vergeet Eve: iedereen kan een slot maken met elke naam.
CONTROLE 3b en 3c, doel 2, mondeling op het wisbordje: "Is Sams open slot zelf een certificaat? Ja of nee." Goed: nee, een certificaat is de handtekening van een vertrouwde partij onder naam en slot. En: "Eve tekent haar eigen certificaat. Loopt de keten dan tot een partij in je apparaat? Ja of nee." Goed: nee.
Heeft minder dan 80% het goed, dan laat ik slide 10 zien, klik 1 en 3 naast elkaar.
-->

---
clicks: 4
---

# Inloggen zonder dat een geheim over de lijn gaat

<Uitdaging />

<!--
UITLEG stap 3 (0:25 tot 0:28). Eén nieuw idee: uitdaging en antwoord. Eerst laat ik de klas voorspellen: "Hoe kan een server controleren dat jij het bent, zonder dat je een wachtwoord stuurt?"
Klik 0: "De server bewaart alleen het open slot van Noor. Bij een lek vindt een aanvaller alleen open sloten. Vergelijk E2.3: daar bewaarde de site een hash."
Klik 1: "De server stuurt een willekeurige uitdaging, 8d3f21. Elke keer een andere."
Klik 2: "Het apparaat ondertekent de uitdaging en de naam van de site met de private sleutel. Dat gebeurt op het apparaat, vaak na een vingerafdruk of pincode."
Klik 3: "De server controleert met het open slot. Klopt het, dan ben je ingelogd. Er ging geen geheim over de lijn."
Klik 4: "Een nepsite stuurt dezelfde vraag. Het apparaat ondertekent de naam van de nepsite. Dat antwoord is voor de echte site niets waard."
De klas let op wat er over de lijn gaat; een leerling verklaart waarom de nepsite niets heeft aan het antwoord.
Dit is hoe een passkey werkt. Wat er niet bij komt: de technische standaard (WebAuthn) en hoe je een apparaat kwijtraakt of terugkrijgt; alleen in opdracht 6.
-->

---
clicks: 1
---

# Inloggen met een sleutelpaar: wat bewaart de site?

<Keuze :opties="['Het wachtwoord', 'De hash van het wachtwoord', 'De private sleutel van Noor', 'Alleen het open slot van Noor']" :goed="3" />

<!--
CONTROLE 4 (0:28 tot 0:29). Doel 3. De bordjes gaan tegelijk omhoog.
Goed: D. De site bewaart alleen het open slot.
Wie A of B kiest, denkt nog aan inloggen met wachtwoord (E2.3). Wie C kiest, verwisselt de sleutels: de private sleutel verlaat het apparaat nooit.
CONTROLE 4b, doel 3, mondeling op het wisbordje: "Is inloggen met een wachtwoord uitdaging en antwoord? Ja of nee." Goed: nee, bij een wachtwoord gaat het geheim zelf over de lijn.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 12, klik 0 en klik 3, en laat ik de klas zeggen wat er bewaard wordt.
-->

---
clicks: 1
---

# Wij kiezen: een gedownloade update

Komt hij van de maker, en is hij niet veranderd? Overleg met je buur: wat gebruik je?

<div v-click class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Een handtekening: de maker sluit de hash af met zijn private sleutel. Jij controleert met zijn publieke sleutel.

</div>

<!--
BEGELEIDE INOEFENING, wij doen (0:29 tot 0:31). Ik doe: het voordoen op slide 8 en de keten op slide 10. Wij doen: de klas zegt de keuze, ik schrijf.
Ik stel de vragen: "Wil je weten van wie het is? Dan is het een handtekening of een certificaat. Gaat het om het slot? Dan een certificaat. Gaat het om inloggen? Uitdaging en antwoord."
Hier: van wie en niet veranderd, dus een handtekening. Het certificaat komt erbij als je wilt weten dat het publieke slot echt van de maker is.
-->

---
clicks: 1
---

# Jij kiest: handtekening, certificaat of uitdaging?

Schrijf bij 1 en 2 je keuze op je wisbordje.

1. Dit open slot hoort bij schoolportaal.example
2. Inloggen, zonder een geheim te sturen

<div v-click class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

1: een certificaat. 2: uitdaging en antwoord.

</div>

<!--
BEGELEIDE INOEFENING, jij doet, CONTROLE 5 (0:31 tot 0:34). Schrijf-en-toon: iedereen schrijft twee woorden op het wisbordje (bij 1 en bij 2), op mijn teken tegelijk omhoog. Doel 2 en 3.
Goed: 1 certificaat, 2 uitdaging en antwoord. Wie "handtekening" bij 1 schrijft: de handtekening onder naam en slot maakt het certificaat; maar de vraag "klopt het slot" heet certificaat. Wie bij 2 "wachtwoord" schrijft: dat gaat over de lijn.
Heeft minder dan 80% het goed, dan doe ik nog één geval samen met de klas, bijvoorbeeld "een pdf van school, is hij veranderd?" (handtekening). Pas daarna gaat de klas zelfstandig werken.
-->

---

# Nu jij, op het werkblad

- Havo doet 3, 4a, 4b, 4e.
- Vwo doet 3 en heel 4.
- De eerste twee minuten werk je alleen.
- Vast? Hint, dan buur, dan ik.

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Thuis: 2 en 5 (havo niet 2g, 2h, 5c, 5d). Klaar? 6.

</div>

<Timer :minuten="11" />

<!--
ZELFSTANDIG WERKEN (0:34 tot 0:45). Begin pas als controle 4 en 5 goed gingen.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (de hints onderaan het werkblad, dan de buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 6).
Wie bij controle 4 of 5 fout had, werkt eerst met mij aan opdracht 3a. Heeft de klas het als geheel niet begrepen, dan doe ik eerst nog een geval samen en werkt de klas korter zelfstandig.
De eerste minuut gaat op aan opstarten (werkblad pakken). Havo: opdracht 3a (2 minuten), 3b en 3c (2 minuten), 4a en 4b (3 minuten), 4e (2 minuten). Vwo: 3a (2 minuten), 3b en 3c (1 minuut), 4a en 4b (2 minuten), 4c en 4d (3 minuten), 4e (2 minuten).
Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden en vraag "Wat is je volgende stap?" of "Hoe controleer je dat?". Geen computer nodig in de les.
-->

---

# Wat neem je mee uit deze les?

1. Eve verandert één teken. Wat ziet Noor?
2. Wat zit in een certificaat?
3. Waarom gaat er bij inloggen met een sleutelpaar geen geheim over de lijn?
4. Wat snap je nog niet?

<!--
EXIT-TICKET (0:45 tot 0:49). De klas schrijft de antwoorden op een briefje met naam en levert het in bij de deur.
1. Doel 1: een ondertekend bericht waarvan één teken is veranderd: de hash van Noor is anders dan die in de handtekening, dus ongeldig.
2. Doel 2: de naam, het open slot en de handtekening van een partij die je vertrouwt.
3. Doel 3: de server stuurt een willekeurige uitdaging, het apparaat ondertekent met de private sleutel (blijft bij het apparaat), de server controleert met het open slot. Alleen een handtekening gaat over de lijn.
Na de les noteer ik per antwoord het percentage: vraag 1 goed … %, vraag 2 goed … %, vraag 3 goed … %. Heeft minder dan 80% vraag 1 goed, dan begin ik de volgende les met één minuut handtekening: één teken verandert, wat ziet Noor?
-->

---
layout: end
---

# Wie regelt de maatregelen?

Volgende les: beleid, back-ups en oefenen

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik op N2.4. Je hebt techniek om te bewijzen wie je bent, te versleutelen en te ondertekenen. Maar een organisatie heeft ook afspraken nodig: wie mag wat, wat als het misgaat, en wie oefent dat? Dat is N2.4.
-->

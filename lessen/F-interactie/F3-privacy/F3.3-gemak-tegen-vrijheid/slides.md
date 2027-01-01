---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "F3.3 Privacy of gemak: een dilemma"
info: Informatica havo/vwo, domein F Interactie, subdomein F3 Privacy.
layout: cover
---

# Privacy of gemak

Een deur herkent je gezicht. Doe jij mee?

<!--
Les F3.3. Vorige les: F3.2 (de AVG). Volgende les: F4.1 (social engineering, hoe oplichters mensen misleiden).
Klaarleggen: wisbordjes en stiften, werkblad F3.3 (één per leerling), exit-tickets, bord voor staafjes.
Geen computer nodig.
-->

---
clicks: 1
---

# Hoe heet de reden om gegevens te gebruiken?

Uit de vorige les.

<Keuze :opties="['Toestemming', 'Rectificatie', 'Grondslag', 'Profiel']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit F3.2. Iedereen schrijft een letter op en houdt het bordje op mijn teken tegelijk omhoog. Daarna klik ik.
Goed: C. Wie A kiest, noemt één grondslag: toestemming is er één van, naast een overeenkomst en een wet. Wie B kiest, noemt een recht. Wie D kiest, haalt F3.1 erbij.
Ging vraag 2 van het exit-ticket van F3.2 slecht, dan is dit het extra voorbeeld.
Daarna: "Een bedrijf mag iets omdat het een reden heeft. Is het dan ook goed?" Ik laat twee antwoorden komen en geef zelf geen antwoord.
Tweede vraag mondeling, uit F2.2 (een eerdere unit): "In F2.2 noemde je het sterkste argument van de andere kant. Waarom doe je dat?" Goed: dan laat je zien dat je de andere kant begrijpt, en wordt je eigen keuze sterker. Naamstokje, minstens drie seconden wachten, een tweede leerling herhaalt het in eigen woorden.
-->

---
layout: statement
---

# Het Lindehof wil een slimme deur

Het Lindehof is een school. Schrijf na elke stap J (ik doe mee) of N (ik stop).

<!--
ONTDEKKEN (0:03 tot 0:04). Werkvorm: bij elke stap schrijf je J (doe ik mee) of N (hier stop ik) op werkblad opdracht 1a. Eerst schrijven, dan op mijn teken tegelijk omhoog.
Ik zeg vooraf niet wat het is of wat de wet zegt.
-->

---
clicks: 4
---

# Tot welke stap doe jij mee?

<Trap />

<!--
ONTDEKKEN (0:04 tot 0:11). Bedien deze slide in het venster dat de klas ziet. Werkblad opdracht 1.
Klik 0 (stap 1, camera): "J of N?" Wisbordje omhoog. Ik tel de N's en zet een staafje op het bord.
Klik 1 (stap 2, gezichtsherkenning): dezelfde vraag. Klik 2 (stap 3, aankomst genoteerd, ouders krijgen een bericht). Klik 3 (stap 4, camera's in de gangen). Klik 4 (stap 5, het systeem leest je gezicht).
Er is geen discussie tot alle vijf er zijn. Daarna: "Waar stopte de eerste? Waar de laatste? Dezelfde feiten, andere grens. Hoe kan dat?" Twee of drie antwoorden, zonder oordeel.
Ik laat de klas letten op de kolommen "School wint" en "Jij levert in": wie wint wat, wie levert wat in.
Achtergrond voor mijzelf: de AI-verordening verbiedt emoties afleiden van mensen op school, behalve om medische of veiligheidsredenen (artikel 5 lid 1 onder f, geldend sinds 2 februari 2025). Ik zeg het pas na de les als iemand ernaar vraagt. Bron: Verordening (EU) 2024/1689 (AI-verordening), art. 5 lid 1 onder f en art. 113.
-->

---
layout: statement
---

# Een dilemma: twee goede dingen botsen

Veiligheid en gemak tegen privacy en vrijheid.

<!--
ONTDEKKEN (0:11 tot 0:12). Het woord "dilemma" komt nu. De ontdekking in één zin: bij dezelfde feiten stopt de een eerder dan de ander, en toch heeft niemand slechte bedoelingen. Dat is wat een dilemma is.
Ik zeg: "Vandaag leer je er netjes over redeneren. Zo'n keuze maken jullie straks als burger, en misschien als bouwer."
CONTROLE 1 (doel 1): ik vraag op wisbordjes: "Is 'Welk artikel in de AVG gaat over inzage?' een dilemma, ja of nee?" Goed: nee, daar is één goed antwoord op; bij een dilemma botsen twee goede waarden. Onder de 80%: zet die feitenvraag naast de gezichtsdeur.
-->

---
clicks: 4
---

# Na deze les kun je vier dingen

<Stagger :at="1">

- Belanghebbenden en hun waarden noemen
- Een argument voor en tegen geven
- Je eigen keuze goed onderbouwen
- Een ICT-keuze toetsen aan een beroepscode

</Stagger>

<!--
DOELEN (0:12 tot 0:13). Ze komen na de ontdekking. Per doel een werkwoord en hoe je het laat zien: dat zijn de criteria, ik kom er bij het exit-ticket op terug. Doel 1: belanghebbenden en waarden. Doel 2: argument voor en tegen, plus een voorwaarde. Doel 3: eigen keuze met het sterkste tegenargument (vwo: ook langs drie lenzen). Doel 4: een keuze van een ICT-er toetsen aan een beroepscode.
Waarom dit ertoe doet: de wet zegt wat mag, niet wat goed is. Wie later een systeem bouwt of kiest, moet kunnen uitleggen wie wint, wie inlevert en waarom dat te verantwoorden is.
-->

---
clicks: 4
---

# Wie wil wat? En waarom?

Een belanghebbende wint of levert iets in. Een waarde is wat die belangrijk vindt.

<div class="wi">

<div class="wi-kop"><span>Wie</span><span>Wil</span><span>Waarde</span></div>
<div v-click="1" class="wi-rij"><span>De school</span><span>Geen vreemden binnen</span><b>Veiligheid</b></div>
<div v-click="2" class="wi-rij"><span>De leerling</span><span>Zijn gezicht niet in een bestand</span><b>Privacy</b></div>
<div v-click="3" class="wi-rij"><span>De ouders</span><span>Weten dat hun kind aankomt</span><b>Zorg</b></div>
<div v-click="4" class="wi-rij"><span>De leverancier</span><span>Het systeem verkopen</span><b>Winst</b></div>

</div>

<style>
.wi { display: flex; flex-direction: column; gap: 10px; }
.wi-kop, .wi-rij { display: grid; grid-template-columns: 200px 1fr 200px; gap: 14px; align-items: center; }
.wi-kop { font-size: 18px; font-weight: 900; color: var(--c-moss); }
.wi-rij { background: var(--c-track); border-radius: 6px; padding: 12px 18px; font-size: 24px; line-height: 1.2; }
.wi-rij b { color: var(--c-forest); font-size: 26px; }
</style>

<!--
UITLEG stap 1 (0:13 tot 0:15). Eén nieuw idee: een belanghebbende is iemand die iets wint of inlevert, en achter wat hij wil zit een waarde (iets wat hij belangrijk vindt). Ik laat eerst voorspellen: "Wie heeft er belang bij de gezichtsdeur?" Drie of vier namen voor de eerste klik.
Klik 1: de school. Klik 2: de leerling. Klik 3: de ouders. Klik 4: de leverancier.
Het kan ook anders: de leerling wil misschien ook veiligheid (een slimme deur beschermt ook jou). Een waarde hoort niet vast bij één persoon.
Wat er niet bij komt: een volledige lijst waarden of belanghebbenden.
CONTROLE 2 (doel 1): ik vraag op wisbordjes: "Iemand in een andere stad heeft niets met het Lindehof te maken: niet als leerling, ouder, medewerker of leverancier. Is die persoon een belanghebbende bij de gezichtsdeur, ja of nee?" Goed: nee, die wint of levert niets in. Onder de 80%: vergelijk met de vier rijen hierboven.
-->

---
clicks: 1
---

# Ouders willen weten dat je er bent. Welke waarde?

<Keuze :opties="['Privacy', 'Zorg', 'Winst', 'Vrijheid']" :goed="1" />

<!--
CONTROLE 3 (0:15 tot 0:17), doel 1. De klas houdt de wisbordjes tegelijk omhoog.
Goed: B (zorg, zoals op slide 7). Ouders willen weten dat hun kind veilig is aangekomen.
Wie A kiest, noemt wat de leerling inlevert, niet wat de ouder wil. Wie C kiest, denkt dat alles om geld draait. Wie D kiest, noemt de waarde van de leerling.
Heeft minder dan 80% het goed, dan laat ik slide 7 nog eens zien en vraag ik bij elke rij: "wat wil deze persoon, en waarom?"
-->

---
clicks: 4
---

# Elk argument hoort bij iemand

<div class="vd">

<div class="vd-rij" v-click="1"><b>Ik kies</b> de school. Waarde: veiligheid.</div>
<div class="vd-rij vd-zeker" v-click="2"><b>Ik zeg:</b> de deur is goed, <b>want</b> vreemden komen er niet in.</div>
<div class="vd-rij" v-click="3"><b>Ik kies</b> de leerling. Waarde: privacy.</div>
<div class="vd-rij vd-zeker" v-click="4"><b>Ik zeg:</b> de deur is slecht, <b>want</b> je gezicht is geen wachtwoord. Lekt het, dan kun je het niet veranderen.</div>

</div>

<style>
.vd { display: flex; flex-direction: column; gap: 14px; }
.vd-rij { background: var(--c-track); border-radius: 6px; padding: 12px 18px; font-size: 24px; line-height: 1.3; }
.vd-zeker { background: var(--c-sunflower); color: var(--c-ink); }
</style>

<!--
VOORDOEN, hardop denken (0:17 tot 0:21). Eén klik per denkstap, dezelfde drie zinnen: "Ik kies ...", "Ik zeg ...", "Want ..."
Klik 1: "Ik kies de school. Wat wil de school? Veiligheid: geen vreemden binnen. Dat is haar waarde."
Klik 2: "Ik zeg: de gezichtsdeur is goed, want vreemden komen er niet in. De deur kent alleen leerlingen. Dat is een argument: een bewering plus een reden. Vaak staat er 'want' voor."
Klik 3: "Nu kies ik de leerling. Wat wil de leerling? Privacy: ik wil niet dat mijn gezicht in een bestand staat."
Klik 4: "Ik zeg: de gezichtsdeur is slecht, want je gezicht is geen wachtwoord. Lekt het bestand, dan kun je je gezicht niet veranderen. Dat is mijn tegenargument."
Ik zeg erbij: ik heb nog niet gekozen. Elke belanghebbende heeft een argument. Pas daarna weeg ik. Vanaf klik 3 zegt de klas de drie zinnen zelf.
-->

---
clicks: 1
---

# Welke zin is een argument tegen de gezichtsdeur?

<Keuze :opties="['Ik vind het gewoon niks', 'Het is nieuw en dus eng', 'Alle scholen doen het', 'Een gelekt gezicht kun je niet vervangen']" :goed="3" />

<!--
CONTROLE 4 (0:21 tot 0:22), doel 2. De klas houdt de wisbordjes tegelijk omhoog.
Goed: D. D is de reden. De hele zin is: "De deur is slecht, want een gelekt gezicht kun je niet vervangen."
Wie A kiest, geeft een mening zonder reden. Wie B kiest, noemt een gevoel ("eng"), geen reden. Wie C kiest, geeft een argument voor, geen tegen (en "iedereen doet het" is zwak).
Ik vraag bij A tot C: "Waarom?" en blijf vragen tot er een reden staat.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 9, klik 4: een bewering plus een reden.
-->

---
clicks: 3
---

# Drie vragen maken een dilemma kleiner

<Stagger :at="1">

- Is het nodig voor het doel?
- Kan het minder ingrijpend?
- Kan ik nee zeggen zonder nadeel?

</Stagger>

Minder ingrijpend: hetzelfde doel, met minder gevolgen voor jou.

<!--
UITLEG stap 3 (0:22 tot 0:24). Eén nieuw idee: je kiest niet alleen "ja" of "nee": je kunt voorwaarden stellen.
Klik 1: nodig voor het doel. "Wil de school alleen weten wie binnen is? Dan is een gezicht misschien te veel."
Klik 2: minder ingrijpend. Een pasje doet hetzelfde, zonder je gezicht. Dit is het idee achter dataminimalisatie (AVG artikel 5 lid 1 onder c): niet meer gegevens dan nodig. Bron: Verordening (EU) 2016/679 (AVG), art. 5 lid 1 onder c.
Klik 3: nee kunnen zeggen. Uit F3.2: toestemming moet vrij zijn. Op school is nee zeggen lastig, want je wilt gewoon naar binnen. Dat telt mee.
Achtergrond, alleen voor mijzelf: gezichtsherkenning om iemand te identificeren is in de AVG een bijzondere categorie, met een verbod en uitzonderingen (AVG artikel 9). Nederland heeft er een eigen regel bij (UAVG artikel 29: alleen als het nodig is voor inloggen of beveiliging). Ik zeg nooit uit mijn hoofd "het mag" of "het mag niet". Bron: Verordening (EU) 2016/679 (AVG), art. 9; Uitvoeringswet AVG (UAVG), art. 29; AKD, De UAVG en het gebruik van biometrische gegevens (akd.eu).
Wat er niet bij komt: een volledige juridische toets.
-->

---
clicks: 1
---

# Een pasje kan ook. Welke vraag hoort daarbij?

<Keuze :opties="['Kan het minder ingrijpend?', 'Is het goedkoper?', 'Wie heeft het bedacht?', 'Is het nieuw?']" :goed="0" />

<!--
CONTROLE 5 (0:24 tot 0:26), doel 2. De klas houdt de wisbordjes tegelijk omhoog.
Goed: A. Een pasje bereikt hetzelfde doel met minder gegevens.
Wie B, C of D kiest, stelt een vraag die niets met de ingreep zelf te maken heeft (prijs, bedenker, nieuw).
Heeft minder dan 80% het goed, dan laat ik slide 11 nog eens zien, met het pasje als voorbeeld bij klik 2.
-->

---
clicks: 3
---

# Drie lenzen om een keuze te bekijken

Een lens is een manier van kijken.

<Stagger :at="1">

- Gevolgen: wat gebeurt er, voor wie?
- Plichten en rechten: welke regel geldt?
- Deugden: wat doet een goed mens?

</Stagger>

<!--
UITLEG stap 4 (0:26 tot 0:27). Eén nieuw idee: dezelfde keuze kun je met drie vragen bekijken. Dit is de ethische analyse (A4). Havo ziet de lenzen en benoemt ze bij controle 6; vwo past ze toe bij opdracht 5.
Klik 1: gevolgen. "Tel wat er gebeurt: wie wint, wie verliest, hoeveel." Voorbeeld: de deur bespaart pasjes, maar iedereen laat zijn gezicht achter.
Klik 2: plichten en rechten. "Er is een regel of recht, ook als het niet handig is." Voorbeeld: je hebt recht op je privéleven; de school heeft een zorgplicht.
Klik 3: deugden. "Wat zou een eerlijk, zorgzaam, verstandig mens doen?" Voorbeeld: een school die je vertrouwt, filmt je niet in elke gang.
Voor mijzelf: de drie heten gevolgenethiek, plichtethiek en deugdethiek. Ik gebruik de termen van de eigen methode en noem de namen niet in de les.
Wat er niet bij komt: de stromingen en hun bedenkers.
-->

---
clicks: 1
---

# "Het mag niet, want je hebt recht op je gezicht."

Welke lens is dit?

<Keuze :opties="['Gevolgen', 'Plichten en rechten', 'Deugden', 'Geen van de drie']" :goed="1" />

<!--
CONTROLE 6 (0:27 tot 0:28), doel 3. De klas houdt de wisbordjes tegelijk omhoog.
Goed: B. Er wordt een recht genoemd, geen uitkomst of eigenschap.
Wie A kiest, kijkt naar uitkomsten; die worden hier niet genoemd. Wie C kiest, denkt dat een recht een eigenschap van een mens is. Wie D kiest, begrijpt de zin niet: ik lees hem voor.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 13: ik lees bij elke lens één voorbeeldzin voor en de klas raadt welke het is.
Havo mag hier stoppen met de lenzen; vwo gebruikt ze zo meteen. Eerst nog één professionele toets: de beroepscode.
-->

---
clicks: 3
---

# Wie ICT-werk doet, heeft ook een beroepscode

Een beroepscode zijn de regels van je vak.

<Stagger :at="1">

- Vertrouwelijk: gegevens gebruik je alleen waarvoor je ze kreeg
- Niet meewerken aan systemen die mensen schaden
- Nadenken over de gevolgen voor de samenleving

</Stagger>

<!--
UITLEG stap 5 (0:28 tot 0:29). Eén nieuw idee: wie beroepsmatig met ICT werkt, kan zich aan een beroepscode houden, een gedeelde afspraak over wat een goede professional wel en niet doet. Dit is A4 (beroepscodes, vertrouwelijk omgaan met gegevens, ethische dilemma's).
Voorbeeld: de Gedragscode van de Vereniging Register Informatici (VRI), versie 2021. Een Register Informaticus onderschrijft vijf algemene uitgangspunten (deskundigheid, betrouwbaarheid, zorgvuldigheid, professionele onafhankelijkheid en collegialiteit) en tien gedragsregels. Een klacht kan bij de tuchtrechtinstantie van de VRI komen.
Klik 1: gedragsregel 5 ("De RI dient de gegevens die in het kader van de opdracht verkregen zijn vertrouwelijk te behandelen en deze alleen te gebruiken voor het doel waarvoor ze verstrekt zijn"). Klik 2: gedragsregel 8 (niet meewerken aan informatiesystemen waarvan de toepassing volgens een vooropgezette bedoeling personen, instellingen of het algemeen belang schaadt of strijdig is met het recht). Klik 3: gedragsregel 2 (zich bewust zijn van de gevolgen voor de samenleving).
Ik koppel aan de gezichtsdeur: de leverancier ziet de gezichten; "alleen voor het doel waarvoor ze verstrekt zijn" lijkt op wat de AVG over doelbinding zegt (F3.2). Een code is geen wet: ze bindt wie haar onderschrijft, en laat ruimte voor een eigen afweging (de code zegt zelf dat bij een conflict een zorgvuldige afweging nodig is).
Bron: Gedragscode VRI, Vereniging Register voor Informatici, versie 2021 (vri.nl, pdf van 21 april 2021), geraadpleegd op 12 december 2026.
Wat er niet bij komt: alle tien de regels.
-->

---
clicks: 1
---

# Klantgegevens gebruiken voor eigen reclame?

Je bouwt een webshop en ziet de klantgegevens. Mag je er reclame mee sturen voor je eigen bedrijf?

<Keuze :opties="['Ja, ze liggen toch voor het grijpen', 'Nee: je gebruikt ze alleen voor het doel waarvoor ze zijn gegeven', 'Ja, als de reclame gratis is', 'Alleen als niemand het merkt']" :goed="1" />

<!--
CONTROLE 7 (0:29 tot 0:30), doel 4. De klas houdt de wisbordjes tegelijk omhoog.
Goed: B. Gedragsregel 5 van de VRI-code: gegevens uit de opdracht alleen gebruiken voor het doel waarvoor ze zijn verstrekt.
Wie A of C kiest, ziet geen verschil tussen kunnen en mogen. Wie D kiest, hoort bij "niemand merkt het": de code zegt dat je handelen toetsbaar moet zijn (regel 6). Ik vraag: "Zou je het ook doen als de klant meekeek?"
Heeft minder dan 80% het goed, dan lees ik regel 5 voor en doen we de vraag nog een keer met een andere situatie (een ziekenhuisadministratie).
Na de klik, voor wie snel is: "En als je de klantgegevens gebruikt om deze webshop zelf te verbeteren?" Dat mag open blijven: is dat nog hetzelfde doel?
-->

---
clicks: 1
---

# Samen: de schoolapp deelt je locatie

Werkblad opdracht 3. Mentor en ouders zien waar je bent, van 7:30 tot 17:00.

<div v-click>

Schrijf één voorwaarde op je wisbordje die het dilemma kleiner maakt.

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 8 (0:30 tot 0:36), doel 2. Ik doe 3a voor met de drie zinnen: de belanghebbenden (leerling, ouders, mentor) en hun waarden (vrijheid en privacy; zorg; zorg en overzicht). Daarna doen we 3b: één argument voor en één tegen, in tweetallen en daarna klassikaal. Twijfelt een tweetal, dan geef ik geen argument voor maar vraag ik: "Welke belanghebbende kies je, en wat zet je achter 'want'?" Iedereen doet 3c en 3d alleen.
Controle 8: de voorwaarde op het wisbordje, dan klikken voor de vraag. Goede antwoorden: "alleen op het schoolterrein", "alleen in schooltijd", "de leerling kan het uitzetten", "gegevens na 24 uur wissen", "alleen met toestemming van de leerling".
Dit is geen voorwaarde: "het mag niet" of "ouders betalen". Ik vraag: "Welke van de drie vragen van slide 11 beantwoordt jouw voorwaarde?"
Heeft minder dan 80% het goed, dan doe ik opdracht 3c klassikaal.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Eerst opdracht 3 afmaken
- Dan havo 2 en 4, vwo 5a-5c
- Eerst twee minuten alleen, zonder hulp
- Vast? Lees een hint, dan je buur

Klaar? Begin aan opdracht 6. Thuis havo: 6 en 7. Thuis vwo: 5d, 5e, 6 en 7.

<Timer :minuten="9" />

<!--
ZELFSTANDIG WERKEN (0:36 tot 0:45). Begin pas als controle 5 en 8 goed gingen. Anders eerst opdracht 3c klassikaal en korter zelfstandig werken.
Havo: opdracht 2 (3 min), opdracht 4 (5 min). Vwo: 5a tot en met 5c (8 min). Opdracht 5d, 5e, 6 en 7 zijn huiswerk.
Ik zeg de zes punten: wat (eerst opdracht 3 afmaken, dan de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst de buur, dan ik), het werk (ik kijk mee, niemand levert iets in; 5d, 5e, 6 en 7 zijn huiswerk) en klaar (begin alvast aan opdracht 6).
Wie bij controle 5 of 8 onder de 80% bleef, werkt eerst met mij aan opdracht 3c. Daarna loop ik rond en vraag ik "Wat is je volgende stap?" of "Hoe controleer je dat je argument een reden heeft?". Bij vwo vraag ik: "Welke lens geeft het andere antwoord?"
-->

---

# Laat zien wat je meeneemt

1. Twee belanghebbenden, met hun waarde
2. Eén argument voor, één tegen
3. Je keuze, met het sterkste tegenargument
4. Wat snap je nog niet?

<!--
EXIT-TICKET (0:45 tot 0:49). Op een briefje, naam erop, inleveren bij de deur. Volledige vragen (bij de gezichtsdeur): 1 Noem twee belanghebbenden en bij elk de waarde. 2 Geef één argument voor en één tegen. 3 Wat kies je, waarom, en wat is het sterkste tegenargument? Vwo: welke lens gebruik je? 4 Wat snap je nog niet helemaal? Vraag 1 hoort bij doel 1, vraag 2 bij doel 2, vraag 3 bij doel 3 (vwo: ook welke lens).
Antwoorden: 1 bijvoorbeeld school (veiligheid) en leerling (privacy). 2 voor: vreemden komen er niet in, want de deur kent alleen leerlingen; tegen: een gelekt gezicht kun je niet vervangen. Argument heeft altijd een reden. 3 een keuze met een reden en een tegenargument van een andere belanghebbende; een voorwaarde uit slide 11 (alleen een pasje, alleen met toestemming, gegevens snel wissen) is een mooie extra.
Na de les noteer ik per vraag het percentage goed en fout. Bij vraag 2 let ik op de reden bij het argument. Is minder dan 80% goed bij vraag 2, dan oefen ik "bewering, want reden" in de eerste minuut van de volgende les.
-->

---
layout: end
---

# En als iemand anders je gegevens wil?

Volgende les: hoe oplichters mensen misleiden

<!--
AFSLUITING (0:49). Vooruitblik op F4.1: tot nu toe wilde de school de gegevens. Wat als iemand ze met een smoes wil hebben? Dat is social engineering. Ik beloof geen vast slot voor vandaag terug.
-->

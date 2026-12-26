---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "UX1.1 User experience: wat voel je bij een app?"
info: Informatica havo/vwo, keuzethema User experience, subdomein UX1 Effecten.
layout: cover
---

# Wat voel je bij een app?

Twee apps doen hetzelfde. Welke kies jij?

<!--
Les UX1.1, eerste les van het keuzethema User experience. Vorige les: geen (keuzethema's komen na de kern). Volgende les: UX1.2 (drie soorten effect).
Klaarleggen: wisbordjes en stiften, werkblad UX1.1 (één per leerling), exit-tickets.
-->

---
clicks: 1
---

# Je tikt op Wissen en alles is weg. Welke vraag?

<Keuze :opties="['Wat kan ik hier doen?', 'Wat als ik iets fout doe?', 'Wat gebeurt er nu?', 'Niets: dat is de fout van de gebruiker']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:04), CONTROLE 1. Ophalen uit F1.1 (de les over de drie vragen van een gebruiker).
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: B. Wie D kiest, ziet een fout van het ontwerp nog als fout van de gebruiker (F1.1 stap 1): terug naar de deur.
Wie A of C kiest, kent de drie vragen niet meer. Ik schrijf ze op het bord: Wat kan ik hier doen? Wat als ik iets fout doe? Wat gebeurt er nu?
Tweede vraag, mondeling, uit F2.2: "Wat is het verschil tussen een uitspraak die je kunt toetsen en een mening?" Ik wacht minstens drie seconden en kies een leerling met een naamstokje. Toetsbaar: je kunt het meten of vergelijken. Ik heb dit straks nodig bij het verwacht effect.
Brug: "Een app kan alle drie de vragen goed beantwoorden en toch rot voelen. Daar gaat dit thema over."
-->

---

# Dit thema gaat over wat een ontwerp met je doet

- Vandaag: wat voel je bij een app?
- Daarna: gewoontes
- Dan: misleidend ontwerp herkennen
- Tot slot: een app ontleden, ethiek

<!--
OVERZICHT (0:03 tot 0:04). Eén minuut. Dit duurt ongeveer een halve minuut: wat het thema oplevert en hoe de lessen samenhangen.
Elke les gaat over wat een ontwerpkeuze met een gebruiker doet. Vandaag het gevoel, daarna wat je denkt en doet, dan hoe een app je een gewoonte aanleert, dan hoe een ontwerp je kan misleiden, en tot slot ontleed je zelf een bestaande app en bespreken we of je zo mag beïnvloeden.
Ik zeg per les één zin en leg niets uit. Daarna naar de eerste vraag aan de klas: welke app voelt prettiger?
-->

---

# Welke app voelt prettiger?

<TweeApps :vast="0" />

Schrijf A of B op je wisbordje.

<!--
ONTDEKKEN (0:04 tot 0:06). Met beide apps reserveer je een fiets voor morgen.
Geef 20 seconden om te kijken, dan tegelijk omhoog. Ik tel de verdeling op het bord en zeg niets over het waarom.
Er is geen goed antwoord. Vraag hooguit: "Wie twijfelt?"
-->

---

# Allebei werken even goed. Toch voelt het anders

| | App A | App B |
| --- | --- | --- |
| Schermen tot een fiets | 3 | 3 |
| Tikken | 2 | 2 |
| Foutmelding zegt wat te doen | ja | ja |

<!--
ONTDEKKEN (0:06 tot 0:07). Laat zien dat bruikbaarheid gelijk is (testgegevens voor deze les): beide apps scoren op de drie vragen van F1.1 even goed.
Vraag: "Als ze even goed werken, waarom koos de klas dan toch verschillend?" Laat ze het voelen zonder antwoord.
Volgende slide: samen door de twee apps lopen.
-->

---
clicks: 6
---

# Wat is er anders? Schrijf het bij opdracht 1

<TweeApps />

<!--
ONTDEKKEN (0:07 tot 0:14). Ik klik per scherm. Klik 1 laat het foutscherm zien, klik 2 het klaarscherm.
Deel nu het werkblad uit. Stop na klik 2 en geef twee minuten: in tweetallen opschrijven wat er anders is, in eigen woorden (werkblad opdracht 1). Loop rond. Klik na klik 2 terug en laat elk van de drie schermen veertig seconden staan.
Bij klik 3 tot 6 lichten de vier verschillen op. Per klik vraag ik eerst "Wat voel je hierbij?" en laat twee leerlingen een woord geven (vriendelijk, streng, snel, koud, speels).
Waarop de klas let: wat de maker koos (woorden, kleur, vorm), niet wat de app doet. Na elk verschil verklaart een leerling wat hij voelt en waarom.
Zeg nog niet "ontwerpkeuze" of "effect": dat is de volgende slide.
-->

---
layout: statement
---

# Elke ontwerpkeuze heeft een <Marker>effect</Marker>

Ontwerpkeuze: wat de ontwerper besloot. Effect: wat het met jou doet.

<!--
NAAM GEVEN (0:14 tot 0:15). De leerlingen hebben net vier ontwerpkeuzes gevonden en bij elke een gevoel gezegd.
Nu krijgt het die twee namen. Laat de klas bij elk van de vier verschillen nog eens zeggen: keuze, effect.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Uitleggen waarom even goede apps anders voelen
- Bij een scherm keuze en effect noemen
- Een ontwerpkeuze kiezen bij een gevoel

</Stagger>

<!--
DOELEN (0:15 tot 0:16). Pas na het ontdekken: de klas heeft het idee al zelf gevonden.
Per doel een werkwoord en hoe je het laat zien: dat zijn de criteria, ik kom er bij het exit-ticket op terug.
Waarom dit ertoe doet: alles wat je in een app ziet, is door iemand gekozen. Wie dat ziet, snapt waarom een app jou iets laat voelen, en kan het zelf ontwerpen.
-->

---
layout: default
class: cols-2-slide
clicks: 1
---

# Bruikbaar is niet hetzelfde als prettig

<div class="cols-2">
<div>

**Bruikbaarheid**

Lukt het mij, snel en zonder fouten?

</div>
<div v-click>

**Gebruikerservaring**

Wat doet het met mij?

</div>
</div>

<!--
UITLEG stap 1 (0:16 tot 0:19). Eén nieuw idee: gebruikerservaring is meer dan bruikbaarheid.
Links is F1: de drie vragen. Klik, rechts: de gebruikerservaring, in het Engels user experience, afgekort UX.
Bruikbaarheid zit er in. Maar ook hoe je je voelt, wat je ervan vindt, wat je ernaar wilt doen.
Nog niet erbij: de soorten effect. Dat is de volgende les.
-->

---
clicks: 1
---

# Welke klacht gaat over gebruikerservaring, niet over bruikbaarheid?

<Keuze :opties="['Alles werkt, maar het voelt koud en streng', 'Ik vind de knop niet', 'Het kost me zeven stappen', 'Ik zie niet of het gelukt is']" :goed="0" />

<!--
CONTROLE 2 (0:19 tot 0:20). Doel 1. Wisbordjes, tegelijk omhoog.
Goed: A. B, C en D zijn bruikbaarheidsproblemen: vinden, kosten, feedback (F1).
Wie B, C of D kiest: vraag "Kon je je doel bereiken?" Bij A kon dat wel, en toch is er iets.
Heeft minder dan 80% het goed, dan zet ik nog twee klachten op het bord ("Ik word nerveus van de rode melding", "Ik kan Opslaan niet vinden") en sorteert de klas ze.
-->

---
clicks: 1
---

# Begin bij het gevoel dat je wilt

Confetti na een spelletje: feestelijk.

En na het betalen van een boete?

<span v-click><Marker>vreemd, bijna spottend</Marker></span>

<!--
UITLEG stap 2 (0:20 tot 0:23). Eén nieuw idee: een ontwerper begint niet bij de kleur maar bij het gevoel dat bij het doel van de app past, en kiest daar keuzes bij.
Voordat ik klik, vraag ik: "Wat voel je bij confetti na een boete?" De klas antwoordt eerst.
Dezelfde keuze, andere app, ander effect. De ontwerper vraagt dus eerst: wat wil ik dat de gebruiker voelt, bij wie, en bij welke taak?
-->

---
clicks: 1
---

# Een bank-app wil rust en veiligheid uitstralen. Wat past?

<Keuze :opties="['Felle kleuren en bewegende plaatjes', 'Een grapje in elke melding', 'Een geluid bij elke tik', 'Rustige kleuren en kalme woorden']" :goed="3" />

<!--
CONTROLE 3 (0:23 tot 0:24). Doel 3. Wisbordjes, tegelijk omhoog.
Goed: D. Wie A, B of C kiest, kiest "leuk" terwijl het doel "rustig en veilig" is. Vraag: "Wat voel je als je geld overmaakt en de app maakt een grapje?"
Ik zeg erbij dat ik dit een verwacht effect noem: ik weet niet zeker of rust ook echt ontstaat. Dat komt zo bij het voordoen.
Heeft minder dan 80% het goed, dan ga ik terug naar de boete: eerst het gevoel, dan de keuze.
-->

---
clicks: 4
---

# Wat doet de confetti van spaarapp Pot?

<Keten :rijen="[
  { kop: 'Ontwerpkeuze', tekst: 'Na elke storting komt confetti en staat er: Goed bezig, Daan!' },
  { kop: 'Effect', tekst: 'Je voelt je even beloond. Een kleine stap voelt als een succes.' },
  { kop: 'Bij wie', tekst: 'Werkt bij wie net begint. Wie al jaren spaart, vindt het misschien kinderachtig.' },
  { kop: 'Verwacht effect', tekst: 'Ik verwacht dat beginners zich beloond voelen. Of het klopt, weet ik pas als ik het vraag.' },
]" />

<!--
VOORDOEN, hardop denken (0:24 tot 0:28). Pot is een spaarapp. Ik klik per denkstap.
Klik 1: "Eerst wat de ontwerper koos. Ik schrijf het op als een feit, zonder oordeel: confetti na elke storting."
Klik 2: "Nu het effect: wat doet dit met mij? Ik voel me even beloond. Ik schrijf een gevoel op, geen oordeel als 'leuk' of 'stom'."
Klik 3: "Bij wie? Bij Daan die net begint wel. Bij iemand die al jaren elke week spaart misschien niet. Het effect hangt dus af van de persoon."
Klik 4: "Ik schrijf het als verwacht effect op, niet als feit: ik verwacht dat. Want ik heb het niet getoetst." (F2.2: toetsbaar.)
-->

---
clicks: 3
---

# Plantje: schrijf het effect van deze melding op

<Keten :vooraf="1" :rijen="[
  { kop: 'Ontwerpkeuze', tekst: 'De melding zegt: Je ficus heeft dorst en rekent op jou.' },
  { kop: 'Effect', tekst: 'Je voelt je verantwoordelijk, misschien een beetje schuldig.' },
  { kop: 'Bij wie', tekst: 'Past bij wie graag zorgt. Wie het kinderachtig vindt, zet meldingen uit.' },
  { kop: 'Verwacht effect', tekst: 'Ik verwacht dat deze melding zorgzame gebruikers een gevoel van verantwoordelijkheid geeft. Toetsen kan door het te vragen.' },
]" />

<!--
BEGELEIDE INOEFENING en CONTROLE 4 (0:28 tot 0:32). Wij doen. Plantje is een app voor kamerplanten.
Voordat ik klik, let de klas op de woorden "rekent op jou". Iedereen schrijft het effect in één zin op het wisbordje en houdt het omhoog. Als iemand vastzit, vraag ik: "Wat weet je nu al van de ontwerpkeuze en wat voel je dan?" Ik loop langs en kies twee verschillende antwoorden (schuldig, zorgzaam, geïrriteerd) om te laten zien dat het effect per persoon verschilt. Een leerling verklaart waarom.
Klik 1 geeft het voorbeeldantwoord. Voor "bij wie" (klik 2) werken we op dezelfde manier, maar mondeling. Klik 3 geeft het verwacht effect.
Schrijft iemand een oordeel op ("irritant", "leuk") in plaats van een gevoel, dan vraag ik: "Wat voel je dan precies?"
Past bij minder dan 80% het effect niet bij de keuze, dan zet ik nog een melding op het bord ("Je plant is vandaag blij").
-->

---
clicks: 1
---

# Welke zin noemt de keuze én het effect?

<Keuze :opties="['De app is stom', 'De knop is groot en groen', 'Een grote groene knop met Klaar geeft een gevoel van succes', 'Ik voel me blij']" :goed="2" />

<!--
CONTROLE 5 (0:32 tot 0:33). Doel 2. Wisbordjes, tegelijk omhoog.
Goed: C. A is een oordeel zonder keuze of effect. B is alleen een keuze. D is alleen een effect.
Heeft minder dan 80% het goed, dan beginnen we samen aan werkblad opdracht 2 voordat ik ze loslaat.
Daarna een ja/nee-vraag op het wisbordje: "Iedereen wordt hier blij van", is dat een verwacht effect? Goed is nee: het is een zekerheid, niet getoetst en niet bij een groep. Zegt iemand ja, dan vraag ik: "Voor wie? En heb je het getoetst?"
Ik laat ze pas zelfstandig werken als controle 3, 4 en 5 goed gingen.
-->

---

# Werk nu zelf verder op het werkblad

- Havo: 2 en 3. Vwo: 3 en 4
- Eerst twee minuten alleen, zonder hulp
- Vast? Lees een hint, vraag je buur
- Thuis: 5. Klaar? Havo 4, vwo 6

<Timer :minuten="12" />

<!--
ZELFSTANDIG WERKEN (0:33 tot 0:45). Begin pas als controle 3, 4 en 5 goed gingen.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst een hint onderaan het blad, dan je buur, dan ik), het werk (ik kijk mee; opdracht 5 doe je thuis) en klaar (havo opdracht 4, vwo opdracht 6).
Wie bij controle 3, 4 of 5 fout had, werkt eerst met mij aan opdracht 2. Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden en vraag bij opdracht 2 "Hoe weet je dat het over het gevoel gaat?" en bij opdracht 3 en 4 "Hoe controleer je dat?". Havo: opdracht 2 (3 minuten) en 3 (5 minuten). Vwo: opdracht 3 (5 minuten) en 4 (5 minuten).
Opdracht 5 is huiswerk voor iedereen, ongeveer 10 minuten. Wie thuis geen app heeft, ontleedt een kaartautomaat of een ander scherm.
-->

---

# Wat neem je mee uit deze les?

1. Twee apps zijn even bruikbaar maar voelen anders. Hoe kan dat?
2. Noem een keuze uit jouw app. Wat doet die?
3. Een mediteerapp wil rust. Noem één keuze
4. Wat snap je nog niet?

<!--
EXIT-TICKET (0:45 tot 0:49). Op een briefje, naam erop, inleveren bij de deur. Vraag 1 toetst doel 1, vraag 2 doel 2, vraag 3 doel 3.
Goed bij 1: bruikbaarheid gaat over of het lukt, gebruikerservaring ook over wat het met je doet, met minstens één voorbeeld van een keuze (toon, kleur, vorm). Goed bij 2: een concrete keuze plus een gevoel, bijvoorbeeld de rode stip met een getal en "ik word onrustig tot ik hem weg heb". Goed bij 3: bijvoorbeeld rustige kleuren, kalme woorden of geen meldingen tijdens de sessie. Na de les noteer ik per antwoord het percentage (goed … %, fout … %). Bij vraag 2 is "de app is leuk" een oordeel, geen keuze met effect. Is minder dan 80% goed bij vraag 2, dan begin ik UX1.2 met drie zinnen op het bord die de klas sorteert op keuze, effect of oordeel.
-->

---
layout: end
---

# Je voelt iets. En wat doe je dan?

Volgende les: wat doet een app nog meer met je?

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik op UX1.2: een ontwerpkeuze doet meer dan alleen een gevoel geven.
Wat je voelt, beïnvloedt wat je denkt en wat je doet. In UX1.2 ordenen we die effecten in drie soorten.
-->

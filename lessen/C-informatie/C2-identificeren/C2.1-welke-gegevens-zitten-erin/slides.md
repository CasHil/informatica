---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "C2.1 Gegevens herkennen in een situatie"
info: Informatica havo/vwo, domein C Informatie, subdomein C2 Identificeren.
layout: cover
---

# Gegevens herkennen in een situatie

Welke gegevens zitten er in een verhaal?

<!--
Les C2.1. Vorige les: C1.1 Gegevens en informatie: wat is het verschil? Volgende les: C3.1 Dezelfde gegevens op verschillende manieren opschrijven.
Klaarleggen: wisbordjes en stiften, werkblad C2.1 (één per leerling, dubbelzijdig), exit-tickets.
Opdracht 1 ligt boven. De leerlingen draaien het blad pas om bij opdracht 2 (slide 14).
Geen computer nodig.
-->

---
clicks: 1
---

# Je zoekt een chatbericht van gisteren. Welk doel?

<Keuze :opties="['Bewaren', 'Terugvinden', 'Besturen', 'Samenvatten']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:04). Ophalen uit C1.1: de vier doelen.
Iedereen schrijft, op mijn teken tegelijk omhoog. Daarna klikken.
Goed: B. Wie A kiest, denkt aan het opslaan van het bericht; de zin gaat over het zoeken van één bericht. Wie D kiest, verwart zoeken met tellen.
Zeg erbij: vorige les kregen jullie de gegevens kant en klaar in een tabel. Vandaag niet.
Dan: "Een app heeft gegevens nodig om dit te doen. Waar komen die vandaan? Uit de situatie. Vandaag zoeken we ze."
Tweede vraag mondeling, uit D1.17 (een eerdere unit): "Je hebt een lijst bonnen met dictionaries. Hoe pak je de prijs van de tweede bon?" Goed: bonnen[1]["prijs"], want de tweede kaart heeft index 1. Naamstokje, minstens drie seconden wachten, een tweede leerling herhaalt het in eigen woorden. Zeg erbij: elke kaart van vandaag lijkt op zo'n dictionary.
-->

---

# Vandaag: van een verhaal naar kaarten

- Stap 1: zoek de dingen in het verhaal
- Stap 2: zet elk gegeven op een kaart
- Stap 3: kies wat het doel nodig heeft
- Volgende les: dezelfde kaarten, andere vorm

<!--
OVERZICHT (binnen de vier minuten van het begin, een halve minuut). Unit C2 heeft één les, dus dit zijn de drie stappen van vandaag en hoe ze aansluiten.
Zeg: "Eerst zoeken we de dingen, dan zetten we elk gegeven op de kaart van zijn ding, en dan kiezen we wat het doel nodig heeft. Dezelfde kaarten komen in C3 in een andere vorm terug."
-->

---
layout: statement
---

# Noor leent om 8:15 fiets 14 van school

Om 16:40 brengt ze hem terug. De band is lek.

Pak opdracht 1.

<!--
ONTDEKKEN (0:04 tot 0:09). Werkblad opdracht 1 heeft dezelfde tekst.
Stap A (2 minuten, alleen): onderstreep elk gegeven in de tekst. Hoeveel vind je?
Stap B (3 minuten, tweetallen): vergelijk. Zet bij elk gegeven: bij wie of wat hoort het? Schrijf het op.
Ik loop rond en kijk naar 8:15 en 16:40. Bij wie hoort dat? Noor? De fiets? Laat leerlingen hardop twijfelen en zeg niet wat goed is.
Dit is de voorspelling voor de volgende slide: de tweetallen schrijven hun antwoord op voordat ik klik.
-->

---
clicks: 3
---

# Bij wie of wat hoort elk gegeven?

<SituatieKaarten
  tekst="‹a|Noor› leent om ‹b|8:15› ‹c|fiets 14› van school. Om ‹d|16:40› brengt ze hem terug. De band is ‹e|lek›."
  :kaarten="[
    { titel: 'Leerling', vanaf: 1, rijen: [{ k: 'naam', w: 'Noor', id: 'a', nodig: false }] },
    { titel: 'Fiets', vanaf: 1, rijen: [{ k: 'nummer', w: '14', id: 'c' }, { k: 'band', w: 'lek', id: 'e', nodig: false }] },
    { titel: 'Uitlening', vanaf: 2, rijen: [{ k: 'mee om', w: '8:15', id: 'b' }, { k: 'terug om', w: '16:40', id: 'd' }, { k: 'wie', w: 'Noor', nodig: false }, { k: 'welke fiets', w: '14' }] },
  ]"
  :nodigAt="3" doel="Welke fietsen zijn nu uit?" />

<!--
ONTDEKKEN (0:09 tot 0:11). Eerst vraag ik wat de tweetallen hebben. Daarna klik ik.
De klas let op: bij welke kaart komen 8:15 en 16:40 terecht, en klopt dat met mijn antwoord? Een leerling verklaart: 8:15 hoort bij het lenen, niet bij Noor of de fiets.
Klik 1: Noor en de fiets krijgen een kaart. Drie gegevens passen. Twee houden een stippellijn: 8:15 en 16:40.
Vraag voor klik 2: "Bij wie hoort 8:15? Bij Noor? Bij de fiets?" Het hoort bij geen van beide. Het hoort bij het lenen zelf.
Klik 2: er komt een derde kaart: de uitlening. Die heeft zelf gegevens, en wijst naar Noor en naar fiets 14.
Klik 3: het doel verandert wat je nodig hebt. Voor "Welke fietsen zijn nu uit?" zijn de tijden en het fietsnummer nodig. Wat doorgestreept is, kan blijven liggen.
Zeg niets over sleutels of tabellen. Dat is later.
-->

---
layout: statement
build: words
---

# Ook een <Marker>gebeurtenis</Marker> is een ding met gegevens

<!--
ONTDEKKEN (0:11 tot 0:12). De ontdekking in één zin: een uitlening is een ding, net als een leerling of een fiets.
Een ding is iets waar je gegevens van wilt bijhouden: een persoon, een voorwerp of een gebeurtenis.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- De dingen in een verhaal aanwijzen
- Elk gegeven bij zijn ding zetten
- Kiezen welke gegevens je nodig hebt

</Stagger>

<!--
DOELEN (0:12 tot 0:13). De doelen komen na de ontdekking: de leerlingen hebben net zelf drie dingen gevonden.
Per doel een werkwoord en hoe je het laat zien: dat zijn de criteria voor het exit-ticket.
Waarom dit ertoe doet: voordat je een programma of database bouwt, moet je weten wat er bijgehouden moet worden. Wie een ding vergeet, mist later gegevens.
Bij een echte situatie (school, bibliotheek, sportclub) werk je met wat daar echt gebeurt, niet met wat handig is voor jouw programma.
Elk doel komt terug in een controle en in het exit-ticket.
-->

---
clicks: 1
---

# Zoek eerst: welke dingen staan er in de tekst?

<SituatieKaarten
  tekst="Daan leent boek 207 uit de schoolbieb op maandag. Hij moet het vrijdag inleveren. De kaft is gescheurd."
  :kaarten="[
    { titel: 'Leerling', vanaf: 1, rijen: [] },
    { titel: 'Boek', vanaf: 1, rijen: [] },
    { titel: 'Uitlening', vanaf: 1, rijen: [] },
  ]" />

<!--
UITLEG stap 1 en voordoen (0:13 tot 0:17). Eén nieuw idee: zoek de dingen. Nog geen gegevens zetten.
Voor de klik zeg ik hardop: "Ik lees de zin en zoek wie of wat er voorkomt. Daan: dat is een leerling. Boek 207: een boek. En maandag en vrijdag horen bij geen van beide, dus er is ook een uitlening."
Ik lees de zin nog een keer en vraag: "Heb ik iets gemist? Een school, een bieb?" De bieb is de plek, niet iets waar we hier gegevens van bijhouden. Dat is een keuze. Ik zeg ook dat ik die keuze maak.
Klik: de drie kaarten verschijnen, nog leeg. Op de volgende slide vullen we ze.
Niet in deze les: of de bieb een eigen kaart krijgt in een programma. Dat hangt af van het doel.
-->

---
clicks: 1
---

# Sam reserveert om 18:30 een tafel bij de pizzeria

Waar hoort 18:30 bij?

<Keuze :opties="['Sam', 'De tafel', 'De reservering', 'De pizzeria']" :goed="2" />

<!--
CONTROLE 1 (0:17 tot 0:19). Wisbordjes, tegelijk omhoog. Doel 1.
Goed: C. De tijd hoort bij de gebeurtenis, de reservering.
Wie A kiest, plakt elk gegeven op de persoon. Vraag: "Is Sam 18:30?"
Wie B kiest, plakt het op het voorwerp. Dezelfde vraag voor de tafel.
Wie D kiest: de pizzeria is er elke dag, ook zonder reservering.
Minder dan 80% goed: nog één situatie hardop: "Yara leent een bal voor de gymles van donderdag."
-->

---
clicks: 3
---

# Elk gegeven hoort bij één ding

<SituatieKaarten
  tekst="‹a|Daan› leent ‹b|boek 207› uit de schoolbieb op ‹c|maandag›. Hij moet het ‹d|vrijdag› inleveren. De kaft is ‹e|gescheurd›."
  :kaarten="[
    { titel: 'Leerling', vanaf: 1, rijen: [{ k: 'naam', w: 'Daan', id: 'a' }] },
    { titel: 'Boek', vanaf: 2, rijen: [{ k: 'nummer', w: '207', id: 'b' }, { k: 'kaft', w: 'gescheurd', id: 'e' }] },
    { titel: 'Uitlening', vanaf: 3, rijen: [{ k: 'uitgeleend', w: 'maandag', id: 'c' }, { k: 'inleveren', w: 'vrijdag', id: 'd' }, { k: 'wie', w: 'Daan' }, { k: 'welk boek', w: '207' }] },
  ]" />

<!--
UITLEG stap 2 en voordoen (0:19 tot 0:23). Eén nieuw idee: bij elk gegeven vraag je "van wie of wat is dit?".
Per klik een kaart. Zeg hardop bij elk gegeven: "Daan: de naam van de leerling. Boek 207: het nummer van het boek. Gescheurd: hoort dat bij Daan? Nee. Bij de uitlening? Nee, als Daan het boek terugbrengt, is de kaft nog steeds gescheurd. Dus bij het boek."
Klik 3: "Maandag en vrijdag horen bij de uitlening. En de uitlening wijst naar wie en welk boek, zodat je weet bij wie en bij welk boek ze horen."
Elk gegeven in de tekst heeft nu een kaart: de stippellijnen zijn weg. Dat is mijn controle: staat er nog een stippellijn, dan heb ik iets gemist.
CONTROLE 2 op het wisbordje: "Horen 'kaft gescheurd' en 'uitgeleend op maandag' op dezelfde kaart, ja of nee?" (Nee: de kaft hoort bij het boek, maandag bij de uitlening.) Wie ja schrijft, vraag ik: "Als de uitlening voorbij is, wat klopt dan nog voor het boek?"
Niet in deze les: hoe je de verwijzing "wie: Daan" precies opslaat.
-->

---
clicks: 1
---

# Welk gegeven hoort bij het boek zelf?

<Keuze :opties="['Uitleendatum', 'Titel', 'Terugbrengdatum', 'Naam van de lener']" :goed="1" />

<!--
CONTROLE 3 (0:23 tot 0:25). Wisbordjes, tegelijk omhoog. Doel 2.
Goed: B. De titel verandert niet als iemand anders het boek leent.
Wie A of C kiest, plakt een gegeven van de gebeurtenis op het voorwerp. Test: "Als de uitlening voorbij is, klopt dit dan nog steeds voor het boek?"
Wie D kiest, plakt iets van de persoon op het boek.
Minder dan 80% goed: de test van de vorige slide nog twee keer hardop op andere gegevens.
-->

---
clicks: 2
---

# Het doel bepaalt wat je nodig hebt

<SituatieKaarten
  tekst="‹a|Daan› leent ‹b|boek 207› uit de schoolbieb op ‹c|maandag›. Hij moet het ‹d|vrijdag› inleveren. De kaft is ‹e|gescheurd›."
  :kaarten="[
    { titel: 'Leerling', vanaf: 1, rijen: [{ k: 'naam', w: 'Daan', id: 'a' }] },
    { titel: 'Boek', vanaf: 1, rijen: [{ k: 'nummer', w: '207', id: 'b', nodig: false }, { k: 'kaft', w: 'gescheurd', id: 'e', nodig: false }] },
    { titel: 'Uitlening', vanaf: 1, rijen: [{ k: 'uitgeleend', w: 'maandag', id: 'c', nodig: false }, { k: 'inleveren', w: 'vrijdag', id: 'd' }, { k: 'wie', w: 'Daan' }, { k: 'welk boek', w: '207', nodig: false }, { k: 'terug op', w: '', mist: true }] },
  ]"
  :nodigAt="2" doel="Welke leerlingen zijn te laat?" />

<!--
UITLEG stap 3 en voordoen (0:25 tot 0:28). Eén nieuw idee: het doel bepaalt welke gegevens je nodig hebt.
Klik 1 toont de kaarten, klik 2 het doel. Hardop: "Het doel is: welke leerlingen zijn te laat? Wat heb ik nodig? Wie het is: Daan. Tot wanneer hij het moest inleveren: vrijdag. Het boeknummer en de kaft heb ik hiervoor niet nodig. Ze zijn doorgestreept."
Dan: "Maar ik mis iets. Om te weten of hij te laat is, moet ik weten wanneer hij het terugbracht. Dat staat niet in de situatie. Ik zet een vraagteken: dat gegeven moet het systeem nog gaan vastleggen."
Zo vind je ook gegevens die er nog niet zijn.
Niet in deze les: of je alles wat in de situatie staat ook mag bewaren. Dat is een ander vraagstuk.
-->

---
clicks: 1
---

# Je bestelt nieuwe banden voor lekke fietsen

Welke twee gegevens heb je nodig?

<Keuze :opties="['Fietsnummer en schade', 'Naam van de lener en klas', 'Tijd van uitlenen en terugbrengen', 'Klas en schade']" :goed="0" />

<!--
CONTROLE 4 (0:28 tot 0:30). Wisbordjes, tegelijk omhoog. Doel 3.
Goed: A. Welke fiets, en wat is er kapot.
Wie B of C kiest, kijkt niet naar het doel maar naar wat er in de situatie staat. Vraag: "Welke vraag beantwoordt de beheerder met dit gegeven?"
Wie D kiest, heeft de helft goed: de klas hoort bij de lener, niet bij de schade.
Minder dan 80% goed: de doelvraag "welke vraag beantwoordt dit gegeven?" nog twee keer hardop.
-->

---
clicks: 2
---

# Samen: opdracht 2, Yara reserveert een zaal

<SituatieKaarten
  tekst="‹a|Yara› reserveert ‹b|zaal 2› voor ‹c|vrijdag 14:00›. Ze betaalt ‹d|15 euro›."
  :kaarten="[
    { titel: 'Persoon', vanaf: 1, rijen: [{ k: 'naam', w: 'Yara', id: 'a', nodig: false }] },
    { titel: 'Zaal', vanaf: 1, rijen: [{ k: 'nummer', w: '2', id: 'b' }] },
    { titel: 'Reservering', vanaf: 1, rijen: [{ k: 'voor', w: 'vrijdag 14:00', id: 'c' }, { k: 'prijs', w: '15 euro', id: 'd', nodig: false }, { k: 'door', w: 'Yara', nodig: false }, { k: 'zaal', w: '2' }] },
  ]"
  :nodigAt="2" doel="Welke zalen zijn vrijdag om 14:00 bezet?" />

<!--
BEGELEIDE INOEFENING en CONTROLE 5 (0:30 tot 0:35). Werkblad opdracht 2. Het antwoord staat verborgen tot de klik.
Ik doe stap 1 voor: "Welke dingen staan erin? Yara, zaal 2 en de reservering."
Wij doen stap 2: de klas zegt bij elk gegeven bij welk ding het hoort. Het bedrag? Bij de reservering.
Jij doet stap 3 alleen: welke gegevens heb je nodig voor het doel "Welke zalen zijn vrijdag om 14:00 bezet?". Wisbordje: schrijf twee gegevens. Tegelijk omhoog.
Klik 1: de drie kaarten. Klik 2: het doel en de doorgestreepte gegevens. Goed: zaalnummer en "vrijdag 14:00".
Minder dan 80% goed: eerst opdracht 2c samen, daarna pas zelfstandig.
Klaar met 2c? "Begin aan opdracht 3."
-->

---

# Nu jij: werk alleen verder

- Havo: 3 en 4. Thuis: afmaken
- Vwo: 3a, 3b, 5a, 5b, 5c
- Thuis vwo: 3c, 3d, 4, 5d
- Eerst 2 minuten alleen. Klaar? Opdracht 6

<Timer :minuten="11" />

<!--
ZELFSTANDIG WERKEN (0:35 tot 0:46). Begin pas als controle 5 goed ging.
Ik zeg de instructie hardop: wat, hoe, hoe lang (de timer), hulp, en wat je doet als je klaar bent. De eerste twee minuten werkt iedereen zonder hulp.
Tijdsindeling: opdracht 3 ongeveer 5 minuten, opdracht 4 ongeveer 6 minuten, opdracht 5 ongeveer 8 minuten. Vwo maakt 3c, 3d, opdracht 4 en 5d thuis.
Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Wat niet af is: huiswerk.
-->

---

# Schrijf je antwoorden op een briefje

1. Welke gebeurtenis zie je bij het lenen van een boek? Noem één gegeven dat erbij hoort.
2. Waar hoort "kaft gescheurd" bij: leerling, boek of uitlening?
3. Yara huurt om 14:00 een step. Ze moet hem om 15:00 terugbrengen. Je wilt weten wie te laat is. Welk gegeven mist nog?

<!--
EXIT-TICKET (0:46 tot 0:49). Op een briefje, naam erop, inleveren bij de deur. Doelen 1, 2 en 3.
Antwoorden: 1 de uitlening, met bijvoorbeeld de uitleendatum. 2 boek. 3 de tijd waarop de step terugkwam (15:00 staat al in de tekst).
Doel per vraag: vraag 1 is doel 1, vraag 2 is doel 2, vraag 3 is doel 3.
Na de les noteer ik per antwoord het percentage. Zit een vraag onder de 80%, dan begin ik de volgende les met één extra situatie bij dat doel.
-->

---
layout: end
---

# Eén kaart per ding

Volgende les: dezelfde gegevens op verschillende manieren opschrijven

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik op C3.1: elke kaart van vandaag is een dictionary, zoals in D1.17. Maar er zijn meer manieren om dezelfde gegevens in Python op te schrijven.
-->

---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "O1.3 Snel de juiste knop raken: de wetten van Fitts en Hick"
info: Informatica havo/vwo, keuzethema O Usability, subdomein O1 Gebruikersinterfaces.
layout: cover
---

# Snel de juiste knop raken

Waarom raak je de ene knop sneller dan de andere?

<!--
Les O1.3. Vorige les: O1.2 Geheugen en aandacht van de gebruiker. Volgende les: O1.4 Toegankelijk ontwerpen voor iedereen.
Klaarleggen: wisbordjes en stiften, werkblad O1.3, tikbladen (print `tikbladen.svg` op 100%, één blad per tweetal, of laat tweetallen zelf vier borden tekenen met een liniaal), pennen, een klok of stopwatch, exit-tickets.
Brug: O1.1 ging over wat je ziet, O1.2 over wat je onthoudt. Vandaag: hoe lang duurt het om iets te raken en hoe lang om te kiezen. Ook dat zijn modellen van de gebruiker.
-->

---
clicks: 1
---

# Zes cijfers in twee groepen. Hoeveel brokken?

<Keuze :opties="['6', '3', '2', '1']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:03). CONTROLE 1. Ophalen uit O1.2: brokken.
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: C (twee brokken, bijvoorbeeld 741 en 528). Wie A kiest, telt cijfers. Wie B kiest, telt de groepen verkeerd of telt per cijfer twee.
Wie D kiest, ziet de zes cijfers als één getal. Dat kan, maar dan ken je de code al; voor een onbekende code zijn het er twee.
Tweede vraag, mondeling, uit B1.3: "Bij binair zoeken wordt de lijst twee keer zo lang. Hoeveel vergelijkingen komen erbij?" (één). Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Dat idee komt terug bij Hick (slide 11).
Brug: "Vorige week: wat je moet onthouden. Vandaag: wat je moet raken en moet kiezen."
-->

---

# Welk bord tik je het snelst?

<Bladen />

Schrijf eerst de volgorde op je tikblad, van snel naar traag.

<!--
ONTDEKKEN (0:03 tot 0:07). Vier borden met twee vlakken. Je tikt tien seconden om en om met je pen. Elke tik zet een stip in een vlak van dat bord.
EERST VOORSPELLEN, op het tikblad: schrijf de volgorde van snelst naar traagst op (bijvoorbeeld 1, 3, 2, 4). Niemand zegt het hardop.
Bord 1: breed en dichtbij. Bord 2: smal en dichtbij. Bord 3: breed en ver. Bord 4: smal en ver. De afmetingen staan op het blad (tikbladen.svg): breed is 30 mm, smal is 5 mm, dichtbij is 60 mm tussen de middens, ver is 180 mm.
Daarna meten: ik zeg "start", na tien seconden "stop". In tweetallen: A tikt bord 1 en bord 4, B tikt bord 2 en bord 3; de ander telt steeds de stippen in de vlakken. Tien seconden per bord, dan tellen en noteren. Het tweetal wisselt de scores uit. Ik reken 4 minuten. Vergelijk van één persoon steeds twee borden: 1 met 4, en 2 met 3. Voor de hele volgorde kijk je naar het gemiddelde van de klas.
De klas let op welke borden de meeste stippen geven. Wie naast het vlak tikt, telt niet mee. Elke score noteren ze naast het bord op het tikblad. Het werkblad deel ik pas uit op slide 6.
-->

---

# Wat tikte de klas?

<Tikdata />

<!--
ONTDEKKEN (0:07 tot 0:12). Ik vraag per bord: "Wie had meer dan 30? Tussen 20 en 30? Minder dan 20?" en vul het gemiddelde ruwweg in. Of vijf leerlingen lezen hun score voor en ik neem het gemiddelde.
Heeft de klas geen gegevens, dan klik ik op Voorbeeld (voorbeeldwaarden).
Vragen die helpen: "Klopt de volgorde van je voorspelling?" "Wat is moeilijker: smaller maken of verder weg zetten?" (Bord 2 en 3: smal-dichtbij is meestal trager dan breed-ver, maar de verschillen zijn niet altijd groot.)
Een leerling verklaart waarom het ene bord trager is. Ik zeg nog niets over een wet of een formule.
-->

---
layout: statement
build: words
---

# Ver en klein kost tijd: <Marker>de wet van Fitts</Marker>

<!--
ONTDEKKEN (0:12 tot 0:13). Wat de klas zelf zag, krijgt een naam: de wet van Fitts (1954). Hoe verder een doel is en hoe kleiner, hoe langer het duurt om het te raken.
Het is een model van beweging: een biologisch model van hand en oog. Afstand en breedte zijn de twee getallen.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Voorspellen welke knop je sneller raakt
- Een knop beter plaatsen en dat uitleggen
- Voorspellen hoe lang kiezen uit meer opties duurt

</Stagger>

<!--
DOELEN (0:13). De doelen komen pas na de tikproef: de klas heeft zelf gemerkt wat afstand en grootte doen.
Waarom dit ertoe doet: een knop die te klein of te ver is, kost elke gebruiker elke keer tijd, en een menu met te veel opties kost elke keer bedenktijd. Dat telt op.
Het derde doel gaat over een cognitief model: kiezen. De eerste twee doelen gaan over bewegen.
-->

---

# Speel met afstand en breedte

<Fitts />

<!--
UITLEG stap 1 (0:14 tot 0:17). Ik bedien deze slide in het venster dat de klas ziet. Eén nieuw idee: de moeilijkheid hangt af van afstand gedeeld door breedte.
Voorspel eerst: "Als ik de breedte verdubbel, wat gebeurt er met de tijd?" Dan het schuifje. De klas let op het getal D : W; een leerling verklaart waarom de moeilijkheid verandert.
Havo: kijk naar D : W. Een groter getal is een moeilijker doel. Dat is genoeg om te vergelijken.
Vwo: de moeilijkheid ID = log2(D/W + 1) heeft de eenheid bit (bron: MacKenzie (1992), Human–Computer Interaction 7(1), 91–139, https://doi.org/10.1207/s15327051hci0701_3, geraadpleegd 2026-12-08). De voorbeeldtijd gebruikt a = 0,1 s en b = 0,12 s per bit; echte waarden hangen van het apparaat af.
De tikproef: bord 1 heeft D : W = 2, bord 2 = 12, bord 3 = 6 en bord 4 = 36. Ik vergelijk dit met de klas: de volgorde klopt ongeveer.
Nog niet in deze stap: de varianten van de formule en het meten van b.
-->

---
clicks: 1
---

# Welke knop raak je sneller, X of Y?

X is 20 mm ver en 10 mm breed. Y is 200 mm ver en 40 mm breed.

<Keuze :opties="['X is sneller te raken', 'Y is sneller te raken', 'Even snel', 'Hangt af van je muis']" :goed="0" />

<!--
CONTROLE 2 (0:17 tot 0:18, doel 1). Wisbordjes omhoog, en dan pas klik ik.
Goed: A. X heeft D : W = 2, Y heeft D : W = 5. Vwo: ID 1,58 tegenover 2,58.
Wie B kiest, kijkt alleen naar breedte: een grote knop is niet altijd sneller als hij ver weg staat.
Wie C of D kiest, ziet geen verband tussen D : W en tijd. Dan ga ik terug naar de schuifjes en zet ik D en W op deze waarden.
Heeft minder dan 80% het goed, dan doe ik nog één paar op het bord (80 mm ver en 20 mm breed tegenover 100 mm ver en 50 mm breed: D : W is 4 en 2, de verre knop wint).
-->

---

# Wat doet de rand van het scherm?

<Fitts met-rand />

<!--
UITLEG stap 2 (0:18 tot 0:20). Ik bedien deze slide in het venster dat de klas ziet. Eén nieuw idee: aan de rand stopt de cursor.
Ik zet W op 10 mm en D op 120 mm en zeg: "Heel moeilijk." Dan zet ik "Doel aan de rand" aan: de cursor stopt aan de rand, dus je kunt niet te ver schieten. Het doel is in de bewegingsrichting als het ware heel breed.
Voorbeelden: de menubalk bovenaan, de Start-knop in de hoek, een knop bovenin die tegen de rand zit. (Ik vraag leerlingen om eigen voorbeelden.)
Dit werkt alleen als het doel echt tegen de rand zit, zonder lege strook. Een knop met 4 pixels ruimte erboven wint niets.
Nog niet in deze stap: hoe schermranden op een telefoon (touch) werken; daar is het anders.
-->

---
clicks: 1
---

# Waarom is een knop in de hoek makkelijk te raken?

<Keuze :opties="['Hij is altijd groter', 'De cursor stopt aan de rand, je kunt niet te ver schieten', 'Hoeken zijn gevaarlijk', 'De wet van Fitts geldt niet in een hoek']" :goed="1" />

<!--
CONTROLE 3 (0:20 tot 0:21, doel 2). Wisbordjes omhoog, en dan pas klik ik.
Goed: B. Wie A kiest, denkt dat de knop zelf groter is. Hij is even groot, maar je kunt in de bewegingsrichting niet voorbij het doel schieten.
Wie C of D kiest, mist het idee: de rand werkt als een eindeloos doel. Terug naar de schuif met "Doel aan de rand".
Heeft minder dan 80% het goed, dan doe ik nog één voorbeeld op het bord: een menubalk bovenaan op een computer.
-->

---
clicks: 6
---

# Hoeveel tijd kost kiezen uit meer opties?

<Hick />

<!--
UITLEG stap 3 (0:21 tot 0:24). Ik bedien de slide met klikken. Eerst voorspellen: "Bij twee opties is de balk zo hoog. Hoe hoog wordt hij bij vier?" Handen: dubbel, evenveel erbij, gelijk.
De klas let op de hoogte van elke nieuwe balk ten opzichte van de vorige; een leerling (naamstokje) verklaart waarom 2 naar 4 en 32 naar 64 evenveel verschillen.
Klik 1: twee opties, 0,35 s. Klik 2: vier opties, 0,50 s: dat is 0,15 erbij, niet het dubbele. Klik 3: acht, 0,65. Klik 4: zestien, 0,80. Klik 5: tweeëndertig, 0,95. Klik 6: vierenzestig, 1,10.
Elke verdubbeling kost 0,15 s erbij. Dat past bij de formule a + b maal log2 van n, met a = 0,2 s en b = 0,15 s: voorbeeldwaarden, geen meting.
Verbinding met B1.3: bij binair zoeken kostte elke verdubbeling van de lijst één vergelijking erbij. Log2(n) is het aantal ja-nee-vragen om uit n opties te kiezen.
Let op: de wet geldt voor opties die je kent en die even waarschijnlijk zijn. Een lange onbekende lijst moet je afzoeken; dat kost meer.
-->

---
layout: statement
build: words
---

# Elke verdubbeling kost evenveel erbij: <Marker>de wet van Hick</Marker>

<!--
UITLEG stap 3 (0:24 tot 0:25). De naam: de wet van Hick, ook Hick-Hyman (Hick, 1952; Hyman, 1953). Het is een cognitief model: kiezen kost tijd, en die tijd groeit langzaam.
Vwo: Hick gebruikte log2(n + 1); Hyman log2(n). Voor grote n geven ze bijna dezelfde uitkomst.
-->

---
clicks: 1
---

# Twee keer zoveel opties. Wat gebeurt er met de keuzetijd?

<Keuze :opties="['Hij verdubbelt', 'Hij blijft gelijk', 'Hij halveert', 'Er komt een vast stukje bij']" :goed="3" />

<!--
CONTROLE 4 (0:25 tot 0:26, doel 3). Wisbordjes omhoog, en dan pas klik ik.
Goed: D. Wie A kiest, denkt lineair: twee keer zoveel opties, twee keer zoveel tijd. Terug naar de balken: 2 naar 4 en 32 naar 64 verschillen evenveel.
Wie B kiest, ziet het kleine verschil niet: meer opties kost wel tijd.
Wie C kiest, heeft het omgedraaid.
Heeft minder dan 80% het goed, dan doe ik nog één voorbeeld op het bord, van 8 naar 16 opties. Anders pas ik het kort concreet toe: "Een menu gaat van 8 naar 16 opties. Hoeveel tijd komt er ongeveer bij?" (0,15 s.)
-->

---
clicks: 5
---

# Twee ontwerpen voor "Opslaan"

<Beslis />

<!--
VOORDOEN, hardop denken (0:26 tot 0:31). Eén klik per denkstap. Ontwerp A: de knop is 60 mm van de cursor en 40 mm breed. Ontwerp B: 150 mm en 15 mm.
Vóór klik 1: "Welke knop raakt de muis het snelst? Handen op." De klas let op D en W van beide knoppen. Na klik 5 verklaart een leerling (naamstokje) waarom B zoveel trager is. Dan klik 1.
Klik 1: "Ik zie twee doelen. Ik schrijf de afstand D en de breedte W op: A is 60 en 40, B is 150 en 15."
Klik 2: "D gedeeld door W. A is 1,5. B is 10. B is dus veel moeilijker."
Klik 3: "Voor de moeilijkheid tel ik er 1 bij op en neem de log2: A is log2(2,5), dat is 1,32. B is log2(11), dat is 3,46."
Klik 4: "De voorbeeldtijd is 0,1 plus 0,12 maal de moeilijkheid. A is 0,26 seconde, B is 0,52."
Klik 5: "B kost twee keer zoveel tijd. Bij elke klik, voor elke gebruiker."
Havo: ik stop bij klik 2 en zeg: een groter D : W geeft een langere tijd. Vwo rekent mee.
Let op: bij een knop als "Verwijderen" wil je soms juist traag: dat is regel 5 (foutpreventie) van F1.2. Fitts zegt hoe lang het kost, niet wat goed is.
-->

---
clicks: 1
---

# Welke "Opslaan" is sneller? Schrijf op waarom.

Ontwerp 1: 10 mm breed, 120 mm van de muis. Ontwerp 2: 25 mm breed, 50 mm van de muis.

<v-click>

Ontwerp 2 is sneller. D : W is daar 2, bij ontwerp 1 is het 12.

</v-click>

<!--
BEGELEIDE INOEFENING en CONTROLE 5 (0:31 tot 0:35, doelen 1 en 2). Wij doen: op het wisbordje schrijven leerlingen "1" of "2" en één zin met D : W. Loopt een tweetal vast, dan help ik met een vraag ("Wat is hier D en wat is W?"). Op mijn teken tegelijk omhoog.
Antwoord: 2 (D : W = 50 : 25 = 2 en 120 : 10 = 12). Vwo: ID = log2(3) = 1,58 tegenover log2(13) = 3,70.
Wie "1" schrijft, kijkt naar de naam of de volgorde en niet naar D : W. Schrijft iemand "2" zonder reden, dan vraag ik om de verhouding.
Daarna: "Hoe verbeter je Ontwerp 1?" Ik vraag een leerling: de knop breder maken, dichterbij zetten of allebei. Ik loop langs twee bordjes.
Heeft minder dan 80% het goed, dan doe ik nog één paar op het bord en gaan we daarna verder.
-->

---

# Werk nu zelf verder op het werkblad

- Havo maakt nu opdracht 2, 3 en 4.
- Vwo maakt nu opdracht 2, 4 en 5.
- Werk eerst twee minuten alleen.
- Vast? Lees een hint, vraag je buur.

Thuis havo: wat niet af is. Thuis vwo: 3 en wat niet af is. Klaar? Opdracht 6.

<Timer :minuten="11" />

<!--
ZELFSTANDIG WERKEN (0:35 tot 0:46). Begin pas als controle 2 tot en met 5 goed gingen.
Ik noem de route en zet de timer aan. De eerste twee minuten werkt iedereen alleen. Vast? Eerst een hint onderaan het werkblad, dan de buur, dan ik.
Havo: opdracht 2, 3 en 4. Vwo: opdracht 2 met ID, 4 en 5.
Ik loop eerst langs wie bij de wisbordjes twijfelde. Wie bij controle 2 tot en met 5 fout had, werkt eerst met mij aan opdracht 2a. Daarna vraag ik "Wat is je volgende stap?" of "Hoe controleer je dat?". Rekenmachine bij de hand. Huiswerk: wat niet af is, en voor vwo opdracht 3. Opdracht 6 is extra.
-->

---

# Wat neem je mee uit deze les?

1. Wat zegt de wet van Fitts?
2. Een knop zit 4 pixels onder de bovenrand. Raak je hem met de muis net zo makkelijk als een knop tegen de rand? Waarom?
3. Kiezen uit 4 opties duurt 0,6 s, uit 8 opties 0,8 s. Hoe lang duurt kiezen uit 16?
4. Wat snap je nog niet helemaal?

Schrijf op een briefje met je naam.

<!--
EXIT-TICKET (0:46 tot 0:50). Op een briefje, naam erop, inleveren bij de deur.
Antwoorden: 1 (doel 1): hoe verder en kleiner een doel is, hoe langer het duurt om het te raken (het gaat om D gedeeld door W). 2 (doel 2): nee, de cursor stopt pas aan de rand, dus je kunt nog te ver schieten. 3 (doel 3): 1,0 s. Wie 1,6 s schrijft, verdubbelt.
Na de les noteer ik per antwoord het percentage goed en fout. Is minder dan 80% goed bij vraag 3, dan begin ik de volgende les met één extra voorbeeld van Hick op het bord.
-->

---
layout: end
---

# Ver en klein kost tijd, en veel opties ook

Volgende les: ontwerpen voor iedereen

<!--
AFSLUITING (0:49). Drie modellen van de gebruiker: oog, geheugen en aandacht, en nu hand en keuze.
Volgende les: O1.4, ontwerpen voor iedereen: wat als de gebruiker niet de gemiddelde gebruiker is?
-->

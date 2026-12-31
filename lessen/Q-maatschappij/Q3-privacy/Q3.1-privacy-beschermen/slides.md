---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "Q3.1 Privacy beschermen met techniek, wet en gedrag"
info: Informatica havo/vwo, keuzethema Q Maatschappij, subdomein Q3 Privacy.
layout: cover
---

# Privacy beschermen met techniek, wet en gedrag

Wie beschermt jouw gegevens?

<!--
Les Q3.1. Vorige les in het thema: Q2.2 (wat mag niet, wie betaalt; vwo had daarna Q2.3, dat eindigde met "hoe bescherm je jezelf?"). Deze les is het antwoord. Volgende les: Q3.2 (onderzoeken of een privacymaatregel werkt). Voorkennis komt uit F3.1 (herleidbaar), F3.2 (AVG en AP) en F3.3 (afwegen).
Klaarleggen: wisbordjes en stiften, werkblad Q3.1 (één per leerling), exit-tickets. Geen computer nodig.
-->

---
clicks: 1
---

# Waarom vind je iemand in een lijst zonder namen?

Dit ken je van herleidbare gegevens.

<Keuze :opties="['De gegevens samen passen bij één persoon', 'De computer raadt de namen', 'Er staat altijd een verborgen naam', 'Dat kan niet: zonder naam is het anoniem']" :goed="0" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit F3.1 (herleidbaar zonder naam). Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed is A. Wie B of C kiest, denkt dat er toch ergens een naam zit: het gaat juist om gegevens die samen bij één persoon passen. Wie D kiest, denkt dat zonder naam hetzelfde is als anoniem: dat is de meest gemaakte fout uit F3.1.
Mondelinge ophaalvraag uit E2.1 (andere unit): "Een lek van een ledenlijst raakt welke van de drie eigenschappen: vertrouwelijkheid, integriteit of beschikbaarheid?" Goed: vertrouwelijkheid. Ik wacht minstens drie seconden, kies een leerling met een naamstokje en laat een tweede leerling het in eigen woorden herhalen. Weet iemand het niet, dan geef ik het antwoord.
Brug: "Vorige les ging het om wat niet mag en wie betaalt. Vandaag: als dat zo is, wat kun je er dan aan doen? En werkt dat?"
-->

---
layout: default
---

# Twee lessen over gegevens beschermen

- Vandaag: wat doe je tegen een lek?
- Vandaag: wat lost dat niet op?
- Volgende les: werkt het ook echt?

<!--
OVERZICHT van de unit (0:03). Dit duurt ongeveer een halve minuut. Ik lees de drie punten voor en zeg: "Vandaag kijken we wat je kunt doen tegen een lek en wat dat niet oplost. Volgende les onderzoeken we of zo'n maatregel echt werkt."
-->

---
layout: statement
---

# Zwemclub De Brasem lekt een lijst zonder namen

Hoeveel gegevens over Noor heb je nodig voor haar rij? Schrijf 1 tot 4.

<!--
ONTDEKKEN (0:03 tot 0:04). De lijst heeft twaalf leden, zonder naam, met geboortejaar, postcode, geslacht en een bijzonderheid.
Voorspelling: iedereen schrijft een getal van 1 tot 4 op het wisbordje. Op mijn teken gaan de bordjes omhoog en ik tel de getallen op het bord. Ik klik nog niet en zeg nog niets over de uitkomst.
-->

---
clicks: 3
---

# Vind Noor in de lijst

<Ledenlijst modus="zoek" />

<!--
ONTDEKKEN (0:04 tot 0:08). Bedien deze slide in het venster dat de klas ziet. Eerst praat ik, dan klik ik. De klas let op hoeveel rijen er na elk gegeven overblijven. Een leerling verklaart welk gegeven de meeste rijen wegnam.
Klik 1: "Noor is geboren in 2011." Vier rijen blijven over. Ik vraag: "Is dit genoeg om haar te vinden?"
Klik 2: "Noor woont in postcode 7412." Twee rijen. "Nog niet."
Klik 3: "Noor is een meisje." Eén rij. Blauwe rij: astma. "Wie had dit over Noor verteld? Staat haar naam erin?" Het zijn drie gegevens, geen van drie is geheim.
Terug naar de voorspelling: hoeveel leerlingen zaten goed? Ik vraag: "Welk gegeven hielp het meest? Welk het minst?" (het geboortejaar haalt de meeste rijen weg, geslacht de laatste.)
Achtergrond voor mezelf: in de VS bleek 87% van de mensen uniek te zijn op postcode, geslacht en geboortedatum (Sweeney, 2000). Later onderzoek vond een lager percentage, rond 63%. Bron: Sweeney (2000), Simple Demographics Often Identify People Uniquely, CMU Data Privacy Working Paper 3; Golle (2006), WPES '06. Ik zeg het pas na de les als iemand ernaar vraagt.
-->

---
clicks: 4
---

# Wie kan hier iets aan doen?

Schrijf met je buur twee ideeën op.

<div class="wk">
<div v-click="1" class="wk-kol"><b>De club</b><span>past de lijst aan voordat hij uitlekt</span></div>
<div v-click="2" class="wk-kol"><b>Een regel</b><span>verplicht de club om zuinig en veilig met gegevens om te gaan</span></div>
<div v-click="3" class="wk-kol"><b>De leden</b><span>geven minder door en spreken iets af</span></div>
</div>
<div v-click="4" class="wk-naam">Techniek, wet en gedrag: drie soorten maatregelen.</div>

<style>
.wk { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-top: 12px; }
.wk-kol { background: var(--c-track); border-radius: var(--r-sm); padding: 18px 20px; display: flex; flex-direction: column; gap: 10px; min-height: 170px; }
.wk-kol b { font-size: 34px; color: var(--c-forest); }
.wk-kol span { font-size: 24px; line-height: 1.25; }
.wk-naam { margin-top: 26px; font-size: 30px; font-weight: 900; color: var(--c-forest); }
</style>

<!--
ONTDEKKEN (0:08 tot 0:11). Eerst 1 minuut in tweetallen: "Wat had de club kunnen doen, zodat je Noor niet vindt? Schrijf twee ideeën." Ik loop rond en kies drie ideeën, één van elke soort als ze er zijn.
Dan klik ik en sorteer ik de ideeën van de klas bij de kolommen. Ik vraag steeds: "Wie moet hier iets doen?"
Klik 1: "De club past de lijst aan": gegevens weglaten of grover maken. Klik 2: "Een regel verplicht de club": niet meer vragen dan nodig, goed beveiligen, een lek melden. Klik 3: "De leden zelf": minder invullen, een afspraak in de club dat een lijst niet in de groepsapp mag.
Klik 4: nu pas de naam: techniek, wet en gedrag. Ik zeg: "Dezelfde dreiging, drie manieren om er iets aan te doen. En ze werken niet allemaal even goed."
Ik zeg tot klik 4 niets over de woorden technisch, juridisch of sociaal.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Zeggen of iets techniek, wet of gedrag is
- Tellen hoe klein de kleinste groep is
- Zeggen wat een maatregel openlaat

</Stagger>

<!--
DOELEN (0:11 tot 0:12). Eén klik per doel. Ze komen na de ontdekking, anders verklap ik de drie soorten.
Doel 1: indelen (controle 1 en exit-ticket vraag 1); je laat het zien door de soort te kiezen en te zeggen wie of wat hem uitvoert. Doel 2: de kleinste groep tellen (controle 2 en 3, opdracht 2, exit-ticket vraag 2); je laat het zien door k te tellen en te zeggen wat grover maken kost. Doel 3: het gat benoemen (controle 4 en 5, exit-ticket vraag 3); je laat het zien door op te schrijven wat de maatregel tegenhoudt en wat hij openlaat.
Waarom dit ertoe doet: bijna elke organisatie zegt dat jouw gegevens "beschermd" zijn. Wie weet welke soort bescherming het is en wat hij niet doet, kan beter oordelen. Bouw je later zelf iets, dan kies je zo je maatregelen.
-->

---
clicks: 3
---

# Wie of wat voert de maatregel uit?

<div class="so">
<div class="so-kop"><span>Soort</span><span>Wie voert het uit</span><span>Voorbeeld</span></div>
<div v-click="1" class="so-rij"><b>Technisch</b><span>het systeem zelf</span><span>de lijst grover maken</span></div>
<div v-click="2" class="so-rij"><b>Juridisch</b><span>de organisatie, door een regel</span><span>een lek melden binnen 72 uur</span></div>
<div v-click="3" class="so-rij"><b>Sociaal</b><span>mensen, door gedrag of afspraak</span><span>minder delen, een clubafspraak</span></div>
</div>

<style>
.so { display: flex; flex-direction: column; gap: 12px; margin-top: 8px; }
.so-kop, .so-rij { display: grid; grid-template-columns: 220px 1fr 1fr; gap: 18px; align-items: center; }
.so-kop { font-size: 18px; font-weight: 900; color: var(--c-moss); }
.so-rij { background: var(--c-track); border-radius: var(--r-sm); padding: 16px 20px; font-size: 24px; line-height: 1.2; }
.so-rij b { font-size: 28px; color: var(--c-forest); }
</style>

<!--
UITLEG stap 1 (0:12 tot 0:14). Eén nieuw idee: je herkent de soort aan wie of wat het uitvoert. Vraag: "Stel, het systeem maakt de lijst zelf grover. Wie voert de maatregel dan uit?"
Klik 1: technisch. De maatregel zit in het systeem; niemand hoeft er iets voor te onthouden. Klik 2: juridisch. Een regel verplicht een organisatie, met toezicht en een boete. Uit de AVG: de club moet een datalek in de regel binnen 72 uur na ontdekking melden bij de Autoriteit Persoonsgegevens (artikel 33). Dit is nieuw voor wie alleen F3 had; wie Q2.2 had, kent het uit opdracht 2c. Uitzondering: geen melding als het lek waarschijnlijk geen risico geeft. Bron: Verordening (EU) 2016/679 (AVG), art. 33 lid 1; Autoriteit Persoonsgegevens. Over de boete zeg ik hier alleen het woord; ik noem bedragen alleen als een leerling ernaar vraagt (zie klik 2 van slide 14). Klik 3: sociaal. Het hangt af van wat mensen kiezen of afspreken.
Wat er niet bij komt: de volledige lijst van wetten, en maatregelen die twee soorten mengen (een afspraak die door techniek wordt afgedwongen: zeg "dat is een mengvorm" en ga door).
Let op de term: in de eindterm staat "technische, juridische en sociale maatregelen"; ik gebruik die woorden naast "techniek, wet en gedrag".
-->

---
clicks: 1
---

# Een club bewaart te veel en krijgt een boete. Welke soort?

<Keuze :opties="['Technisch', 'Juridisch', 'Sociaal', 'Geen van de drie']" :goed="1" />

<!--
CONTROLE 1 (0:14 tot 0:16), doel 1. Alle bordjes gaan tegelijk omhoog.
Goed is B: een regel verplicht de organisatie, met een boete. Wie A kiest, denkt dat alles met computers techniek is: hier is het een regel. Wie C kiest, denkt aan "mensen doen het": de club móét, dat is geen keuze. Wie D kiest, mist de vraag "wie voert het uit".
Mondeling erachteraan: "De ledenlijst lekt via de groepsapp. Is dat een maatregel? Ja of nee?" Goed: nee, het lek is het probleem en een maatregel maakt het moeilijker. Wie ja zegt, ziet het probleem als een oplossing.
Heeft minder dan 80% het goed, dan doe ik slide 8 opnieuw: bij elke rij vraag ik "Wie voert het uit?" en ik geef een nieuw voorbeeld: "De app versleutelt je bericht" (technisch).
-->

---
clicks: 3
---

# Maak de lijst grover, dus minder precies

<Ledenlijst modus="grover" />

<!--
VOORDOEN (0:16 tot 0:23). Bedien deze slide in het venster dat de klas ziet. Ik denk hardop en zeg bij elke klik dezelfde drie zinnen: "Ik maak ... grover." "Hoeveel leden staan er nog alleen?" "Wat kan de club niet meer vragen?"
Nieuw idee: de kleinste groep, k. Ik laat de klas naar de kolom Groep kijken: hoeveel rijen zijn precies hetzelfde? De kleinste groep heet k. k = 1 betekent: iemand staat er helemaal alleen in.
De klas let op de kolom Groep. Na klik 3 verklaart een leerling waarom k steeds groter wordt.
Voordat ik klik 1 doe, schrijft de klas op het wisbordje: "Hoeveel leden hebben straks nog een eigen rij?" (goed: 4). Voor klik 2 en 3 schrijft de klas k op (goed: 2, daarna 3).
Klik 1: "Ik maak de postcode grover: 7411 en 7412 worden 741 met een ster. Hoeveel leden staan er nog alleen? Vier blauwe rijen. k is nog 1. Wat kan de club niet meer vragen? Hoeveel leden in 7411 wonen."
Klik 2: "Nu het geboortejaar: 2010 en 2011 worden één groep, 2012 en 2013 ook. Geen blauwe rijen meer, de kleinste groep is 2. Wie mijn rij zoekt, vindt twee rijen die passen en weet niet welke van de twee ik ben. Wat kan de club niet meer? Hoeveel leden in 2013 zijn geboren."
Klik 3: "Nog één stap: het geslacht weg. Groepen van 3, 4 en 5. k is 3. Veiliger, maar de club weet niet meer hoeveel meisjes er zijn. Elke stap maakt mij veiliger en de lijst minder bruikbaar. Dat is de ruil." Dit is dezelfde afweging als in F3.3: wat win je, en wat kost het?
Vakterm voor mezelf: dit heet k-anonimiteit (Sweeney, 2002). Het woord "generaliseren" noem ik alleen bij vwo.
-->

---
clicks: 1
---

# Wat is k in dit stukje van de lijst?

<div class="kl">
<table class="kl-t"><tbody>
<tr><td>2010 of 2011</td><td>741*</td><td>meisje</td></tr>
<tr><td>2010 of 2011</td><td>741*</td><td>meisje</td></tr>
<tr><td>2010 of 2011</td><td>741*</td><td>jongen</td></tr>
<tr><td>2010 of 2011</td><td>741*</td><td>jongen</td></tr>
<tr><td>2010 of 2011</td><td>741*</td><td>jongen</td></tr>
<tr><td>2012 of 2013</td><td>742*</td><td>meisje</td></tr>
</tbody></table>
<Keuze :opties="['1', '2', '3', '5']" :goed="0" />
</div>

<style>
.kl { display: grid; grid-template-columns: 1fr 400px; gap: 40px; align-items: start; }
.kl-t { border-collapse: collapse; font-size: 22px; margin-top: 0 !important; }
.kl-t td { padding: 6px 22px 6px 0 !important; border-bottom: 1px solid var(--c-sage); }
</style>

<!--
CONTROLE 2 (0:23 tot 0:25), doel 2. Alle bordjes gaan tegelijk omhoog.
Goed is A (1): de laatste rij (2012 of 2013, 742*, meisje) staat er alleen. De kleinste groep telt, niet de grootste of het gemiddelde.
Wie B kiest, telt de kleinste groep van de grote rijen (2) of kijkt naar de eerste twee rijen. Wie C kiest, telt de middelste groep (jongens). Wie D kiest, telt de grootste groep.
Bij elk fout antwoord zeg ik: "Zoek de rij die er het meest alleen staat."
Heeft minder dan 80% het goed, dan tellen we samen op het bord de groepen: 2, 3, 1. De kleinste is k.
Daarna vraag ik: "Wat betekent k = 1?" (iemand is te vinden) en "k = 3?" (er passen minstens drie leden bij je gegevens; ik weet niet welke).
-->

---
clicks: 1
---

# Wat kost het om de lijst grover te maken?

<Keuze :opties="['Niets, de lijst blijft even goed', 'De lijst wordt langer', 'Je kunt minder vragen beantwoorden', 'De namen komen terug']" :goed="2" />

<!--
CONTROLE 3 (0:25 tot 0:27), doel 2. Alle bordjes gaan tegelijk omhoog.
Goed is C. Wie A kiest, ziet de ruil niet: grover maken kost altijd detail. Wie B of D kiest, haalt iets erbij dat niet gebeurt.
Valt het tegen, dan ga ik naar slide 10, het paneel rechts: de doorgestreepte vragen bij klik 1, 2 en 3.
Ik verbind het: "Maak ik de lijst zo grof dat iedereen in één groep zit, dan is k heel groot. En wat kan de club dan nog?" (alleen nog totalen, zoals hoeveel leden diabetes hebben; niets meer per postcode, geboortejaar of geslacht). Eerst een goede k, dan zo weinig mogelijk weggooien.
-->

---
clicks: 1
---

# k is 3. Is nu iedereen veilig?

<Ledenlijst modus="homogeen" />

<!--
UITLEG stap 3, deel 1 (0:27 tot 0:29). Eén nieuw idee: een maatregel houdt iets tegen, en laat iets anders open. Dit is het gat van de techniek.
Voordat ik klik, vraag ik: "Hier is k = 3. Is iedereen veilig?" Ik neem eerst twee antwoorden aan.
Klik 1: de drie blauwe rijen: iedereen in die groep heeft diabetes. Wie weet dat Yara in 742* woont en in 2010 is geboren, weet dat ze diabetes heeft, ook al is haar rij niet te vinden. k telt hoeveel rijen er passen, niet hoeveel verschillende bijzonderheden. Havo: ik laat het hierbij. Vwo: dit is het verschil tussen "rij niet te vinden" en "niets te leren" (opdracht 4).
-->

---
clicks: 3
---

# Elke maatregel laat iets open: het gat

<div class="ga">
<div class="ga-kop"><span>Soort</span><span>Houdt tegen</span><span>Het gat</span></div>
<div v-click="1" class="ga-rij"><b>Techniek</b><span>iemand vindt jouw rij</span><span>een hele groep heeft dezelfde bijzonderheid</span></div>
<div v-click="2" class="ga-rij"><b>Wet</b><span>meer bewaren dan nodig</span><span>werkt alleen als de club zich eraan houdt en iemand controleert</span></div>
<div v-click="3" class="ga-rij"><b>Gedrag</b><span>jij deelt minder</span><span>beschermt alleen wie meedoet</span></div>
</div>

<style>
.ga { display: flex; flex-direction: column; gap: 12px; margin-top: 8px; }
.ga-kop, .ga-rij { display: grid; grid-template-columns: 170px 1fr 1fr; gap: 18px; align-items: center; }
.ga-kop { font-size: 18px; font-weight: 900; color: var(--c-moss); }
.ga-rij { background: var(--c-track); border-radius: var(--r-sm); padding: 16px 20px; font-size: 23px; line-height: 1.2; }
.ga-rij b { font-size: 28px; color: var(--c-forest); }
.ga-rij span:last-child { font-weight: 700; color: var(--c-forest); }
</style>

<!--
UITLEG stap 3, deel 2 (0:29 tot 0:31). Eén nieuw idee: bij elke maatregel vraag je twee dingen: wat houdt hij tegen, en wat laat hij open (het gat).
Klik 1: techniek, zie de vorige slide. Klik 2: wet. De AVG zegt dat een club niet meer mag bewaren dan nodig (artikel 5), en goed moet beveiligen (artikel 32). De regel verandert de lijst zelf niet. Hij werkt als de club zich eraan houdt en iemand controleert: de Autoriteit Persoonsgegevens kan boetes opleggen (artikel 83; voor de zwaarste overtredingen tot 20 miljoen euro of 4% van de wereldwijde jaaromzet, voor overtredingen van bijvoorbeeld artikel 32 en 33 tot 10 miljoen euro of 2%). Bron: Verordening (EU) 2016/679 (AVG), art. 5, 32, 33 en 83. Ik noem de bedragen alleen als een leerling ernaar vraagt.
Klik 3: gedrag. Als jij minder deelt, ben jij veiliger. Maar anderen over jou kunnen nog steeds delen, en wat de rest van de club doet, bepaal je niet.
Ik zeg erbij: "Dit is geen reden om een maatregel weg te gooien. Het is de reden om er meer dan één te hebben." Dat is wat Q3.2 verder onderzoekt: werkt een maatregel, en hoe weet je dat?
-->

---
clicks: 1
---

# Regel: bewaar niets te lang. Wanneer helpt hij niet?

<Keuze :opties="['Als de regel moeilijk geschreven is', 'Als de lijst versleuteld is', 'Als een lid zijn gegevens wil zien', 'Als de club oude lijsten houdt en niemand controleert']" :goed="3" />

<!--
CONTROLE 4 (0:31 tot 0:33), doel 3. Alle bordjes gaan tegelijk omhoog.
Goed is D. Wie A kiest, verwart een gat met moeilijke taal. Wie B kiest, haalt techniek erbij, en versleutelen lost te lang bewaren niet op. Wie C kiest, verwart het gat met het recht op inzage.
Heeft minder dan 80% het goed, dan doe ik slide 14 klik 2 opnieuw en vraag ik: "Wat gebeurt er als de club zich er niet aan houdt?"
Daarna begint de begeleide inoefening: controle 4 is de brug.
-->

---
clicks: 2
---

# Samen: de fietsapp Trapper

Trapper bewaart je fietsritten. Opdracht 1: a samen, b met je buur, c alleen.

<v-click at="1">

Trapper wist ritten na 30 dagen vanzelf. Wat is het gat?

<Keuze :opties="['Binnen 30 dagen kan een rit nog lekken', 'Oude ritten blijven jaren liggen', 'Het werkt alleen als iedereen meedoet', 'Niemand mag meer fietsen']" :goed="0" :at="2" />

</v-click>

<!--
BEGELEIDE INOEFENING en CONTROLE 5 (0:33 tot 0:39), doel 3. Ik doe, wij doen, jij doet met de maatregelen van Trapper (werkblad opdracht 1).
Ik doe 1a voor tot en met "Houdt tegen": "Welke soort? Wie voert het uit? Wat houdt het tegen?" Maatregel 1: automatisch wissen na 30 dagen. Soort: technisch (het systeem wist). Houdt tegen: dat een oude rit nog jaren ergens ligt. Het gat zeg ik niet: dat is controle 5.
Controle 5 komt meteen daarna. Klik 1: de vraag met de keuzes. Klik 2: het antwoord, pas als alle bordjes omhoog zijn geweest.
Goed is A. Wie B kiest, noemt wat de maatregel juist tegenhoudt. Wie C kiest, denkt aan een afspraak: hier wist het systeem zelf. Wie D kiest, leest de maatregel verkeerd.
Heeft minder dan 80% het goed, dan vraag ik: "Wat kan er in die 30 dagen nog gebeuren?" en wordt het zelfstandig werken korter.
Wij doen 1b in tweetallen en bespreken het klassikaal na: "Een regel verplicht Trapper een lek binnen 72 uur te melden." Soort: juridisch. Gat: melden voorkomt het lek niet, en het werkt alleen als Trapper het lek merkt en zich aan de regel houdt.
Jij doet 1c alleen: "De leden van de fietsclub spreken af geen routes naar iemands huis te delen." Soort: sociaal. Gat: werkt alleen als iedereen zich eraan houdt.
-->

---

# Werk nu zelf verder op het werkblad

- Havo: maak opdracht 2 en 3.
- Vwo: maak opdracht 2a en 4.
- Werk eerst twee minuten zonder hulp.
- Vast? Lees een hint, vraag je buur.

Klaar? Havo: 2d en 4. Vwo: opdracht 3. Thuis havo: rest, 2d en 5. Thuis vwo: 3 en 5.

<Timer :minuten="7" />

<!--
ZELFSTANDIG WERKEN (0:39 tot 0:46). Ik begin pas als controle 2 en 5 goed gingen. Anders doe ik eerst opdracht 1c klassikaal en werken ze korter zelfstandig.
Havo: opdracht 2 (de kleinste groep in een tabel van acht, 5 minuten) en een begin met opdracht 3 (2 minuten; de rest thuis). Vwo: opdracht 2a (1 minuut) en 4 (4 minuten). Wie klaar is, begint aan 3; vwo maakt die anders thuis. Opdracht 5 is huiswerk voor iedereen, ongeveer 10 minuten. Opdracht 6 is extra.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst een hint onderaan het blad, dan de buur, dan ik), het werk (ik kijk mee; opdracht 5 is huiswerk) en klaar (havo 2d en 4, vwo 3).
Ik loop eerst langs wie bij controle 2 of 4 twijfelde en vraag "Wat is je volgende stap?" of "Hoe controleer je dat?". Ze hebben alleen een werkblad en een pen nodig.
-->

---

# Wat neem je mee uit deze les?

1. De club spreekt af: geen lijst in de groepsapp. Welke soort?
2. Wat betekent k = 3? En wat kost het?
3. Noem een maatregel en zijn gat.
4. Wat snap je nog niet?

<!--
EXIT-TICKET (0:46 tot 0:50). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur.
Vraag 1 (doel 1): sociaal; de leden doen het, door een afspraak. Vraag 2 (doel 2): "Er passen minstens drie leden bij jouw gegevens, ik weet niet welke." Kosten: de club kan minder vragen beantwoorden. Vraag 3 (doel 3): elke maatregel met een gat dat klopt, bijvoorbeeld: een regel werkt alleen met toezicht; grover maken laat een groep met dezelfde bijzonderheid open; minder delen beschermt alleen jezelf. Vraag 4: wat ze nog niet snappen.
Ik sorteer de briefjes na de les op vraag 2 en 3 en noteer per antwoord het percentage. Is minder dan 80% goed bij vraag 2 of 3, dan geef ik aan het begin van Q3.2 bij de ophaalvraag één extra tabel of maatregel.
-->

---
layout: end
---

# Werkt een maatregel ook echt?

Volgende les onderzoek je het zelf.

<!--
AFSLUITING. Vooruitblik op Q3.2: tot nu toe zeiden we dat een maatregel werkt. In Q3.2 onderzoeken jullie dat zelf: hoe stel je de vraag, wat meet je, waarmee vergelijk je, en wat bewijst de uitkomst?
-->

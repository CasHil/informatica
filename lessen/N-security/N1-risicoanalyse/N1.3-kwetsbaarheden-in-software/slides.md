---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "N1.3 Kwetsbare software: hoe een aanvaller binnenkomt"
info: Informatica havo/vwo, keuzethema N Security, subdomein N1 Risicoanalyse.
layout: cover
---

# Kwetsbare software

Hoe komt een aanvaller een programma binnen?

<!--
Les N1.3. Vorige les: N1.2 (vertrouwelijk, kloppend, beschikbaar). Volgende les: N1.4 (kwetsbare mensen, phishing en andere trucs).
Ik leg klaar: wisbordjes en stiften, werkblad N1.3 (één per leerling), exit-tickets.
Alle code in deze les is een klein programma voor op je eigen computer en bestaat niet echt. Er komt niets bij wat je op een echt systeem zou proberen.
-->

---
clicks: 1
---

# Je test met -3 broodjes. Wat voor testgeval is dat?

<Keuze :opties="['Een gewoon geval', 'Een randgeval', 'Een ongeldig geval']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:03). CONTROLE 1, uit D2.3. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: C. De eis is een aantal van 1 tot en met 10, dus -3 hoort er niet bij. Een randgeval zit op de grens (0, 1, 10, 11).
Wie B kiest, verwart "raar" met "grens". Ik vraag: "Is -3 een grens of ver daarbuiten?"
Heeft minder dan 80% het goed, dan zet ik de drie soorten op het bord, met een getal erbij (5, 10, -3).
Eerst een mondelinge traceervraag uit D1.16: bij cijfers = {"Sam": 7.5, "Noor": 8.1} vraag ik "Wat geeft cijfers["Noor"]?" (8.1). Ik wacht drie seconden, kies een leerling met een naamstokje en laat een tweede leerling in eigen woorden zeggen wat er tussen de haken staat. Wie het niet weet, is nog niet klaar voor de code van vandaag: ik loop cijfers["Sam"] dan op het bord na.
Overgang: "Bij testen zoek jij zelf de ongeldige invoer. Vandaag: wat als iemand anders hem zoekt?"
-->

---
class: code-compact
---

# Wat geeft bestel() voor elke invoer?

```python
PRIJS = 2.50

def bestel(aantal):
    return aantal * PRIJS

saldo = 10.0
saldo = saldo - bestel(2)
print(saldo)
```

Voorspel ook voor 0, -3, 1000 en "2". Doe alleen opdracht 0.

<!--
ONTDEKKEN (0:03 tot 0:07). Werkblad opdracht 0. De kantine-app uit N1.1: een broodje kost 2,50, de functie rekent het bedrag uit en het saldo gaat eraf.
Opdracht in tweetallen, 3 minuten, op papier: "Wat geeft bestel(...) voor 2, voor 0, voor -3, voor 1000 en voor het woord "2"? Wat gebeurt er dan met het saldo?"
Eerste vraag aan de klas: "Wat print dit programma?" (5.0.) Ik zeg niets over fouten. Ik loop rond en kijk wie bij -3 stilvalt.
Alles op eigen computer, in je eigen programma: er is geen echte kantine.
-->

---
clicks: 5
---

# Wat gebeurt er echt?

<Voorspel :breed="260" :rijen="[
  { code: 'bestel(2)', uit: '5.0', bij: 'zoals bedoeld' },
  { code: 'bestel(0)', uit: '0.0', bij: 'gratis, vreemd' },
  { code: 'bestel(-3)', uit: '-7.5', bij: 'het saldo gaat omhoog' },
  { code: 'bestel(1000)', uit: '2500.0', bij: 'past niet bij de eis' },
  { code: 'bestel(&quot;2&quot;)', uit: 'fout', bij: 'TypeError: het programma stopt' },
]" />

<!--
ONTDEKKEN (0:07 tot 0:10). Bij elke rij zegt iedereen eerst wat eruit komt, dan klik ik. De klas let op wat het saldo doet; bij -3 verklaart een leerling waarom het omhoog gaat.
De klik bij -3 is het moment: "saldo = saldo - bestel(-3)" is 10 - (-7,5) = 17,5. Het programma doet precies wat er staat. De maker had alleen niet bedacht dat iemand -3 zou intypen.
Bij het woord "2": TypeError: can't multiply sequence by non-int of type 'float'. Het programma stopt: dat raakt de beschikbaarheid (N1.2).
Ik vraag: "Wie heeft de fout gemaakt? De gebruiker, of de maker?" Ik laat ze praten en stuur bij: niet "een fout in de code", maar "iets wat de maker niet bedacht".
-->

---
layout: statement
build: words
---

# Het programma vertrouwt zijn invoer

Dat is een zwakke plek: een kwetsbaarheid in software.

<!--
ONTDEKKEN (0:10 tot 0:11). De ontdekking in één zin, net door een leerling gezegd. Nu de naam, in termen van N1.1: de kwetsbaarheid is dat de functie alles aanneemt. De bedreiging is wat een aanvaller ermee doet (saldo omhoog, het programma stoppen).
Ik zeg: "Invoer is alles wat van buiten komt: wat iemand typt, een bestand, een waarde in een formulier, een bericht van een andere computer. Van buiten is nooit te vertrouwen."
CONTROLE 1b, mondeling op het wisbordje: "Is de constante PRIJS in de code ook invoer? Ja of nee." Goed: nee, die komt niet van buiten. Wie ja zegt, denkt dat alles in de code invoer is.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Een invoer noemen die code breekt
- Een invoercontrole schrijven en testen
- Uitleggen wat injectie is

</Stagger>

<!--
DOELEN (0:11 tot 0:12). Deze komen na de ontdekking: de leerlingen hebben zelf gezien dat -3 het programma breekt.
Waarom dit ertoe doet: de meeste kwetsbaarheden in software zijn geen slimme trucs, maar plekken waar een maker niet nadacht over wat er kan binnenkomen. Wie dat leert zien, schrijft betere code en kan code van anderen beoordelen.
Per doel zeg ik het werkwoord en het criterium: noemen (bij de korting een invoer die breekt), schrijven (bij de korting de controle en in opdracht 4c de tests), uitleggen (injectie in één zin en kiezen voor updaten).
Dit sluit aan op N1.1 (kwetsbaarheid en bedreiging) en op D2.3 (ongeldige testgevallen).
-->

---
class: code-compact
---

# Controleer eerst, reken dan

```python
def bestel_veilig(aantal):
    if type(aantal) != int:
        return "ongeldig: geen heel getal"
    if aantal < 1 or aantal > 10:
        return "ongeldig: kies 1 tot en met 10"
    return aantal * PRIJS
```

<!--
UITLEG stap 1 (0:12 tot 0:14). Eén nieuw idee: een invoercontrole. Ik lees de code met de klas: eerst het type (D1.3: type()), dan het bereik (D2.3: de eis), pas daarna wordt er gerekend.
Ik zeg: "De controle volgt uit de eis. De eis was 1 tot en met 10 broodjes, dus alles daarbuiten wijst de functie af. Dat zijn de ongeldige testgevallen van D2.3, maar nu in de code zelf."
Typt iemand "drie", dan stopt het programma al bij int(input()), vóór onze controle. Hoe je dat voorkomt, is vwo-stof (D2.3).
De functie geeft hier een tekst terug. Wat een echt programma doet met een afgewezen invoer (een melding, opnieuw vragen), laat ik nu weg.
-->

---
clicks: 2
---

# Wat doet de controle met dezelfde invoer?

<Controleband :rijen="[
  { invoer: '2', zonder: '5.0', met: '5.0' },
  { invoer: '0', zonder: '0.0', schade: true, met: 'ongeldig' },
  { invoer: '-3', zonder: '-7.5', schade: true, met: 'ongeldig' },
  { invoer: '1000', zonder: '2500.0', schade: true, met: 'ongeldig' },
  { invoer: '2.5', zonder: '6.25', schade: true, met: 'ongeldig' },
]" />

<!--
UITLEG stap 1, vervolg (0:14 tot 0:16). Eerst laat ik de klas voorspellen: "Wat doet bestel_veilig met -3?" Dan klik ik: klik 1 (zonder controle, de schadelijke uitkomsten blauw) en klik 2 (met controle).
De klas let op de blauwe cellen; een leerling verklaart waarom 2.5 wordt afgewezen. Het enige geldige geval, 2, blijft 5.0. Dit is dezelfde tabel als op slide 4, nu met controle. Alle andere invoer wordt afgewezen. 2.5 broodjes is geen heel getal.
Ik wijs op de blauwe cellen: hier zat de kwetsbaarheid. Die zijn nu weg.
-->

---
clicks: 1
---

# Welke leeftijd wijst een goede controle af?

Eis: een leeftijd in hele jaren, van 0 tot en met 120.

<Keuze :opties="['15', '-4', '120', '0']" :goed="1" />

<!--
CONTROLE 2 (0:16 tot 0:17), doel 2. De bordjes gaan tegelijk omhoog, dan klik ik.
Goed: B (-4). De andere drie zijn geldig: 0 en 120 zijn de randen, 15 is gewoon.
Wie C of D kiest, ziet de rand als fout: terug naar D2.3, randgevallen horen erbij. Wie A kiest, leest "afwijzen" verkeerd.
CONTROLE 2b, doel 2, mondeling op het wisbordje: "Het programma rekent eerst en toont daarna een melding als het saldo negatief is. Is dat een invoercontrole? Ja of nee." Goed: nee, een invoercontrole komt vóór het rekenen. Wie ja zegt, denkt dat een melding achteraf ook een controle is: ik loop slide 8 nog eens na.
Heeft minder dan 80% het goed, dan schrijf ik de eis op het bord en zeggen we per getal "ja, geldig" of "nee".
-->

---
class: code-compact
---

# Wat print dit? Let op de naam.

Elke gebruiker krijgt een regel met een naam en een rol.

```python
def maak_profielregel(naam):
    return "naam=" + naam + ";rol=gast"

def is_beheerder(regel):
    return "rol=beheerder" in regel

regel = maak_profielregel("Sam")
print(regel)
print(is_beheerder(regel))
```

<!--
UITLEG stap 2 (0:17 tot 0:19). Eén nieuw idee, deel 1: een profielregel bestaat uit een naam en een rol, gescheiden door een puntkomma. De rol is gast, tenzij de tekst "rol=beheerder" in de regel staat.
Nieuw, maar klein: in werkt ook op tekst (en in het werkblad ook not in). "rol=beheerder" in regel is True als dat stuk ergens in de regel staat (zoals "Finn" in een dictionary in D1.16).
De klas voorspelt: Sam geeft naam=Sam;rol=gast en False. Dit is een mini-systeem; het bestaat niet echt.
-->

---
clicks: 3
---

# Voorspel: wat geeft is_beheerder voor deze naam?

<Voorspel :breed="400" :rijen="[
  { code: '&quot;Sam&quot;', uit: 'False', bij: 'een gewone gast' },
  { code: '&quot;Noor&quot;', uit: 'False', bij: 'een gewone gast' },
  { code: '&quot;Sam;rol=beheerder&quot;', uit: 'True', bij: 'de naam bevat een opdracht' },
]" />

<!--
UITLEG stap 2, vervolg (0:19 tot 0:21). Eerst laat ik de klas voorspellen, dan klik ik. De klas let op de puntkomma in de naam; een leerling verklaart hoe de naam een opdracht werd. De derde rij is het moment: de regel wordt naam=Sam;rol=beheerder;rol=gast, en "rol=beheerder" staat erin.
De gebruiker typde een naam en schreef er een opdracht in. Het programma kan niet zien wat naam is en wat opdracht is: alles is tekst.
Ik zeg: dit werkt zo in kleine vorm. In echte systemen gaat het om andere opmaaktalen (vragen aan een database, webpagina's), maar het idee is hetzelfde: gegevens en opdrachten door elkaar.
Ik laat niet zien hoe je dit in een echt systeem zou doen. Dat is geen doel van deze les.
-->

---
layout: statement
build: words
---

# Invoer mag nooit als <Marker>opdracht</Marker> worden gelezen

Dit heet injectie: gegevens die opdrachten worden.

<!--
UITLEG stap 2, vervolg (0:21 tot 0:22). De naam: injectie. Het is een van de bekendste soorten kwetsbaarheid, omdat het zo veel plekken raakt: waar een programma tekst van buiten in een opdracht stopt.
Ik zeg: "Wie databases kiest, ziet dit daar weer terug. Het idee is hier alleen de kern: houd gegevens en opdrachten uit elkaar."
Kort over verdediging: alleen toegestane tekens toelaten (de volgende vraag op het wisbordje), of de gegevens apart houden van de opdracht.
-->

---
clicks: 1
---

# Welke controle voorkomt injectie bij de naam?

De naam mag nooit opdrachten bevatten.

<Keuze :opties="['Alleen letters toestaan in de naam', 'Het scherm mooier maken', 'De naam langer maken', 'De naam in kleine letters zetten']" :goed="0" />

<!--
CONTROLE 3 (0:22 tot 0:23), doel 3. De bordjes gaan tegelijk omhoog, dan klik ik.
Goed: A. Als de naam alleen letters mag bevatten, kunnen er geen = en ; in. Een aanvaller kan er dan geen opdracht in verstoppen.
Wie B kiest, denkt aan het uiterlijk. Wie C kiest, vergeet dat de lengte niets aan de opdracht verandert. Wie D kiest, vergeet dat rol=beheerder in kleine letters gewoon in de naam blijft staan.
CONTROLE 3b, doel 3, mondeling op het wisbordje: "Is een naam met een typfout, zoals Saam, injectie? Ja of nee." Goed: nee, er wordt niets als opdracht gelezen. Wie ja zegt, noemt elke vreemde invoer injectie.
Heeft minder dan 80% het goed, dan bekijk ik nog één keer de derde rij van slide 11 en vraag ik "Welk teken heeft de opdracht mogelijk gemaakt?"
-->

---
class: code-compact
clicks: 1
---

# Welke bibliotheek moet een update?
Het programma vergelijkt jouw versie met de versies waarin een zwakke plek zit.

```python
gebruikt = {"plaatjes": "2.1", "betaalkoppeling": "1.4"}
bekend_zwak = {"betaalkoppeling": "1.4", "plaatjes": "1.9"}
namen = ["plaatjes", "betaalkoppeling"]

for naam in namen:
    if naam in bekend_zwak and gebruikt[naam] == bekend_zwak[naam]:
        print("Update nodig:", naam)
```

<div v-click class="les-bijschrift" style="font-size: 26px; color: var(--c-ink)">

Uitvoer: <b>Update nodig: betaalkoppeling</b>

</div>

<!--
UITLEG stap 3 (0:23 tot 0:26). Eén nieuw idee: de zwakke plek zit niet alleen in je eigen regels. Elke bibliotheek (D1.21) die je gebruikt is andermans code, en daar kan een bekende kwetsbaarheid in zitten. Zulke bekende zwakke plekken worden openbaar gemeld, met de versie waarin ze zitten en de versie waarin ze zijn opgelost.
Hier is het een mini-versie: twee dictionaries en een lijst met namen (de lus loopt over de lijst, niet over een dictionary: dat is nog geen havo-stof), namen en versies zijn niet echt (een derde bibliotheek mag je er zelf bij bedenken). Plaatjes 2.1 is veilig, want de zwakke versie was 1.9. Betaalkoppeling 1.4 staat in de lijst: update nodig. 
Ik zeg: "Je programma is zo sterk als zijn zwakste bibliotheek." Dit is ook de reden dat updates (E2.3) zo belangrijk zijn.
Een echte lijst staat op cve.org; ik laat die hier niet zien (zie Materiaal).
-->

---
clicks: 1
---

# Een bibliotheek heeft een bekende zwakke plek. Wat eerst?

<Keuze :opties="['Wachten tot iemand er misbruik van maakt', 'Je eigen code opnieuw schrijven', 'De bibliotheek niet meer noemen', 'Updaten naar de versie met de reparatie']" :goed="3" />

<!--
CONTROLE 4 (0:26 tot 0:27), doel 3. De bordjes gaan tegelijk omhoog, dan klik ik.
Goed: D. De reparatie bestaat al. Wie A kiest, wacht tot de schade er is. Wie B kiest, doet veel werk terwijl de reparatie al klaar is. Wie C kiest, denkt dat niet meer noemen genoeg is, maar de code van de bibliotheek wordt nog gewoon gebruikt.
Heeft minder dan 80% het goed, dan ga ik terug naar de dictionary en vraag ik: welke versie staat in bekend_zwak? Dat is de versie die je niet meer wilt.
-->

---
clicks: 3
---

# Samen kijken: welke invoer breekt deze code?

```python
cijfers = {"Sam": 7.5, "Noor": 8.1}
def cijfer_van(naam):
    return cijfers[naam]
```

<Voorspel :breed="370" :rijen="[
  { code: 'cijfer_van(&quot;Sam&quot;)', uit: '7.5', bij: 'zoals bedoeld' },
  { code: 'cijfer_van(&quot;Daan&quot;)', uit: 'fout', bij: 'KeyError: het programma stopt' },
  { code: 'cijfer_van(&quot;&quot;)', uit: 'fout', bij: 'ook leeg: KeyError' },
]" />

<!--
VOORDOEN (0:27 tot 0:31), hardop denken. Code (staat op de slide, 4 regels): cijfers = {"Sam": 7.5, "Noor": 8.1}; def cijfer_van(naam): return cijfers[naam].
Ik stel steeds dezelfde drie vragen: 1 "Waar komt invoer binnen?" 2 "Wat neemt de code aan?" 3 "Wat gebeurt er als dat niet klopt?"
Vooraf: "Invoer komt binnen bij naam. De code neemt aan dat de naam in de dictionary staat."
Klik 1: "Sam staat erin. 7.5. Goed."
Klik 2: "Daan staat er niet in. KeyError. Het programma stopt. Wat raakt dat? Beschikbaarheid: het hele programma valt om voor iedereen." (N1.2)
Klik 3: "En de lege naam? Ook een KeyError. Wie leeg intypt, kan het programma stilleggen."
Ik loop de code regel voor regel na en zeg de waarden hardop: naam is Daan, die sleutel staat er niet in, dus KeyError. Haken leerlingen af, dan ga ik terug naar slide 3 (bestel(2)) en loop ik die code eerst nog een keer na.
Dan de reparatie, hardop: "Ik controleer eerst: if naam in cijfers (D1.16). Zo niet, dan geef ik een nette melding terug en het programma draait door."
Vanaf klik 2 laat ik de klas de uitkomst eerst zeggen.
-->

---
clicks: 1
---

# Korting: welke invoer breekt dit?

```python
def korting(prijs, percentage):
    return prijs * (100 - percentage) / 100
```

Schrijf op je wisbordje: een invoer die dit breekt, plus de controle.

<div v-click class="les-bijschrift" style="font-size: 26px; color: var(--c-ink)">

Hou je bordje omhoog. Ik loop langs.

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 5 (0:31 tot 0:36), doel 1 en 2. Werkblad opdracht 1. Een webshop die niet echt bestaat.
Ik doe: korting(40, 25) is 30.0, werkt. Ik stel mijn drie vragen: invoer komt binnen bij prijs en percentage; de code neemt aan dat het percentage tussen 0 en 100 ligt; als dat niet klopt, wordt de prijs negatief (korting(40, 150) is -20.0) of hoger dan het origineel (korting(40, -50) is 60.0).
Wij doen: de controle erbij, en de klas zegt wat ik moet schrijven: if percentage < 0 or percentage > 100: return "ongeldig".
Laat het werkblad omgedraaid liggen tot na klik 1.
Jij doet: op het wisbordje één andere invoer die ook breekt (de prijs negatief, of een tekst in plaats van een getal) en de controle ervoor (2 minuten).
Dan klik ik: de bordjes gaan omhoog, ik loop langs en kies twee goede en één fout.
Goed: een negatieve prijs (korting(-40, 25) geeft -30.0), tekst als prijs (TypeError). Fout: "een groot getal" zonder te zeggen wat er breekt.
Heeft minder dan 80% het goed, dan doen we opdracht 1b samen voordat het zelfstandig werken begint.
-->

---

# Nu jij: werk verder op het werkblad

- Havo: maak opdracht 2 en 3.
- Vwo: maak opdracht 2, 3 en 5.
- De eerste twee minuten werk je alleen.
- Vast? Lees een hint, vraag je buur.

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Lastig? Begin met 1b. Klaar? Maak opdracht 6.<br>Thuis havo: 4a tot en met 4d. Thuis vwo: heel 4.

</div>

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:36 tot 0:46). Begin pas als controle 2, 3 en 5 goed gingen; anders eerst opdracht 1b klassikaal.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst een hint onder aan het werkblad, dan de buur, dan ik), het werk (ik kijk mee; opdracht 4 doe je thuis) en klaar (opdracht 6).
Wie bij controle 2, 3 of 5 fout had, werkt eerst met mij aan opdracht 1b. Daarna loop ik rond, eerst langs de leerlingen die bij de wisbordjes twijfelden, en vraag ik "Wat is je volgende stap?" of "Hoe controleer je dat?".
Havo: opdracht 2 (de invoer van een registratieformulier doorlichten, 5 minuten) en 3 (de naamcontrole lezen en testen op papier, 5 minuten). Vwo: opdracht 2 (3 minuten), 3 (3 minuten) en 5 (waarom een controle niet genoeg is, 4 minuten).
Opdracht 4 (Python uitvoeren en uitbreiden) is huiswerk: daar is een computer voor nodig. Opdracht 6 is extra.
-->

---

# Vul het exit-ticket in

1. Welke invoer breekt `half`, en wat raakt dat?
2. Wat is injectie, in één zin?
3. Wat snap je nog niet?

```python
def half(x): return 100 / x
```

<!--
EXIT-TICKET (0:46 tot 0:49). De klas schrijft de antwoorden op een briefje met naam en levert het in bij de deur.
1: x = 0 geeft een ZeroDivisionError; het programma stopt, dat raakt de beschikbaarheid. Ook goed: een tekst (TypeError). (doel 1) 2: gegevens die door het programma als opdracht worden gelezen, omdat het gegeven en opdracht niet uit elkaar houdt (doel 3). Doel 2 is gecontroleerd bij moment 2 en 5 en zit in opdracht 3 van het werkblad.
Na de les noteer ik per antwoord het percentage (goed … %, fout … %). Is minder dan 80% goed bij vraag 2, dan begin ik N1.4 met een korte herhaling van injectie op het bord.
-->

---
layout: end
---

# Wat als de zwakke plek een mens is?

Volgende les: kwetsbare mensen, phishing en andere trucs

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik op N1.4 (kwetsbare mensen, phishing en andere trucs). Een programma vertrouwt zijn invoer. Mensen vertrouwen ook: dat kennen we uit F4. Ik zeg dat expliciet: oefenen alleen op je eigen code, nooit op andermans systeem.
-->

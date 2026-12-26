---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "P.3 Eindproject 3: een ontwerp maken"
info: Informatica havo/vwo, eindproject kern, les 3.
layout: cover
---

# Ontwerpen voor je bouwt

Wat spreek je af voor je typt?

<!--
Les P.3, derde les van het eindproject. Vorige les: P.2 Eindproject 2: eisen opstellen. Volgende les: P.4 Eindproject 4: taken, planning en versiebeheer.
Klaarleggen: wisbordjes en stiften, de eisenlijst van elke groep (mijlpaal 2), het werkblad (één per leerling, de bladen één per groep), A3-papier of grote vellen voor de schetsen en het lagenplaatje, exit-tickets.
Deze les is mijlpaal 3 (het ontwerp, onderdeel 3 van het eindproject, 10 procent, samen).
-->

---
clicks: 1
---

# Hoe bewaar je 14 spelers met naam en status?

Schrijf de letter op je wisbordje.

<Keuze :opties="['Twee losse lijsten', 'Een lijst van dictionaries', 'Een dictionary met 28 sleutels', 'Een lange tekst']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit D1.16, D1.17 en C2.1: één kaart per ding, een stapel kaarten.
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik. Goed: B.
Wie A kiest: de twee lijsten raken uit de pas zodra er één verschuift (D1.16). Bij C kun je niet met een lus langs alle spelers. Bij D kun je niet rekenen met een tekst.
Tweede vraag, mondeling, uit E1.1: "Welke drie lagen heb je geleerd, van onder naar boven?" Fysiek, logisch, toepassing. Ik wacht minstens drie seconden, kies de leerling met een naamstokje en laat een tweede leerling het in eigen woorden herhalen. Wie het niet weet, heeft slide 11 extra nodig.
Brug: "Dit is de gegevens-stap van het ontwerp. Er komen er vandaag drie bij."
-->

---

# Yara en Daan bouwen elk één functie

Ze maken Noors programma. Los werkt elke functie prima. Wat gebeurt er als je ze koppelt?

Schrijf op: werkt, foutmelding of verkeerd antwoord.

<!--
ONTDEKKEN (0:03 tot 0:04). Noors programma. Yara heeft tel_komers geschreven, Daan genoeg_spelers. Ze hebben elkaars code nog niet gezien.
Ik laat nog niets zien. Iedereen schrijft werkt, foutmelding of verkeerd antwoord op het wisbordje en houdt het omhoog. Ik tel hardop.
Daarna slide 4: eerst voorspellen, dan klikken.
-->

---
clicks: 3
---

# Twee goede functies, één foutmelding

<Passen />

<!--
ONTDEKKEN (0:04 tot 0:10). Eén klik per stap, vóór elke klik laat ik een leerling zeggen wat hij ziet.
Klik 1: de functies worden gekoppeld. Yara geeft een tekst terug ("2 spelers komen"). Daan verwacht een getal. Ik vraag: "Wie heeft het fout gedaan?" Niemand: ze hebben het nooit afgesproken.
Klik 2: de foutmelding. We lezen hem samen: een tekst en een getal vergelijken kan niet.
Klik 3: de kaart die ze vooraf hadden moeten maken: erin een lijst spelers, eruit een getal, met een voorbeeld. Yara past één regel aan.
Nu heet het een ontwerp: afspreken hoe de delen passen voor je bouwt.
De klas let op het woord bij "erin" en "eruit": tekst of getal. Bij klik 2 legt een willekeurige leerling uit waarom de foutmelding komt, en een tweede leerling zegt het na in eigen woorden.
Foutmelding: de tekst is hetzelfde in Python 3.11 en nieuwer. Oudere versies tonen dezelfde tekst, maar zonder de pijltjes onder de regel.
-->

---
layout: statement
build: words
---

# Voordat je bouwt, spreek je af hoe de delen <Marker>passen</Marker>

<!--
ONTDEKKEN (0:10 tot 0:11). De ontdekking in één zin, net door de klas gezegd. Een ontwerp is geen plaatje voor de docent. Het is wat de bouwers elkaar beloven.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Schrijven: een functiekaart met voorbeeld
- Schetsen: drie vragen, ook bij fouten
- Indelen: onderdelen in drie lagen

</Stagger>

<!--
DOELEN (0:11 tot 0:12). Na de ontdekking: de klas heeft net zelf gezien waarom een afspraak nodig is.
Per doel een werkwoord en hoe je het laat zien: een kaart waar de buurgroep een aanroep van kan maken, een schets met de drie vragen beantwoord, en de laag noemen die verandert.
Waarom dit ertoe doet: drie of vier mensen bouwen straks tegelijk aan één programma. Zonder ontwerp gaat het mis op de plek waar hun werk samenkomt, en die plek zie je pas als alles klaar is.
Eén zin over het project: dit is mijlpaal 3, het ontwerp. Het telt voor 10 procent van het cijfer, voor de hele groep.
-->

---
clicks: 4
---

# Een functiekaart is een afspraak tussen bouwers

<div style="margin-top: 14px">

<div v-click="1" class="les-bijschrift" style="font-size: 26px; color: var(--c-ink)"><b>naam:</b> tel_komers</div>
<div v-click="2" class="les-bijschrift" style="font-size: 26px; color: var(--c-ink)"><b>erin:</b> een lijst spelers</div>
<div v-click="3" class="les-bijschrift" style="font-size: 26px; color: var(--c-ink)"><b>eruit:</b> een getal</div>
<div v-click="4" class="les-bijschrift" style="font-size: 26px; color: var(--c-forest); font-weight: 700"><b>voorbeeld:</b> tel_komers(spelers) geeft 2</div>

</div>

<!--
UITLEG stap 1 (0:12 tot 0:14). Eén nieuw idee: de kaart uit D1.19 krijgt twee dingen erbij. "Eruit" zegt het soort (getal, tekst, lijst, niets). En er staat een voorbeeld met echte waarden bij.
"Met deze kaart kan Daan zijn functie schrijven zonder Yara's code te lezen. En Yara weet wat ze moet teruggeven."
Bij een functie die alleen iets laat zien, staat: eruit: niets, laat zien (D1.11).
Daarna meteen CONTROLE 1.
-->

---
clicks: 1
---

# Welke kaart kan Daan gebruiken zonder de code?

<Keuze :opties="['tel_komers: telt de spelers', 'tel_komers: werkt goed', 'tel_komers(spelers) geeft een getal, bijvoorbeeld 2', 'tel_komers: erin spelers, eruit het aantal']" :goed="2" />

<!--
CONTROLE 1 (0:14 tot 0:16). Wisbordjes, tegelijk omhoog. Goed: C.
C heeft de naam, wat erin gaat, het soort uitkomst en een voorbeeld. A en B vertellen wat de functie wil, niet hoe je hem gebruikt. D heeft erin en eruit, maar "het aantal" kan ook "2 spelers" zijn: er staat geen voorbeeld bij.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 4, klik 3, en laat ik de klas zeggen welk woord het verschil maakte (getal).
-->

---
clicks: 3
---

# Drie vragen voor elk scherm

<div class="schets">

<div class="schets-scherm">
<div>Training woensdag 17:00</div>
<div v-click="1">1  Reactie invoeren</div>
<div v-click="1">2  Lijst tonen</div>
<div v-click="1">3  Stoppen</div>
<div v-click="1">Kies 1, 2 of 3: <span v-click="2">2</span></div>
<div v-click="2">Komen: 3 van 14</div>
<div v-click="2">Te weinig: nog 5 spelers nodig.</div>
<div v-click="3">Kies 1, 2 of 3: 7</div>
<div v-click="3">Dat kan niet. Typ 1, 2 of 3.</div>
</div>

<div class="schets-vraag">
<div v-click="1"><b>Wat kan ik hier doen?</b> Het menu zegt het.</div>
<div v-click="2"><b>Wat gebeurt er nu?</b> Het scherm laat zien wat er gebeurd is.</div>
<div v-click="3"><b>Wat als ik iets fout doe?</b> Het scherm zegt wat wel kan.</div>
</div>

</div>


<style>
.schets { display: grid; grid-template-columns: 430px 1fr; column-gap: 36px; align-items: start; margin-top: 8px; }
.schets-scherm {
  font-family: var(--f-mono);
  font-size: 18px;
  line-height: 1.5;
  background: var(--c-forest);
  color: var(--c-cream);
  border-radius: var(--r-sm);
  padding: 12px 18px;
  min-height: 290px;
}
.schets-vraag { font-size: 22px; line-height: 1.3; }
.schets-vraag > div { margin-bottom: 20px; }
.schets-vraag b { color: var(--c-forest); }
</style>

<!--
UITLEG stap 2 en VOORDOEN (0:16 tot 0:19). Eén nieuw idee: een schets is geen mooi plaatje. Hij laat zien wat de gebruiker ziet op één moment, en beantwoordt de drie vragen uit F1.1.
Ik schets Noors scherm met de hand en denk hardop:
Klik 1: "Wat kan ik hier doen? Het menu staat er: 1, 2 of 3."
Klik 2: "Ik kies 2. Wat gebeurt er nu? Er staat hoeveel er komen en wat dat betekent: nog 5 nodig. Dat is het antwoord op Noors vraag."
Klik 3: "En wat als ik 7 typ? Er staat niet alleen Fout. Er staat wat ik wel kan typen."
Wat niet in de schets hoeft: kleuren, een logo. Dat staat in het ontwerp bij kan of nu niet.
-->

---
clicks: 1
---

# Je kiest 2 en er gebeurt niets. Welke vraag ontbreekt?

<Keuze :opties="['Wat kan ik hier doen?', 'Wat gebeurt er nu?', 'Wat als ik iets fout doe?', 'Geen van de drie']" :goed="1" />

<!--
CONTROLE 2 (0:19 tot 0:21). Wisbordjes, tegelijk omhoog. Goed: B.
De gebruiker kiest 2 en ziet geen reactie: hij weet niet of het gelukt is. Dat is "wat gebeurt er nu?".
Wie A kiest: het menu stond er wel. Wie C kiest: hij deed niets fout. Bij D ga ik terug naar slide 9, klik 2.
Heeft minder dan 80% het goed, dan geef ik nog een voorbeeld: na het invoeren van een naam komt geen bevestiging. Welke vraag ontbreekt dan?
-->

---
clicks: 4
---

# In welke laag zit wat van jouw product?

<Productlagen />

<!--
UITLEG stap 3 en VOORDOEN (0:21 tot 0:25). Eén nieuw idee: dezelfde drie lagen als in E1.1, nu op ons eigen product. Voordat ik klik, vraag ik: "Waar staat het bestand spelers.txt?" Ze gokken.
Klik 1: "Ons programma zit in de toepassingslaag: het menu, de functies, de lijst met spelers in het geheugen."
Klik 2: "Eronder het besturingssysteem. Dat weet hoe bestanden werken. Ons programma weet dat niet."
Klik 3: "De laptop zelf: geheugen, schijf, scherm."
Klik 4: "Als de functie bewaar_lijst het bestand schrijft, praat ons programma niet met de schijf. Het vraagt het besturingssysteem, met open(). Dat stuurt de schijf aan. Het bestand staat uiteindelijk op de schijf, in de fysieke laag. Elke laag praat alleen met zijn buren."
De klas let op de vraag: gaat elke pijl naar een buurlaag? Een leerling zegt waar het bestand staat en waarom.
Het voordeel: als de gebruiker een andere laptop krijgt, veranderen de onderste lagen en blijft onze code hetzelfde. Als wij een functie toevoegen, verandert alleen de bovenste laag.
-->

---
clicks: 1
---

# De groep voegt een functie toe. Welke laag verandert?

<Keuze :opties="['De toepassingslaag', 'De logische laag', 'De fysieke laag', 'Alle drie']" :goed="0" />

<!--
CONTROLE 3 (0:25 tot 0:27). Wisbordjes, tegelijk omhoog. Goed: A.
Een nieuwe functie is code van ons: dat is de toepassingslaag. Het besturingssysteem en de laptop veranderen niet.
Wie B kiest, denkt dat Python bij het besturingssysteem hoort: Python is een programma dat ons programma uitvoert, in de toepassingslaag.
Wie C of D kiest, ziet een verandering "in de computer" in plaats van "in onze code".
Minder dan 80% goed: nog één: "Noor krijgt een nieuwe laptop met een ander besturingssysteem." (de onderste twee lagen veranderen, onze code blijft)
-->

---
clicks: 1
---

# Schrijf een aanroep van de functie van de buren

Eén functiekaart van je groep op papier. Ruil met de buurgroep.

Wat typ je, en wat komt eruit? Schrijf het op je wisbordje.

<Timer :minuten="5" />

<!--
BEGELEIDE INOEFENING en CONTROLE 4 (0:27 tot 0:32). Ik doe: de kaart van tel_komers, slide 7. Wij doen: samen de kaart van genoeg_spelers (erin: een getal en een minimum; eruit: waar of niet waar; voorbeeld: genoeg_spelers(8, 8) geeft True). Jij doet: elke groep schrijft op papier de kaart van één functie uit de eigen eisenlijst met een voorbeeld, en ruilt met de buurgroep. Twijfelt een groep, dan geef ik geen voorbeeld voor maar vraag ik: "Welke aanroep typt een ander, en wat komt er precies terug?"
De buurgroep schrijft een aanroep op het wisbordje en wat eruit komt, zonder de schrijvers iets te vragen. Daarna kijken de schrijvers: klopt het? Een kaart waaruit niemand een aanroep kan maken, heeft geen goed voorbeeld.
Alle bordjes tegelijk omhoog: CONTROLE 4. Goed: een aanroep met een argument van het goede soort en een uitkomst van het goede soort, passend bij de kaart.
Heeft minder dan 80% het goed, dan schrijven we de kaart van genoeg_spelers samen opnieuw, met een voorbeeld.
-->

---

# Maak het ontwerp: elk een eigen deel

- Blad 5 tot 9: ieder een deel
- Eerste twee minuten: geen hulp
- Vast? Eerst je groep, dan ik
- Klaar? Maak kaarten voor zou-moeten-eisen

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Niet af? Huiswerk.

</div>

<Timer :minuten="13" />

<!--
ZELFSTANDIG WERKEN, in de groep (0:32 tot 0:45). Begin pas als controle 2 tot en met 4 goed gingen. Werkblad blad 5 tot en met 9 (blad 9 is de controle in de laatste vier minuten). Elk groepslid kiest een eigen onderdeel; in de laatste vier minuten wisselen ze en lezen ze elkaars werk: past mijn kaart bij jouw functie, past jouw schets bij mijn gegevens?
Ik zeg de zes punten: wat (blad 5 tot en met 9, elk een eigen deel), hoe (in de groep, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst de groep, dan ik), het werk (ik lees het ontwerp na de les; wat niet af is, is huiswerk) en klaar (de kaarten van de zou-moeten-eisen).
Wie bij controle 2, 3 of 4 fout had, werkt eerst met mij aan blad 5. Ik vraag "Hoe controleer je dat de buurgroep deze kaart kan gebruiken?" of "Waar staat het antwoord op de derde vraag?".
Ik loop langs en kijk: heeft elke moet-eis een functie? Staat er bij elke kaart een voorbeeld? Klopt de eruit-kolom met wat de aanroeper nodig heeft?
Wat niet af is, is huiswerk. De gegevens en de functiekaarten zijn het belangrijkst: zonder die twee gaat mijlpaal 3 niet door.
-->

---

# Wat neem je mee uit deze les?

1. Schrijf één functiekaart van je product, met voorbeeld
2. Wat ziet de gebruiker na een foute invoer?
3. Welke laag verandert bij een nieuwe laptop?

<!--
EXIT-TICKET (0:45 tot 0:49). Iedereen werkt alleen, op een briefje met naam en groep, en levert het in bij de deur. Per vraag het doel: vraag 1 doel 1, vraag 2 doel 2, vraag 3 doel 3. Na de les noteer ik per vraag het percentage goed en fout (zie het lesplan). Vraag 1 goed: naam, erin en eruit met soort, en voorbeeld met uitkomst. Vraag 2 goed: tekst die zegt wat mis is en wat wel kan. Vraag 3 goed: fysieke laag (en evt. logische laag), niet de toepassingslaag.
Ik leg de briefjes per groep naast elkaar: schrijven twee leerlingen van één groep een kaart die niet bij elkaar past, dan weet ik welke afspraak nog niet is gemaakt.
-->

---
layout: end
---

# Eerst afspreken, dan typen

Huiswerk: ontwerp afmaken

<!--
AFSLUITING (0:49 tot 0:50). Huiswerk: het ontwerp afmaken en inleveren. Het is mijlpaal 3. Ik lees het buiten de les en geef schriftelijke terugkoppeling.
Volgende les P.4: taken verdelen en een plan maken; het ontwerp ligt op tafel.
-->

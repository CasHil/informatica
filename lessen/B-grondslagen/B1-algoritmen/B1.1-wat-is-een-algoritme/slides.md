---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "B1.1 Wat is een algoritme?"
info: Informatica havo/vwo, domein B Grondslagen, subdomein B1 Algoritmen.
layout: cover
---

# Wat is een algoritme?

Kun jij een kassa leren wisselgeld te geven?

<!--
VOORAF. Les B1.1, de eerste les van B1. Volgende les: lineair zoeken (B1.2).
Klaarleggen: wisbordjes en stiften, kladpapier voor de stappenplannen bij slide 5, werkblad B1.1 (één per leerling), briefjes voor het exit-ticket. Geen computers nodig.
-->

---
clicks: 1
---

# Welke opdracht kan de robot op het raster uitvoeren?

<Keuze :opties="['loop naar de vlag', 'vooruit', 'ga een stukje naar rechts', 'teken een dak']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:02). Ophalen uit S.2, de les over het stappenplan aan het begin van het jaar: de robot op het raster.
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed is B: een van de drie opdrachten die de robot kent, en die kan hij maar op één manier uitvoeren.
Wie A kiest, denkt dat de robot weet waar hij heen moet. Wie C kiest, ziet niet dat "een stukje" op meer manieren kan. Wie D kiest, is het huisje vergeten: de robot vult nooit iets in.
Mondeling: "Hoe heette zo'n lijst met opdrachten?" Een stappenplan. "En als de computer het uitvoert?" Een programma.
Mondeling, uit D1.7, een traceervraag: i = 0, dan while i < 3 met i = i + 1 erin. "Welke waarde heeft i als de lus stopt?" Drie. Ik wacht minstens drie seconden en kies een leerling met een naamstokje. Wie 2 of 4 zegt, loopt een while-lus nog niet goed na.
Brug: "Je hoort vaak: het algoritme van TikTok. Vandaag zoeken we uit wat dat woord precies betekent. Het begint bij de kassa."
-->

---
clicks: 4
---

# Dit leer je de komende lessen

<Stagger :at="1">

- Vandaag: wat een goed stappenplan is
- Dan: zoeken in een lijst
- Daarna: sorteren, snel en langzaam
- Aan het eind: klopt het, en hoe snel?

</Stagger>

<!--
OVERZICHT (0:02 tot 0:03). Voorstructurering: wat B1 oplevert en hoe de lessen samenhangen. Ik zeg het woord algoritme nog niet.
"Alles in B1 draait om stappenplannen die altijd werken. Vandaag: wat is zo'n plan precies. Dan zoeken, dan sorteren, en aan het eind: klopt het, en hoe snel is het?"
Eén klik per punt. Daarna meteen door naar het wisselgeld.
-->

---

# Geef 85 cent terug met zo weinig mogelijk munten

<Wisselgeld :bedrag="85" stil />

<!--
ONTDEKKEN (0:03 tot 0:04). Iedereen schrijft de munten op het wisbordje, tegelijk omhoog.
Bijna iedereen: 50, 20, 10, 5. Vier munten.
We rekenen met munten van 5 cent en hoger: bij de kassa in Nederland wordt contant afgerond op 5 cent.
-->

---

# Schrijf op hoe je dat deed, zodat een kassa het kan

- Met je buur, op kladpapier
- Hoogstens vijf regels
- De kassa denkt niet na

<Timer :minuten="3" />

<!--
ONTDEKKEN (0:04 tot 0:10). Drie minuten schrijven. Ik zeg NIET "voor elk bedrag": dat moeten ze zelf merken.
Daarna ben ik de kassa (3 minuten). "Er komt een nieuwe klant. Die krijgt 140 cent terug." Ik voer het plan van een tweetal letterlijk uit op het bord.
"Geef 50, 20, 10, 5": ik geef 85 cent. "Maar de klant krijgt 140." Werkt alleen voor 85.
"Pak de grootste munt": ik pak 2 euro. Te veel. Er staat niet bij dat de munt moet passen.
Een plan zonder einde: na 100, 20, 20 blijf ik bij de la staan. "Er staat nergens wanneer ik moet ophouden."
Een plan dat werkt: 100, 20, 20. "Werkt het ook voor 35?" 20, 10, 5.
Loopt de les uit, dan voer ik maar één plan uit.
-->

---
layout: statement
build: words
---

# Een goed plan werkt voor <Marker>elk</Marker> bedrag en stopt

<!--
ONTDEKKEN (0:10 tot 0:12). Eerst de wisbordjes: "Wat moet een goed stappenplan kunnen, behalve precies zijn? Een paar woorden."
Ik verzamel op het bord en haal er twee dingen uit, in hun woorden: voor elk bedrag, en ophouden. Dan pas deze zin.
Nu krijgt het een naam: een algoritme.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Zeggen of iets een algoritme is
- Een algoritme uitvoeren met een spoortabel
- Bij elke stap de regel aanwijzen

</Stagger>

<!--
DOELEN (0:12 tot 0:13). De doelen komen na het wisselgeld: de klas heeft de eisen dan al zelf gevonden.
Per doel een werkwoord en hoe je het laat zien: ik kom er bij de controle en het exit-ticket op terug.
Waarom: "het algoritme" van een app hoor je elke dag. Een algoritme is geen geheim apparaat maar een stappenplan dat altijd werkt. Heel B1 gaat over algoritmen: zoeken, sorteren, en bewijzen dat ze kloppen en snel zijn.
-->

---
clicks: 3
---

# Een algoritme is een stappenplan met drie eisen

<Stagger :at="1">

- Elke stap is precies
- Het werkt voor elke invoer
- Het stopt altijd

</Stagger>

<p class="les-bijschrift">Invoer: 140 cent. Uitvoer: 100, 20, 20.</p>

<!--
UITLEG stap 1 (0:13 tot 0:15). Eén nieuw idee: de definitie. Per klik één eis, met wat we zagen.
Klik 1: "Dat kenden jullie al van de robot: een stukje naar rechts kon niet."
Klik 2: "De invoer is waar het algoritme mee begint, hier het bedrag. Het plan voor 85 faalde bij 140."
Klik 3: "Het plan zonder einde liet de kassa eeuwig bij de la staan."
Daarna: "Wat eruit komt, heet de uitvoer: de munten."
-->

---
clicks: 1
---

# Inwrijven, uitspoelen, herhalen. Wat gebeurt er?

Je doet precies wat er op de shampoofles staat.

<Keuze :opties="['Je wast je haar één keer', 'Je wast je haar twee keer', 'Je houdt nooit op', 'Je kunt niet beginnen']" :goed="2" />

<!--
CONTROLE 1 en 1b (0:15 tot 0:17). Wisbordjes, tegelijk omhoog. Doel 1.
Goed is C. Vraag: "Welke eis ontbreekt?" Het stopt niet.
Wie A of B kiest, bedenkt zelf een einde. Dat doet de robot nooit.
Wie D kiest, zoekt een andere fout ("wat is inwrijven?"). Dat klopt, maar het grootste probleem is dat nergens staat wanneer je stopt.
CONTROLE 1b (wisbordje): "Zijn de munten in de la de invoer van het wisselgeld-algoritme? Ja of nee." Goed: nee, de munten liggen vast; het bedrag dat de klant terugkrijgt is de invoer.
Heeft minder dan 80% het goed, dan vraag ik: "Waar staat wanneer je ophoudt?" Ik vergelijk het met stap 2 van het wisselgeld, zo meteen.
-->

---
clicks: 8
---

# De kassa geeft 140 cent terug

<Wisselgeld :bedrag="140" />

<!--
UITLEG stap 2 en VOORDOEN, hardop denken (0:17 tot 0:22). Eén nieuw idee: een algoritme in woorden uitvoeren. Eén klik per denkstap. Bij elke stap dezelfde drie vragen:
"Hoeveel moet er nog terug?" "Welke munt heb ik in mijn hand?" "Past hij?"
Vanaf klik 4 zegt de klas de vragen mee en voorspelt het antwoord voor ik klik. Waarop de klas let: de munt in mijn hand en of hij past. Na klik 8 verklaart een leerling waarom 20 twee keer wordt gegeven.
Klik 7: na een munt die paste, probeer ik dezelfde munt nog een keer. Daarom kan 20 twee keer.
Klik 8: stap 2 zorgt dat het algoritme stopt. Zonder die stap stopt het nooit.
Goed antwoord op "waarom twee keer 20?": na de eerste 20 moet er nog 20 terug, dus 20 past weer.
Mijn zinnen per klik:
1: "De invoer is 140 cent. Ik neem de grootste munt, 2 euro."
2: "Nog 140. 2 euro is 200 cent: past niet. Ik neem de volgende munt, 1 euro."
3: "Nog 140. 1 euro past. Ik geef hem en trek hem af. Nog 40."
4: "Nog 40. Ik heb nog steeds 1 euro. Past niet. Volgende: 50 cent."
5: "Nog 40. 50 cent past niet. Volgende: 20 cent."
6: "Nog 40. 20 past. Geven. Nog 20."
7: "Nog 20. Ik houd 20 vast en pak niet meteen de volgende. Past. Nog 0."
8: "Moet er nog iets terug? Nee, dus ik stop. De uitvoer is 100, 20, 20."
Daarna: zo komt het in een spoortabel, één regel per klik. Dat is werkblad opdracht 1.
-->

---
clicks: 1
---

# Welke munten geeft het algoritme bij 75 cent?

<Keuze :opties="['50, 20, 5', '50, 10, 10, 5', '20, 20, 20, 10, 5', '50, 25']" :goed="0" />

<!--
CONTROLE 2 (0:22 tot 0:24). Doel 2. Sporen in het hoofd, wisbordjes tegelijk omhoog.
Goed is A: 2 euro en 1 euro passen niet, 50 past (nog 25), 50 past niet, 20 past (nog 5), 20 en 10 passen niet, 5 past.
Wie B kiest, pakt na 50 meteen de volgende munt. Wie C kiest, begint niet bij de grootste. Wie D kiest, verzint een munt die er niet is.
Heeft minder dan 80% het goed, dan ga ik terug naar de vorige slide, klik 2 tot en met 4, met de drie vragen.
-->

---
clicks: 1
---

# Samen: het algoritme voor 190 cent

Werkblad opdracht 1. Eén regel per keer dat je een munt bekijkt.

<Wisselgeld :bedrag="190" stil />

<div v-click>

Schrijf de uitvoer op je wisbordje.

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 3 en 3b (0:24 tot 0:27). De tabel heeft de kolommen van het voordoen: nog terug, munt in de hand, past hij?, gegeven. Regel 1 en 2 vul ik op het bord in, de klas zegt voor. Regel 3 en 4 in tweetallen, de rest alleen.
Klik: de uitvoer op het wisbordje. Goed: 100, 50, 20, 20.
Wie 100, 50, 20, 10 schrijft, probeert 20 maar één keer. Wie 200 heeft, vergelijkt niet of de munt past.
CONTROLE 3b (wisbordje): "Als je alleen 100, 50, 20, 20 opschrijft, is dat een spoortabel? Ja of nee." Goed: nee, een spoortabel laat elke stap en tussenwaarde zien.
Heeft minder dan 80% het goed, dan maken we de tabel samen af en kort ik het zelfstandig werken in.
-->

---
clicks: 1
---

# Sam schreef: geef 50, 20, 10 en 5

Welke eis ontbreekt? Schrijf een bedrag op waarbij het misgaat.

<Keuze :opties="['Elke stap is precies', 'Werkt voor elke invoer', 'Het stopt altijd', 'Er ontbreekt niets']" :goed="1" />

<!--
CONTROLE 4 (0:27 tot 0:29). Doel 1. Letter en bedrag op het wisbordje.
Goed is B, met elk bedrag dat niet 85 is (bijvoorbeeld 140: het plan geeft 85).
Wie A kiest, vindt het vaag. Het is juist heel precies, alleen voor één bedrag.
Wie C kiest: het stopt wel, na vier munten. Wie D kiest, test alleen met 85.
Heeft minder dan 80% het goed, dan voer ik Sams plan op het bord uit voor 140.
-->

---
clicks: 8
---

# Eén algoritme, drie schrijfwijzen

<DrieVormen :bedrag="60" />

<!--
UITLEG stap 3a (0:29 tot 0:31). Eén nieuw idee: je kunt hetzelfde algoritme op meer manieren opschrijven, en pseudocode en een flowchart zijn er twee van. Eerst voorspellen: "Dit is het algoritme van het wisselgeld. Wat denk je dat de middelste kolom is?" Een leerling zegt het in eigen woorden.
Vraag vooraf: "Eén pijl in de flowchart loopt terug omhoog. Welke regel van de pseudocode is dat? Wat gebeurt er zonder die pijl?"
Klik 0: ik wijs de drie kolommen aan. Stappenplan: kennen ze. Pseudocode: "bijna Python, maar zonder regels die je moet onthouden. Een mens leest het, geen computer." De pijl ← is "wordt": `i ← 0` is "i wordt 0". ZOLANG, ALS en ANDERS staan in hoofdletters zodat je ze ziet. Flowchart: "een tekening met vaste vormen" (ISO 5807): afgerond is begin of einde, scheef is invoer of uitvoer, een rechthoek is een opdracht en een ruit is een vraag met ja en nee.
Klik 1 tot en met 8: bij elke klik voert het algoritme één stap uit, voor 60 cent, en die stap licht in alle drie de vormen tegelijk op. Ik laat de klas alleen bij klik 1, 4 en 8 de regel in het midden en de vorm rechts aanwijzen; de rest klik ik door.
Klik 1: stap 1, de grootste munt: `i ← 0` en de eerste rechthoek. Klik 2 en 3: 2 euro en 1 euro passen niet (stap 4, `i ← i + 1`). Klik 4: 50 cent past (stap 3): de ruit "munten[i] ≤ bedrag?" gaat naar ja, het vierkant eronder geeft de munt. Klik 8: de ruit "bedrag > 0?" geeft nee, de pijl gaat naar de uitvoer. Dat is stap 2 van het stappenplan.
Verbinding: de pijl die in de flowchart terug omhoog gaat, is de herhaling. In de pseudocode is dat ZOLANG, in het stappenplan "zolang er nog iets terug moet", in Python `while`.
Ik zeg erbij dat een flowchart bij een groot programma al snel een kluwen wordt; daarom schrijven programmeurs meestal pseudocode of meteen code.
-->

---
clicks: 5
---

# Hetzelfde algoritme, nu in Python

```python {all|2,4|5|6-8|9-10|11}{lines:true}
def wisselgeld(bedrag):
    munten = [200, 100, 50, 20, 10, 5]
    terug = []
    i = 0
    while bedrag > 0:
        if munten[i] <= bedrag:
            terug.append(munten[i])
            bedrag = bedrag - munten[i]
        else:
            i = i + 1
    return terug
```

<!--
UITLEG stap 3b (0:31 tot 0:34). Eén nieuw idee: een programma is een algoritme in een programmeertaal. Bij elke klik vraag ik: "Welke stap in woorden is dit?"
Klik 1, regel 2 en 4: stap 1. "De munten staan in een lijst, van groot naar klein. Index 0 is de grootste."
Klik 2, regel 5: stap 2, de stopvoorwaarde. Klik 3, regel 6 tot en met 8: stap 3. Klik 4, regel 9 en 10: stap 4. "De volgende munt is de volgende index."
Klik 5, regel 11: de uitvoer.
"Het algoritme is het idee. Het programma is één manier om het op te schrijven." Ik laat de pseudocode van de vorige slide naast deze code denken: `ZOLANG` wordt `while`, `ALS` wordt `if`, `ANDERS` wordt `else` en de pijl ← wordt `=`. Vooral de woorden veranderen; het algoritme blijft hetzelfde.
-->

---
clicks: 1
---

# Welke regel hoort bij: neem de volgende munt?

<div class="regel-vraag">
<div>

```python {all}{lines:true}
def wisselgeld(bedrag):
    munten = [200, 100, 50, 20, 10, 5]
    terug = []
    i = 0
    while bedrag > 0:
        if munten[i] <= bedrag:
            terug.append(munten[i])
            bedrag = bedrag - munten[i]
        else:
            i = i + 1
    return terug
```

</div>
<div>

<Keuze :opties="['regel 4', 'regel 6', 'regel 8', 'regel 10']" :goed="3" />

</div>
</div>

<style>
.regel-vraag { display: grid; grid-template-columns: 540px 1fr; gap: 28px; align-items: start; }
.regel-vraag .slidev-code { font-size: 17px !important; }
.slidev-layout .regel-vraag ol.keuze { grid-template-columns: 1fr; margin-top: 8px; }
</style>

<!--
CONTROLE 5 en 5b (0:34 tot 0:36). Doel 3. Wisbordjes, tegelijk omhoog. Daarna dezelfde vraag voor de pseudocode en de flowchart, mondeling: "En welke regel van de pseudocode? En welke vorm in de flowchart?" Goed: `i ← i + 1` en de rechthoek naast de ruit, op de nee-tak. Een leerling wijst het aan op de vorige slide (klik 0).
Goed is D: i = i + 1, de volgende index in de lijst.
Wie A kiest, wijst stap 1 aan (i = 0, de grootste munt). Wie B kiest, de vraag of hij past. Wie C kiest, het aftrekken.
CONTROLE 5b (wisbordje): "Is 'while bedrag > 0:' pseudocode? Ja of nee." Goed: nee, dat is Python; pseudocode gebruikt gewone woorden zonder regels van een programmeertaal.
Heeft minder dan 80% het goed, dan laat ik de vorige slide nog een keer zien en zegt de klas bij elke groep regels de stap.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: opdracht 2, 3a, 4a, 4b
- Vwo: opdracht 2, 3a, 3c, 4b, 4c
- Eerste twee minuten: geen hulp
- Vast? Hint, dan buur, dan ik

Klaar? Maak 3d, daarna opdracht 7.

Thuis havo: 3b, 4d en 5. Thuis vwo: 4d, 5 en 6.

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:36 tot 0:46). Ik begin pas als controle 4 en 5 goed gingen. Anders doe ik opdracht 2a klassikaal en werkt de klas korter zelfstandig.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (hints onderaan het werkblad, buur, dan ik), het werk (ik kijk mee; wat niet af is, doe je thuis) en klaar (opdracht 3d, daarna 7).
Alles op papier. Huiswerk: havo opdracht 3b, 4d (computer) en 5; vwo 4d, 5 en 6.
Schrijft iemand bij 2d "nee, er wordt niets herhaald"? Vraag: "Welke van de drie eisen ontbreekt?" Geen: herhalen is geen eis. Bespreek 2d daarom altijd even klassikaal. Doe dat in de laatste minuut van het zelfstandig werken.
Wie bij controle 4 of 5 een fout had, werkt eerst met mij aan opdracht 2a.
Ik loop eerst langs wie bij de wisbordjes twijfelde. Bij opdracht 2: "Kun je deze stap op twee manieren uitvoeren?"
-->

---

# Laat zien wat je nu kunt

1. Begin bij 50, trek steeds 3 af, stop bij 0. Is dit een algoritme?
2. Welke munten geeft de kassa bij 160 cent?
3. Wat snap je nog niet helemaal?

<!--
EXIT-TICKET (0:46 tot 0:49). Op een briefje, naam erop, inleveren bij de deur.
1: nee, het stopt nooit. 50, 47, ..., 5, 2, -1: op 0 kom je nooit uit. (doel 1)
2: 100, 50, 10. (doel 2)
Na de les noteer ik per antwoord het percentage. Is minder dan 80% goed bij vraag 1, dan neem ik aan het begin van B1.2 een minuut extra voor de ophaalvraag over de eisen.
Doel 3 zag ik bij controle 5; het komt terug in werkblad opdracht 4.
-->

---
layout: end
---

# Welk algoritme doet het minste werk?

Volgende les: zoeken

<!--
AFSLUITING (0:49). "Ook dit is een algoritme voor wisselgeld: geef steeds 5 cent tot er niets meer terug moet. Precies, voor elk bedrag, het stopt. Maar bij 85 cent geeft het 17 munten."
Voor één probleem bestaan vaak meer algoritmen. Volgende les: zoeken in een lijst, en tellen hoeveel werk dat is.
-->

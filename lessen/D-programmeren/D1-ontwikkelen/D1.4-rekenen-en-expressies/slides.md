---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "D1.4 Rekenen in Python"
info: Informatica havo/vwo, domein D Programmeren, subdomein D1 Ontwikkelen.
layout: cover
---

# Rekenen in Python

Rekent Python net als jij?

<!--
VOORAF. Les D1.4. Vorige les: invoer van de gebruiker en datatypes (D1.3). Volgende les: keuzes maken met if en else (D1.5).
Klaarleggen: wisbordjes en stiften, werkblad D1.4 (één per leerling), briefjes voor het exit-ticket. Computers met Python (bijvoorbeeld Thonny) voor het zelfstandig werken.
-->

---
clicks: 1
---

# Je typt 7. Wat komt er op het scherm?

```python
tekst = input("Getal? ")
getal = int(tekst)
dubbel = getal + getal
print(dubbel)
```

<Keuze :opties="['77', '14', '7 7', 'een foutmelding']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit D1.3: input() geeft tekst, int() maakt er een getal van.
Iedereen schrijft een letter, op mijn teken tegelijk omhoog. Daarna pas klikken.
Wie A kiest, slaat regel 2 over: zonder int() was het 77 geweest. Vraag: "Welk type zit er in getal?"
Brug: "We kunnen nu getallen vragen, maar alleen nog optellen. Vandaag de rest van de rekenmachine."
Tweede vraag mondeling, uit S.2: "Wat deed je na elke stap met de plek van de robot?" (de nieuwe plek opschrijven en daarmee verder). Ik wacht minstens drie seconden en kies een leerling met een naamstokje.
-->

---
layout: statement
---

# Een filmmarathon duurt 200 minuten

Hoeveel uur en hoeveel minuten is dat? Schrijf het op je wisbordje.

<!--
ONTDEKKEN (0:03 tot 0:05). Uit het hoofd, alleen, dertig seconden. Dan tegelijk omhoog: 3 uur en 20 minuten.
Ik vraag twee leerlingen: "Hoe heb je dat gedaan?" Ik luister naar: "60 past er drie keer in", "180, en dan heb je er nog 20 over".
Ik schrijf hun woorden op het bord: "hoe vaak past het" en "wat blijft over". Nog geen tekens.
-->

---
clicks: 1
---

# Python deelt 200 door 60

```python
print(200 / 60)
```

<div v-click>

```text
3.3333333333333335
```

Het klopt. Maar is dit het antwoord dat jij gaf?

</div>

<!--
ONTDEKKEN (0:05 tot 0:07). Eerst voorspellen: "Wat komt er op het scherm?" Veel leerlingen zeggen 3, of 3,2 (3 uur 20).
Klik. Delen schrijf je in Python met een schuine streep. De uitkomst is een kommagetal.
"3,33 uur. Hoeveel minuten is dat laatste stukje? Niet 33." Niemand zegt "de film duurt 3,33 uur".
De gewone deling geeft dus niet wat jullie in je hoofd deden. Wat deden jullie dan wel?
De 5 aan het eind is een afrondverschil van de computer. Daar ga ik nu niet op in.
-->

---
clicks: 6
---

# Hoe vaak past 60 in 200?

<Verdeel :totaal="200" :per="60" groep="uur" eenheid="minuten" />

<!--
ONTDEKKEN (0:07 tot 0:11). Dit is wat de leerlingen in hun hoofd deden, nu als beeld. Eerst voorspellen, dan klikken. Ik zeg waar de klas op let: wat er over is als er geen heel uur meer in past. Een leerling verklaart waarom er twee antwoorden zijn.
Verbinding: de balk en de tekens // en % zijn dezelfde verdeling in twee weergaven, plaatje en code.
Klik 1, 2, 3: steeds een heel uur eraf. Ik vraag na elke klik: "Past er nog een in?"
Klik 4: 20 over. Daar past geen heel uur meer in. Twee antwoorden dus: 3 hele keren, en 20 over.
Nu pas de namen. Klik 5: "hoe vaak past het" schrijf je in Python met twee schuine strepen: 200 // 60 is 3.
Klik 6: "wat blijft over" schrijf je met een procentteken: 200 % 60 is 20. Dat heet de rest. Het heeft niets met procenten te maken.
Vraag: "Waar ken je dit van?" Delen met rest van de basisschool: 200 : 60 = 3 rest 20.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Uitkomst en type van een som voorspellen
- Een som stap voor stap uitrekenen
- Verdelen in hele keren en een rest

</Stagger>

<!--
DOELEN (0:11 tot 0:12). De doelen komen na de puzzel: de leerlingen hebben // en % dan al zelf nodig gehad.
Per doel een werkwoord en hoe je het laat zien. Dat zijn de criteria: ik kom er bij het exit-ticket op terug.
Waarom dit ertoe doet: elk programma rekent. Een prijs met korting, een score, de tijd die nog over is. Python rekent precies volgens vaste regels. Wie die regels kent, schrijft sommen die doen wat hij bedoelt.
-->

---
clicks: 1
---

# Wat zijn 17 // 5 en 17 % 5?

Je verdeelt 17 snoepjes over zakjes van 5.

<Keuze :opties="['3 en 2', '3.4 en 0', '2 en 3', '3 en 5']" :goed="0" />

<!--
CONTROLE 1 (0:12 tot 0:14). Wisbordjes, tegelijk omhoog.
Goed is A: 5 past 3 keer in 17 (dat is 15), en er blijven 2 over. Drie volle zakjes, twee snoepjes los.
Wie B kiest, deelt gewoon: dat is 17 / 5.
Wie C kiest, haalt de twee tekens door elkaar.
Wie D kiest, weet wat // doet maar niet wat de rest is.
Heeft minder dan 80% het goed, doe het dan nog een keer met een balk op het bord, 14 // 4 en 14 % 4 (3 en 2).
-->

---
clicks: 4
---

# Wat komt eruit? Schrijf het op

<Voorspel :rijen="[
  { code: '7 / 2', uit: '3.5', bij: 'gewoon delen' },
  { code: '6 / 2', uit: '3.0', bij: 'ook dit is een kommagetal' },
  { code: '7 // 2', uit: '3', bij: 'hele keren, een heel getal' },
  { code: '7 % 2', uit: '1', bij: 'de rest' },
]" />

<!--
UITLEG stap 2 en CONTROLE 2 (0:14 tot 0:17). Eén nieuw idee: delen met één schuine streep geeft altijd een kommagetal (float).
Per rij: de klas schrijft de voorspelling op, omhoog, dan klikken.
De verrassing zit in rij 2: 6 / 2 is 3.0, niet 3. Vraag: "Welk type is 3.0?" Een float, dat weten ze uit D1.3.
Regel om te onthouden: / geeft altijd een float, ook als het precies uitkomt. // geeft bij hele getallen een int.
Had minder dan 80% rij 2 goed? Dan één extra som op het wisbordje voordat ik doorga: wat print print(10 / 5)? Goed is 2.0, met een punt.
Nog niet: negatieve getallen bij // en %, delen door nul.
-->

---
clicks: 3
---

# Keer schrijf je met één sterretje, macht met twee

<Voorspel :rijen="[
  { code: '6 * 7', uit: '42', bij: '6 keer 7' },
  { code: '3 ** 2', uit: '9', bij: '3 tot de macht 2: 3 keer 3' },
  { code: '2 ** 3', uit: '8', bij: '2 keer 2 keer 2' },
]" />

<!--
UITLEG stap 3, de tekens (0:17 tot 0:19). Geen nieuw idee, twee nieuwe tekens. Op het toetsenbord staat geen maalteken: keer is een sterretje.
De klas zegt de uitkomst hardop, dan klik ik.
Let op bij 2 ** 3: dat is niet 2 keer 3. Wie 6 zegt, verwart macht met keer.
Min is gewoon het streepje. Daarmee hebben we alle zeven tekens: + - * / // % **.
-->

---
clicks: 4
---

# Is 2 + 3 * 4 nu 20 of 14?

<Uitrekenen expressie="2 + 3 * 4" />

<!--
UITLEG stap 3 en CONTROLE 3 (0:19 tot 0:22). Eén nieuw idee: Python rekent niet van links naar rechts, maar in een vaste volgorde.
Eerst kiezen op het wisbordje: 20 of 14? Tegelijk omhoog. Ik turf. Ik zeg waar de klas op let: welk stuk oplicht. Een leerling verklaart waarom dat stuk eerst aan de beurt is. Ik loop de som stap voor stap na en noem elke tussenwaarde hardop.
Elke stap is twee klikken: eerst licht het stuk op dat aan de beurt is, dan komt de kortere som eronder.
Klik 1: "Ik zoek het sterkste teken. Keer is sterker dan plus, dus 3 keer 4 is eerst."
Klik 2: "3 keer 4 is 12. Ik schrijf de som opnieuw op, met 12 op die plek."
Klik 3: "Nog één teken over, de plus."
Klik 4: "2 plus 12 is 14. Wie 20 had, rekende van links naar rechts. Python doet dat niet."
Dit kennen ze van wiskunde. Python houdt zich aan dezelfde afspraak.
-->

---

# Python rekent in een vaste volgorde

1. Haakjes `( )`
2. Machten `**`
3. Keer en delen `*` `/` `//` `%`
4. Plus en min `+` `-`

Keer en delen zijn even sterk, plus en min ook. Dan van links naar rechts.

<!--
UITLEG stap 3, de regel (0:22 tot 0:23). De regel van net, nu compleet. Dit is dezelfde volgorde als bij wiskunde.
Nieuw is alleen dat // en % bij keer en delen horen.
Deze slide staat ook op het werkblad. Ik laat hem niet uit het hoofd leren: bij twijfel zet je haakjes.
-->

---
clicks: 6
---

# Klopt dit gemiddelde van 7, 8 en 6?

<Uitrekenen expressie="7 + 8 + 6 / 3" />

<!--
VOORDOEN, hardop denken (0:23 tot 0:25). Eén klik per denkstap.
Voor klik 1: "Iedereen schrijft eerst de uitkomst op. Wie klaar is, schrijft de som zo op dat er wel 7.0 uitkomt."
Ik zeg bij elke stap dezelfde twee zinnen: "Welk teken is het sterkst?" en "Wat komt ervoor in de plaats?"
Klik 1 en 2: "Delen gaat voor plus: 6 gedeeld door 3 is 2.0. Met een punt, want delen geeft altijd een kommagetal."
Klik 3 en 4: "Twee plussen, even sterk: van links naar rechts. 7 plus 8 is 15."
Klik 5 en 6: "15 plus 2.0 is 17.0. Kan het gemiddelde van een 7, een 8 en een 6 een 17 zijn? Nee. Alleen de 6 is door 3 gedeeld."
"Wat moet er anders?" Laat een leerling het zeggen: eerst alles optellen, dan pas delen.
-->

---
clicks: 6
---

# Met haakjes bepaal jij de volgorde

<Uitrekenen expressie="(7 + 8 + 6) / 3" />

<!--
VOORDOEN, hardop denken (0:25 tot 0:27). Dezelfde som met haakjes. Vanaf klik 3 zegt de klas de twee zinnen mee.
Klik 1 tot 4: "Haakjes gaan voor alles. Binnen de haakjes van links naar rechts: 15, dan 21." De haakjes verdwijnen zodra er nog maar één getal tussen staat.
Klik 5 en 6: "21 gedeeld door 3 is 7.0. Dezelfde getallen, een andere volgorde. Met haakjes bepaal ik de volgorde."
Ik zeg erbij: "Twijfel je, zet dan haakjes. Te veel haakjes is nooit fout."
-->

---
clicks: 1
---

# Wat is de uitkomst van 10 - 4 / 2?

<Keuze :opties="['3.0', '8.0', '8', '3']" :goed="1" />

<!--
CONTROLE 4 (0:27 tot 0:28). Wisbordjes, tegelijk omhoog.
Goed is B: eerst 4 / 2 = 2.0, dan 10 - 2.0 = 8.0.
Wie A kiest, rekent van links naar rechts: (10 - 4) / 2.
Wie C kiest, heeft de volgorde goed maar vergeet dat / een kommagetal geeft.
Wie D kiest, maakt beide fouten.
Heeft minder dan 80% het goed, schrijf dan 10 - 4 / 2 samen op het bord uit, regel voor regel zoals op de vorige slides.
-->

---
clicks: 5
---

# Een expressie wordt altijd eerst één waarde

Een expressie is code die Python uitrekent tot één waarde.

<Uitrekenen expressie="minuten // 60" :vars="{ minuten: 200 }" doel="uren" />

<!--
UITLEG stap 4 (0:28 tot 0:31). Eén nieuw idee, en een nieuw woord. Een expressie is een stukje code dat Python uitrekent tot één waarde: 2 + 3 * 4, minuten // 60, maar ook alleen 14.
In het vakje minuten zit 200. Voorspel: wat zit er straks in het vakje uren?
Klik 1 en 2: Python kijkt eerst in het vakje en zet de waarde op de plek van de naam.
Klik 3 en 4: dan rekent hij de som uit tot er één waarde over is.
Klik 5: nu pas gaat die waarde het vakje in. In het vakje zit 3, niet de som.
Verbinding: dit zagen we al bij x = x + 1 in D1.2: eerst rechts uitrekenen. Het geldt overal waar een expressie staat, ook tussen de haakjes van print().
CONTROLE 5, wisbordje: "Is de hele regel uren = minuten // 60 een expressie, ja of nee?" (nee: alleen minuten // 60 is de expressie; de regel bewaart de waarde in uren).
-->

---
clicks: 1
---

# Samen: reken uit zoals Python

Werkblad opdracht 1. Elke stap op een nieuwe regel.

<div style="font-family: var(--f-mono); font-size: 32px; font-weight: 700; margin-top: 24px">1 + 2 ** 3 / 4</div>

<div v-click class="les-bijschrift" style="font-size: 24px; color: var(--c-ink); margin-top: 24px">

Opdracht 1d: schrijf de uitkomst op je wisbordje.

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 6 (0:31 tot 0:36). Op papier.
1a (20 - 4 * 3) schrijf ik op het bord uit, de klas zegt voor. 1b en 1c in tweetallen. 1d alleen: dat is de som op deze slide.
Dan klikken en op het wisbordje: de uitkomst van 1d. Goed: 3.0 (eerst 2 ** 3 = 8, dan 8 / 4 = 2.0, dan 1 + 2.0).
Wie 3 schrijft, vergeet dat / een kommagetal geeft. Wie 6.75 schrijft, rekent van links naar rechts. Wie 2.5 schrijft, leest ** als keer.
Heeft minder dan 80% het goed, doe dan 1d samen op het bord en laat daarna pas zelfstandig werken beginnen.
-->

---

# Nu jij: werk verder op het werkblad

- Havo: 2, 3 en 4
- Vwo: 4, 5a en 5b
- De eerste twee minuten werk je alleen
- Vast? Lees een hint, dan je buur

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Klaar? Opdracht 7 of 5e. Thuis havo: 4 afmaken en 6. Thuis vwo: 5b afmaken, 5c, 5d en 6.

</div>

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:36 tot 0:46). Begin pas als controle 4 en 6 goed gingen.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (een hint op het werkblad, dan je buur, dan ik), het werk (ik kijk mee; wat niet af is en opdracht 6 doe je thuis) en klaar (opdracht 7 of 5e).
Na de eerste twee minuten ga ik naar wie controle 4 of 6 fout had: samen doen we opdracht 3. Over de aanpak vraag ik: "Hoe controleer je dat?" of "Wat is je volgende stap?"
Opdracht 3 en 5b zijn op de computer.
Veel gezien: / gebruiken waar // moet, en int() vergeten bij de invoer.
Huiswerk: havo maakt opdracht 4 af, vwo opdracht 5c en 5d, en 5b als dat niet af is. Opdracht 6 is voor iedereen. Opdracht 7 en 5e zijn extra.
-->

---

# Laat zien wat je meeneemt

1. Wat is de uitkomst van `3 + 4 * 2`? En van `(3 + 4) * 2`?
2. Wat print `print(9 / 3)`? En `print(9 // 2, 9 % 2)`?
3. Een film duurt 135 minuten. Schrijf de expressie voor de hele uren en die voor de minuten die overblijven.
4. Wat snap je nog niet helemaal?

<!--
EXIT-TICKET (0:46 tot 0:50). Op een briefje, naam erop, inleveren bij de deur.
Antwoorden: 1) 11 en 14. 2) 3.0, en 4 1. 3) 135 // 60 (dat is 2) en 135 % 60 (dat is 15).
Na de les noteer ik per antwoord het percentage. Heeft minder dan 80% vraag 3 goed, dan teken ik bij de ophaalvraag van D1.5 de balk op het bord.
-->

---
layout: end
---

# En als je programma moet kiezen?

Volgende les: if en else

<!--
AFSLUITING, terwijl ik de briefjes ophaal. Vooruitblik op D1.5. Je programma kan nu vragen en rekenen, maar doet altijd hetzelfde. Volgende les laat je het kiezen: is het getal even of oneven? Daar heb je de rest van vandaag voor nodig.
-->

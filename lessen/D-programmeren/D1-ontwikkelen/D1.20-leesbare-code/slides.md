---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "D1.20 Leesbare code schrijven"
info: Informatica havo/vwo, domein D Programmeren, subdomein D1 Ontwikkelen.
layout: cover
---

# Leesbare code schrijven

Snapt iemand anders wat jij schreef?

<!--
VOORAF. Les D1.20. Vorige les: een groot programma opdelen (D1.19). Volgende les: bibliotheken, code van anderen gebruiken (D1.21).
Klaarleggen: wisbordjes en stiften, werkblad D1.20 (één per leerling), briefjes voor het exit-ticket. Computers met Python (bijvoorbeeld Thonny) voor het zelfstandig werken. Deel het werkblad pas uit bij slide 15: bovenaan staat het programma van slide 4.
Lees vooraf de exit-tickets van D1.19, vraag 2: wie daar bij "eruit" een print noemde, vraag ik bij de ophaalvraag door.
-->

---
clicks: 1
---

# De functie heet tel_onvoldoendes. Wat komt eruit?

Je geeft hem een lijst met cijfers.

<Keuze :opties="['Een getal', 'Een lijst', 'True of False', 'Niets, hij print']" :goed="0" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit D1.19: de functiekaart (naam, erin, eruit).
Iedereen schrijft een letter, op mijn teken tegelijk omhoog. Daarna pas klikken.
Goed is A: het aantal onvoldoendes, een getal.
Wie B kiest, denkt dat de onvoldoendes zelf terugkomen. Wie C kiest, verwart hem met is_over. Wie D kiest, haalt print en return door elkaar: ik vraag hier de leerlingen door die dat op het exit-ticket van D1.19 ook deden.
Tweede vraag, mondeling, uit S.2: "Je schreef twaalf regels korter op met herhaal 4 keer. Hoeveel regels schrijf je dan, en hoeveel opdrachten voert de robot uit?" Vier regels, en de robot doet nog steeds twaalf opdrachten. Ik wacht minstens drie seconden en kies de leerling met een naamstokje.
Brug: "Je hebt de code van deze functie niet gezien. Toch wist bijna iedereen het. Waardoor?" Door de naam. "En als hij f2 had geheten?"
-->

---

# Waar is dit programma voor?

Schrijf één zin op je wisbordje. Eén minuut.

<Opknappen :vast="0" />

<!--
ONTDEKKEN (0:03 tot 0:06). Wisbordje, alleen. Opdracht: "Schrijf in één zin op waar dit programma voor is. Niet wat elke regel doet: waar gebruik je het voor?" Eén minuut, ik houd de tijd bij.
Bordjes omhoog. Ik lees er een paar voor. Ik verwacht: "het vermenigvuldigt twee getallen en haalt er soms 15 af". Dat is wat er staat, niet waar het voor is.
Tweede vraag, mondeling: "De korting gaat van 15 naar 20. Welke regel verander je?" Niemand kan het weten: welk getal is de korting?
Ik verklap niets en ga naar de volgende slide.
-->

---

# En dit programma? Tien seconden

<Opknappen :vast="5" />

<!--
ONTDEKKEN (0:06 tot 0:08). Zelfde opdracht, tien seconden. Bordjes omhoog: kaartjes met groepskorting.
"De korting gaat van 15 naar 20. Welke regel verander je?" Regel 3. Iedereen ziet het.
Dan de vraag waar het om gaat: "Welk van de twee programma's vindt de computer beter?" Laat de klas kiezen. Dan naar de volgende slide.
-->

---
layout: statement
clicks: 1
---

# Voor de computer zijn ze <Marker>precies gelijk</Marker>

<div v-click>

Invoer 12 geeft bij allebei 135.0. Het verschil is er alleen voor mensen.

</div>

<!--
ONTDEKKEN (0:08 tot 0:10). Eerst voorspellen: "Ik typ bij allebei 12 in. Wat komt eruit?" De klas let op de uitvoer van beide programma's. 12 keer 12,50 is 150, min 15 is 135. Dan klikken.
Het is hetzelfde programma. De computer kijkt niet naar namen, commentaar of witregels.
Een leerling zegt in eigen woorden waarom het tweede toch beter is. Dan de naam: leesbare code. Code schrijf je één keer en lees je tien keer: je klasgenoot, je docent, en jijzelf over drie weken.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Betere namen geven aan vakjes en functies
- Commentaar nuttig, overbodig of fout noemen
- Een programma in drie vaste delen zetten

</Stagger>

<!--
DOELEN (0:10 tot 0:11). De doelen komen na de twee programma's: de leerlingen hebben het verschil dan zelf gevoeld.
Waarom dit ertoe doet: over twee lessen begint het practicum. Je werkt vier lessen aan één programma, en iemand anders moet het kunnen lezen en beoordelen. Na een week ben je zelf ook "iemand anders".
-->

---
clicks: 2
---

# Een naam zegt wat het is

<Opknappen />

<!--
UITLEG stap 1 en VOORDOEN, hardop denken (0:11 tot 0:15). Eén nieuw idee: een naam zegt wat er in het vakje zit, of wat de functie doet. Ik knap het eerste programma op. Ik loop de code regel voor regel na en noem de waarden hardop.
Stand 0: "Ik begin bij a. Wat zit erin? Ik kijk waar hij vandaan komt: regel 6, de gebruiker typt een aantal. Dus a wordt aantal. b is 12,50, een prijs, en c is het totaal."
Klik 1: "Ik verander de naam op elke plek waar hij staat. Vergeet ik er één, dan krijg ik een NameError." Wijs op het vakje rechts: zelfde invoer, zelfde uitvoer. Na elke verandering voer ik uit.
Klik 2: "Een functie doet iets. Dus de naam begint met een werkwoord: bereken_totaal." Kleine letters, woorden aan elkaar met een onderstreepje.
Zeg erbij: de computer begrijpt de naam niet. Een vakje dat totaal heet, telt niet vanzelf iets op.
-->

---
clicks: 1
---

# Je telt de foute antwoorden. Welke naam is het best?

<Keuze :opties="['<code>x</code>', '<code>fout</code>', '<code>aantal_fout</code>', '<code>het_aantal_foute_antwoorden_tot_nu</code>']" :goed="2" />

<!--
CONTROLE 1 (0:15 tot 0:17). Wisbordjes, tegelijk omhoog.
Goed is C: je ziet dat het een aantal is, en waarvan.
Wie A kiest: kort, maar je moet de rest van de code lezen om te weten wat erin zit. Wie B kiest: beter, maar is het een aantal, een tekst of True/False? Wie D kiest: klopt, maar zo lang dat de regels onleesbaar worden. Een naam is zo lang als nodig, niet langer.
Uitzondering die ik noem: een teller in een korte lus mag i heten, dat is een afspraak die iedereen kent.
Minder dan 80% goed: nog een voorbeeld op het bord (de naam van de speler: n, naam of speler_naam?).
-->

---
clicks: 1
---

# Een getal met betekenis krijgt een naam

<Opknappen :start="2" />

<!--
UITLEG stap 2 en VOORDOEN (0:17 tot 0:19). Eén nieuw idee: een getal dat iets betekent, zet ik bovenaan in een vakje met een naam in hoofdletters. Dat heet een constante.
Voor de klik: "Welke getallen betekenen hier iets?" 10, 15 en 12.5. Een leerling verklaart waarom juist deze getallen een naam krijgen.
Klik: "Drie vakjes bovenaan. De hoofdletters zijn een afspraak tussen programmeurs: dit vakje verander ik nergens in het programma. Gaat de korting naar 20, dan pas ik één regel aan, bovenaan."
In D1.12 zei ik: een functie kijkt liever niet naar vakjes van het hoofdprogramma. Een constante is de uitzondering: je spreekt af dat je hem nergens verandert. Python houdt je niet tegen, dus je moet je er zelf aan houden.
-->

---
clicks: 1
---

# Welk getal verdient een naam?

<Keuze :opties="['De 5.5 in <code>cijfer &lt; 5.5</code>', 'De 1 in <code>score + 1</code>', 'De 0 in <code>totaal = 0</code>', 'De 2 in <code>getal * 2</code>']" :goed="0" />

<!--
CONTROLE 2 (0:19 tot 0:21). Wisbordjes, tegelijk omhoog.
Goed is A: 5.5 is de grens voor een voldoende. Dat is een afspraak die kan veranderen, en die je aan het getal niet ziet. Bijvoorbeeld VOLDOENDE_VANAF = 5.5.
Wie B, C of D kiest, denkt dat elk getal een naam moet krijgen. Eén erbij tellen, beginnen bij nul en verdubbelen zeggen zelf al wat ze doen.
Toets: zou iemand zich afvragen "waarom juist dit getal?" Dan verdient het een naam.
Minder dan 80% goed: terug naar de vorige slide, bij elk van de drie getallen de vraag "waarom juist dit getal?".
-->

---
clicks: 1
---

# Commentaar zegt wat de code niet zegt

<Opknappen :start="3" />

<!--
UITLEG stap 3 en VOORDOEN (0:21 tot 0:23). Eén nieuw idee: commentaar herhaalt de code niet. Het zegt wat een functie doet (de functiekaart in één zin), of waarom iets zo moet.
In D1.1 leerde je dat alles na een # voor mensen is. Toen heb ik beloofd dat we later zouden kijken wanneer commentaar goed is. Dat is nu.
Klik: "Boven de functie zet ik één zin: wat doet hij? Dat is mijn functiekaart van vorige les. En bij regel 8: waarom trek ik de korting één keer af, en niet per kaartje? Dat zie je niet aan de code. Dus dat schrijf ik op."
"Wat ik niet opschrijf: # trek de korting af. Dat staat er al."
-->

---
clicks: 1
---

# Welke commentaarregel is nuttig?

Hij staat boven de regel `prijs = prijs * 1.21`

<Keuze :opties="['<code># keer 1.21</code>', '<code># reken</code>', '<code># 21% btw erbij</code>', '<code># een variabele</code>']" :goed="2" />

<!--
CONTROLE 3 (0:23 tot 0:25). Wisbordjes, tegelijk omhoog.
Goed is C: die zegt wat het getal betekent. Dat zie je niet aan 1.21.
Wie A kiest: dat staat er al, het commentaar herhaalt de code. Wie B kiest: zegt niets. Wie D kiest: uitleg over Python, niet over dit programma.
Vervolgvraag: "Kan het ook zonder commentaar?" Ja: BTW = 1.21 als constante. Een goede naam is beter dan commentaar.
Minder dan 80% goed: samen bij elke optie de vraag "weet ik nu iets wat ik niet aan de code zag?".
-->

---
clicks: 1
---

# Elk programma heeft dezelfde opbouw

<Opknappen :start="4" />

<!--
UITLEG stap 4 (0:25 tot 0:27). Eén nieuw idee: een vaste volgorde. Eerst de constanten, dan de functies, dan het hoofdprogramma. Tussen de delen een witregel.
Voor de klik: "Uit welke drie soorten regels bestaat dit programma?"
Klik: "Wie mijn programma opent, weet waar hij moet zoeken. Het hoofdprogramma staat altijd onderaan: daar lees je wat het programma doet. De functies erboven: daar lees je hoe."
De volgorde is niet alleen netjes. Python leest van boven naar beneden: een functie moet bekend zijn voor het hoofdprogramma hem aanroept (D1.10).
Volgende les komt er bovenaan nog één soort regel bij.
-->

---
clicks: 1
---

# Wat staat er onderaan je programma?

<Keuze :opties="['De constanten', 'Het hoofdprogramma', 'De functies', 'Het commentaar']" :goed="1" />

<!--
CONTROLE 4 (0:27 tot 0:28). Wisbordjes, tegelijk omhoog.
Goed is B. De volgorde is: constanten, functies, hoofdprogramma.
Wie C kiest: dan roept het hoofdprogramma een functie aan die Python nog niet kent, en volgt een NameError. Wie A kiest: constanten staan juist bovenaan, daar vindt iedereen ze terug. Wie D kiest: commentaar staat bij de regel waar het over gaat.
Minder dan 80% goed: de drie delen op het bord, een leerling zet ze in de goede volgorde en zegt waarom.
Wie vooruitloopt: "Mag een constante ook tussen twee functies staan? Doet het programma het dan nog?" Ja, als hij er maar staat vóór de aanroep. Netjes is het niet.
-->

---
clicks: 1
---

# Samen: knap dit programma op

Werkblad opdracht 1. Eerst de namen, dan de constante, dan de opbouw.

<p v-click>Schrijf op je wisbordje jouw naam voor de functie <code>g</code>.</p>

<!--
BEGELEIDE INOEFENING en CONTROLE 5 (0:28 tot 0:34). Werkblad opdracht 1: een programma dat telt hoeveel mensen 18 of ouder zijn.
1a: de naam voor l doe ik voor op het bord (ik doe). "Wat zit erin? Ik kijk bij de aanroep: een lijst met getallen. Ze worden vergeleken met 18. Het zijn leeftijden." De andere drie namen in tweetallen (wij doen).
1b: de naam voor de functie, alleen (jij doet). Dan klikken: de naam op het wisbordje.
Goed: tel_volwassenen, of een andere naam met een werkwoord die zegt wat er geteld wordt. tel alleen is te vaag, volwassenen is geen werkwoord, bereken_n zegt niets.
1c tot en met 1e: de constante en de opbouw, alleen. Ik vraag twee leerlingen naar hun constante.
Minder dan 80% goed bij de naam: drie namen van bordjes op het bord, de klas kiest de beste en zegt waarom.
-->

---

# Nu jij: maak code leesbaar

- Havo: opdracht 2, dan 3a tot en met 3c
- Vwo: opdracht 3b tot en met 3d, dan 4
- Eerste twee minuten alleen, zonder hulp
- Vast? Lees een hint, vraag je buur

Thuis havo: 3d, 3e en 5. Thuis vwo: 3e, 4d, 4e en 5. Klaar? Opdracht 6.

<Timer :minuten="12" />

<!--
ZELFSTANDIG WERKEN (0:34 tot 0:46). Begin pas als controle 5 goed ging.
Opdracht 2 is op papier, opdracht 3 op de computer: de leerlingen typen een onleesbaar programma over en geven het tijdens het typen betere namen. De uitvoer moet 21 en 53 blijven.
Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Ik let op wie een naam op één plek verandert en de NameError niet snapt.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst een hint, dan je buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 6).
Wie bij controle 5 fout had, werkt eerst met mij aan opdracht 2a of 3b. Ik vraag bij het rondlopen "Hoe controleer je dat je uitvoer nog gelijk is?".
De hints staan op het werkblad. Helpt een hint en je buur niet, dan kom ik.
Thuis: havo maakt 3d, 3e en 5, vwo 3e, 4d, 4e en 5.
-->

---

# Laat zien wat je meeneemt

Deze functie rekent de prijs met btw uit van n producten.

```python
def f(p, n):
    return p * n * 1.21
```

1. Geef f, p en n een betere naam
2. Is `# vermenigvuldig p met n` nuttig? Waarom?
3. Zet in volgorde: functies, hoofdprogramma, constanten
4. Wat snap je nog niet?

<!--
EXIT-TICKET (0:46 tot 0:50). Op een briefje, naam erop, inleveren bij de deur.
Goed: 1) bijvoorbeeld bereken_prijs_met_btw(prijs, aantal) (doel 1); 2) nee, het herhaalt de code (doel 2); 3) constanten, functies, hoofdprogramma (doel 3).
Wie bij vraag 1 ook een constante voor 1.21 noemt, krijgt een compliment.
Na de les noteer ik per antwoord het percentage. Is minder dan 80% goed bij vraag 2, dan zet ik aan het begin van de volgende les, voordat die begint, één voorbeeld van overbodig en één van nuttig commentaar op het bord. Wie het commentaar nuttig vindt, krijgt het briefje terug met één vraag erop: "Wat weet je door dit commentaar dat je niet aan de code zag?"
-->

---
layout: end
---

# Moet je alles zelf schrijven?

Volgende les: bibliotheken, code van anderen gebruiken

<!--
AFSLUITING (0:50, terwijl ik de briefjes ophaal). Vooruitblik op D1.21. Je kunt nu een programma opdelen en leesbaar opschrijven. Maar sommige functies heeft iemand anders al voor je gemaakt.
-->

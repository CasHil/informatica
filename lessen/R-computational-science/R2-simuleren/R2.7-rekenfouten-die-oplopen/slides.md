---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "R2.7 Afrondingsfouten die oplopen"
info: Informatica vwo, keuzethema R Computational science, subdomein R2 Simuleren.
layout: cover
---

# Rekenfouten die oplopen

Wanneer een kleine afronding groot wordt

<!--
Les R2.7 (alleen vwo). Bouwt voort op C4.3 (kommagetallen, afronden) en op de tijdstap uit R1.3 en de simulaties van R2.
Ik leg klaar: wisbordjes en stiften, werkblad R2.7 (één per leerling), exit-tickets. Computers met Python (bijvoorbeeld Thonny) voor het zelfstandig werken.
-->

---
clicks: 1
---

# Wat print dit?

```python
print(0.1 + 0.2 == 0.3)
```

<Keuze :opties="['True', 'False', '0.3', 'foutmelding']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit C4.3: een computer bewaart 0,1 niet precies. Brug naar R1.3: "Daar telden we geen 0,1 bij de tijd op. Vandaag zie je waarom."
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: B (False). Wie A kiest, rekent zoals op papier. Wie C kiest, ziet alleen de som: Python laat 0.30000000000000004 zien, niet 0.3. Wie D kiest, denkt dat een onmogelijke vergelijking een fout geeft; Python rekent gewoon door.
Vervolgvraag: "Hoe groot is dat verschil ongeveer?" Heel klein, ongeveer 5,6 keer 10 tot de min 17. Vandaag: wat gebeurt er als je dat een miljoen keer herhaalt?
Tweede vraag mondeling, uit D1.8: "Hoe vaak draait for stap in range(10)?" (tien keer, stap van 0 tot en met 9). Ik heb dat straks nodig bij de som. Ik wacht minstens drie seconden en kies met een naamstokje.
-->

---
clicks: 1
---

# Tel tien keer 0,1 op

```python
som = 0.0
for stap in range(10):
    som = som + 0.1
print(som == 1.0)
print(abs(som - 1.0))
```

<div v-click>

```text
False
1.1102230246251565e-16
```

`e-16` betekent: keer 10⁻¹⁶. Een heel klein getal.

</div>

<!--
ONTDEKKEN (0:03 tot 0:05). Eerst voorspelt de klas: iedereen schrijft True of False op het wisbordje en houdt het op mijn teken tegelijk omhoog. Ik tel de stemmen. Dan pas klik ik.
De uitkomst: False. De afwijking is 1,1 keer 10 tot de min 16. abs() geeft het verschil zonder min-teken: "hoe ver zit je ernaast", niet "naar welke kant". Dat kennen ze uit C4.3 en R2.3, ik herhaal het in één zin.
Ik vraag: "Is dat erg?" Nee, zo klein. Maar wat als je niet 10 keer optelt?
-->

---
clicks: 6
---

# Hoe groot wordt de afwijking?

<FoutSpoor />

<!--
ONTDEKKEN (0:05 tot 0:11). Eerst voorspelt de klas: "Na een miljoen keer 0,1 optellen: hoe ver zit je naast 100000?" Ze kiezen op het wisbordje: een miljoenste, een duizendste of 1? Dan klik ik.
Eén klik per rij. Eerst laat ik steeds een leerling de afwijking schatten, dan klik ik. Ik wijs op de exponent erachter: -16, -14, -12, -10, -8, -6.
Vragen die helpen: "Wat gebeurt er met de afwijking als je tien keer zoveel stappen doet?" "Zie je een patroon in de exponenten?" Ze lopen telkens twee omhoog: dat is een factor 100.
De klas let op de exponent achter elke afwijking. Na de laatste rij verklaart een leerling het patroon in eigen woorden. Ik zeg de naam van het idee nog niet.
-->

---
layout: statement
build: words
---

# Tien keer zoveel stappen, <Marker>honderd keer</Marker> zoveel fout

<!--
ONTDEKKEN (0:11). De ontdekking in één zin, net door de klas gevonden. Het is een ruwe regel: in deze som was de factor bij tien keer meer stappen steeds tussen 70 en 180.
Ik zeg: de fout loopt op. Waarom, zien we nu.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- De afwijking met abs berekenen
- Uitleggen waarom een lus te lang draait
- Een tijdlus herschrijven met stapteller

</Stagger>

<!--
DOELEN (0:11 tot 0:12). Elk doel heeft een werkwoord en zegt hoe je het laat zien. Waarom: een simulatie rekent met een tijdstap en herhaalt hem duizenden of miljoenen keer. Wie weet hoe de afrondfout oploopt, vertrouwt een uitkomst niet blind en schrijft een lus die zich hierdoor niet laat misleiden.
Doel 1 komt terug bij controle 1 en in het exit-ticket, doel 2 bij controle 2 en in het exit-ticket, doel 3 bij controle 3 en in het exit-ticket.
-->

---
clicks: 4
---

# Elke stap rekent verder met de afgeronde som

<div style="font-size: 28px; line-height: 2">

<div v-click>som na 1 stap: <code>0.1</code></div>
<div v-click>som na 3 stappen: <code>0.30000000000000004</code></div>
<div v-click>som na 8 stappen: <code>0.7999999999999999</code></div>
<div v-click>som na 10 stappen: <code>0.9999999999999999</code></div>

</div>

<!--
UITLEG stap 1 (0:12 tot 0:15). Eén nieuw idee: de fout van een vorige stap wordt het begin van de volgende. Eén klik per rij; voordat ik klik, laat ik het getal voorspellen.
Bij klik 2 zeg ik: "Bij stap 3 rondt de computer voor het eerst naar boven af. Dat 0.30000000000000004 is nu mijn nieuwe som."
Bij klik 3 zeg ik: "Bij stap 8 zit ik eronder. Elke volgende stap telt 0,1 bij de som die er al staat en rondt weer af. De kleine fouten van vorige stappen zijn niet weg: ze zitten in de som."
Na klik 4 verklaart een leerling waarom de som niet precies 1 is. De klas let op de laatste cijfers van de som.
Wat ik weglaat: waar de afwijking precies vandaan komt in de bits (zie C4.3), en waarom de fouten soms elkaar opheffen.
-->

---
clicks: 1
---

# Na 1000 stappen is de afwijking 1,4 · 10⁻¹². En na 10 000?

<Keuze :opties="['1,4 · 10⁻¹⁰', '1,4 · 10⁻¹¹', '1,4 · 10⁻¹²', '1,4 · 10⁻⁹']" :goed="0" />

<!--
CONTROLE 1 (0:15 tot 0:16). Doel 1. Alle wisbordjes gaan tegelijk omhoog. Goed is A: tien keer zoveel stappen, honderd keer zoveel fout. De echte waarde is 1,6 keer 10 tot de min 10.
Wie B kiest, rekent tien keer zoveel fout. Wie C kiest, denkt dat de fout gelijk blijft. Wie D kiest, rekent duizend keer zoveel.
Mondeling erachteraan: "Een simulatie geeft 4,41 m en de meting is 4,9 m. Is dat de afwijking van vandaag? Ja of nee?" Goed: nee, vandaag gaat het om het verschil tussen een som en het getal dat het moet zijn. Wie ja zegt, verwart de fout van de tijdstap met de afrondfout.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 4 en lezen we samen de exponenten af: -16, -14, -12.
-->

---
clicks: 1
---

# Hoe vaak draait deze lus?

```python
t = 0.0
stappen = 0
while t < 1.0:
    t = t + 0.1
    stappen = stappen + 1
print(stappen)
```

<div v-click class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Antwoord: 11 keer. De tijdlijn op de volgende slide laat zien waarom.

</div>

<!--
UITLEG stap 2 (0:16 tot 0:17). Eerst voorspelt de klas: iedereen schrijft het aantal stappen op het wisbordje. Ik verwacht 10 als antwoord. Ik tel de antwoorden. Dan pas klik ik.
Dit is hoe een simulatie van 1 seconde met een tijdstap van 0,1 eruitziet (R1.3 telde stappen; hier telt de lus de tijd): de lus loopt "tot de tijd om is".
-->

---
clicks: 11
---

# Bijna 1 is nog kleiner dan 1

<TijdLus />

<!--
VOORDOEN, hardop denken (0:17 tot 0:20). Eén klik per stap, ik lees voor wat de computer doet. Ik loop de code regel voor regel na en noem de waarden van t hardop. De klas voorspelde op de vorige slide het aantal stappen en let nu op t bij stap 10; na klik 11 verklaart een leerling waarom de lus doorgaat. Haakt iemand af, dan ga ik terug naar slide 7. Ik ga rustig bij de eerste klikken, sneller tot klik 9 en weer rustig vanaf klik 10.
Bij klik 1 tot 9: "Stap k. t is nu ...; is dat kleiner dan 1,0? Ja, dus nog een ronde."
Bij klik 10: "Stap 10. Het zou nu 1,0 moeten zijn. Maar kijk: t is 0.9999999999999999. Is dat kleiner dan 1,0? Ja! Dus de computer doet nog een ronde."
Bij klik 11: "Stap 11. t is 1.0999999999999999. Nu pas is het niet meer kleiner. Elf stappen in plaats van tien."
Ik zeg: "Een simulatie van één seconde draait nu 1,1 seconde. Het is geen afwijking van een paar cijfers: de simulatie is een stap te lang."
-->

---
clicks: 1
---

# Hoe vaak draait de lus met while t < 0.8?

```python
t = 0.0
while t < 0.8:
    t = t + 0.1
```

<Keuze :opties="['7', '8', '9', '10']" :goed="2" />

<!--
CONTROLE 2 (0:20 tot 0:21). Doel 2. Alle wisbordjes gaan tegelijk omhoog. Goed is C, 9. Bij stap 8 is t 0.7999999999999999: kleiner dan 0,8, dus nog een ronde.
Wie B kiest, rekent zoals op papier. Wie A telt tot 0,7. Wie D kiest, past het antwoord van 1,0 toe op 0,8.
Ik vraag door: "Waarom is het bij 0.5 niet fout?" Stap 5 geeft precies 0.5. Soms klopt het, soms niet: je kunt er niet op bouwen.
Mondeling erachteraan: "Is één ronde van de lus hetzelfde als één seconde simulatietijd? Ja of nee?" Goed: nee, een ronde is één keer het blok; bij tijdstap 0,1 is dat een tiende seconde. Wie ja zegt, verwart rondes met seconden.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 10, klik 8.
-->

---
clicks: 6
---

# Eén keer vermenigvuldigen laat de fout niet oplopen

<FoutSpoor vergelijk />

<!--
UITLEG stap 3 (0:21 tot 0:23). Eén nieuw idee: bereken de tijd uit het aantal stappen in plaats van door op te tellen. Eén klik per rij: de rechterkolom laat de afwijking van aantal keer 0,1 zien. De klas voorspelt eerst en let op de rechterkolom: die blijft nul terwijl de linker groeit. Een leerling verklaart het verschil.
Ik zeg: "Bij vermenigvuldigen rond je één keer af. Bij optellen rondt de som elke stap opnieuw af, op de som van de vorige stap."
Let op: dat het nul is, is hier geen garantie. 3 * 0.1 geeft bijvoorbeeld 0.30000000000000004: ook vermenigvuldigen rondt af. Het verschil is dat de fout niet groeit. Voor deze zes aantallen is hij precies 0.
-->

---

# Tel hele stappen, reken de tijd uit

Zo'n lus heet een stapteller: hij telt hele stappen en rekent de tijd uit het stapnummer.

```python {all|2|3-4}
dt = 0.1
stappen = round(1.0 / dt)
for stap in range(stappen):
    t = (stap + 1) * dt
    print(stap + 1, t)
```

<!--
UITLEG stap 3 en VOORDOEN (0:23 tot 0:24). Eén klik per deel, hardop.
Bij klik 1: "Het aantal stappen reken ik één keer uit: duur gedeeld door de tijdstap. 1,0 gedeeld door 0,1 is 10,0. Ik gebruik round, want 0.3 / 0.1 is 2.9999999999999996 en round maakt daar gewoon 3 van."
Bij klik 2: "De lus telt hele stappen. Een geheel getal telt zonder afrondfout. De lus kan dus geen ronde te veel doen."
Ik zeg erbij: int(0.3 / 0.1) geeft 2, want int kapt af. Dus gebruik ik round.
Ik loop de code regel voor regel na en noem de waarden hardop; haakt iemand af, dan reken ik 0.3 / 0.1 voor op het bord.
Eén ding blijft: t zelf is niet perfect (0.30000000000000004 bij stap 3). Maar die fout groeit niet.
-->

---
clicks: 1
---

# Welke lus telt bij elke grens goed?

<Keuze :opties="['while t < grens: t = t + dt', 'for stap in range(round(grens / dt))', 'for stap in range(int(grens / dt))', 'while t != grens: t = t + dt']" :goed="1" />

<!--
CONTROLE 3 (0:24 tot 0:25). Doel 3. Alle wisbordjes gaan tegelijk omhoog. Goed: B.
Wie A kiest, draait een ronde te veel bij 0.8 (controle 2). Wie C kiest, vergeet dat int afkapt: bij 0.3 geeft dat 2 in plaats van 3. Wie D kiest, krijgt een lus die niet stopt: bij 1.0 wordt t nooit precies 1.0 (werkblad opdracht 3d).
Heeft minder dan 80% het goed, dan ga ik terug naar slide 13 en noem ik de drie tegenvoorbeelden.
-->

---

# Samen: loop de tijdstappen na

Opdracht 1 op het werkblad. Hoe vaak draait `while t < grens` met tijdstap 0,1?

| grens | wat je verwacht | wat de lus doet |
| --- | --- | --- |
| 0,8 | 8 | ? |
| 0,9 | 9 | ? |
| 0,5 | 5 | ? |

<!--
BEGELEIDE INOEFENING (0:25 tot 0:30) en CONTROLE 4. Opdracht 1. Op het werkblad staat de tabel met t na elke stap. 1a (grens 0,8: 9 ronden) doe ik voor, de klas zegt het mee. 1b (grens 0,9: 10 ronden) in tweetallen; wie twijfelt, krijgt een vraag: "Wat weet je nu al van ronde 8 en 9?" 1c (grens 0,5: 5 ronden, klopt wel) alleen.
Na 1c schrijft de klas het aantal ronden bij 0,5 op het wisbordje. Wie 6 schrijft, past de regel "altijd een te veel" toe. Dat klopt niet: soms is de som net goed.
Heeft minder dan 80% het goed, dan doe ik opdracht 1c samen en kort ik het zelfstandig werken in.
-->

---

# Werk nu zelf verder op het werkblad

- Iedereen: opdracht 2 en 3
- De eerste twee minuten werk je alleen
- Vast? Eerst je buur, dan ik
- Klaar? Opdracht 5 (extra)

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Thuis: opdracht 4 en 6.

</div>

<Timer :minuten="16" />

<!--
ZELFSTANDIG WERKEN (0:30 tot 0:46). Begin pas als controle 3 en 4 goed gingen. Ik zeg de zes punten: wat (opdracht 2 en 3; opdracht 4 en 6 zijn huiswerk), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer; opstarten van de computer duurt 2 minuten), hulp (buur, dan ik), het werk (ik kijk mee) en klaar (opdracht 5, extra).
Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden en vraag "Hoe controleer je dat?" of "Wat is je volgende stap?".
-->

---

# Wat neem je mee uit deze les?

1. Schrijf de regel die de afwijking van `som` ten opzichte van 100000.0 uitrekent.
2. Waarom draait `while t < 0.8` met tijdstap 0,1 negen keer?
3. Herschrijf die lus met een stapteller.

<!--
EXIT-TICKET (0:46 tot 0:50). Ze schrijven het op een briefje met hun naam en leveren dat bij de deur in.
Antwoorden: 1) abs(som - 100000.0). Doel 1. 2) De som rondt elke stap af en na 8 stappen is t 0.7999999999999999, kleiner dan 0,8: een ronde extra. Doel 2. 3) for stap in range(round(0.8 / 0.1)): met t = (stap + 1) * 0.1. Doel 3.
Ik sorteer de briefjes na de les op vraag 2 en noteer het percentage per antwoord.
-->

---
layout: end
---

# Tel hele stappen

Reken de tijd uit, tel hem niet op

<!--
AFSLUITING (0:49). Eén zin om mee te nemen. Er is geen vaste volgende les, dus ik beloof er niets over.
-->

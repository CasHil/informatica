---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "M2.7 Soepel regelen: een kamer op precies 20 graden"
info: Informatica vwo, keuzethema M Physical computing, subdomein M2 Besturen.
layout: cover
---

# Soepel regelen

Hoe houd je een kamer precies op 20 graden?

<!--
Les M2.7 (alleen vwo). Vorige les in het thema: M2.6 eindopdracht. Volgende les: M2.8 Meer taken tegelijk op één processor.
Klaarleggen: wisbordjes en stiften, werkblad M2.7 (één per leerling), exit-tickets, computers met Thonny en het bestand regelaar.py (materiaal/). Een micro:bit is niet nodig.
-->

---
clicks: 1
---

# De verwarming gaat uit bij 20 graden. En dan?

Wat doet de temperatuur in de kamer daarna?

<Keuze :opties="['Hij blijft precies 20', 'Hij stijgt nog even door', 'Hij daalt meteen', 'Hij schommelt zonder reden']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:04). Ophalen uit M2.2: aan/uit-regeling en traagheid. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: B. De verwarming is nog warm en geeft nog warmte af, dus de temperatuur loopt door. Dat heet traagheid.
Wie A kiest, ziet de verwarming als een knop zonder nawerking. Wie C kiest, denkt dat de verwarming na het uitzetten meteen koud is.
Vervolgvraag mondeling: "Wat gebeurt er dan als de kamer te warm is geworden?" De kamer koelt dan weer af, dus de regeling schakelt steeds aan en uit. Dat gaan we zo zien.
Tweede vraag mondeling, uit D1.11: ik schrijf def plus_tien(x): return x + 10 op het bord. "Wat print print(plus_tien(5) * 2)?" 30: de aanroep wordt vervangen door 15. Ik wacht minstens drie seconden en kies de leerling met een naamstokje.
-->

---
layout: statement
---

# Jij bent de regelaar

Elke drie minuten kies je een vermogen (hoe hard de verwarming werkt, 0 tot 100%). Houd de kamer op 20 graden.

<!--
ONTDEKKEN (0:04 tot 0:05). Ik zeg nog niets over "proportioneel". De klas is de regelaar en de volgende slide is het spel.
Afspraak: de klas kiest samen, ik klik. Eén leerling noteert de keuzes op het bord.
-->

---

# Houd de kamer op 20 graden

<HandRegelen />

<!--
ONTDEKKEN (0:05 tot 0:10). Bedien deze slide in het venster dat de klas ziet.
Ronde 1: de klas kiest voor elke drie minuten een vermogen (0, 25, 50, 75 of 100%). Tien keuzes, dus 30 minuten. Ik klik en laat de lijn groeien.
Verwacht: eerst kiest iedereen 100, dan schiet de kamer door of remt de klas te laat. De verwarming is traag (traagheid uit M2.2).
Daarna klik ik op "Opnieuw" voor ronde 2. Ik vraag: "Welke regel ga je nu volgen?" Een paar leerlingen zeggen hun regel hardop.
Ik zeg nog niets over proportioneel. Vragen die helpen: "Waarom nu 50 en net 100?" "Wat deed je toen je dichtbij 20 kwam?"
-->

---
layout: statement
clicks: 1
---

# Welke regel volgde jij?

<v-click>

Hoe verder **onder** 20, hoe harder de verwarming

</v-click>

<!--
ONTDEKKEN (0:10 tot 0:12). Eerst laat ik een paar leerlingen hun regel zeggen. Pas daarna klik ik.
Vrijwel iedereen zegt iets als: "ver weg: vol, dichtbij: zachter, op 20: uit". Dat is het idee van deze les.
Ik zeg: "Jullie hebben net een regeling bedacht. Die heet proportioneel: het vermogen hangt af van hoe ver je van het doel zit. We maken er een formule van."
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Uitrekenen hoe hard de verwarming moet
- Uitleggen waar de temperatuur blijft hangen
- Voorspellen wat een andere instelling doet

</Stagger>

<!--
DOELEN (0:12 tot 0:13). De doelen komen na het spel: de klas heeft het idee zelf gevonden.
Waarom dit ertoe doet: een aan/uit-regeling is ruw en slijt de apparatuur. Bijna elke thermostaat, drone en cruisecontrol regelt soepeler, met precies dit idee.
Elk doel heeft een werkwoord en zegt hoe je het laat zien. Dat zijn de criteria.
Doel 1 controle ik in moment 1 en 2 en in exit-ticket vraag 1. Doel 2 in moment 3 en vraag 2. Doel 3 in moment 4 en vraag 3.
-->

---
clicks: 2
---

# Waar eindigt de lijn bij aan/uit?

<KamerGrafiek regeling="aanuit" :tot="[0, 30, 60]" :cijfers-vanaf="2" />

<!--
UITLEG stap 0 (0:13 tot 0:14). Dit is de aan/uit-regeling uit M2.2, op dezelfde kamer. Eerst voorspelt de klas: "Waar eindigt de lijn?"
Klik 1: de eerste 30 minuten, de kamer schiet over 20 heen. Klik 2: de rest en drie getallen: hoogste 21,9, laagste 19,7. De verwarming schakelt 7 keer.
Ik zeg waarop de klas let: het doorschieten. Een leerling verklaart waarom aan/uit steeds door het doel schiet.
Ik zeg: "Alles of niets. Wat jullie net deden, was zachter."
-->

---
clicks: 9
---

# Het vermogen is de afwijking maal KP

<script setup>
const code = `DOEL = 20
KP = 40
meting = 17
afwijking = DOEL - meting
vermogen = KP * afwijking
if vermogen > 100:
    vermogen = 100
if vermogen < 0:
    vermogen = 0
print(vermogen)`
const stappen = [
  { regel: 1, vars: { DOEL: 20 }, zeg: 'Het doel: 20 graden.' },
  { regel: 2, vars: { KP: 40 }, zeg: 'KP: hoeveel procent vermogen per graad afwijking.' },
  { regel: 3, vars: { meting: 17 }, zeg: 'De sensor meldt 17 graden.' },
  { regel: 4, vars: { afwijking: 3 }, zeg: 'Hoe ver zit ik er onder? 20 min 17 is 3 graden.' },
  { regel: 5, vars: { vermogen: 120 }, zeg: '3 graden maal 40 procent per graad is 120 procent.' },
  { regel: 6, zeg: 'Meer dan 100 kan niet. Is 120 groter dan 100? Ja.' },
  { regel: 7, vars: { vermogen: 100 }, zeg: 'Dan wordt het 100: vol vermogen.' },
  { regel: 8, zeg: 'Is 100 kleiner dan 0? Nee, deze regel doet niets.' },
  { regel: 10, uit: '100', zeg: 'De regelaar vraagt vol vermogen.' },
]
</script>

<style>
.cs { grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr) !important; }
</style>

<CodeSpoor :code="code" :stappen="stappen" />

<!--
UITLEG stap 1 en VOORDOEN (0:14 tot 0:19). Eén nieuw idee: vermogen = KP maal de afwijking, daarna begrenzen tussen 0 en 100. Eén klik per denkstap.
Klik 1: "Het doel staat vast: 20 graden." Klik 2: "KP is hoeveel procent vermogen ik per graad afwijking geef. Ik kies 40."
Klik 3: "De sensor meldt 17 graden." Klik 4: "Hoe ver zit ik onder het doel? 20 min 17 is 3. Dat is de afwijking."
Klik 5: "Drie graden maal veertig procent is honderdtwintig procent." Klik 6 en 7: "Meer dan honderd kan een verwarming niet. Dus ik begrens het op honderd."
Klik 8: "Onder nul kan ook niet, maar hier is het 100, dus dit gebeurt niet." Klik 9: "De regelaar vraagt vol vermogen."
Nieuw ten opzichte van M2.2: regel geeft nu een vermogen van 0 tot 100 terug, niet 1 of 0. Ik zeg erbij: de afwijking is hier het verschil met het doel, geen Python-fout. Een kamer die al warmer is dan 20 geeft een negatieve afwijking en dus een negatief vermogen: dat begrenzen we op 0 (werkblad opdracht 1, rij e).
Nog niet: KP kiezen, en waar de temperatuur uiteindelijk blijft.
Ik loop de code regel voor regel na en noem de waarden hardop. Haakt iemand af, dan doet een leerling de stappen met meting 19,5 voordat ik verder klik. Verbinding: elke regel is een stap van de formule op het werkblad.
-->

---
clicks: 1
---

# Meting 19,5 graden, KP is 40. Vermogen?

<Keuze :opties="['0,5', '39,5', '780', '20']" :goed="3" />

<!--
CONTROLE 1 (0:19 tot 0:20). De klas houdt de wisbordjes tegelijk omhoog. Doel 1.
Goed: D. Afwijking 20 min 19,5 is 0,5; maal 40 is 20.
Wie A kiest, vergat KP. Wie B kiest, trok de afwijking van KP af in plaats van te vermenigvuldigen. Wie C kiest, rekende met de meting (40 maal 19,5) in plaats van met de afwijking.
Heeft minder dan 80% het goed, dan laat ik slide 8 nog eens zien en lopen we met de klas de code hardop door met meting 19,5.
Mondeling erachteraan, met een naamstokje: "Meting 19,5, afwijking 0,5. Is dat een fout in het programma?" Goed: nee, het is het verschil met het doel. Zegt iemand ja, dan laat ik "doel min meting" hardop zeggen bij meting 17 en bij 19,5.
-->

---
clicks: 1
---

# Meting 15 graden, KP is 40. Vermogen?

<Keuze :opties="['5', '40', '100', '200']" :goed="2" />

<!--
CONTROLE 2 (0:20 tot 0:22). Doel 1, nu met het begrenzen.
Goed: C. Afwijking 5, maal 40 is 200, maar het kan maar tot 100.
Wie D kiest, vergat te begrenzen: "Een verwarming kan niet 200 procent." Wie B kiest, rekent niet met de afwijking en blijft bij 40. Wie A kiest, stopte bij de afwijking.
Heeft minder dan 80% het goed, dan doe ik het begrenzen op het bord met meting 16. Ik ga pas door als het lukt.
-->

---
clicks: 1
---

# KP is 40. Waar komt de temperatuur uiteindelijk uit?

<Keuze :opties="['Precies op 20', 'Net boven 20', 'Rond 20, schommelend', 'Net onder 20']" :goed="3" />

<!--
UITLEG stap 2 (0:22 tot 0:23). Voorspellen vóór het beeld; dit is geen controle van een doel.
Ik laat ze stemmen en zeg niet wat goed is. De meeste leerlingen kiezen A. Daarna klik ik en ga ik naar de volgende slide: daar staat het antwoord in beeld.
-->

---
clicks: 3
---

# Hij komt niet op 20

<KamerGrafiek regeling="p" :kp="40" :tot="[0, 15, 30, 60]" />

<!--
UITLEG stap 2 (0:23 tot 0:25). Klik 1: de eerste 15 minuten, vol vermogen, dan zachter. Klik 2: tot 30 minuten, het schiet een beetje door (20,5) en zakt terug. Klik 3: de rest en de getallen.
Na 60 minuten staat de kamer op 19,4 en zakt hij nog heel langzaam naar 19,3. Die laatste 0,7 graden gaat niet meer weg. Dat noem ik de blijvende afwijking.
"Waarom stopt hij hier? De regelaar vraagt toch steeds meer als hij onder 20 zit?" Ik laat ze even denken en ga dan naar de volgende slide.
Hebben leerlingen A gekozen, dan is dit precies de verrassing.
-->

---
clicks: 4
---

# Waarom blijft hij onder de 20?

<Evenwicht :kp="40" />

<!--
UITLEG stap 2 (0:25 tot 0:28). Eén klik per kamertemperatuur. Eén nieuw idee: de regelaar vraagt alleen iets als de afwijking niet nul is, maar de kamer verliest steeds warmte.
Linker balk: wat de regelaar vraagt. Rechter balk: wat nodig is om de temperatuur precies te houden (de kamer verliest meer warmte naarmate het binnen warmer is).
Klik 1, 18 graden: "Hij vraagt 80, er is maar 24 nodig. Er komt veel meer warmte bij dan er wegloopt: de kamer wordt warmer."
Klik 2, 19 graden: "Hij vraagt 40, er is 27 nodig. Nog steeds meer."
Klik 3, 19,3 graden: "Hij vraagt 28, er is 27,9 nodig: evenwicht. Hier blijft de kamer. Dit is de blijvende afwijking: 0,7 graden."
Klik 4, 20 graden: "Op het doel vraagt hij 0. Maar er is 30 nodig. Dus de kamer koelt weer af. Hij kan dus niet op 20 blijven."
Ik zeg waarop de klas let: de twee balken. Een leerling verklaart waarom de kamer onder 20 blijft.
Ik zeg: "Een proportionele regelaar heeft een afwijking nodig om iets te doen. Zonder afwijking doet hij niets, dus kan hij ook geen warmteverlies goedmaken."
-->

---
clicks: 1
---

# Hij vraagt 10, er is 27 nodig. Wat nu?

KP is 10 en de kamer is 19 graden. Wat doet de temperatuur?

<Keuze :opties="['Hij daalt', 'Hij stijgt', 'Hij blijft op 19', 'Hij schommelt']" :goed="0" />

<!--
CONTROLE 3 (0:28 tot 0:29). Doel 2. Ik zeg erbij: "KP is 10 en de afwijking is 1 graad, dus de regelaar vraagt 10 procent. Voor het houden van 19 graden is 27 nodig."
Goed: A. Hij vraagt 10 en er is 27 nodig: er verdwijnt meer warmte dan erbij komt, dus de kamer koelt af. Daardoor wordt de afwijking groter, dus de regelaar vraagt meer, tot vraag en nodig gelijk zijn: bij 17,7 graden.
Wie B kiest, gaat ervan uit dat de verwarming aanstaat dus de temperatuur stijgt. Ik ga dan terug naar de balken en vraag: "Wat vraagt hij, en wat is nodig?" Wie C kiest, denkt dat 19 de rust is: het is rust alleen als vraag en nodig gelijk zijn.
Mondeling erachteraan: "De kamer start op 17 graden, afwijking 3. Is dat de blijvende afwijking?" Goed: nee, blijvend is de afwijking waar vraag en nodig gelijk zijn (bij KP 40: 0,7). Zegt iemand ja, dan terug naar de balken van slide 13.
-->

---
clicks: 1
---

# KP wordt vijf keer zo groot: 200. Wat gebeurt er?

<Keuze :opties="['Alles blijft gelijk', 'Kleinere afwijking, meer doorschieten', 'Grotere afwijking', 'Een tragere regeling']" :goed="1" />

<!--
CONTROLE 4 (0:29 tot 0:30). Doel 3. De klas voorspelt eerst en kijkt dan op de volgende slide.
Goed: B. Een grotere KP geeft bij dezelfde afwijking meer vermogen, dus de blijvende afwijking is kleiner. Maar de verwarming is traag, dus een hoog vermogen schiet verder door.
Wie A kiest, denkt dat KP niet uitmaakt. Ik laat dan de volgende slide zien. Wie C kiest, draait het om. Wie D kiest, verwart een sterkere regelaar met een tragere: de kamer bereikt het doel eerder.
-->

---

# Wat doet KP? Kies zelf

<KpDemo />

<!--
UITLEG stap 3 (0:30 tot 0:34). Bedien deze slide in het venster dat de klas ziet. Eén nieuw idee: KP is een afweging.
Eerst laat ik de klas hun voorspelling van moment 4 vergelijken: ik klik op KP 40 en dan op KP 400.
KP 10: blijvende afwijking 2,3 (laagste na 20 minuten: 17,3). KP 40: afwijking 0,6 en hoogste 20,5. KP 100: afwijking 0,4, hoogste 21,2. KP 400: afwijking 0,1 en hoogste 21,6, bijna weer aan/uit.
Ik zeg waarop de klas let: de hoogste temperatuur en de afwijking. Een leerling verklaart het verschil tussen KP 40 en KP 400.
Verbinding: aan/uit uit M2.2 is KP oneindig.
Ik zeg: "Een kleine KP is soepel maar slordig. Een grote KP is nauwkeurig maar nerveus. Een goede regelaar zoekt een tussenweg."
Ik vergelijk ook "aan/uit" met KP 400: ze lijken veel op elkaar. Aan/uit is KP oneindig.
Niet erbij: hoe je de blijvende afwijking toch wegwerkt (werkblad opdracht 4, extra).
De getallen zijn die na 60 minuten, net als in regelaar.py.
-->

---

# Eerst samen, daarna zelf

Vragen over vermogen, 19 graden en KP 200 goed? Doe de verdieping. Anders de basis.

- Basis maakt nu 1f, 1g, 2a–2c. Thuis 2d–3c.
- Verdieping maakt nu 1f, 1g, 3a–3c. Thuis 2, 3d–3g.
- Eerst twee minuten alleen. Vast? Lees een hint.
- Klaar? Maak opdracht 4.

<Timer :minuten="8" />

<!--
BEGELEIDE INOEFENING (0:34 tot 0:38) en ZELFSTANDIG WERKEN (0:38 tot 0:46).
De route: had je moment 1 tot en met 4 (slide 9, 10, 14 en 15) goed, dan doe je de verdieping. Anders doe je de basis. Voor thuis neem je regelaar.py mee of open je het op de gedeelde plek.
Ik zeg de zes punten: wat (de route; opdracht 1 deden we samen), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst een hint achteraan het werkblad, dan de buur, dan ik), het werk (ik kijk mee; wat huiswerk heet, doe je thuis) en klaar (opdracht 4).
Ik vraag naar de aanpak: "Hoe controleer je dat dit getal bij deze KP hoort?" en "Wat is je volgende stap?".
Eerst opdracht 1 op het werkblad: rij a doe ik voor (meting 18), rij b doen we samen (meting 19,2), rij c, d en e doen ze zelf. Na rij c en d de antwoorden op het wisbordje.
Ik begin pas met het zelfstandig werken als rij c (100) en rij e (0) bij bijna iedereen goed zijn. Anders doe ik eerst rij e klassikaal: "Meting 21: de kamer is te warm. Wat doet de verwarming?"
Eerst 1f en 1g (1 minuut). Basis: opdracht 2a tot en met 2c (Python, 7 minuten met opstarten). Verdieping: opdracht 3a tot en met 3c op papier (7 minuten). De rest is huiswerk: ongeveer 12 minuten basis, 20 minuten verdieping.
Zijn er geen computers? Dan lezen de leerlingen bij opdracht 2 de getallen af in de demo van de vorige slide.
Is er een micro:bit? Dan is opdracht 5 (extra) microbit_kamer.py.
-->

---

# Wat neem je mee uit deze les?

1. De meting is 18 en KP is 25. Wat vraagt de regelaar?
2. Waarom blijft de kamer onder het doel?
3. KP gaat van 100 naar 20. Wat gebeurt er met de afwijking en met het doorschieten?

<!--
EXIT-TICKET (0:46 tot 0:50). De klas schrijft de antwoorden op een briefje met naam erop en levert het in bij de deur.
Antwoorden: 1. Afwijking 2, maal 25 is 50 procent (doel 1). 2. Op het doel vraagt de regelaar 0, terwijl de kamer wel warmte verliest. Alleen met een afwijking is er vermogen (doel 2). 3. De blijvende afwijking wordt groter (0,4 naar 1,3 graden) en de kamer schiet niet meer door het doel: de hoogste temperatuur zakt van 21,2 naar 19,5 (doel 3).
Na de les noteer ik per vraag het percentage goed en fout. Is minder dan 80% goed bij vraag 2, dan neem ik aan het begin van M2.8 één minuut voor de balken van slide 13 van M2.7, voordat ik de ophaalvraag van M2.8 stel.
-->

---
layout: end
---

# En als er meer te doen is?

Volgende les: meer dingen tegelijk

<!--
AFSLUITING (0:49). Vooruitblik op M2.8. Een echte machine regelt niet alleen, hij knippert, luistert naar een knop en praat met een scherm. Hoe doet één processor dat tegelijk?
-->

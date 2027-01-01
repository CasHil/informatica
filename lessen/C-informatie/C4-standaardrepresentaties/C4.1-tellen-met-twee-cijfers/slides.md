---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "C4.1 Binaire getallen: tellen met alleen 0 en 1"
info: Informatica havo/vwo, domein C Informatie, subdomein C4 Standaardrepresentaties.
layout: cover
---

# Binaire getallen

Hoe tel je met maar twee cijfers?

<!--
Les C4.1. Vorige les in het domein: C3.2 De beste vorm voor je gegevens kiezen. Volgende les: hexadecimaal (C4.2).
Klaarleggen: wisbordjes en stiften, werkblad C4.1 (één per leerling, dubbelzijdig), exit-tickets.
Opdracht 1 ligt boven. De leerlingen draaien het blad pas om bij opdracht 2 (slide 16). Optioneel: vier A4-bladen met 1, 2, 4 en 8 grote stippen, dicht te vouwen of om te draaien.
Computers met Python (bijvoorbeeld Thonny) alleen voor opdracht 5, dat is huiswerk.
-->

---
clicks: 1
---

# Hoeveel is de 4 waard in 3407?

<Keuze :opties="['4', '400', '40', '4000']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen: een plek in een getal heeft een waarde. Iedereen schrijft, op mijn teken tegelijk omhoog. Daarna pas klikken.
Wie 4 kiest, leest de cijfers los. Wie 4000 kiest, telt de plek van links als duizendtallen: 3407 heeft de 4 bij de honderdtallen.
Vervolgvraag mondeling: "Waarom is elke plek tien keer zo veel als de plek rechts ervan?" Omdat we tien cijfers hebben, 0 tot en met 9. Onthoud dat: vandaag hebben we er twee.
Tweede vraag mondeling, uit D1.4: "Wat geeft 2 ** 3 in Python?" (8). Ik heb dat straks nodig bij het aantal getallen met n bits.
-->

---

# Dit blok gaat over opslaan in de computer

- Vandaag: een getal op een nieuwe manier
- Dan nog twee lessen over getallen
- Daarna tekst, beeld en geluid
- Aan het eind: korter opslaan, fouten vinden

<!--
OVERZICHT (0:02 tot 0:03). Dit is de eerste les van de unit. Ik zeg in één adem wat de zes lessen opleveren: C4.1 een getal op een nieuwe manier, C4.2 en C4.3 meer over getallen, C4.4 en C4.5 beeld en geluid, C4.6 korter opslaan.
Ik zeg niet welke manier het is: dat ontdekken ze zo. Wat de lessen verbindt: wat je vandaag leert, komt in alle volgende lessen terug.
-->

---

# Vier kaarten met 1, 2, 4 en 8 stippen

Elke kaart ligt open of dicht. Je telt de stippen die je ziet.

<Kaarten :aantal="4" />

<!--
ONTDEKKEN (0:03 tot 0:04). Ik bedien de kaarten in het venster dat de klas ziet. Open 8 en 1: "Hoeveel stippen zie je?" 9. Open 4 en 1: 5.
Alleen de spelregel uitleggen: een kaart ligt open of dicht, je telt de stippen die je ziet. Ik zeg nog niets over binair, bits of nullen en enen.
-->

---

# Opdracht 1: welke getallen kun je maken?

- Maak 11 en 6
- Kan 11 op twee manieren?
- Wat is het grootste getal?
- Lukken alle getallen daaronder ook?

<Timer :minuten="4" />

<!--
ONTDEKKEN (0:04 tot 0:08). Werkblad opdracht 1, in tweetallen, op papier: bij elk getal tekenen ze welke kaarten open liggen.
Ik loop rond en luister naar drie dingen: "Je moet bij de grootste beginnen", "elk getal kan maar op één manier", "met alle kaarten open haal je 15".
Wie snel klaar is: kun je 0 maken? (alles dicht). Vragen die helpen: "Waarom die kaart open?", "Kun je 11 ook maken zonder de 8?"
Nog niets uitleggen. Na vier minuten, ook als niet iedereen klaar is, naar de volgende slide.
-->

---

# Wat hebben jullie gevonden?

<Kaarten :aantal="4" kaart-erbij toon-aantal />

<!--
ONTDEKKEN (0:08 tot 0:11). Interactieve slide: ik bedien hem in het venster dat de klas ziet.
Eerst de klas laten zeggen wat ze vonden: 11 is 8, 2 en 1. 6 is 4 en 2. Het grootste getal is 15, met alle kaarten open. Niets ontbreekt tussen 0 en 15, en 0 is alles dicht.
Controleer één bewering samen: "Kan 11 ook zonder de 8?" Nee: 4 + 2 + 1 is maar 7. Elk getal heeft dus precies één combinatie.
VOORSPELLEN: "Ik zet er een kaart met 16 stippen bij. Hoeveel verschillende getallen kun je dan maken?" Laat ze op het wisbordje schrijven, dan op "Kaart erbij" klikken: 32, van 0 tot en met 31. Nog een keer: 64.
Ik zeg waarop de klas let: het aantal na elke kaart. Vraag: "Wat gebeurt er elke keer met het aantal?" Een leerling verklaart waarom: het verdubbelt. Dat komt terug bij stap 3.
-->

---
layout: statement
build: words
---

# Een kaart is een <Marker>bit</Marker>

Open is 1. Dicht is 0.

<!--
ONTDEKKEN (0:11 tot 0:12). De ontdekking krijgt een naam. Bit komt van binary digit: een cijfer dat maar twee waarden kent. Binair betekent: met twee.
Waarom werkt een computer zo? Een schakelaar staat aan of uit, een draad heeft spanning of niet. Twee toestanden kun je heel betrouwbaar onderscheiden, tien niet.
"Jullie hebben net binair geteld, met een kaartenspel." Een getal als 1011 noem ik een binair getal. Het gewone getal, met tien cijfers, noem ik decimaal.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Een binair getal omzetten naar decimaal
- Een decimaal getal omzetten naar binair
- Uitrekenen hoeveel getallen er passen

</Stagger>

<!--
DOELEN (0:12 tot 0:13). Ze volgen na het kaartenspel: de leerlingen hebben het idee dan al zelf gevonden. Per doel een werkwoord en hoe je het laat zien: dat zijn de criteria, ik kom er bij de controlemomenten en het exit-ticket op terug.
Waarom dit ertoe doet: alles op een computer is uiteindelijk een rij van deze nullen en enen: getallen, tekst, beeld, geluid. Wie weet hoe getallen erin staan, snapt de rest van dit blok.
Doel 1 en 2 controleren we met wisbordjes op slide 10 en 12 en op het werkblad. Doel 3 op slide 14 en in het exit-ticket.
-->

---
clicks: 4
---

# Lees 1011 van links naar rechts

<Omrekenen modus="lezen" bits="1011" />

<!--
UITLEG stap 1 en VOORDOEN (0:13 tot 0:17). Eén nieuw idee: een binair getal lees je door de waarden van de open kaarten op te tellen. Elke plek heeft zijn eigen waarde: 8, 4, 2, 1.
Hardop denken, één klik per kaart. Ik zeg elke keer dezelfde zin: "Is de kaart open of dicht? Telt hij mee?"
Klik 1: "De eerste bit is 1: de kaart met 8 is open, die telt mee: 8." Klik 2: "De tweede bit is 0: de 4 is dicht, telt niet mee." Klik 3: "Een 1: de 2 telt mee." Klik 4: "Een 1: de 1 telt mee. Samen 8 plus 2 plus 1 is 11."
Dit is jullie 11 van net. De bit links telt het zwaarst, net als het cijfer links bij 3407.
Vanaf klik 3 laat ik de klas de zin meezeggen.
-->

---
clicks: 1
---

# Welk getal is 1101?

<Keuze :opties="['3', '11', '13', '1101']" :goed="2" />

<!--
CONTROLE 1 (0:17 tot 0:18). Doel 1. Wisbordjes, tegelijk omhoog. Daarna klikken: 8 + 4 + 1 = 13.
Wie 3 kiest, telt alleen de enen: het aantal enen zegt niets, de plek bepaalt de waarde.
Wie 11 kiest, leest van rechts naar links (1011 is 11). Wie 1101 kiest, leest het als een gewoon getal.
Minder dan 80% goed: terug naar slide 9, klik 1 tot en met 4 met 1101, en laat de klas de zin hardop zeggen.
-->

---
clicks: 4
---

# Zet 13 om naar binair

<Omrekenen modus="schrijven" :getal="13" :aantal="4" />

<!--
UITLEG stap 2 en VOORDOEN (0:18 tot 0:22). Eén nieuw idee: andersom. Begin bij de grootste kaart en vraag steeds: past hij in wat er nog bij moet?
Ik zeg bij elke kaart dezelfde zin: "Past deze kaart in wat er nog bij moet? Zo ja: open, en ik trek hem af."
Klik 1: "Past 8 in 13? Ja. Open. 13 min 8 is 5." Klik 2: "Past 4 in 5? Ja. Open. 5 min 4 is 1." Klik 3: "Past 2 in 1? Nee. Dicht, er moet nog steeds 1 bij."
Klik 4: "Past 1 in 1? Ja. Open. Nu moet er niets meer bij." Dan het antwoord: 1101. Controle terug: dat is slide 10.
Benoem expliciet: een dichte kaart is een 0, die moet je dus ook opschrijven.
-->

---
clicks: 1
---

# Welk binair getal is 22?

Je hebt vijf kaarten: 16, 8, 4, 2 en 1.

<Keuze :opties="['10101', '10110', '11010', '01101']" :goed="1" />

<!--
CONTROLE 2 (0:22 tot 0:25). Doel 2. Wisbordjes, tegelijk omhoog. Daarna klikken: 16 + 4 + 2 = 22, dus 10110.
Wie 10101 kiest, zet de laatste 1 bij de kaart van 1 in plaats van bij die van 2 (dat is 21). Wie 11010 kiest, zet de 8 open waar de 4 hoort (dat is 26).
Wie 01101 kiest, schrijft de goede kaarten van rechts naar links op (dat is 13).
Controle van het antwoord door terug te lezen: 16 + 4 + 2 = 22. Dat doe je altijd: de twee richtingen controleren elkaar.
Minder dan 80% goed: nog een getal op het bord, 19, regel voor regel, de klas zegt het mee.
-->

---
clicks: 7
---

# Elke extra bit verdubbelt het aantal getallen

<Verdubbelen />

<!--
UITLEG stap 3 (0:25 tot 0:28). Eén nieuw idee: het aantal getallen bij n bits is 2 tot de macht n (2 ** n, uit D1.4). Eerst voorspellen: "Met 4 bits zijn het er 16. Hoeveel met 8?" Dan klikken.
Klik per klik wijs ik op de blauwe rij: 2, 4, 8, 16 ... De klas let op die rij en een leerling verklaart waarom elke extra bit het aantal verdubbelt. Het grootste getal is steeds één minder dan het aantal, want 0 telt mee.
Bij 8 bits: 256 getallen, van 0 tot en met 255. Acht bits samen heten een byte. Dit is de eenheid waarin computers geheugen tellen.
CONTROLE 3 op het wisbordje: "Is 1011 een byte, ja of nee?" (Nee: dat zijn vier bits; een byte heeft acht bits.) Wie ja schrijft, vraag ik: "Hoeveel bits telt een byte?"
Niet in deze les: kilobyte, megabyte en gigabyte, en niet waarom het er acht zijn.
-->

---
clicks: 1
---

# Hoeveel getallen kun je maken met 6 bits?

<Keuze :opties="['64', '36', '12', '128']" :goed="0" />

<!--
CONTROLE 4 (0:28 tot 0:29). Doel 3. Wisbordjes, tegelijk omhoog. Daarna klikken: 2 tot de macht 6 is 64.
Weet je het meteen? "Schrijf erbij hoeveel bits je nodig hebt voor 1000 levels." (10)
Wie 36 kiest, rekent 6 keer 6 (6 ** 2): de macht omgedraaid. Wie 12 kiest, rekent 6 keer 2. Wie 128 kiest, rekent 2 tot de macht 7: één bit te veel.
Vervolgvraag: "En het grootste getal?" 63, niet 64. Dat komt terug in het exit-ticket (255 in plaats van 256).
Minder dan 80% goed: terug naar slide 13, klik 6 en klik 7: de blauwe rij loopt van 2 tot 128.
-->

---
clicks: 3
---

# Voorspel: wat rekent Python uit?

<Voorspel :breed="400" :rijen="[
  { code: 'bin(13)', uit: '0b1101', bij: '0b betekent: dit is binair' },
  { code: 'int(\'1101\', 2)', uit: '13', bij: 'de 2 zegt: lees dit binair' },
  { code: 'int(\'11111111\', 2)', uit: '255', bij: 'acht enen: het grootste getal in één byte' },
]" />

<!--
UITLEG hulpmiddel (0:29 tot 0:31). Geen nieuw idee, een controlemiddel. Eerst voorspellen, dan klikken. De klas zegt wat eruit komt voor bin(13): ze kennen het antwoord van slide 11. Ik zeg waarop ze letten: de 0b ervoor. Een leerling verklaart waarom int("1101", 2) 13 geeft. Ik loop de regels na en noem de waarden hardop.
bin() geeft een tekst met 0b ervoor. int("1101", 2) leest een tekst als binair getal en geeft een gewoon getal. Het getal tussen aanhalingstekens is dus tekst, net als bij input().
Gebruik: reken eerst met de hand, controleer dan met Python. Python rekent niet voor jou.
Niet in deze les: hex() en 0b in je eigen programma.
-->

---
clicks: 1
---

# Samen: zet 6, 19 en 37 om

Maak opdracht 2 op je werkblad. Schrijf 37 ook op je wisbordje.

<div v-click>

**37 = 32 + 4 + 1 = 100101**

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 5 (0:31 tot 0:37). Werkblad opdracht 2.
2a (6): ik doe het op het bord, de klas zegt het mee: 4 past, 2 past, 1 niet: 110. 2b (19): in tweetallen, vijf kaarten: 16 past, 8 niet, 4 niet, 2 en 1 wel: 10011. 2c (37): alleen, zes kaarten: 32, 16, 8, 4, 2, 1.
Na 2c: wisbordje omhoog. Dan klikken: 100101. Wie 10101 schrijft, laat een 0 weg: dat zijn vijf cijfers voor zes kaarten (en het is 21). Wie 100100 schrijft, laat de laatste 1 vallen terwijl er nog 1 bij moest (dat is 36).
Wie 37 niet haalt, loopt nu vast bij het zelfstandig werken: samen 2c nog eens uitschrijven, met de rest erbij.
Minder dan 80% goed: schrijf 2c samen uit. Daarna alleen opdracht 3a en 3b.
-->

---
clicks: 3
---

# Romeins telt anders dan binair

<RomeinsGetal :getal="14" />

<!--
VERBREDING (0:37 tot 0:38). Vraag: "Wat is de X in XIV waard, en wat de 1 in 14?" Klik daarna in één keer door naar klik 3.
Klik 1: bij decimaal en binair bepaalt de plek wat een teken waard is. Dat is het idee van vandaag, ook bij 14. Klik 2: Romeins telt tekens op en trekt soms af (IV is 5 min 1). Daar maakt de plek bijna niets uit: X is altijd 10. Klik 3: waarom een computer binair kiest: twee standen per plek, een nul, en vaste regels om te rekenen.
Neem het getal 99 of 255 met de schuifbalk als er tijd is.
Niet in deze les: rekenregels van Romeinse getallen en getallen boven 255.
Loopt de les uit: sla deze slide over.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: 3 en 4a tot en met 4c
- Vwo: 3b, 6a en 6b
- Eerst 2 minuten alleen, daarna met je buur

Thuis havo: 5. Thuis vwo: 3c, 4, 5, 6c en 6d.

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Klaar? Opdracht 7, of de escaperoom: op de site, bij deze les.

</div>

<Timer :minuten="8" />

<!--
ZELFSTANDIG WERKEN (0:38 tot 0:46). Begin pas als controle 5 goed ging.
Ik zeg de instructie hardop: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst je buur, dan ik) en klaar (opdracht 7, 5 op de computer, of op de telefoon de binaire escaperoom: op de site bij deze les, onder "Zelf proberen").
Wie bij controle 5 onder de 80% bleef, werkt eerst met mij aan opdracht 3a. Wie een controlevraag fout had, doet eerst de havo-route. Daarna loop ik rond en kijk ik eerst bij de leerlingen die bij de wisbordjes twijfelden. Ik vraag "Hoe controleer je dat?" of "Wat is je volgende stap?".
Opdracht 5 (Python) is huiswerk, en wat niet af is ook. Computer opstarten kost te veel van deze acht minuten.
-->

---

# Schrijf je antwoorden op een briefje

1. Zet 10110 om naar decimaal
2. Zet 25 om naar binair
3. Wat is het grootste getal in één byte? Waarom?
4. Wat snap je nog niet helemaal?

<!--
EXIT-TICKET (0:46 tot 0:49). Op een briefje, naam erop, inleveren bij de deur.
Antwoorden: 22 (16 + 4 + 2); 11001 (16 + 8 + 1); 255, want een byte heeft 256 getallen en de telling begint bij 0.
Na de les noteer ik per antwoord het percentage. Is minder dan 80% goed bij vraag 2, dan zet ik aan het begin van C4.2 eerst één getal samen met de klas om.
-->

---
layout: end
---

# Acht cijfers voor één byte is veel

Volgende les: korter opschrijven

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik op C4.2. Vraag: "Probeer 11111010 10010101 over te schrijven zonder fout." Dat is lastig. Er moet iets korters zijn.
-->

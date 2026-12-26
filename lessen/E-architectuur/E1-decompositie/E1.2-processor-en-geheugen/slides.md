---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "E1.2 Processor en geheugen"
info: Informatica havo/vwo, domein E Architectuur, subdomein E1 Decompositie.
layout: cover
---

# Processor en geheugen

Wie rekent, wie onthoudt?

<!--
Les E1.2. Vorige les: E1.1 Een computer in lagen: van app tot chip. Volgende les: E1.3 Hoe een processor je programma uitvoert.
Klaarleggen: wisbordjes en stiften, kladpapier, werkblad E1.2 (één per leerling, pas uitdelen bij slide 12), exit-tickets.
Woorden uit E1.1 die ik gebruik: fysieke laag, logische laag, toepassingslaag. Vandaag zitten we in de fysieke laag.
-->

---
clicks: 1
---

# In welke laag zit het werkgeheugen?

<Keuze :opties="['In de fysieke laag', 'In de logische laag', 'In de toepassingslaag', 'In alle drie']" :goed="0" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit E1.1. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: A. Het werkgeheugen is een chip die je kunt aanraken.
Wie B kiest, rekent het geheugen tot de software, misschien door D1.2 (variabelen in het geheugen). Het geheugen zelf is hardware; het besturingssysteem regelt hoe het gebruikt wordt.
Mondeling vervolg: "In D1.2 zat x = 5 in het geheugen. Vandaag openen we dat geheugen en kijken we hoe de processor erbij komt."
Tweede vraag mondeling, uit D1.13: "Welke index heeft het eerste element van een lijst?" (nul). Ik wacht minstens drie seconden en kies een leerling met een naamstokje. Het eerste vakje van het geheugen heeft ook adres 0.
Was minder dan 80% goed bij vraag 2 van het exit-ticket van E1.1, dan speel ik de reis van Opslaan (slide 9 van E1.1) eerst in één minuut opnieuw af.
-->

---
layout: statement
---

# Jij bent de processor

Ik ben het geheugen. Je mag mij alleen iets vragen.

<!--
ONTDEKKEN (0:03 tot 0:04). Ik zeg de regels hardop, ze staan niet op de slide:
"Jij mag alleen getallen opvragen bij mij. Ik zeg niet uit mezelf wat er in mijn kluisjes zit. Je hebt twee handen: in elke hand past één getal. Rekenen mag je zelf, in je hoofd of op papier. Schrijf je vragen aan mij op, in volgorde."
Nog geen woorden als adres, inhoud, lezen of schrijven. De leerlingen verzinnen hun eigen manier om te vragen.
-->

---

# Tel kluisje 0 tot en met 3 op

Bewaar het totaal in kluisje 9. Schrijf op wat je mij vraagt.

<Kluisjes />

<!--
ONTDEKKEN (0:04 tot 0:12). Bedien deze slide in het venster dat de klas ziet. De kluisjes zijn dicht; de getallen weet alleen ik (14, 9, 23, 6 in kluisje 0 tot en met 3; totaal 52).
Drie minuten: tweetallen schrijven hun vragen op kladpapier (opdracht 1; het werkblad komt pas bij slide 12). Ze kiezen zelf hoe ze het geheugen aanspreken.
Daarna één tweetal voorlezen en ik voer hun vragen uit: LEES (klik op het kluisje), later SCHRIJF (zet de knop op SCHRIJF, typ het getal, klik op kluisje 9). Zo zien we of de lijst klopt.
Vragen: "Hoe wist ik welk getal je wilde?" (met het nummer) "Hoeveel keer moest je mij iets vragen?" (vijf: vier keer lezen, één keer schrijven). "Hoe hield je het tussentotaal vast?" (in een hand, op papier: dat doet de processor met registers)
Een leerling zegt in eigen woorden wat het geheugen deed en wat de processor deed. Verwacht: de processor rekende, het geheugen bewaarde en gaf alleen antwoord op een nummer.
-->

---

# Elk vakje heeft een adres en een inhoud

<Geheugenreis kaal />

<!--
UITLEG stap 1 (0:12 tot 0:14). Eén nieuw idee: in het geheugen heet het nummer van een vakje het adres, en het getal erin de inhoud. Dit zijn jullie nummers van net.
Koppel aan eerder werk: in D1.2 gaf Python een vakje een naam (x, score). Het geheugen zelf kent alleen nummers; Python houdt bij welke naam bij welk nummer hoort. Een lijst in D1.13 is hetzelfde idee: de index is het nummer van het vakje.
Eén vakje bewaart één byte (C4.1): een getal van 0 tot en met 255. Grotere getallen gebruiken meer vakjes naast elkaar. Nog niet: hoe dat precies gaat.
Ik zeg: "Het adres zeg ik tegen het geheugen. De inhoud krijg ik terug."
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Zeggen wat elk onderdeel doet
- Opdrachten met adres en inhoud uitvoeren
- Voorspellen wat je kwijt bent zonder stroom

</Stagger>

<!--
DOELEN (0:14 tot 0:15). De doelen komen na het kluisjesspel.
Waarom dit ertoe doet: wie weet wat waar staat, snapt waarom een computer langzaam wordt als het werkgeheugen vol is, en waarom je werk kwijt kunt raken.
Elk doel heeft een werkwoord en zegt hoe je het laat zien. Dat zijn de criteria voor het exit-ticket.
Doel 1 komt terug bij controle 3 en in het exit-ticket, doel 2 bij controle 1, 2 en 4, doel 3 bij controle 3 en in het exit-ticket.
-->

---
clicks: 1
---

# LEES 3 geeft 7. Wat is die 3?

<Keuze :opties="['De inhoud', 'Het adres', 'De uitkomst', 'Een opdracht']" :goed="1" />

<!--
CONTROLE 1 (0:15 tot 0:17). De bordjes gaan tegelijk omhoog. Doel 2.
Goed: B. De 3 zeg je tegen het geheugen: dat is het adres. De 7 krijg je terug: dat is de inhoud.
Wie A kiest, draait adres en inhoud om. Dan ga ik terug naar slide 5: "het nummer eronder is het adres".
Wie C kiest, denkt dat 3 het resultaat is van een berekening. Er wordt niets uitgerekend: het geheugen zoekt het vakje.
Wie D kiest, bedoelt de hele regel LEES 3: dat is de opdracht, de 3 is het adres.
Heeft minder dan 80% het goed, dan doe ik nog één voorbeeld op het bord: "LEES 5 geeft 1. Wat is 5, wat is 1?"
Meteen daarna, duim omhoog of omlaag: "Is de 7 die je terugkrijgt een voorbeeld van een adres?" (nee)
-->

---
clicks: 7
---

# De processor vraagt, het geheugen antwoordt

<Geheugenreis />

<!--
VOORDOEN (0:17 tot 0:22). Bij elke klik hoort één denkstap. Voor klik 2 laat ik de klas voorspellen: "Wat komt er terug uit vakje 3?" (7, zie het vakje).
Beginstand: "We rekenen 7 + 5 en willen de uitkomst bewaren op adres 6. De processor heeft zelf twee vakjes, A en B. Dat zijn registers: razendsnel, maar er passen er maar een paar."
Klik 1: "LEES 3. Ik stuur het adres 3 naar het geheugen."
Klik 2: "Het geheugen stuurt de inhoud terug: 7. Die staat nu in A. Kijk: in vakje 3 staat nog steeds 7. Lezen maakt niets kapot."
Klik 3: "LEES 4. Weer een adres naar het geheugen."
Klik 4: "5 komt terug in B. Het geheugen heeft niets gerekend."
Klik 5: "A = A + B. Dit doet de processor zelf, in zijn eigen vakjes. Er gaat niets naar het geheugen. 12 in A."
Klik 6: "SCHRIJF A naar 6. Nu stuur ik twee dingen: het adres en de inhoud."
Klik 7: "Vakje 6 is overschreven: de oude 9 is weg. Schrijven wist wat er stond. Lezen niet."
Ik zeg elke keer dezelfde zin: "Ik zeg een adres. Ik krijg een inhoud." (lezen) en "Ik zeg een adres en een inhoud." (schrijven).
De klas let op wat er in vakje 3 staat vóór en na het lezen. Na klik 7 verklaart een leerling (naamstokje) waarom lezen niets verandert en schrijven wel. Haakt iemand af, dan doe ik die opdracht nog eens met de kluisjes van slide 4 en noem ik de waarden van A en B hardop.
-->

---
clicks: 1
---

# Na LEES 3 staat in vakje 3 …

<Keuze :opties="['niets meer: het is gelezen', 'een 0', 'nog steeds 7', 'het adres 3']" :goed="2" />

<!--
CONTROLE 2 (0:22 tot 0:24). Doel 2.
Goed: C. Lezen kopieert de inhoud, het vakje blijft zoals het was. Schrijven overschrijft.
Wie A kiest, denkt dat een getal "wordt meegenomen". Dan ga ik terug naar klik 2: vakje 3 had na het lezen nog steeds 7.
Wie B kiest, verwart lezen met wissen.
Wie D kiest, verwart adres en inhoud.
Heeft minder dan 80% het goed, dan speel ik klik 1 en 2 van slide 8 nog eens af. Bij elke klik vraag ik: "Wat staat er nu in vakje 3?"
-->

---
clicks: 4
---

# De stroom valt uit: wat blijft er over?

<StroomUit />

<!--
UITLEG stap 2 (0:24 tot 0:27). Eén nieuw idee: er zijn twee soorten geheugen met een verschillende taak. Het werkgeheugen is snel en wordt leeg als de stroom uitvalt. De opslag (een SSD of harde schijf) is langzamer en bewaart alles ook zonder stroom. Bij klik 4 voorspel ik eerst: "Wat is er na de stroomuitval nog?"
Klik 1: "Je start Word. Het programma staat in de opslag, maar de processor werkt met het werkgeheugen. Dus er gaat een kopie naartoe."
Klik 2: "Je opent je verslag: ook een kopie."
Klik 3: "Je typt een nieuwe alinea. Die staat alleen in het werkgeheugen, de opslag heeft de oude versie nog. Daarom moet je op Opslaan klikken."
Klik 4: "De stroom valt uit. Het werkgeheugen is leeg. Wat je niet had opgeslagen, is weg. In de opslag staat nog de oude versie."
Woordgebruik: in de winkel heet de opslag vaak "geheugen" ("128 GB geheugen"). In dit vak zeggen we: werkgeheugen en opslag.
De klas let op: welke kopie in het werkgeheugen staat en welke versie in de opslag. Na klik 4 verklaart een leerling waarom de nieuwe alinea weg is en de oude versie niet.
Nog niet: hoe een SSD of RAM-chip werkt, en de tussenvormen (cache). De opslag is trager dan het werkgeheugen; een getal noem ik niet.
-->

---
clicks: 1
---

# De stroom valt uit. Wat ben je kwijt?

<Keuze :opties="['niets: de computer onthoudt alles', 'je hele verslag, ook de oude versie', 'het programma Word', 'wat je nog niet had opgeslagen']" :goed="3" />

<!--
CONTROLE 3 (0:27 tot 0:29). Doel 1 en doel 3.
Goed: D. Het werkgeheugen is leeg; de opslag houdt de oude versie.
Wie A kiest, weet niet dat er twee soorten geheugen zijn. Dan ga ik terug naar slide 10, klik 3.
Wie B kiest, denkt dat alles weg is. De opslag blijft bewaard zonder stroom.
Wie C kiest, denkt dat Word zelf verdwijnt. Word staat in de opslag en komt weer in het werkgeheugen bij de volgende start.
Vervolgvraag mondeling, doel 1: "Welk onderdeel rekende, welk onderdeel bewaarde tijdelijk, welk bewaarde blijvend?" (processor, werkgeheugen, opslag).
Meteen daarna, duim omhoog of omlaag: "Is de SSD van je laptop een voorbeeld van werkgeheugen?" (nee)
-->

---
layout: default
---

# Samen: voer de opdrachten uit

Werkblad opdracht 2. Houd A, B en het geheugen bij.

```text {lines:true}
LEES 1 naar A
LEES 2 naar B
A = A + B
SCHRIJF A naar 3
LEES 0 naar B
A = A - B
SCHRIJF A naar 6
```

Begin: adres 0 tot en met 7 bevat 4, 9, 2, 0, 8, 1, 5, 3.

<!--
Nu deel ik het werkblad uit: het laat zien hoe je het geheugen iets vraagt.
BEGELEIDE INOEFENING (0:29 tot 0:34). Werkblad opdracht 2: een tabel met de opdrachten en kolommen A, B en wat er in het geheugen verandert.
Ik doe de eerste twee: "LEES 1: adres 1 bevat 9, dus A is 9. LEES 2: adres 2 bevat 2, dus B is 2."
Wij doen de volgende twee: de klas zegt A na regel 3 (11) en wat er in vakje 3 komt (11). Loopt iemand vast, dan help ik met een vraag: "Wat weet je nu al?"
Jij doet de laatste drie alleen. Daarna controle 4 op de volgende slide.
Antwoord: A = 7, B = 4, geheugen na afloop 4, 9, 2, 11, 8, 1, 7, 3.
Wie klaar is: verander alleen regel 5, zodat er op adres 6 een 10 komt. (LEES 5 naar B)
-->

---
clicks: 1
---

# Wat staat er op adres 6 na afloop?

<Keuze :opties="['7', '5', '4', '11']" :goed="0" />

<!--
CONTROLE 4 (0:34 tot 0:35). Doel 2. De bordjes gaan tegelijk omhoog.
Goed: A (7). Eerst A = 11 min 4 = 7, dan SCHRIJF A naar 6.
Wie B kiest, bedoelt wat er oorspronkelijk stond: de SCHRIJF is vergeten. Wie C kiest, neemt B in plaats van A. Wie D kiest, neemt de uitkomst van de eerste SCHRIJF (op adres 3).
Heeft minder dan 80% het goed, dan maken we de tabel samen af, regel voor regel, voordat het zelfstandig werken begint.
-->

---

# Nu jij: werk alleen verder

- Havo: opdracht 3 en 4
- Vwo: opdracht 4 en 5
- De eerste twee minuten werk je alleen
- Vast? Hint, dan je buur, dan ik

Thuis: opdracht 6 en wat niet af is. Klaar? Begin alvast.

<Timer :minuten="10" />

<!--
ZELFSTANDIG WERKEN (0:35 tot 0:45). Begin pas als controle 3 en 4 goed gingen.
Ik zeg wat er op de slide staat en wijs de timer aan. Opdracht 6 is voor iedereen huiswerk; a, c en d kunnen al op papier.
Wie bij controle 3 of 4 onder de 80% zat, werkt eerst met mij aan opdracht 4. Ik vraag bij opdracht 3 "Wat is je volgende stap?" en bij opdracht 4 "Hoe controleer je dat?".
Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Havo: opdracht 3 ongeveer 4 minuten, opdracht 4 ongeveer 5 minuten. Vwo: opdracht 4 ongeveer 4, opdracht 5 ongeveer 6 minuten.
Opdracht 6 is huiswerk en heeft een computer met Python nodig.
-->

---

# Wat neem je mee uit deze les?

Schrijf op een briefje, met je naam erop.

1. Wat doet de processor? Wat doet het werkgeheugen? Wat doet de opslag?
2. Voer uit: LEES 2 naar A (adres 2 bevat 8), A = A + A, SCHRIJF A naar 5. Wat staat op 5?
3. Je typt een verslag en de stroom valt uit. Wat is weg?
4. Wat snap je nog niet helemaal?

<!--
EXIT-TICKET (0:45 tot 0:49). Leerlingen schrijven het op een briefje met hun naam erop en leveren het in bij de deur.
Antwoorden: 1 de processor rekent en voert opdrachten uit, het werkgeheugen bewaart tijdelijk wat nu gebruikt wordt, de opslag bewaart blijvend (doel 1). 2 A is 8, daarna 16, dus 16 op adres 5 (doel 2). 3 alles wat je niet had opgeslagen (doel 3).
Ik sorteer de briefjes na de les op vraag 2 en noteer per antwoord het percentage: wie 8 schrijft, vergeet de optelling; wie 4 schrijft, verdubbelt het adres in plaats van de inhoud. Is bij vraag 2 minder dan 80% goed, dan doe ik aan het begin van E1.3 eerst één extra reeks van drie regels op het bord.
-->

---
layout: end
---

# Wie zegt de processor wat hij moet doen?

Volgende les: hoe een processor je programma uitvoert

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik op E1.3. Vandaag gaf ik de opdrachten: LEES, SCHRIJF, A = A + B. Een echte processor krijgt die opdrachten niet van mij, maar uit het geheugen. Volgende les spelen we zelf de processor die dat doet.
-->

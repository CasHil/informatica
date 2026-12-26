---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "D2.3 Je programma testen"
info: Informatica havo/vwo, domein D Programmeren, subdomein D2 Inspecteren en aanpassen.
layout: cover
---

# Je programma testen

Alle tests kloppen. Is je programma dan goed?

<!--
VOORAF. Les D2.3. Vorige les: debuggen (D2.2). Volgende les: de code van iemand anders aanpassen (D2.4).
Lees vooraf de exit-tickets van D2.2, vraag 3: schreven veel leerlingen "de code doorlezen" of "het vragen", dan herhaal ik bij de ophaalvraag ook de eerste twee stappen (naspelen en inperken).
Klaarleggen: wisbordjes en stiften, werkblad D2.3 (één per leerling), briefjes voor het exit-ticket. Computers met Python (bijvoorbeeld Thonny) zijn handig bij opdracht 3, maar de les kan op papier.
Slide 4 en 13 zijn interactief: bedien ze in het venster dat de klas ziet.
-->

---
clicks: 1
---

# Geen melding, toch een verkeerde uitkomst. Welke soort fout?

<Keuze :opties="['Syntaxfout', 'Uitvoeringsfout', 'Denkfout', 'Geen fout']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit D2.2: de drie soorten fouten.
Iedereen schrijft een letter en houdt hem op mijn teken tegelijk omhoog. Daarna pas klikken.
Goed is C: het programma loopt tot het eind en doet iets anders dan je bedoelde.
Wie A of B kiest, haalt de soorten door elkaar: die twee geven altijd een melding. Wie D kiest, gelooft een programma dat geen melding geeft.
Daarna stel ik mondeling een traceervraag over if en else (D1.5). Ik schrijf leeftijd = 12 en if leeftijd < 12: print("kind") met else: print("volwassene") op het bord. "Wat print dit?" Antwoord: volwassene, want 12 is niet kleiner dan 12. Ik wacht minstens drie seconden en kies de leerling met een naamstokje.
Vervolgvraag mondeling: "Hoe kom je er dan achter?" Antwoord dat ik zoek: je moet zelf weten wat eruit hoort te komen. Verwacht tegenover gekregen, de woorden van vorige les.
Viel vraag 3 van het exit-ticket van D2.2 tegen, dan vraag ik door: "En wat doe je als verwacht en gekregen verschillen?" Naspelen met een kleine invoer, dan inperken met een print.
Brug: "Vorige les wist je al dat er een fout was. Vandaag ga je hem zoeken voordat iemand anders hem vindt."
-->

---

# Drie tests kloppen. Is de functie goed?

De eis: een cijfer van 5,5 of hoger is voldoende, lager is onvoldoende. Onder de 1 of boven de 10 is ongeldig.

| Aanroep | Verwacht | Gekregen |
| --- | --- | --- |
| `oordeel(7)` | voldoende | voldoende |
| `oordeel(3)` | onvoldoende | onvoldoende |
| `oordeel(9)` | voldoende | voldoende |

Schrijf op je wisbordje: ja of nee.

<!--
ONTDEKKEN (0:03 tot 0:05). Een klasgenoot heeft de functie oordeel geschreven. De code zie je niet. Hij heeft drie tests uitgevoerd, en ze kloppen alle drie.
Op het wisbordje: ja of nee. Is de functie goed? Tegelijk omhoog. Ik turf en zeg niet wat goed is. De meesten schrijven ja.
"Wie nee schreef: waarom twijfel je?" Ik laat één leerling antwoorden en ga door.
-->

---

# Er zit een fout in. Welke invoer vindt hem?

<Grenslijn />

<!--
ONTDEKKEN (0:05 tot 0:10). Bedien deze slide in het venster dat de klas ziet. Versie A.
"Er zit één fout in deze functie. Jullie mogen cijfers testen. Wie vindt hem in zo weinig mogelijk tests?" Werkblad, opdracht Ontdekken: de leerlingen schrijven elke test mee.
Iedereen schrijft eerst stil één test op. Noemt iemand meteen 5,5: "Bewaar hem." Laat eerst drie gewone tests slagen.
De klas roept een cijfer, ik vraag eerst "Wat verwacht je?" en klik dan. De eerste voorstellen zijn meestal 8, 2, 6: allemaal goed.
Als het stokt: "Jullie testen steeds cijfers waar je zeker van bent. Waar zou de schrijver zich vergist kunnen hebben?"
Iemand noemt 5,5. Klik: verwacht voldoende, gekregen onvoldoende. De fout zit precies op de grens (de schrijver typte > waar >= moest).
Dan "Toon de grenzen": de lijn bestaat uit vier stukken. "Waar zou jij nog meer testen?" Laat 1, 10 en 0 noemen, maar test ze nog niet: dat komt op slide 13.
De klas let op welke cijfers de fout vinden: midden in een stuk of op de grens.
Voor ik doorga verklaart een leerling in eigen woorden waar je fouten vindt.
-->

---
layout: statement
---

# Fouten zitten op de <Marker>rand</Marker>

<!--
ONTDEKKEN (0:10 tot 0:11). De ontdekking in één zin. In het midden van een stuk doet een functie bijna altijd wat hij moet doen. Op de grens tussen twee stukken beslist één teken: > of >=.
Drie tests die slagen bewijzen dus weinig, als het de verkeerde drie zijn.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Gewone gevallen, randen en ongeldige invoer kiezen
- Een testtabel met verwacht en gekregen maken
- Een test met assert opschrijven

</Stagger>

<!--
DOELEN (0:11 tot 0:12). De doelen komen na de getallenlijn: de leerlingen hebben dan zelf gevonden dat de fout op de grens zat.
Per doel staan het werkwoord en het criterium op de slide: ik kom er bij het exit-ticket op terug.
Waarom dit ertoe doet: een programma dat bij jouw ene voorbeeld werkt, is nog niet goed. Wie zijn tests slim kiest, vindt met acht tests meer fouten dan met tachtig willekeurige. En tests die je bewaart, kun je na elke verandering opnieuw uitvoeren.
-->

---

# Drie soorten testgevallen

| Soort | Wat is het? | Bij oordeel |
| --- | --- | --- |
| Gewoon | een waarde midden in een stuk van de getallenlijn | 7 en 3 |
| Rand | op een grens, en er vlak naast | 5,5 en 5 |
| Ongeldig | een waarde die niet mag | 0 en 11 |

<!--
UITLEG stap 1 (0:12 tot 0:14). Eén nieuw idee: je kiest testgevallen in drie soorten, en bij elke grens hoort een paar: één waarde aan elke kant.
Een testgeval is één invoer met de uitkomst die je verwacht. Dat ken je uit D1.9 en D1.19 als een test. Het gewone geval en het randgeval ken je uit het practicum (D1.23). Nieuw is dat je ze bij een eis met grenzen op een vaste manier kiest: per stuk één, per grens een paar, en wat niet mag.
Gewoon: uit elk stuk van de getallenlijn één. Rand: bij elke grens twee, de waarde waar het omslaat en de buur aan de andere kant. Ongeldig: wat de eis verbiedt.
"Hoeveel grenzen heeft oordeel?" Drie: bij 1, bij 5,5 en bij 10. Dat geeft zes randgevallen.
In D1.23 was een randgeval "de gekste invoer die je kunt bedenken": een lege lijst, een naam die niet voorkomt. Vandaag wordt dat preciezer: de rand is de plek waar de uitkomst omslaat.
Niet in de uitleg: tekst waar een getal hoort ("vijf"). Dat is ook ongeldige invoer; hoe je die opvangt, staat in opdracht 5 van het werkblad.
-->

---
clicks: 1
---

# Gratis verzending vanaf 20 euro. Welke invoer is een randgeval?

<Keuze :opties="['5', '20', '100', '−3']" :goed="1" />

<!--
CONTROLE 1 (0:14 tot 0:16), doel 1. Wisbordjes, tegelijk omhoog. Daarna klikken.
Goed is B: bij 20 slaat de uitkomst om.
Wie A of C kiest, noemt een gewoon geval: een waarde midden in een stuk. Wie D kiest, noemt een ongeldige invoer.
Vervolgvraag op het wisbordje: "Welke waarde hoort er als paar bij 20?" 19,99 (of 19). Aan elke kant van de grens één.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 4, "Toon de grenzen", en samen bij elke grens het paar aanwijzen.
-->

---
clicks: 5
---

<script setup>
const eisT = ['0 tot en met 11 jaar: kind', '12 tot en met 64 jaar: volwassene', '65 jaar en ouder: senior', 'Onder de 0: ongeldig']
const rijenT = [
  { soort: 'gewoon', invoer: '8', verwacht: 'kind', gekregen: 'kind' },
  { soort: 'gewoon', invoer: '30', verwacht: 'volwassene', gekregen: 'volwassene' },
  { soort: 'gewoon', invoer: '70', verwacht: 'senior', gekregen: 'senior' },
  { soort: 'rand', invoer: '11', verwacht: 'kind', gekregen: 'kind' },
  { soort: 'rand', invoer: '12', verwacht: 'volwassene', gekregen: 'volwassene' },
  { soort: 'rand', invoer: '64', verwacht: 'volwassene', gekregen: 'volwassene' },
  { soort: 'rand', invoer: '65', verwacht: 'senior', gekregen: 'volwassene' },
  { soort: 'rand', invoer: '0', verwacht: 'kind', gekregen: 'kind' },
  { soort: 'ongeldig', invoer: '-1', verwacht: 'ongeldig', gekregen: 'ongeldig' },
]
const stappenT = [
  { toon: 3, zeg: 'Drie groepen in de eis, dus drie gewone waarden: 8, 30 en 70. Wat ik verwacht, haal ik uit de eis.' },
  { toon: 5, zeg: 'Nu de randen. Waar houdt kind op? Bij 11. Waar begint volwassene? Bij 12. Aan elke kant één.' },
  { toon: 7, zeg: 'De tweede grens: 64 is nog volwassene, 65 is senior.' },
  { toon: 9, zeg: 'Wat mag niet? Een leeftijd onder de 0. Ook daar ligt een grens: 0 is nog kind, -1 is ongeldig.' },
  { toon: 9, uitgevoerd: true, zeg: 'Nu pas voer ik uit. Acht kloppen. Bij 65 verwacht ik senior en krijg ik volwassene: een fout op de rand.' },
]
</script>

# Eerst voorspellen, dan uitvoeren

<TestTabel :eis="eisT" :rijen="rijenT" :stappen="stappenT" />

<!--
UITLEG stap 2 en VOORDOEN, hardop denken (0:16 tot 0:23). Eén nieuw idee: de kolom verwacht vul je in uit de eis, vóór je het programma uitvoert. De kolom gekregen komt van het programma. Een test is die twee naast elkaar.
De functie heet tarief(leeftijd). De code staat er expres niet bij: ik test tegen de eis.
Eén klik per denkstap, de zin staat onder de tabel. Bij klik 0 zeg ik: "Ik lees de code niet. Ik lees de eis." Ik stel mezelf steeds dezelfde drie vragen: "Welke stukken zijn er?" "Waar liggen de grenzen?" "Wat mag niet?"
Vóór klik 2: "Welke twee leeftijden test ik bij de eerste grens?" De klas zegt het, dan klik ik.
Vóór klik 5: "Wie durft te zeggen dat alle negen kloppen?" Dan klikken. De klas let op de rij bij 65; een leerling verklaart waarom die test de fout vindt.
Ik loop de tabel regel voor regel na en zeg de waarden hardop. Haakt de klas af, dan ga ik terug naar de vorige klik en laat ik een leerling die rij uit de eis halen.
Na klik 5: "Had ik de kolom verwacht pas na het uitvoeren ingevuld, dan had ik bij 65 volwassene opgeschreven en gedacht: zal wel kloppen."
En: "Ik weet nu ook waar ik moet zoeken: bij de vergelijking met 65. De test is stap 1 van vorige les, het naspelen, en de helft van stap 2."
-->

---
clicks: 1
---

# Waar haal je de kolom verwacht vandaan?

<Keuze :opties="['Uit de code van de functie', 'Uit wat het programma print', 'Van je buur', 'Uit de eis']" :goed="3" />

<!--
CONTROLE 2 (0:23 tot 0:25), doel 2. Wisbordjes, tegelijk omhoog. Daarna klikken.
Goed is D: de eis zegt wat eruit moet komen. De code zegt alleen wat eruit komt.
Wie B kiest, test het programma met zichzelf: dan klopt elke test, ook met een fout erin. Wie A kiest, doet bijna hetzelfde: wie de code naleest, neemt de fout van de schrijver over.
Vervolgvraag mondeling: "De test bij 65 klopt niet. Wat kan er dan fout zijn?" De functie, of mijn verwachting. Eerst de eis nog eens lezen.
Heeft minder dan 80% het goed, dan ga ik terug naar de vorige slide, klik 4 en 5 opnieuw.
CONTROLE 2b, wisbordje: "oordeel(5.5), maar je weet niet wat eruit moet komen. Is dat een testgeval, ja of nee?" (nee: een testgeval is een invoer met de uitkomst die de eis geeft).
-->

---
clicks: 2
---

# Met assert controleert de computer je test

```python {all}{lines:true,startLine:11}
assert tarief(8) == "kind"
assert tarief(12) == "volwassene"
assert tarief(65) == "senior"
print("Alle tests geslaagd")
```

<div v-if="$clicks === 1">

```text
Traceback (most recent call last):
  File "tarief.py", line 13, in <module>
    assert tarief(65) == "senior"
           ^^^^^^^^^^^^^^^^^^^^^^
AssertionError
```

</div>
<div v-if="$clicks >= 2">

```text
Alle tests geslaagd
```

</div>

<style>
.slidev-layout pre.shiki { font-size: 18px !important; }
</style>

<!--
UITLEG stap 3 (0:25 tot 0:29). Eén nieuw idee: een rij van de testtabel kun je als regel code opschrijven. assert betekent: ik beweer dat dit waar is.
De drie regels staan onder de functie in hetzelfde bestand. De functie zelf is regel 1 tot en met 9, daarom begint de nummering hier bij 11. Links van == staat de aanroep, rechts wat ik verwacht.
Hardop: "Is de bewering waar, dan gebeurt er niets en gaat Python door naar de volgende regel. Geen nieuws is goed nieuws."
Vóór klik 1: "Regel 11 en 12 kloppen volgens mijn tabel. Wat gebeurt er bij regel 13?" Klik 1: "Is de bewering niet waar, dan stopt het programma met een AssertionError. Het regelnummer zegt welke test het was. De print wordt niet meer bereikt."
Dit is een melding van de soort uitvoeringsfout (D2.2), maar ik heb hem zelf besteld.
Klik 2: "Ik herstel de functie en voer opnieuw uit. Nu komen alle drie de regels voorbij en zie ik alleen mijn eigen print." Zonder die print zie je bij succes helemaal niets.
Het voordeel boven de tabel: deze tests bewaar ik, en na elke verandering voer ik ze in één keer opnieuw uit. In het practicum (D1.24) deed je na een uitbreiding alle tests met de hand opnieuw; dit is hetzelfde, maar de computer doet het.
Vraagt iemand naar de code: regel 6 is elif leeftijd > 65: en moet >= 65 zijn. De hele functie staat bij de antwoorden.
Niet in deze les: een tekst achter de assert, testbibliotheken zoals pytest, en tests in een apart bestand.
-->

---
clicks: 1
---

# Wat gebeurt er als je dit uitvoert?

```python {all}{lines:true}
def helft(getal):
    return getal // 2

assert helft(8) == 4
assert helft(7) == 3.5
print("Klaar")
```

`//` deelt en laat alles achter de komma weg.

<Keuze :opties="['AssertionError op regel 5', 'Er komt alleen Klaar', 'True, False, Klaar', 'AssertionError op regel 4']" :goed="0" />

<!--
CONTROLE 3 (0:29 tot 0:31), doel 3. Wisbordjes, tegelijk omhoog. Daarna klikken.
Goed is A: helft(8) is 4, de eerste bewering is waar en er gebeurt niets. helft(7) is 3 (// kapt af, D1.4), en 3 is niet 3.5: het programma stopt op regel 5.
Wie B kiest, denkt dat assert nooit stopt. Wie C kiest, denkt dat assert de uitkomst print: assert print niets. Wie D kiest, denkt dat elke assert stopt, of rekent 8 // 2 verkeerd uit.
Vervolgvraag mondeling: "Komt Klaar nog op het scherm?" Nee: na een assert die niet klopt, stopt het programma.
Heeft minder dan 80% het goed, dan ga ik terug naar de vorige slide, en de drie asserts daar hardop één voor één uitvoeren.
CONTROLE 3b, wisbordje: "Is print(tarief(65)) een assert, ja of nee?" (nee: een print laat iets zien, een assert beweert dat iets waar is en stopt als het niet zo is).
-->

---

# Samen: vindt jouw tabel de fout?

<Grenslijn :start="1" />

<!--
BEGELEIDE INOEFENING en CONTROLE 4 (0:31 tot 0:36), doel 1 en 2. Werkblad opdracht 1. Bedien deze slide in het venster dat de klas ziet. De demo staat op versie B.
De eis is dezelfde als bij het ontdekken. Versie B en C hebben elk een andere fout. De leerlingen vullen eerst hun testtabel in: acht rijen met invoer en verwacht.
Rij 1 (gewoon) vul ik op het bord in, de klas zegt voor (ik doe). Rij 2 en de twee randgevallen bij 5,5 in tweetallen (wij doen). De rest alleen (jij doet): de randen bij 10 en bij 1. De buitenste waarde van die paren is meteen een ongeldige invoer.
CONTROLE 4 op het wisbordje: "Schrijf je randgevallen bij de bovenste grens op, elk met wat je verwacht." Goed: 10 met voldoende, en 10,5 (of 11) met ongeldig.
Wie 9 en 10 schrijft, blijft aan één kant van de grens. Wie bij 10 ongeldig verwacht, leest "boven de 10" als "vanaf 10".
Dan pas de demo: ik test de waarden die de klas noemt. Na de eerste fout vraag ik: "Je vindt één fout. Ben je klaar?" Nee: voer ook de rest van je tabel uit. De klas let op welke rij van de eigen tabel de fout vindt. Versie B: 10 geeft ongeldig. "Welke tabel had deze fout gevonden?" Handen. Dan versie C: 0 en 0,5 geven onvoldoende. "En deze?"
Heeft minder dan 80% het goed bij het wisbordje, dan zet ik "Toon de grenzen" aan en wijzen we samen bij elke grens het paar aan voordat ik de versies test.
-->

---

# Nu jij: kies zelf je testgevallen

- Havo: opdracht 2, dan 3a
- Vwo: 4a tot en met 4d
- Eerste twee minuten: geen hulp
- Vast? Lees een hint, dan je buur

Eerst verwacht invullen. Klaar? Opdracht 6.

Thuis havo: 3b, 3c en 3d. Thuis vwo: 2a tot en met 2e, 3a tot en met 3c, 5 en de rest van 4.

<Timer :minuten="9" />

<!--
ZELFSTANDIG WERKEN (0:36 tot 0:45). Begin pas als controle 4 goed ging. Anders doe ik eerst opdracht 2a en de eerste twee rijen van 2b samen.
Ik zeg de zes punten: wat (de route; wie bij controle 4 een fout antwoord had, werkt eerst met mij aan opdracht 2a en 2b), hoe (alleen, de eerste twee minuten zonder hulp, eerst verwacht invullen en dan uitvoeren), hoe lang (de timer), hulp (een hint op het werkblad, dan de buur, dan ik), het werk (ik kijk mee en geef geen cijfer; huiswerk doe je thuis) en klaar (opdracht 6).
Ik loop eerst langs de leerlingen die bij controle 4 aan één kant van de grens bleven.
Mijn vaste vragen over de taak: "Waar slaat de uitkomst om?" "Welke waarde ligt er net naast?" "Heb je verwacht ingevuld voor je de code las?" Over de aanpak: "Hoe weet je dat je de grens goed hebt gekozen?"
Huiswerk: havo opdracht 3b, 3c en 3d; vwo opdracht 2a tot en met 2e, 3a tot en met 3c, 5 en de rest van 4. Klaar? Opdracht 6.
-->

---

# Laat zien wat je meeneemt

De functie `mag_erin(lengte)` geeft `True` als je de achtbaan in mag. De eis: je moet 120 cm of langer zijn.

1. Geef een gewoon geval en twee randgevallen
2. Wat verwacht je bij elk van de drie?
3. Schrijf één randgeval op als assert

<!--
EXIT-TICKET (0:45 tot 0:49). Op een briefje, naam erop, inleveren bij de deur.
Antwoorden, bijvoorbeeld: 1. gewoon 150 (of 90), rand 120 en 119 (doel 1). 2. 150 geeft True, 120 geeft True, 119 geeft False; dat haal ik uit de eis (doel 2). 3. assert mag_erin(120) == True, of assert mag_erin(119) == False (doel 3).
Na de les noteer ik per antwoord het percentage, bij vraag 1: paar aan weerszijden … %, twee randgevallen aan dezelfde kant (120 en 121) … %, 120 een gewoon geval … %. Is minder dan 80% goed bij vraag 1, dan begin ik D2.4 met één eis op het bord waarvoor de klas op een wisbordje het paar bij de grens schrijft.
Wie bij 3 een enkele = schrijft, haalt toekennen en vergelijken door elkaar (D1.5).
-->

---
layout: end
---

# Wat als de code niet van jou is?

Volgende les: de code van iemand anders aanpassen

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik op D2.4. Lezen, fouten zoeken en testen heb je nu alle drie. Volgende les heb je ze samen nodig: je verandert code die iemand anders schreef.
-->

---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "D2.2 Debuggen: fouten in code vinden"
info: Informatica havo/vwo, domein D Programmeren, subdomein D2 Inspecteren en aanpassen.
layout: cover
---

# Fouten zoeken

Je programma doet raar. Waar begin je?

<!--
VOORAF. Les D2.2. Vorige les: code lezen (D2.1). Volgende les: testen (D2.3).
Klaarleggen: wisbordjes en stiften, werkblad D2.2 (één per leerling), briefjes voor het exit-ticket. Computers met Python (bijvoorbeeld Thonny) voor de vwo-route bij het zelfstandig werken (opdracht 4).
Lees vooraf de exit-tickets van D2.1, vraag 2: wie daar 52 of 2 had, spreek ik kort aan tijdens de ophaalvraag.
-->

---
clicks: 1
---

# Waar kijk je het eerst?

```text
Traceback (most recent call last):
  File "groet.py", line 3, in <module>
    print(naan)
          ^^^^
NameError: name 'naan' is not defined. Did you mean: 'naam'?
```

<Keuze :opties="['Regel 3: een naam is verkeerd getypt', 'Regel 1: daar begint het programma', 'Regel 3: er ontbreekt een haakje', 'Nergens: dit is een waarschuwing']" :goed="0" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit D1.1 en D1.2: een foutmelding lees je in drie stappen: regelnummer, pijltje, laatste regel.
Iedereen schrijft een letter en houdt hem op mijn teken tegelijk omhoog. Daarna pas klikken.
Goed is A: line 3, en de laatste regel zegt dat Python de naam naan niet kent. Python doet zelfs een voorstel.
Wie B kiest, leest de melding niet en begint bovenaan in zijn programma. Wie C kiest, leest het regelnummer wel en de laatste regel niet. Wie D kiest, denkt dat het programma gewoon doorloopt: een foutmelding betekent dat het gestopt is.
Brug: "Deze fout wijst Python zelf aan. Vandaag: fouten waarbij Python minder helpt."
Dit is een uitlegvraag. Wie fout zit, kan nog geen melding lezen.
Tweede vraag mondeling, uit D1.13 (een eerdere unit): "Een lijst heeft vier elementen. Welke melding krijg je bij lijst[4]?" Antwoord: een IndexError, want het laatste element heeft index 3. Ik wacht minstens drie seconden en kies de leerling met een naamstokje.
-->

---

# Dit programma werkt. Drie versies niet.

```python
cijfers = [7, 5, 9]
totaal = 0
for cijfer in cijfers:
    totaal = totaal + cijfer
print("Som:", totaal)
print("Gemiddelde:", totaal / len(cijfers))
```

Zo hoort het: `Som: 21` en `Gemiddelde: 7.0`. Werkblad, Ontdekken: doe vraag a met je buur.

<!--
ONTDEKKEN (0:03 tot 0:07). Dit programma werkt. Op het werkblad staan drie versies waarin telkens één regel is veranderd.
In tweetallen, vier minuten: voorspel per versie drie dingen. Komt Som: op het scherm? Komt er een foutmelding? Klopt de uitkomst?
Ik zeg niets over soorten fouten. Ik loop rond en luister. Vraag die helpt: "Tot welke regel komt de computer?"
Wie snel klaar is: vraag d, welke van de drie is het gevaarlijkst?
-->

---
clicks: 3
---

# Wanneer merk je dat het misgaat?

<table>
<thead><tr><th>Veranderde regel</th><th>Start het?</th><th>Wat zie je?</th></tr></thead>
<tbody>
<tr v-click="1"><td><code>for cijfer in cijfers</code></td><td>nee</td><td>alleen een melding</td></tr>
<tr v-click="2"><td><code>totaal / len(cijfres)</code></td><td>ja</td><td><code>Som: 21</code>, dan een melding</td></tr>
<tr v-click="3"><td><code>totaal = cijfer</code></td><td>ja</td><td><code>Som: 9</code> en <code>Gemiddelde: 3.0</code></td></tr>
</tbody>
</table>

<!--
ONTDEKKEN (0:07 tot 0:10). Per versie eerst handen: "Wie dacht dat Som: op het scherm komt?" Dan klikken.
Klik 1: de dubbele punt ontbreekt. Python leest eerst het hele programma en begint niet eens. Ook regel 1 en 2 draaien niet. Melding: SyntaxError: expected ':'.
Klik 2: een typfout in een naam op de laatste regel. Het programma start, print Som: 21 en struikelt dan pas. Melding: NameError.
Klik 3: geen melding. Het programma loopt tot het eind en zegt gewoon 3.0.
De klas let per versie op twee dingen: komt Som: op het scherm, en komt er een melding.
Vraag d van het werkblad: "Welke van de drie is het gevaarlijkst?" Laat twee leerlingen antwoorden met een reden; een van hen verklaart waarom. Ik zoek: de derde, want niemand waarschuwt je.
-->

---
layout: statement
---

# De gevaarlijkste fout geeft <Marker>geen melding</Marker>

<!--
ONTDEKKEN (0:10). De ontdekking in één zin. Fouten verschillen in het moment waarop je ze merkt: vóór de start, onderweg, of pas als je de uitkomst naleest.
Die drie soorten krijgen zo een naam.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Drie soorten fouten uit elkaar houden
- Aanwijzen waar het stopte en wie aanriep
- Een denkfout zoeken met prints

</Stagger>

<!--
DOELEN (0:10 tot 0:11). De doelen komen na de drie kapotte programma's: de leerlingen hebben het verschil dan zelf gezien.
Per doel staan het werkwoord en het criterium op de slide: ik kom er bij het exit-ticket op terug.
Waarom dit ertoe doet: elk programma dat je schrijft heeft eerst fouten. In het practicum heb je gemerkt hoeveel tijd zoeken kost. Wie een vaste aanpak heeft, zoekt minuten in plaats van uren, en hoeft niet te wachten tot iemand komt helpen.
-->

---

# Drie soorten fouten, drie momenten

| Soort | Wanneer merk je het? | Melding? |
| --- | --- | --- |
| Syntaxfout | vóór de start | ja |
| Uitvoeringsfout | onderweg | ja |
| Denkfout | als je de uitkomst naleest | nee |

<!--
UITLEG stap 1 (0:11 tot 0:13). Eén nieuw idee: de drie soorten hebben een naam, en je herkent ze aan het moment.
Syntaxfout: Python begrijpt een regel niet (dubbele punt, haakje, aanhalingsteken, inspringing). Het programma start niet. Dit zijn de fouten uit D1.1.
Uitvoeringsfout: de regels zijn goed Python, maar onderweg lukt iets niet: een naam die niet bestaat, delen door nul, een index die te groot is. Het programma stopt op die regel. In het Engels: runtime error.
Denkfout: het programma doet precies wat er staat, maar dat is niet wat je bedoelde. Ook wel logische fout.
Vraag: "Bij welke soort helpt Python je het meest? En het minst?"
Niet in deze les: geen lijst van alle foutnamen. De naam in de melding lees je af.
-->

---
clicks: 1
---

# Welke soort fout is dit?

```python
leeftijd = input("Leeftijd? ")
if leeftijd >= 18:
    print("Welkom")
```

Het programma vraagt je leeftijd. Je typt 17. Dan stopt het met een melding.

<Keuze :opties="['Syntaxfout', 'Uitvoeringsfout', 'Denkfout', 'Geen fout']" :goed="1" />

<!--
CONTROLE 1 (0:13 tot 0:15), doel 1. Wisbordjes, tegelijk omhoog. Daarna klikken.
Goed is B: het programma is gestart (het stelde de vraag) en stopte onderweg, op regel 2. De melding is TypeError: '>=' not supported between instances of 'str' and 'int'. input geeft tekst (D1.3).
Wie A kiest, denkt dat elke melding een syntaxfout is. Vraag: "Is het programma begonnen?"
Wie C kiest, ziet dat de programmeur iets vergeten is (int), maar let niet op het moment. Een denkfout geeft geen melding.
Heeft minder dan 80% het goed, dan ga ik terug naar de vorige slide en samen de drie versies van het werkblad een naam geven.
CONTROLE 1b, wisbordje: "Een programma start en print 3.0 terwijl het 4.0 moest zijn. Is dat een uitvoeringsfout, ja of nee?" (nee: een denkfout; het programma doet wat er staat, en er komt geen melding).
-->

---
clicks: 4
---

<script setup>
const codeR = `def gemiddelde(cijfers):
    totaal = 0
    for cijfer in cijfers:
        totaal = totaal + cijfer
    return totaal / len(cijfers)

def toon_rapport(naam, cijfers):
    print(naam, gemiddelde(cijfers))

toon_rapport("Sam", [7, 5, 9])
toon_rapport("Noor", [])`
const meldingR = `Sam 7.0
Traceback (most recent call last):
  File "rapport.py", line 11, in <module>
    toon_rapport("Noor", [])
  File "rapport.py", line 8, in toon_rapport
    print(naam, gemiddelde(cijfers))
  File "rapport.py", line 5, in gemiddelde
    return totaal / len(cijfers)
ZeroDivisionError: division by zero`
const stappenR = [
  { meld: [9], zeg: 'Ik begin onderaan. De laatste regel zegt wat er misging: delen door nul.' },
  { meld: [7, 8], code: [5], zeg: 'Het blok erboven zegt waar het stukging: regel 5, in gemiddelde. len(cijfers) was dus 0.' },
  { meld: [5, 6], code: [8], zeg: 'Een blok hoger: wie riep gemiddelde aan? Regel 8, in toon_rapport.' },
  { meld: [3, 4], code: [11], zeg: 'En wie riep toon_rapport aan? Regel 11, met een lege lijst. Daar zit de oorzaak.' },
]
</script>

# Lees een foutmelding van onder naar boven

<FoutLezer :code="codeR" :melding="meldingR" :stappen="stappenR" />

<!--
UITLEG stap 2 en VOORDOEN (0:15 tot 0:20). Eén nieuw idee: een melding met meerdere blokken is het spoor van aanroepen. Onderaan staat wat en waar, daarboven wie er aanriep.
Vóór de eerste klik: "Welke soort fout?" Er staat Sam 7.0 boven de melding: het programma is gestart. Een uitvoeringsfout.
Eén klik per denkstap. Ik lees elke zin onder het beeld hardop voor.
Bij klik 1 zeg ik erbij: "In D1.1 zocht je eerst het regelnummer. Hier staan er drie. Daarom begin ik bij de laatste regel."
Na klik 2 vraag ik: "Is regel 5 fout?" Laat de klas twijfelen. Regel 5 is een prima regel; hij kreeg een lege lijst.
Na klik 4: "De plek waar het stukgaat is niet altijd de plek waar de fout zit. De melding geeft je het spoor terug." Dit zijn de bladwijzers uit D1.10, nu door Python zelf opgeschreven.
Zeg erbij: op je eigen scherm staan onder sommige regels nog streepjes en dakjes die het stuk aanwijzen. Die zijn hier weggelaten.
Het woord traceback noem ik één keer: zo heet deze lijst in Python, het staat op de eerste regel.
-->

---
clicks: 1
---

# Op welke regel ging dit programma stuk?

```text
Traceback (most recent call last):
  File "winkel.py", line 6, in <module>
    print(prijs_met_korting("Daan", 40))
  File "winkel.py", line 4, in prijs_met_korting
    return totaal - kortingen[klant]
KeyError: 'Daan'
```

<Keuze :opties="['Regel 1', 'Regel 6', 'Dat staat er niet', 'Regel 4']" :goed="3" />

<style>
.slidev-layout pre.shiki { font-size: 18px !important; }
</style>

<!--
CONTROLE 2 (0:20 tot 0:22), doel 2. Wisbordjes, tegelijk omhoog. Daarna klikken.
Goed is D: het onderste blok zegt line 4, in prijs_met_korting. Regel 6 is de aanroep die erheen leidde.
Wie B kiest, leest van boven naar beneden en stopt bij het eerste regelnummer. Wie A kiest, kijkt naar de eerste regel van de melding. Wie C kiest, heeft de melding niet gelezen.
Vervolgvraag mondeling: "Wat ging er mis, in gewone woorden?" De sleutel Daan staat niet in de dictionary kortingen (D1.16). "En waar zou jij het oplossen?" Dat kan op twee plekken: eerst vragen met in, of Daan toevoegen.
Heeft minder dan 80% het goed, dan ga ik terug naar de vorige slide, klik 1 en 2 opnieuw.
-->

---
clicks: 7
---

<script setup>
const codeE = `def eindcijfer(cijfers):
    laagste = cijfers[0]
    totaal = 0
    for cijfer in cijfers:
        if cijfer < laagste:
            laagste = cijfer
        totaal = totaal + cijfer
    totaal = totaal - laagste
    return totaal / len(cijfers)`
const s1 = { na: 7, code: '    print(laagste, totaal)', verwacht: '4 18' }
const s1uit = { ...s1, uit: '4 18' }
const s2 = { na: 8, code: '    print(totaal)', verwacht: '14', uit: '14' }
const fout = { verwacht: '7.0', gekregen: '4.666666666666667' }
const herstel = { 9: '    return totaal / (len(cijfers) - 1)' }
const stappenE = [
  { fase: 0, ...fout, zeg: 'Het laagste cijfer telt niet mee. De 4 valt af: 6 plus 8 is 14, gedeeld door 2 is 7. Ik krijg 4,67. Nu kan ik de fout steeds opnieuw laten gebeuren.' },
  { fase: 1, ...fout, sondes: [s1], zeg: 'Ik zet een print halverwege, na de lus. Voordat ik uitvoer, zeg ik wat ik verwacht: laagste 4, totaal 6 + 4 + 8 = 18.' },
  { fase: 1, ...fout, sondes: [s1uit], schoon: 7, zeg: 'Klopt. Bij deze invoer gaat het tot en met regel 7 goed. Ik zoek verder in regel 8 en 9.' },
  { fase: 1, ...fout, sondes: [s1uit, s2], schoon: 8, zeg: 'Nog een print, na regel 8. Ik verwacht 18 min 4 is 14. Klopt ook. Er is één regel over.' },
  { fase: 2, ...fout, sondes: [s1uit, s2], schoon: 8, verdacht: 9, zeg: 'Mijn vermoeden: 14 wordt gedeeld door 3, want er zijn 3 cijfers. Maar er tellen er maar 2 mee.' },
  { fase: 3, verwacht: '7.0', vervang: herstel, zeg: 'Ik verander één ding: delen door één minder. De prints haal ik weg.' },
  { fase: 4, verwacht: '7.0', gekregen: '7.0', vervang: herstel, zeg: 'Dezelfde invoer opnieuw: 7.0. En een tweede invoer, want één invoer zegt nog weinig.' },
]
</script>

# Een denkfout zoek je in vijf stappen

<FoutZoeker :code="codeE" aanroep="eindcijfer([6, 4, 8])" :stappen="stappenE" />

<!--
UITLEG stap 3 en VOORDOEN, hardop denken (0:22 tot 0:29). Eén nieuw idee: een denkfout zoek je niet door te staren. Je perkt in: een print halverwege vertelt je in welke helft de fout zit.
De eis: het eindcijfer is het gemiddelde van je cijfers, waarbij het laagste cijfer niet meetelt.
Eén klik per denkstap. Ik lees elke zin onder het beeld hardop voor.
Klik 1, naspelen: de fout opnieuw laten gebeuren met een kleine invoer die ik uit mijn hoofd kan narekenen. (In D1 was naspelen een programma op het bord uitvoeren; hier is het de naam van stap 1.) Zonder verwachte uitkomst weet ik niet eens dat het fout is.
Ik loop de code regel voor regel na en zeg de waarden hardop. Haakt de klas af, dan ga ik terug naar de vorige klik en laat ik een leerling de verwachte waarde narekenen.
Vóór klik 3: "Wat komt er uit de print?" De klas zegt het, dan klik ik. Eerst voorspellen, dan kijken. De klas let op welke regels in één keer wegvallen.
Na klik 3: een leerling verklaart waarom de fout nu in regel 8 of 9 zit. "Hoeveel regels heb ik in één keer weggestreept?" Zeven. Dit is hoger of lager uit het raadspel (D1.9): met elke print valt er een stuk af. Het zoekgebied uit het practicum (D1.23) was negen regels en is nu nog twee.
Klik 5: een vermoeden is een zin met "want". Ik verander nog niets.
Klik 6: één ding veranderen, niet drie tegelijk. Anders weet ik niet wat hielp.
Klik 7: na de klik reken ik met de klas een tweede invoer na: [8, 2, 6, 10]. De 2 valt af, 8 + 6 + 10 = 24, gedeeld door 3 is 8.0. Het programma geeft ook 8.0.
Niet in deze les: de debugger van de editor met stap voor stap en onderbrekingspunten. Print werkt in elke editor.
-->

---
clicks: 1
---

# De print halverwege klopt. Waar zit de fout?

<Keuze :opties="['Boven de print', 'In de print zelf', 'Onder de print', 'Er is geen fout']" :goed="2" />

<!--
CONTROLE 3 (0:29 tot 0:31), doel 3. Wisbordjes, tegelijk omhoog. Daarna klikken.
Goed is C: bij deze invoer gaat het tot de print goed. De fout die je nu zoekt, zit eronder.
Wie A kiest, draait de redenering om: terug naar de vorige slide, klik 3. Wie D kiest, vergeet dat de uitkomst van het hele programma nog steeds niet klopt.
Vervolgvraag op het wisbordje: "En als de print NIET klopt?" Dan zit de fout erboven, en zet je de volgende print halverwege dat stuk.
CONTROLE 3b, wisbordje: "Je verandert steeds iets, tot het werkt. Is dat inperken, ja of nee?" (nee: inperken is met een print weten in welke helft de fout zit).
-->

---
clicks: 1
---

# Samen: zoek de fout in korting_prijs

Werkblad, opdracht 1. Noor heeft de prints al gezet.

- Schrijf bij elke print wat je verwacht
- Streep weg wat klopt
- Schrijf je vermoeden op met "want"

<div v-click class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Op welke regel zit de fout? Schrijf het nummer op je wisbordje.

</div>

<!--
BEGELEIDE INOEFENING en CONTROLE 4 (0:31 tot 0:36), doel 3. Werkblad opdracht 1.
1a (naspelen) doe ik voor op het bord, de klas zegt voor: 10 + 30 + 20 = 60, het duurste is 30, de helft daarvan is 15, dus 45.0 verwacht. Gekregen: 30.
1b, de eerste print, in tweetallen (wij doen). De tweede en derde print alleen (jij doet). Schrijf pas op het bord wat een print laat zien als iedereen iets verwacht: 60, 30, 15.0.
Dan klikken: het regelnummer op het wisbordje. Goed is 10: alle drie de prints kloppen, dus alleen de return is over. Hij trekt duurste af in plaats van korting.
Wie 9 schrijft, wijst de regel aan waar de korting wordt uitgerekend: die print klopte juist (15.0). Wie 7 of 8 schrijft, zoekt op gevoel en heeft de prints niet gebruikt.
Heeft minder dan 80% het goed, dan lopen we de drie prints samen na op het bord en strepen we weg wat klopt.
-->

---

# Nu jij: zoek zelf de fout

- Eerst 1d tot en met 1f
- Havo: 2a, dan 3a tot en met 3d
- Vwo: 4a tot en met 4d
- Twee minuten alleen, dan buur, dan ik

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Klaar? Opdracht 6. Thuis havo: 2b, 2c, 3e, 3f en 4a tot en met 4d. Thuis vwo: 3, 4e tot en met 4g en 5.

</div>

<Timer :minuten="9" />

<!--
ZELFSTANDIG WERKEN (0:36 tot 0:45). Begin pas als controle 4 goed ging. Anders doe ik eerst opdracht 1d tot en met 1f samen.
Ik zeg de zes punten: wat (eerst 1d tot en met 1f, dan de route; wie bij controle 4 een fout antwoord had, werkt eerst met mij aan 1d tot en met 1f), hoe (alleen, de eerste twee minuten zonder hulp, eerst voorspellen en dan uitvoeren), hoe lang (de timer), hulp (buur, dan ik), het werk (ik kijk mee en geef geen cijfer; huiswerk doe je thuis) en klaar (opdracht 6).
Ik loop eerst langs de leerlingen die bij controle 4 geen 10 hadden. Over de aanpak vraag ik: "Waarom zet je de print juist daar?"
Wie mij roept met "hij doet het niet", krijgt drie vragen terug: "Welke soort fout? Wat verwachtte je? Waar heb je een print gezet?"
Wie een fout herstelt door drie dingen tegelijk te veranderen: "Welke van de drie hielp?"
Huiswerk: havo opdracht 2b, 2c, 3e, 3f en 4a tot en met 4d (computer). Vwo opdracht 3, 4e tot en met 4g en 5. Klaar? Opdracht 6.
-->

---

# Schrijf je antwoorden op een briefje

```text
Traceback (most recent call last):
  File "spel.py", line 12, in <module>
    toon_score(spelers)
  File "spel.py", line 9, in toon_score
    print(namen[3])
IndexError: list index out of range
```

1. Welke soort fout is dit?
2. Op welke regel ging het stuk?
3. Een ander programma geeft geen melding, maar 12 in plaats van 15. Wat doe je eerst?

<style>
.slidev-layout pre.shiki { font-size: 17px !important; padding: 12px 18px !important; }
.slidev-layout ol:not(.keuze) > li { margin: 0.25em 0; }
</style>

<!--
EXIT-TICKET (0:45 tot 0:49). Op een briefje, naam erop, inleveren bij de deur.
Antwoorden: 1. een uitvoeringsfout: er is een melding met regelnummers van aanroepen, het programma was dus gestart (doel 1). 2. regel 9, het onderste blok (doel 2). 3. naspelen met een vaste invoer waarvan je de uitkomst kent, en dan inperken met een print halverwege (doel 3).
Na de les noteer ik per antwoord het percentage, bij vraag 3: naspelen … %, een print halverwege erbij … %, de code doorlezen of het vragen … %. Is minder dan 80% goed bij vraag 1, dan neem ik de drie soorten aan het begin van D2.3 uitgebreider door bij de ophaalvraag. Is minder dan 80% goed bij vraag 3, dan laat ik de klas daar eerst de vijf stappen noemen.
-->

---
layout: end
---

# Had je deze fout eerder kunnen vinden?

Volgende les: testen

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik op D2.3. Vandaag wist je al dat er een fout was. Volgende les: hoe kies je de invoer waarmee je een fout vindt voordat iemand anders hem vindt?
-->

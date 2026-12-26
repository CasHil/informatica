---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "B3.5 Wat een eindige automaat niet kan"
info: Informatica vwo, domein B Grondslagen, subdomein B3 Automaten.
layout: cover
---

# Wat een eindige automaat niet kan

Bouw jij een automaat die ik niet kan breken?

<!--
Les B3.5, alleen vwo. Vorige les: een automaat programmeren in Python (B3.4). Volgende les: B4.1 (grammatica's); in B4.5 komen we op deze les terug.
Klaarleggen: wisbordjes en stiften, kladpapier voor de ontdekking, werkblad B3.5 (één per leerling, pas uitdelen bij slide 15), exit-tickets.
-->

---
clicks: 1
---

<script setup>
import { evenA } from './components/automaten'
</script>

# Na 1001 keer a: welke toestand?

<div style="width: 600px; margin-top: -10px"><AutomaatTekening :toestanden="evenA.toestanden" :overgangen="evenA.overgangen" begin="q0" :breed="848" :hoog="230" /></div>

<Keuze :opties="['q0', 'q1', 'Nergens: het getal is te groot', 'Hij raakt de tel kwijt']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophaalvraag uit B3.3 en B3.4: deze automaat accepteert een even aantal a's (in B3.3 heetten de toestanden even en oneven, in B3.4 q0 en q1). Iedereen schrijft een letter op het wisbordje en houdt die op mijn teken tegelijk omhoog.
Goed: B (q1). Elke a wisselt van toestand: oneven aantal a's, dus q1. 1001 is oneven. De automaat telt niet echt: hij onthoudt alleen even of oneven.
Wie C of D kiest, denkt dat een groot getal een probleem is. Dat is een goede aanloop: "Dit kan hij wel, met twee toestanden. Straks zien we wat hij niet kan."
Vervolgvraag: "Hoeveel a's heeft hij na 1001 a's onthouden?" Niet het getal, alleen of het even of oneven is.
Tweede vraag, mondeling, uit D1.8: n = 0 en daarna drie keer n = n + 1. Wat is n? Drie. Ik wacht minstens drie seconden en kies een leerling met een naamstokje; een tweede leerling herhaalt het antwoord. Een variabele kan blijven groeien: dat heb ik op slide 14 nodig.
-->

---

# Maak een automaat voor ab en aabb

<div class="cols-2">
<div>

**Accepteer**

`ab` en `aabb`

**Wijs af**

`a`, `b`, `aab`, `abb` en `ba`

</div>
<div>

Teken hem op papier, met zo min mogelijk toestanden.

Daarna zoek ik een woord dat hij niet aankan.

</div>
</div>

<!--
ONTDEKKEN (0:03 tot 0:07). Tweetallen, kladpapier, geen hulp. Het lege woord mogen ze zelf kiezen; ik laat het onbesproken.
Ze tekenen meestal een ketting: van q0 met a naar q1, met a naar q2, en dan terug met b's: vijf toestanden. Een toestand fout erbij (zoals in B3.3) mag ook. Loop rond, kijk of ze per toestand zeggen wat die onthoudt ("hier heb ik twee a's gezien").
Wie klaar is, schrijft op bij elke toestand wat die toestand onthoudt.
-->

---
clicks: 3
---

# Ook aaabbb hoort erbij. Lukt dat?

<Telmachine :k="2" :n="3" />

<!--
ONTDEKKEN (0:07 tot 0:09). Ik zeg eerst de hele regel: "Accepteer eerst a's en dan precies evenveel b's. Dus ook aaabbb." Dit is de automaat die de meeste tweetallen tekenden: vijf toestanden, tot twee a's. Ik laat het woord aaabbb erdoorheen lopen. Afspraak uit B3.4: geen pijl betekent vastzitten, en dat is afgewezen.
De dubbele cirkel om q0 betekent dat deze automaat ook het lege woord accepteert (nul a's, nul b's); wie dat niet tekende, heeft het ook goed.
De klas voorspelt of de automaat het woord aankan; ik zeg dat ze letten op de plek waar een pijl ontbreekt, en een leerling verklaart waarom hij vastzit.
Klik 1 en 2: twee a's gaan goed. Klik 3: de derde a heeft geen pijl. Hij zit vast, het woord is afgewezen, maar aaabbb hoort erbij.
Vraag: "Wat moeten jullie veranderen?" Antwoord: één toestand erbij voor een derde a, en een toestand voor de derde b.
-->

---
clicks: 4
---

# Groter maken helpt maar even

<Telmachine :k="3" :n="4" />

<!--
ONTDEKKEN (0:09 tot 0:12). Dezelfde automaat, nu met een derde a erbij: zeven toestanden. aaabbb gaat nu goed (volg het met de vinger op het scherm als de klas het wil zien), maar ik kies aaaabbbb.
Eerst voorspelt de klas of aaaabbbb lukt, ik zeg dat ze letten op de vierde a, en een leerling verklaart waarom het weer vastloopt.
Klik 1 tot 3: drie a's gaan goed. Klik 4: de vierde a heeft geen pijl. Vast.
Vraag aan de klas, mondeling: "Als ik jullie automaat nog groter laat maken, kan ik dan weer een woord vinden?" Ja, altijd een a meer.
"Kan er een automaat zijn die voor elk woord werkt?" De klas praat een minuut met de buur. Daarna ga ik naar slide 6.
-->

---
layout: statement
build: words
---

# Voor elke automaat bestaat er een woord dat <Marker>te lang</Marker> is

<!--
ONTDEKKEN (0:12). De ontdekking in één zin. Een leerling zegt hem in eigen woorden: "hoe groot je hem ook maakt, er is altijd een woord met één a meer".
Nu krijgt het een naam: een eindige automaat heeft een eindig geheugen. Het aantal toestanden is zijn geheugen.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Uitleggen wat een automaat onthoudt
- Bewijzen dat een automaat iets niet kan
- Beslissen of het kan, met een reden

</Stagger>

<!--
DOELEN (0:12 tot 0:13). De doelen komen na het spel: ze hebben zelf gezien dat elke grens wordt overtroffen.
Per doel een werkwoord en hoe je het laat zien: dat zijn de criteria voor controle 1 tot en met 4 en het exit-ticket.
Waarom dit ertoe doet: wie weet wat een eindig geheugen niet kan, weet ook wanneer je meer nodig hebt. Haakjes in een som, tags in een webpagina of blokken in Python: daar helpt een eindige automaat niet. Daarom bestaan er sterkere gereedschappen: de grammatica's van B4.
Het tweede doel gaat over de taal van net: ab, aabb, aaabbb, enzovoort, voor elke lengte. Op het werkblad heet die taal a^n b^n.
-->

---
clicks: 3
---

<script setup>
import { evenA } from './components/automaten'
</script>

# Een automaat onthoudt alleen zijn toestand

<div style="width: 560px; margin-top: -6px"><AutomaatTekening :toestanden="evenA.toestanden" :overgangen="evenA.overgangen" begin="q0" :markeer="$clicks >= 3 ? ['q0'] : []" :breed="848" :hoog="230" /></div>

<div style="font-size: var(--t-body)">

<p v-click="1">Na <code>aa</code> ben je in q0.</p>
<p v-click="2">Na <code>bb</code> ben je in q0.</p>
<p v-click="3">De automaat weet niet meer welk van de twee je las.</p>

</div>

<!--
UITLEG stap 1 (0:13 tot 0:16). Eén nieuw idee: de toestand is het enige geheugen.
Klik 1: "Ik lees aa. Elke a wisselt, twee keer wisselen brengt me terug in q0." Klik 2: "Ik lees bb. b doet niets, ik blijf in q0." Klik 3: "Twee verschillende woorden, dezelfde toestand. Vanaf nu behandelt de automaat ze precies hetzelfde."
Verbinding: dit is hetzelfde idee als de kluis van B3.1: dezelfde toestand, dezelfde toekomst.
Dit is het hele idee van de les. Alles wat hierna komt is een gevolg: dezelfde toestand, dus hetzelfde gedrag bij alles wat erna komt.
Daarna CONTROLE 1 op de volgende slide.
-->

---
clicks: 1
---

# abb en bab: dezelfde toestand. En abba, baba?

<Keuze :opties="['Allebei hetzelfde: beide geaccepteerd of beide afgewezen', 'abba hoort erbij, baba niet', 'Dat hangt van de lengte af', 'Dat weet je niet zonder de tekening']" :goed="0" />

<!--
CONTROLE 1 en 1b (0:16 tot 0:17), doel 1. Ik lees voor: "Een automaat die je niet kent, eindigt na abb en na bab in dezelfde toestand. Nu leest hij na allebei nog een a: abba en baba." Wisbordjes, tegelijk omhoog, dan klikken.
Goed: A. Na abb en bab zit de automaat in dezelfde toestand. Vanaf daar leest hij a en komt in precies dezelfde volgende toestand. Hij heeft geen manier om te weten wat er voor de toestand was.
Wie B kiest, geeft de automaat geheugen dat hij niet heeft: hij zou een verschil moeten kennen tussen de twee woorden. Wie C kiest, denkt aan geheugen over de lengte: ook dat zit alleen in de toestand. Wie D kiest, heeft de redenering nog niet: die klopt voor elke automaat, ook zonder tekening.
Minder dan 80% goed: slide 8 nog eens, en een nieuw voorbeeld met de even-a-automaat: na ab en na ba zit hij in q1. Wat gebeurt er met aba en baa? (Beide in q0, beide geaccepteerd.)
CONTROLE 1b (wisbordje): "De even-a-automaat staat in q0, na aa en na bb. Weet hij nog welk van de twee hij las? Ja of nee." Goed: nee. In q0 staat alleen dat het aantal a's even is; de weg ernaartoe is weg. Wie ja zegt, geeft de toestand een geheugen dat hij niet heeft.
Wie klaar is: "ab moet goed zijn en aaab fout. Wat weet je dan over de toestanden na a en na aaa?" Die zijn verschillend.
-->

---
clicks: 5
---

# Vier voorvoegsels, drie toestanden

<Duivenhok :k="3" :toewijzing="[0, 1, 2, 1]" />

<p class="les-bijschrift" style="font-size: 22px; color: var(--c-ink)">Voorvoegsel: begin van een woord. Staart: wat erachter komt.</p>

<!--
VOORDOEN, hardop denken (0:17 tot 0:23). Stel dat er een automaat met drie toestanden is die aabb, aaabbb en alle woorden a^n b^n kan. Ik laat zien dat dat niet kan. Eén klik per denkstap.
De klas voorspelt per klik in welke toestand het voorvoegsel eindigt; ik zeg dat ze letten op welke toestand dubbel is, en een leerling verklaart waarom dat een tegenspraak geeft.
Klik 0: "Ik geef hem alleen de a's: eerst niets, dan a, aa, aaa. Vier voorvoegsels. In welke toestand eindigt elk?"
Klik 1: "Het lege woord eindigt in het begin: q0." Klik 2: "Eén a: q1." Klik 3: "Twee a's: q2. Tot nu toe verschillend."
Klik 4: "Drie a's. Hij heeft maar drie toestanden en we hebben vier voorvoegsels. Een van de toestanden is dubbel. Hier is dat q1: a en aaa eindigen allebei in q1." (Het kan elk paar zijn; dit is een voorbeeld.)
Klik 5: "Nu zet ik b's erachter. ab hoort erbij: één a, één b. aaab hoort er niet bij: drie a's, één b. Maar a en aaa staan in dezelfde toestand. De automaat leest dezelfde b vanuit dezelfde toestand: hij kan niet ja zeggen voor ab en nee voor aaab. Dat kan niet kloppen."
Ik zeg er nadrukkelijk bij dat de toestanden bij een andere automaat anders kunnen liggen. Het argument blijft hetzelfde. "Met k toestanden heb je k + 1 voorvoegsels; één te veel." De naam: het duivenhokargument (in de wiskunde ook ladenprincipe). Doel 2 wordt in controle 2 en 4 gecontroleerd.
-->

---
clicks: 1
---

# Vijf toestanden, zes voorvoegsels. Wat is zeker?

<Keuze :opties="['Alle zes eindigen apart', 'Minstens twee eindigen samen', 'Er is er precies één in q0', 'Twee zijn in een eindtoestand']" :goed="1" />

<!--
CONTROLE 2, 2b en 2c (0:23 tot 0:25), doel 2. Wisbordjes. De voorvoegsels zijn het lege woord, a, aa, aaa, aaaa en aaaaa.
Goed: B. Zes voorvoegsels, vijf toestanden: minstens twee delen er een. Meer weten we niet.
Wie A kiest, telt de toestanden niet. Wie C kiest, kent het begin van de rij: alleen het lege woord eindigt zeker in q0, de rest kan overal komen. Wie D kiest, mengt er een idee uit de tekening van de les doorheen: de eindtoestand speelt in dit argument geen rol.
Minder dan 80% goed: nog een keer klik 4 van slide 10, nu met tel hardop: "vier voorvoegsels, drie toestanden".
CONTROLE 2b (wisbordje): "Is de staart b een voorvoegsel van aaab? Ja of nee." Goed: nee. Een voorvoegsel is het begin, hier a, aa of aaa; b is het stuk dat erachter komt. Wie ja zegt, verwart begin en staart.
CONTROLE 2c (wisbordje): "Vijf voorvoegsels, zes toestanden. Moeten er twee in dezelfde toestand eindigen? Ja of nee." Goed: nee. Er zijn genoeg toestanden voor elk voorvoegsel een eigen; het argument werkt alleen als er meer voorvoegsels zijn dan toestanden.
-->

---
clicks: 2
---

# Wat kan een automaat wel, en wat niet?

<div class="cols-2">
<div>

**Wel**

- even of oneven
- tot 100 tellen
- de laatste twee symbolen

</div>
<div v-click>

**Niet**

- evenveel a's als b's
- haakjes die kloppen
- een woord en zijn spiegelbeeld

</div>
</div>

<p v-click="2">Het verschil: heeft het getal een grens?</p>

<!--
UITLEG stap 3 (0:25 tot 0:28). Eén nieuw idee: de grens tussen wat wel en niet kan. Eerst linkerkolom, vraag per regel: "hoeveel toestanden?" Even of oneven: twee. Tot 100 tellen: ongeveer honderd, veel maar eindig. De laatste twee symbolen: hoogstens zeven (nog niets gelezen, a, b, aa, ab, ba, bb).
Klik 1: rechterkolom. "Evenveel a's als b's: de a's kunnen groeien tot elk getal, dus elke grens is te klein." Haakjes: hoe diep je zit, kan elk getal zijn. Spiegelbeeld: de eerste helft moet je onthouden, en die kan elk getal lang zijn.
Klik 2: de regel. "Honderd is een grens, dus kan het. Een getal zonder grens kan niet." Dat is dezelfde reden als net: een eindig aantal toestanden is een eindig geheugen.
Let op de misvatting: "honderd is te groot voor een automaat" klopt niet. 1001 toestanden kan wel. Alleen oneindig veel niet.
-->

---
clicks: 1
---

# Welke taal kan een eindige automaat niet?

<Keuze :opties="['Even aantal a\'s', 'Woorden die op ab eindigen', 'Haakjes die kloppen, zoals (()) en ()()', 'Precies 100 a\'s']" :goed="2" />

<!--
CONTROLE 3 (0:28 tot 0:29), doel 3. Wisbordjes.
Goed: C (haakjes). Hoe diep je in haakjes zit, kan elk getal zijn, en je moet het onthouden om de sluithaakjes te tellen. Dat past niet in een eindig aantal toestanden.
Wie D kiest, vindt 100 "te veel": een automaat met 101 toestanden doet dat gewoon. Wie A of B kiest, kent de voorbeelden uit B3.3 en B3.4: die gebruiken maar twee of drie toestanden.
Minder dan 80% goed: terug naar slide 12 en per taal vragen: "heeft het getal een grens?"
-->

---
clicks: 3
---

# Een programma kan het wel

```python
def gelijk(woord):
    n = len(woord) // 2
    return woord == "a" * n + "b" * n
```

<p class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">"a" * 3 is de tekst "aaa".</p>

<Voorspel :rijen="[
  { code: 'gelijk(&quot;aabb&quot;)', uit: 'True' },
  { code: 'gelijk(&quot;abab&quot;)', uit: 'False' },
  { code: 'gelijk(&quot;a&quot;*1000 + &quot;b&quot;*1000)', uit: 'True' },
]" :breed="560" />

<!--
UITLEG stap 3, vervolg (0:29 tot 0:31). Nieuw voor de klas: een tekst keer een getal herhaalt de tekst ("a" * 3 is "aaa"); dat staat onder de code. Eerst voorspellen, dan klikken. Ik loop de code regel voor regel na en noem de waarden hardop. Haakt een leerling af, dan ga ik terug naar aabb en zeg ik bij elke regel de waarde van n en van de twee teksten.
Hardop denken: "n is de helft van de lengte. Het woord moet precies n a's en dan n b's zijn." 
Klik 1: aabb: n is 2, "aa" plus "bb" is aabb. True. Klik 2: abab: n is 2, aabb is niet abab. False. Klik 3: duizend a's en duizend b's: n is 1000. True. (Een oneven woord zoals aab geeft ook False: n is 1, "ab" is niet aab. Dat noem ik als er tijd is.)
Het vakje n kan elk getal bewaren, ook 1000 of een miljoen. Een automaat heeft alleen zijn toestand. Dat is het verschil tussen een programma en een eindige automaat: een variabele die onbegrensd groeit. (Vraagt iemand naar het eindige geheugen van een echte computer: zie het lesplan.)
De klas voorspelt de uitkomst, ik zeg dat ze letten op de waarde van n, en een leerling verklaart waarom n kan groeien en een toestand niet.
Verbinding: de lus met een tabel uit B3.4 naast het programma met een teller: dezelfde taal, twee gereedschappen.
Dit is geen nieuwe stof maar een koppeling met B3.4 en D1: een programma met een lus en een teller doet meer dan een lus met een tabel.
-->

---

# Samen: haakjes die kloppen

<div class="cols-2">
<div>

**Goed**

`()` `(())` `()()`

**Fout**

`)(` `(()` `())`

</div>
<div>

Stel: een automaat met drie toestanden herkent alle goede haakjeswoorden.

Neem de voorvoegsels met alleen `(`. Schrijf er vier op.

</div>
</div>

<!--
BEGELEIDE INOEFENING (0:31 tot 0:35). Deel nu het werkblad uit, opdracht 1. Hetzelfde argument, nu voor een andere taal.
Ik doe: de voorvoegsels opschrijven: het lege woord, (, ((, (((. Vier stuks, drie toestanden, dus twee eindigen samen. Welke twee, dat weten we niet.
Wij doen (CONTROLE 4 op de volgende slide): stel dat het (( en ((( zijn. Welke staart maakt het verschil? Eerst op kladpapier.
Jij doet: werkblad opdracht 1d en 1e, een ander paar met hetzelfde argument.
-->

---
clicks: 1
---

# Welke staart maakt (( goed en ((( fout?

<Keuze :opties="[')))', ')', '))))', '))']" :goed="3" />

<!--
CONTROLE 4 (0:34 tot 0:35), doel 2. Schrijf-en-laat-zien: eerst kladpapier, dan de letter op het wisbordje. Stel dat de voorvoegsels (( en ((( in dezelfde toestand eindigen.
Goed: D, de staart )). Dan is (( met )) erachter goed, maar ((( met )) erachter heeft nog één haakje open: fout. Dezelfde toestand, dezelfde staart, en toch moet het antwoord verschillen. Dat kan niet.
Wie A kiest, kiest de staart die ((( goed maakt en (( fout: dat verschilt ook, maar de vraag was andersom. Ik laat de leerling het omgekeerde argument zeggen, dat is even goed.
Wie B of C kiest, kiest een staart waarmee geen van beide woorden goed is: dan zie je geen verschil.
Minder dan 80% goed: opdracht 1b klassikaal, per staart de twee woorden schrijven.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Basis: opdracht 2 en 3
- Verdieping: opdracht 2 en 4
- Vast? Hint, dan je buur, dan ik
- Thuis basis: 1f en 5. Verdieping: 1f, 4d en 5

Klaar? Maak opdracht 6.

<Timer :minuten="11" />

<!--
ZELFSTANDIG WERKEN (0:35 tot 0:46). Ik begin pas als controle 4 goed ging. Anders doe ik eerst opdracht 1b klassikaal.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (hints onderaan het werkblad, buur, dan ik), het werk (ik kijk mee; opdracht 1f en 5 zijn huiswerk) en klaar (opdracht 6).
Wie bij controle 3 of 4 onder de balk zat, werkt eerst met mij aan opdracht 1b. Daarna loop ik rond en vraag ik "Wat is je volgende stap?" of "Hoe controleer je dat?". Geen computer nodig in de les.
-->

---

# Laat zien wat je meeneemt

1. Wat onthoudt een eindige automaat, en wat niet?
2. Kan een automaat "precies 50 a's"? En "evenveel a's als b's"?
3. Wat snap je nog niet helemaal?

<!--
EXIT-TICKET (0:46 tot 0:50). Op een briefje, naam erop, inleveren bij de deur.
Antwoord 1 (doel 1): alleen zijn toestand; niets over wat er vóór de toestand gelezen is, behalve wat in de toestand zit.
Antwoord 2 (doel 3): precies 50 a's kan (51 toestanden; er is een grens). Evenveel a's als b's kan niet: het getal heeft geen grens. Ik controleer of de leerling "grens" noemt.
Na de les noteer ik per antwoord het percentage. Is minder dan 80% goed bij vraag 2, dan laat ik de volgende les één voorbeeld zien (precies 50 a's kan, evenveel a's als b's niet) en neem ik de verwarring met "te groot" mee naar B4.5.
-->

---
layout: end
---

# Welke regels kunnen dit wel?

Volgende les: regels die woorden maken

<!--
AFSLUITING (0:49). Een programma met een teller kan het, een eindige automaat niet. De volgende les is B4.1: een taal beschrijven met regels, een grammatica. In B4.5 zien we waarom zulke regels deze taal wel aankunnen.
-->

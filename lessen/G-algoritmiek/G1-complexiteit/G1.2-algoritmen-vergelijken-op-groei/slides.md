---
theme: ../../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "G1.2 Algoritmen vergelijken op groei"
info: Informatica havo/vwo, keuzethema G Algoritmiek, berekenbaarheid en logica, subdomein G1 Complexiteit.
layout: cover
transition: slide-left
---

# Algoritmen vergelijken op groei

Welk algoritme wint bij grote n?

<!--
Les G1.2. Vorige les: G1.1 Hoe hard groeit het werk? Volgende les: G1.3 Het handelsreizigersprobleem.
Klaarleggen: wisbordjes en stiften, werkblad G1.2 (één per leerling), exit-tickets, rekenmachines.
-->

---
clicks: 1
---

# Welke zin hoort bij exponentieel, zoals 2ⁿ?

<Keuze :opties="['n in de macht; één n erbij is × 2', 'n onderaan; verdubbelen is × 4', 'altijd een groot aantal stappen', 'hetzelfde als kwadratisch']" :goed="0" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit G1.1, en het exit-ticket van vorige les: wie daar "heel snel groeien" schreef, krijgt hier de kans. Iedereen schrijft een letter, op mijn teken tegelijk omhoog. Daarna pas klikken.
Goed: A. Bij 2ⁿ staat n in de macht, en één n erbij verdubbelt het werk.
B beschrijft kwadratisch (polynomiaal): n onderaan, verdubbelen geeft × 4. C: de leerling koppelt "exponentieel" aan "groot" en niet aan waar n staat. D: de leerling denkt dat het een andere naam is voor een macht.
Minder dan 80% goed: nog één keer de twee proefjes van G1.1 op het bord (n verdubbelen, n + 1), en dan deze vraag opnieuw met 2ⁿ en n² als voorbeeld.
Tweede vraag, mondeling, uit B1.3: "Je zoekt met binair zoeken in 1000 getallen. Hoeveel vergelijkingen heb je hoogstens nodig?" Tien. Ik wacht minstens drie seconden, kies een leerling met een naamstokje en laat een tweede leerling het in eigen woorden herhalen. Wie 500 of 1000 zegt, denkt aan lineair zoeken. Dit getal heb ik straks nodig bij het halveren op slide 7.
-->

---
layout: statement
---

# Wie sorteert de meeste getallen in één seconde?

Een computer doet 10⁹ stappen per seconde. A is selection sort. B is merge sort.

<!--
ONTDEKKEN (0:03 tot 0:05). Tweetallen, ongeveer 2 minuten. Vraag: "Jullie kennen beide algoritmen uit B1.5 en B1.6. Hoeveel getallen sorteert elk in één seconde? Schrijf een schatting op voor A en voor B. Kies bij A uit 100, 1000, 10 000, 100 000 of een miljoen: past dat in 10⁹ stappen?"
Voor A weten ze het aantal vergelijkingen: n(n − 1)/2 (B1.5 en B1.7). Laat ze het met de rekenmachine proberen, bijvoorbeeld n = 10 000.
Voor B gokken ze alleen. Ik zeg: "Merge sort doet bij een miljoen getallen ongeveer twintig miljoen vergelijkingen." Meer niet.
Schrijf de schattingen op het bord, A en B apart. Ik kijk ze niet na.
-->

---
clicks: 7
---

# Past het in één seconde?

<ProefN />

<!--
ONTDEKKEN (0:05 tot 0:10). Eén klik is één proef. Voor elke klik zeg ik n en vraag ik: "Past het, ja of nee?" De klas steekt duim omhoog of omlaag. Dan pas klik ik.
A, selection sort: n = 10 000 geeft ongeveer 50 miljoen (past), n = 100 000 geeft bijna 5 miljard (past niet), n = 44 000 geeft 968 miljoen (past, net). A haalt dus ongeveer 44 000 getallen.
B, merge sort: n = 1 miljoen geeft 20 miljoen (past), n = 10 miljoen geeft 233 miljoen (past), n = 100 miljoen geeft 2,7 miljard (past niet), n = 30 miljoen geeft 745 miljoen (past). B haalt tussen 30 en 40 miljoen.
Let op de as: elk streepje is tien keer zoveel. Een balk die net iets langer is, doet veel meer stappen.
Ik zeg waarop de klas let: de as, waar elk streepje tien keer zoveel is. Een leerling verklaart waarom B zoveel meer getallen haalt.
Vraag aan de klas: "Waarom past B zoveel meer?" Laat ze zeggen: het aantal stappen groeit rustiger. Zeg nog niet "n log n".
-->

---
layout: statement
---

# Merge sort sorteert bijna <Marker>900 keer</Marker> zoveel getallen

<!--
ONTDEKKEN (0:10 tot 0:11). De ontdekking: 39 620 077 gedeeld door 44 721 is ongeveer 886 keer zoveel, in dezelfde seconde, op dezelfde computer. Beide algoritmen sorteren hetzelfde. Het verschil zit in de groei, niet in de computer.
Zeg: "Dat is het thema van deze les. Als het werk met n op een andere manier groeit, past er meer of minder in dezelfde tijd."
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Ordenen: de zes groeiklassen op volgorde
- Berekenen: het grootste n bij gegeven stappen
- Vergelijken: twee algoritmen, ook het kruispunt

</Stagger>

<!--
DOELEN (0:11). Per doel een werkwoord en hoe je het laat zien. Dat zijn de criteria: ik kom er bij het exit-ticket op terug. Waarom dit ertoe doet: wie een algoritme kiest voor veel gegevens, kijkt eerst naar de groei. Een snellere computer of een slimme truc helpt veel minder dan een algoritme met een rustiger groei.
Controle: doel 1 bij controle 1 en het exit-ticket, doel 2 bij controle 2, controle 4 en het exit-ticket, doel 3 bij controle 3 en het exit-ticket.
-->

---
clicks: 4
---

# Hoe vaak kun je een getal halveren?

<Voorspel :rijen="[
  { code: '8', uit: '3', bij: '8, 4, 2, 1' },
  { code: '1024', uit: '10', bij: '2¹⁰ is 1024: tien keer' },
  { code: '1 000 000', uit: '20', bij: 'ongeveer 20' },
  { code: '10⁹', uit: '30', bij: 'een miljard: 30 keer' },
]" :breed="220" />

<style>
:deep(.vs-rij) { grid-template-columns: var(--vs-breed) 36px 130px 1fr !important; }
</style>

<!--
UITLEG stap 1 (0:12 tot 0:14). Eén nieuw idee: log₂ n is hoe vaak je n kunt halveren tot er 1 overblijft. Je kent dit van binair zoeken (B1.3). Voor elke klik schrijft iedereen een getal op het wisbordje.
Verband met merge sort (B1.6): de rij wordt in log₂ n lagen samengevoegd, en elke laag bekijkt alle n getallen. Dus ongeveer n keer log₂ n stappen. Bij 8 getallen: 3 lagen, 24 stappen (de echte telling was 17, een bovengrens volstaat).
Het getal blijft klein: een miljard halveren duurt maar dertig keer. Daarom groeit n log₂ n maar een beetje sneller dan n.
Ik zeg waarop de klas let: hoe klein het getal blijft. Een leerling verklaart waarom een miljard maar dertig keer halveert.
Wat er niet bij komt: logaritmes met andere grondtallen en het rekenen met log (vwo: werkblad opdracht 5).
-->

---
clicks: 2
---

# Zes groeiklassen op een ladder

<Ladder />

<!--
UITLEG stap 1 (0:14 tot 0:16). Eén klik per n: 10, 100, 1000. Voor elke klik voorspelt de klas: "Welke balk wordt het langst, en welke blijft kort?" De balk is het aantal cijfers van het aantal stappen: elk streepje is tien keer zoveel.
Van kort naar lang: log₂ n, n, n · log₂ n, n², n³, 2ⁿ. Bij n = 1000 loopt 2ⁿ de pagina af: het getal heeft 302 cijfers.
Koppel aan de algoritmen: binair zoeken is log₂ n, lineair zoeken is n, merge sort is n · log₂ n, selection sort is n², alle teams langsgaan (G1.1) is 2ⁿ. n³ komt van een algoritme met drie lussen in elkaar.
Alles tot en met n³ is polynomiaal (G1.1); 2ⁿ is exponentieel. Boven 2ⁿ zit nog iets; daar komen we bij G1.3 aan.
Een leerling verklaart waarom 2ⁿ de pagina afloopt.
Verbinding: elke groeiklasse koppel ik aan een algoritme dat ze kennen.
-->

---
clicks: 1
---

# Welke rij gaat van langzaam naar snel groeiend?

<Keuze :opties="['n, n², log₂ n, 2ⁿ', 'n², n, 2ⁿ, log₂ n', 'log₂ n, n, n², 2ⁿ', 'n, log₂ n, 2ⁿ, n²']" :goed="2" />

<!--
CONTROLE 1 (0:16 tot 0:17). Doel 1. Wisbordjes, tegelijk omhoog.
Goed: C. log₂ n is de langzaamste groei, 2ⁿ de snelste.
A: de leerling zet n² voor log₂ n: kijk naar de ladder, de balk van log₂ n blijft het kortst. B: de leerling zet 2ⁿ en log₂ n op de verkeerde plek, vaak omdat "log" onbekend voelt. D: de leerling zet 2ⁿ voor n²: bij n = 10 lijken ze gelijk (1024 tegen 100), maar bij n = 100 niet.
Minder dan 80% goed: slide 9 terug, en per klasse vragen "hoeveel cijfers heeft het getal bij n = 1000?"
-->

---
clicks: 4
---

# Hoe groot mag n zijn binnen een seconde?

<Voorspel :rijen="[
  { code: 'n²', uit: '31 622', bij: 'wortel van 10⁹' },
  { code: 'n³', uit: '1000', bij: 'derdemachtswortel' },
  { code: '2ⁿ', uit: '29', bij: '2²⁹ is nog onder 10⁹' },
  { code: 'n · log₂ n', uit: '39 620 077', bij: 'proberen, als bij B' },
]" :breed="190" />

<style>
:deep(.vs-rij) { grid-template-columns: var(--vs-breed) 36px 280px 1fr !important; }
</style>

<!--
VOORDOEN (0:17 tot 0:22). Hardop denken, één klik per rij. De computer doet 10⁹ stappen per seconde. Gezocht: het grootste n waarvoor het aantal stappen hoogstens 10⁹ is. Eerst voorspellen, dan klikken.
Klik 1: "n² mag hoogstens een miljard zijn. Welk getal keer zichzelf is een miljard? Dat is de wortel. Mijn rekenmachine zegt 31 622,8. Dus n = 31 622, want 31 623 is net te veel."
Klik 2: "n³ is een miljard. Een miljard is duizend keer duizend keer duizend. Dus n = 1000. Hier hoef ik de rekenmachine niet te gebruiken."
Klik 3: "2ⁿ: hier is geen wortel voor, dus ik verdubbel. 2¹⁰ is 1024, ongeveer duizend. 2²⁰ is ongeveer een miljoen. 2³⁰ is 1 073 741 824: net boven een miljard. Dus de grootste n is 29."
Klik 4: "n keer log₂ n kan ik niet omkeren. Dan probeer ik, net als bij de proeven: 30 miljoen past (745 miljoen), 40 miljoen niet. Met de rekenmachine kom ik uit op 39 620 077."
Wat ik doe: ik zoek eerst uit welke bewerking het omgekeerde is, ik controleer met het getal erbij en erboven, en ik schrijf op wat ik gevonden heb.
-->

---
clicks: 1
---

# n³ stappen, 10¹² stappen beschikbaar. Grootste n?

<Keuze :opties="['100', '10 000', '1 000 000', '1000']" :goed="1" />

<!--
CONTROLE 2 (0:22 tot 0:23). Doel 2. Wisbordjes.
Goed: B. 10 000 × 10 000 × 10 000 = 10¹². Controle: derdemachtswortel van 10¹² is 10 000.
A: de leerling deelt 10¹² door 10¹⁰ of rekent verkeerd. C: de leerling gebruikt de wortel (n²) in plaats van de derdemachtswortel. D: het antwoord bij 10⁹ stappen, de leerling past het niet aan.
Minder dan 80% goed: nog een keer op het bord: eerst n³ = 10⁹ geeft 1000, nu 1000 keer zoveel stappen: 10 keer zoveel n, want 10 × 10 × 10 = 1000.
-->

---
clicks: 5
---

# Wat levert een computer op die 1000 keer sneller is?

<Voorspel :rijen="[
  { code: 'n', uit: '1 000 000 000 000', bij: '1000 keer zoveel' },
  { code: 'n · log₂ n', uit: '28 781 593 877', bij: 'ruim 700 keer' },
  { code: 'n²', uit: '1 000 000', bij: '32 keer' },
  { code: 'n³', uit: '10 000', bij: '10 keer' },
  { code: '2ⁿ', uit: '39', bij: '10 erbij' },
]" :breed="190" />

<style>
:deep(.vs-rij) { grid-template-columns: var(--vs-breed) 36px 330px 1fr !important; }
</style>

<!--
UITLEG stap 2 (0:23 tot 0:25). Zelfde vraag, maar nu met 10¹² stappen in een seconde (een computer die 1000 keer sneller is). Voor elke klik: "Hoeveel groter wordt n?" Wisbordjes, niet nakijken.
n: 1000 keer zoveel. n log n: ruim 700 keer zoveel. n²: 32 keer (31,6). n³: 10 keer. 2ⁿ: van 29 naar 39, dus 10 erbij.
Ik zeg waarop de klas let: hoeveel groter n wordt. Hoe rustiger de groei, hoe meer een snellere computer oplevert. Een leerling verklaart waarom 2ⁿ er maar 10 bij krijgt. Bij 2ⁿ levert 1000 keer sneller maar 10 erbij op, zoals in G1.1.
Wat er niet bij komt: een formule voor de winst (vwo, werkblad opdracht 5).
-->

---
clicks: 5
---

# X doet 1000 · n stappen, Y doet n². Wie wint?

<Kruising />

<!--
UITLEG stap 3 (0:25 tot 0:28). Eén nieuw idee: de vaste factor telt bij kleine n, de groeiklasse bij grote n. Voor elke klik: "Wie heeft de minste stappen? X, Y of even veel?" Wisbordjes (letter X of Y).
n = 10: X doet 10 000, Y doet 100: Y wint. n = 100: Y. n = 1000: allebei een miljoen, gelijk. n = 10 000: X wint, 10 miljoen tegen 100 miljoen. n = 1 miljoen: X wint, een miljard tegen een biljoen.
Ik zeg waarop de klas let: wie de minste stappen heeft. Een leerling verklaart waarom de winnaar na n = 1000 wisselt. Het n waar ze evenveel doen, noem ik het kruispunt.
Zeg: "Y lijkt beter tot n = 1000. Daarna wint X, en het verschil wordt steeds groter. Kies je op een tabel met alleen kleine n, dan kies je verkeerd." Dit is de misconceptie van G1.1 (kleine getallen in de tabel).
Wat er niet bij komt: formele O-notatie. Vwo kent die uit B1.10 en past hem toe in opdracht 5.
-->

---
clicks: 1
---

# Wanneer zijn 50 · n² en 2000 · n gelijk?

P doet 50 · n² stappen. Q doet 2000 · n stappen.

<Keuze :opties="['n = 20', 'n = 25', 'n = 400', 'n = 40']" :goed="3" />

<!--
CONTROLE 3 (0:28 tot 0:29). Doel 3. Wisbordjes. Rekenen: 50 · n² = 2000 · n geeft n = 2000 / 50 = 40. Controle: 50 · 1600 = 80 000 en 2000 · 40 = 80 000.
Goed: D. Voor n > 40 is Q beter, voor n < 40 is P beter.
A: de leerling deelt 2000 door 100 of rekent 50 / 2000. B: de leerling deelt 50 door 2. C: een nul te veel, bijvoorbeeld 2000 / 5.
Minder dan 80% goed: samen vullen we de rij n = 10, 40, 100 in voor beide en tellen we de stappen; daarna opdracht 4a op papier.
-->

---
layout: default
---

# Nu jij: eerst samen, dan alleen

Opdracht 1: het grootste n. Schrijf je antwoord op en laat het zien.

1. n², 10⁶ stappen
2. n² met 10¹⁰ stappen
3. 2ⁿ met 10¹² stappen

<!--
BEGELEIDE INOEFENING en CONTROLE 4 (0:29 tot 0:34). Werkblad opdracht 1. Eén voor één: ik doe, wij doen, jij doet. Antwoorden: 1000; 100 000; 39.
Ik doe 1a: "n² is een miljoen, dus n is de wortel: 1000."
Wij doen 1b: "n² is 10¹⁰: de wortel van 10¹⁰ is 10⁵, dus 100 000." Daarna schrijft iedereen 1c op het wisbordje, op mijn teken omhoog: 2ⁿ met 10¹² stappen. 2⁴⁰ = 1 099 511 627 776 is net te veel, dus 39. Goed: 39.
Fout: 40 (de leerling neemt 2⁴⁰ als "ongeveer 10¹²", maar past niet, net erboven). Fout: 12 of 100 (de leerling deelt of neemt de macht van 10). Fout: 10⁶ (de leerling gebruikt n² in plaats van 2ⁿ).
Minder dan 80% goed: opdracht 1c nog een keer, nu met de verdubbelrij 2¹⁰, 2²⁰, 2³⁰, 2⁴⁰, en het zelfstandig werken wordt korter (alleen opdracht 1 en 2).
-->

---
layout: default
---

# Opdrachten voor alleen werken

- Havo: 2, 3a, 3b, 4
- Vwo: 2, 4, 5a, 5b
- Eerste twee minuten: geen hulp
- Vast? Hulpkaart, dan buur, dan ik

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Klaar? 3c of 6. Ik kijk mee.

</div>

<Timer :minuten="12" />

<!--
ZELFSTANDIG WERKEN (0:34 tot 0:46, 12 minuten). Begin pas als controle 3 en 4 goed gingen. Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (hulpkaart, buur, ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (3c of 6). Alles op papier met rekenmachine. Ik loop eerst langs de leerlingen die bij controle 3 of 4 twijfelden; wie onder de balk zat, werkt eerst met mij aan opdracht 2a. Ik vraag "Hoe controleer je dat?" of "Wat is je volgende stap?".
Huiswerk havo: opdracht 3c, 4c en 6 (Python, 15 minuten). Huiswerk vwo: opdracht 4c, 5c en 6.
-->

---
layout: default
---

# Laat zien wat je meeneemt

1. Zet op volgorde: n², 2ⁿ, n · log₂ n, n, log₂ n
2. n² stappen, 10 seconden, 10⁹ per seconde. Grootste n?
3. P: 50 · n², Q: 2000 · n. Wie wint bij n = 1000?

<!--
EXIT-TICKET (0:46 tot 0:50). Briefje, naam erop, inleveren bij de deur. Vraag 1 is doel 1: log₂ n, n, n · log₂ n, n², 2ⁿ. Vraag 2 is doel 2: 10¹⁰ stappen, wortel is 100 000. Vraag 3 is doel 3: P doet 50 000 000 stappen en Q 2 000 000, dus Q wint, 25 keer zo weinig stappen.
Na de les sorteer ik op vraag 3. Wie P kiest omdat "50 kleiner is dan 2000", heeft nog niet gekeken naar n. Die leerlingen krijgen aan het begin van G1.3 de ophaalvraag over het kruispunt, die ik in G1.3 op slide 2 heb staan.
-->

---
layout: end
---

# Wat staat er boven 2ⁿ?

Volgende les: het handelsreizigersprobleem

<!--
AFSLUITING (0:49). Vooruitblik op G1.3: er bestaat een groei die nog harder gaat dan 2ⁿ, en een beroemd probleem waar hij vanzelf bij hoort. Meer zeg ik niet.
-->

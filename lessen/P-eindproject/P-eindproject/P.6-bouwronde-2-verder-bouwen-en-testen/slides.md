---
theme: ../../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "P.6 Bouwronde 2: verder bouwen en testen"
info: Informatica havo/vwo, eindproject P.
layout: cover
transition: slide-left
---

# Bouwronde 2

Verder bouwen, testen en repareren

<!--
Les P.6. Vorige les: bouwronde 1, de kern (P.5). Volgende les: tussentijdse demo en feedback (P.7).
Klaarleggen: werkblad P.6 (één per leerling, plus één groepsblad per groep), wisbordjes en stiften, briefjes voor het exit-ticket. Het takenbord van elke groep en de eisenlijst uit P.2 liggen op tafel.
Het delen van versies staat sinds P.5 klaar. Groepen die de kern in P.5 niet af kregen, laten hem vandaag aftekenen.
-->

---
clicks: 1
---

# Welke test is een randgeval voor percentage?

<Keuze :opties="['8 van 10 trainingen', '5 van 10 trainingen', '0 van 0 trainingen', '10 van 10 trainingen']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:02). Ophalen uit D1.23 en D2.3.
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed is C: het meest extreme geval, een speler die nog niets heeft meegemaakt. Wie A, B of D kiest, ziet een randgeval als "een andere invoer". Dat zijn gewone gevallen; D is een rand van de schaal (alles), maar daar gaat niets mis.
Vervolgvraag: "Wat doet percentage hier?" Delen door nul. Dat zien we zo.
Tweede vraag, mondeling, uit D2.2: "Je programma geeft een fout. Wat is de eerste stap van het debuggen?" (naspelen). Ik wacht minstens drie seconden en kies de leerling met een naamstokje.
-->

---

# Stand-up: wat is af, wat nu, wat houdt je tegen?

1. Wat heb ik vorige les afgemaakt?
2. Wat ga ik nu doen?
3. Waar loop ik op vast?

<Timer :minuten="3" />

<!--
STAND-UP (0:02 tot 0:05). De groepen staan en geven per vraag één zin. De planner houdt de tijd en werkt het bord bij; blokkades gaan op het bord, er wordt niet over gepraat.
Ik loop langs de borden. Groepen waarvan de kern niet af is (afteken-punt van P.5) noteer ik: die komen in het practicum aan de beurt.
Wie vorige les "het ging goed" zei, vraag ik: "Wat deed je dan precies?"
-->

---
clicks: 3
---

# Heeft elk criterium een test?

<Eistest />

<!--
ONTDEKKEN (0:05 tot 0:08). Dit zijn vier criteria van M1, de eis die de kern uit P.5 al bouwt. CONTROLE 1, zonder norm: voorspelling. De klas let op welke criteria al een test hebben en welke test rood gaat. Na klik 3 legt een leerling het verschil in eigen woorden uit. Vóór klik 1 vraag ik: "Hoeveel van deze vier criteria hebben nu een test? Schrijf het aantal op je bordje." Bordjes omhoog.
Klik 1: twee. In P.5 schreef de groep alleen de tests voor Mila en Joep. Van de andere twee weet je het niet.
Klik 2: voor elk criterium een test, nog niet uitgevoerd. Voorspel: welke gaat rood? Bordjes omhoog (Finn is een gokje: de kern deed het nog niet).
(M2 en M3 staan hier niet: die zijn nog niet gebouwd. Hun test schrijf je straks in deel 2, vóór de code.)
Klik 3: Finn zonder trainingen: ZeroDivisionError. Dit zat al in de kern en niemand wist het.
Ik vraag: "Wanneer wil je dit weten: nu, of als Noor het merkt?"
-->

---
layout: statement
build: words
---

# Elk criterium krijgt <Marker>een test</Marker>

<!--
ONTDEKKEN (0:08 tot 0:09). De ontdekking krijgt een naam. Een acceptatiecriterium zegt wanneer een eis klaar is; een test voert dat criterium uit. Bij een eis zonder test weet je niet of hij werkt.
Alles wat je in D2.3 deed (gewoon, rand, ongeldig; assert) is hier hetzelfde, nu per eis van de groep.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Opschrijven: een test bij elk criterium
- Herstellen: een rode test, dan alle tests
- Noteren: een bug als kaart met eigenaar

</Stagger>

<!--
DOELEN (0:09 tot 0:10).
Per doel een werkwoord en hoe je het laat zien. Dat zijn de criteria: ik kom er bij het exit-ticket op terug.
Waarom dit ertoe doet: in P.7 laat je een demo zien aan een andere groep. Wat niet getest is, gaat daar stuk. Een bug op het bord is een bug die iemand oplost; een bug in je hoofd verdwijnt pas als de gebruiker hem vindt.
-->

---
clicks: 3
---

<script setup lang="ts">
const standen = [
  {
    code: `def percentage(speler):
    deel = speler["aanwezig"] / speler["trainingen"]
    return round(100 * deel)

def toon_percentages(spelers):
    for s in spelers:
        print(s["naam"], str(percentage(s)) + "%")`,
    tests: [
      { t: 'percentage(Mila) == 80', s: 'goed' },
      { t: 'percentage(Finn) is None', s: 'fout', kreeg: 'ZeroDivisionError' },
    ],
    zeg: 'Naspelen: de rode test speelt de fout na. Inperken: regel 2 deelt door trainingen, en dat aantal is 0.',
  },
  {
    code: `def percentage(speler):
    «if speler["trainingen"] == 0:»
    «    return None»
    deel = speler["aanwezig"] / speler["trainingen"]
    return round(100 * deel)

def toon_percentages(spelers):
    for s in spelers:
        print(s["naam"], str(percentage(s)) + "%")`,
    tests: [
      { t: 'percentage(Mila) == 80', s: 'goed' },
      { t: 'percentage(Finn) is None', s: 'goed' },
    ],
    zeg: 'Vermoeden: delen door nul. Herstellen: eerst kijken of er trainingen zijn. De rode test is groen.',
  },
  {
    code: `def toon_percentages(spelers):
    for s in spelers:
        «p = percentage(s)»
        «if p is None:»
        «    print(s["naam"], "nog geen training")»
        «else:»
        «    print(s["naam"], str(p) + "%")»`,
    start: 7,
    tests: [
      { t: 'percentage(Mila) == 80', s: 'goed' },
      { t: 'percentage(Finn) is None', s: 'goed' },
      { t: 'Criterium M1b: scherm (Daan)', s: 'goed' },
    ],
    zeg: 'Opnieuw testen: alle tests, ook het scherm. Zonder deze regel stond er Finn None%.',
  },
]
</script>

# Een rode test: van naspelen tot opnieuw testen

<Vangnet :standen="standen" :maat="15" kolommen="minmax(0, 2.1fr) minmax(0, 1fr)" />

<!--
UITLEG stap 1 en VOORDOEN (0:10 tot 0:14). Vóór elke klik voorspelt de klas wat er verandert. Ze letten op welke test groen wordt en wat het scherm toont. Bij klik 2 legt een leerling uit waarom ik alle tests uitvoer. Ik loop de code regel voor regel na en zeg de waarden hardop. Eén nieuw idee: een rode test is een melding die je met de vijf stappen van D2.2 oplost, en daarna draai je ALLE tests opnieuw. Eerst de test, dan de repareer-ronde.
Klik 0: "De test van Finn is rood: ZeroDivisionError. Dat is het naspelen: de fout laat zich zien. Inperken: de melding noemt regel 2 van percentage. Daar delen we door trainingen. Bij Finn is dat 0."
Klik 1: "Vermoeden: ik deel door nul. Herstellen: eerst kijken of er trainingen zijn; zo niet, geef None terug. Mijn rode test is groen."
Klik 2: "Opnieuw testen: niet alleen de rode test. Ik voer alle tests uit. Het scherm toont nu Finn None%: dat is de volgende bug. Ik pas het scherm aan en loop alles opnieuw. Eén fix kan een ander onderdeel raken."
Slotzin: "Naspelen, inperken, vermoeden, herstellen, opnieuw testen. En na elke reparatie alle tests."
Zoekgebied: wat is er nieuw sinds het laatst werkte, zoals in D1.23.
-->

---
clicks: 1
---

# Welke test hoort bij: Finn toont nog geen training?

<Keuze :opties="['percentage(mila) == 80', 'percentage(finn) == 0', 'percentage(finn) is None', 'toon(finn) werkt']" :goed="2" />

<!--
CONTROLE 2 (0:14 tot 0:15). Wisbordjes, tegelijk omhoog.
Goed is C: het criterium zegt dat er geen percentage is (None), en daar komt het scherm op uit. Wie A kiest, test iets anders (het gewone geval). Wie B kiest, bedenkt zelf dat het 0 is: niet wat het criterium zegt. Wie D kiest, schrijft geen test, maar een wens.
Vervolgvraag: "Waar komt het antwoord vandaan?" Uit het criterium, niet uit je hoofd.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 4, klik 2.
-->

---
clicks: 1
---

# Je repareert iets. Wat doe je daarna?

<Keuze :opties="['Klaar', 'Alle tests opnieuw uitvoeren', 'Alleen de rode test herhalen', 'Vastleggen zonder uitvoeren']" :goed="1" />

<!--
CONTROLE 3 (0:15 tot 0:16). Wisbordjes, tegelijk omhoog.
Goed is B: een reparatie kan een andere test breken, zoals Finn None% op het scherm. Wie A of D kiest, vertrouwt op de reparatie. Wie C kiest, controleert alleen wat hij wilde repareren.
Vervolgvraag: "Wat doe je met een test die nu rood wordt?" Dan is jouw reparatie het nieuwe zoekgebied.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 7, klik 2.
-->

---

# Een bug krijgt een kaart op het bord

1. Wat deed ik?
2. Wat verwachtte ik?
3. Wat gebeurde er?
4. Eigenaar en ronde

<!--
UITLEG stap 2 (0:16 tot 0:17). Eén nieuw idee, bekend uit D1.24: een melding in drie delen, nu als kaart op het takenbord met een eigenaar en een ronde.
Voorbeeld: "Ik voegde Finn toe en voerde percentages uit. Ik verwachtte iets als nog geen training. Het programma stopte met ZeroDivisionError. Eigenaar: Lotte, ronde 2."
Een bug zonder kaart verdwijnt: niemand weet dat hij bestaat. Een bug zonder eigenaar blijft liggen.
-->

---
clicks: 1
---

# Welke bugmelding is goed?

<Keuze :opties="['Het werkt niet', 'Percentage is stuk, fix het', 'Ik voegde Finn toe en toonde percentages. Ik verwachtte nog geen training. Het programma stopte met ZeroDivisionError', 'Lotte heeft een fout gemaakt']" :goed="2" />

<!--
CONTROLE 4 (0:17 tot 0:18). Wisbordjes, tegelijk omhoog.
Goed is C: wat ik deed, wat ik verwachtte, wat er gebeurde. Wie A of B kiest, geeft geen informatie om mee te beginnen. Wie D kiest, wijst naar een persoon in plaats van naar het gedrag van het programma.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 10 en vullen we samen de drie delen in voor een bug die de klas kent.
-->

---

# Deel 1: criteria, tests en bugkaarten

1. Stand-up gedaan? Bord klopt?
2. Een test per criterium van de kern
3. Alles uitvoeren: wat is rood?
4. Rode test? Bugkaart maken of repareren

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Vast? Hulpkaart, dan buur, dan ik.

</div>

<Timer :minuten="12" />

<!--
PRACTICUM, deel 1 (0:18 tot 0:30). Werkblad opdracht 1 tot en met 3.
Ik zeg de zes punten: wat (opdracht 1 tot en met 3), hoe (groep en alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (hulpkaart, buur, ik), het werk (ik loop langs de borden) en klaar (de test van de volgende eis schrijven, of bugkaarten van een andere groep lezen).
Eerst de testtabel op het groepsblad: per criterium van de eisen die al gebouwd zijn (de kern) een test, en een test hoeft maar één criterium te dekken. Eisen die nog niet gebouwd zijn, krijgen hun test in deel 2, vóór de code. Iedereen schrijft de test voor zijn eigen eis; de testleider voert alles uit op de gedeelde versie.
Tijden: testtabel vijf minuten, alles uitvoeren vier, één rode test herstellen drie.
Bij groepen waarvan de kern uit P.5 niet af is, begin ik met het afteken-punt. Daar loop ik als eerste langs.
Om 0:24 help ik eerst wie nog geen rode of groene uitslag heeft. Meestal ontbreekt een import of staat de test in het verkeerde bestand.
Ik geef geen code. Ik wijs naar het criterium of naar de regel van de melding.
-->

---

# Nu komt alles samen

1. Iedereen legt vast en deelt
2. Eén persoon haalt op
3. Voer alle tests uit
4. Rode test? Kaart op het bord

<!--
INTEGRATIE (0:30 tot 0:32). Een vast moment waarop alle stukken samenkomen: vastleggen, delen, ophalen, alles uitvoeren. De testleider leest de uitslag voor.
Wat rood is, wordt een kaart met een melding in drie delen. De planner werkt het bord bij.
Wie door wil bouwen, begint met de volgende moet-eis door alle onderdelen, met zijn test al opgeschreven.
-->

---

# Deel 2: verder bouwen en repareren

1. Opdracht 4 en 5, vwo 6 thuis
2. Eerste twee minuten: geen hulp
3. Vast? Hulpkaart, dan buur, dan ik
4. Klaar? Test voor de volgende eis

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Afteken-punt klaar? Hand omhoog.

</div>

<Timer :minuten="14" />

<!--
PRACTICUM, deel 2 (0:32 tot 0:46). Werkblad opdracht 4 en 5.
Ik zeg de zes punten: wat (opdracht 4 en 5, vwo 6 thuis), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (hulpkaart, buur, ik), het werk (ik loop langs de borden en teken het afteken-punt af) en klaar (de test van de volgende eis schrijven).
Pak de volgende moet-eis. Schrijf eerst de test, dan de code. Rood? Naspelen tot opnieuw testen. Ik vraag "Waar komt het verwachte antwoord vandaan?" en "Hoe controleer je dat?".
Wie bij controle 2 of 3 fout had, werkt eerst met mij aan opdracht 1.
Afteken-punt: elke gebouwde moet-eis heeft een test per criterium, de tests staan in de gedeelde versie, minstens twee moet-eisen werken en slagen voor al hun tests, en voor elke rode test staat een bugkaart. Ik voer `tests.py` uit op de gedeelde versie en stel één leerling een vraag: "Welke stap van D2.2 doe je nu?"
Om 0:44 zeg ik: "Alles vastleggen, delen, bord bijwerken."
Niet af? Dan is een rode test met een bugkaart en een eigenaar prima. Een kern zonder tests is dat niet.
-->

---

# Wat neem je mee uit deze les?

1. Schrijf een test voor een criterium van jouw product
2. Rode test hersteld. Wat doe je dan?
3. Schrijf een bugkaart voor een bug die je kent
4. Wat snap je nog niet?

<!--
EXIT-TICKET (0:46 tot 0:50). Iedereen werkt alleen, op een briefje met naam, en levert het in bij de deur.
1) Het criterium erbij, en een test met invoer en verwachte uitkomst. Fout: "ik test of het werkt".
2) Alle tests opnieuw uitvoeren. Fout: alleen de rode.
3) Wat ik deed, wat ik verwachtte, wat er gebeurde, eigenaar en ronde.
4) Geen doel; na de les noteer ik per antwoord het percentage.
Huiswerk: de test en functie afmaken, het bord bijwerken, de openstaande bugkaarten bekijken en de opdrachtkaart voor de demo maken (zie werkblad P.7). Ongeveer vijftien tot twintig minuten (vwo met opdracht 6 erbij ongeveer twintig tot vijfentwintig).
-->

---
layout: end
---

# Volgende les: de demo

Je laat zien wat werkt en krijgt feedback

<!--
AFSLUITING (0:50). Vooruitblik op P.7: een demo voor een andere groep. Alles wat je nu hebt vastgelegd en gedeeld, kun je laten zien. Neem je bord en je testtabel mee.
-->

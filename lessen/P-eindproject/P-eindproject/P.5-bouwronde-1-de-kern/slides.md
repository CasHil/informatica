---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "P.5 Eindproject 5: de kern bouwen"
info: Informatica havo/vwo, eindproject P.
layout: cover
---

# De kern bouwen

Negen vakjes, drie rondes. Waar begin je?

<!--
Les P.5. Vorige les: samenwerken, taken en versiebeheer (P.4). Volgende les: bouwronde 2, verder bouwen en testen (P.6).
Klaarleggen: werkblad P.5 (één per leerling, plus één groepsblad per groep), wisbordjes en stiften, briefjes voor het exit-ticket. Het takenbord van elke groep uit P.4 ligt op tafel.
De groepen zitten bij elkaar met minstens één computer per leerling. Het delen van versies binnen de groep (ophalen en doorsturen) is vooraf klaargezet door de docent: zie lesplan, Materiaal.
-->

---
clicks: 1
---

# Wat hoort op elke taakkaart?

<Keuze :opties="['Eén eigenaar, een klaar-als en een ronde', 'Alleen een titel', 'Het aantal uren', 'Een cijfer']" :goed="0" />

<!--
VOORKENNIS (0:00 tot 0:02). Ophalen uit P.4.
Eerst de vraag over de taakkaart. Daarna een mondelinge vraag uit D2.3: "Wat gebeurt er als de test assert percentage(speler) == 80 niet waar is?" (een AssertionError). Ik wacht minstens drie seconden en kies de leerling met een naamstokje.
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed is A. Wie B kiest, maakt een lijstje in plaats van een bord. Wie C kiest, denkt aan schatten: dat doen we hier niet. Wie D kiest, heeft de les niet onthouden: een kaart krijgt geen cijfer, het product wel.
Brug: "Jullie bord ligt klaar. Vandaag begint het bouwen. De vraag is: waar begin je?"
-->

---

# In ronde 1 bouw je drie vakjes. Welke?

<DunneLijn modus="vraag" />

Een vakje is één persoon, één les. Kies bij opdracht 1.

<!--
ONTDEKKEN (0:02 tot 0:03). In dit spel heeft de groep drie rondes en negen vakjes: drie eisen en drie onderdelen. In ronde 1 passen er drie. (Het echte project heeft vier bouwrondes; het spel is kleiner.)
Per groep een halve minuut: kies drie vakjes en schrijf ze op het groepsblad (opdracht 1). Praten mag, kiezen doe je samen.
Daarna vraag ik twee groepen, liefst een met een rij en een met een kolom: "Waarom die drie?" Ik zeg nog niets over wat beter is.
-->

---
clicks: 4
---

# Dezelfde negen vakjes. Wanneer werkt er iets?

<DunneLijn />

<!--
ONTDEKKEN (0:03 tot 0:05). CONTROLE 1, zonder norm: dit is een voorspelling. Voor klik 1: "Kan Noor na ronde 1 iets proberen bij plan A? En bij plan B? Ja of nee op je bordje."
De klas let op wanneer er iets werkt dat Noor kan proberen. Na klik 4 legt een leerling het verschil in eigen woorden uit.
Klik 1: A heeft gegevens maar geen scherm. B heeft één eis door alle onderdelen: Noor ziet het percentage van Mila.
Klik 2 en 3: dezelfde hoeveelheid werk. Bij A werkt er pas in ronde 3 iets.
Klik 4: het verschil is niet hoeveel je bouwt maar wanneer iets werkt, en dus wanneer Noor kan zeggen dat je het verkeerd begrepen hebt.
Vraag voor klik 4: "Wanneer wil je horen dat je het verkeerd begrepen hebt, na ronde 1 of na ronde 3?"
-->

---
layout: statement
build: words
---

# Bouw eerst <Marker>één eis</Marker> door alle onderdelen

<!--
ONTDEKKEN (0:05 tot 0:06). De ontdekking krijgt een naam: de dunste lijn. Eén eis van scherm tot gegevens, ook als alles nog voorlopig is.
De groep die in ronde 1 een kolom koos, deed dit al. Een groep die een rij koos: "Je mag het nog veranderen. Dit is de reden."
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Aanwijzen wat je als eerste bouwt
- Zeggen of die kern echt klaar is
- In drie zinnen je werk melden

</Stagger>

<!--
DOELEN (0:06 tot 0:07).
Per doel een werkwoord en hoe je het laat zien. Dat zijn de criteria: ik kom er bij het exit-ticket op terug.
Waarom dit ertoe doet: je hebt na vandaag een product dat werkt, hoe klein ook. Iedereen in de groep weet wat het is, en je kunt het laten zien in de demo van P.7. Wie begint met alle onderdelen tegelijk, heeft in P.7 niets om te laten zien.
-->

---
clicks: 3
---

<script setup lang="ts">
const standen = [
  {
    code: `spelers = [
    {"naam": "Mila", "aanwezig": 8, "trainingen": 10},
    {"naam": "Joep", "aanwezig": 5, "trainingen": 10},
]

def percentage(speler):
    return 0

def toon_percentages(spelers):
    for s in spelers:
        print(s["naam"], percentage(s))

toon_percentages(spelers)`,
    tests: [
      { t: 'percentage(Mila) == 80', s: 'fout', kreeg: '0' },
      { t: 'percentage(Joep) == 50', s: 'fout', kreeg: '0' },
    ],
    zeg: 'Het geraamte draait van begin tot eind: Mila 0, Joep 0. Alles is nog voorlopig.',
  },
  {
    code: `spelers = [
    {"naam": "Mila", "aanwezig": 8, "trainingen": 10},
    {"naam": "Joep", "aanwezig": 5, "trainingen": 10},
]

def percentage(speler):
    «deel = speler["aanwezig"] / speler["trainingen"]»
    «return round(100 * deel)»

def toon_percentages(spelers):
    for s in spelers:
        print(s["naam"], percentage(s))

toon_percentages(spelers)`,
    tests: [
      { t: 'percentage(Mila) == 80', s: 'goed' },
      { t: 'percentage(Joep) == 50', s: 'goed' },
    ],
    zeg: 'Eén functie echt gemaakt en los getest. Als nu iets misgaat, zit het in deze regel.',
  },
  {
    code: `spelers = [
    {"naam": "Mila", "aanwezig": 8, "trainingen": 10},
    {"naam": "Joep", "aanwezig": 5, "trainingen": 10},
]

def percentage(speler):
    deel = speler["aanwezig"] / speler["trainingen"]
    return round(100 * deel)

def toon_percentages(spelers):
    for s in spelers:
        «print(s["naam"], str(percentage(s)) + "%")»

toon_percentages(spelers)`,
    tests: [
      { t: 'percentage(Mila) == 80', s: 'goed' },
      { t: 'percentage(Joep) == 50', s: 'goed' },
    ],
    zeg: 'Nu het scherm. De hele lijn draait: Mila 80% en Joep 50%.',
  },
  {
    code: `spelers = [
    {"naam": "Mila", "aanwezig": 8, "trainingen": 10},
    {"naam": "Joep", "aanwezig": 5, "trainingen": 10},
]

def percentage(speler):
    deel = speler["aanwezig"] / speler["trainingen"]
    return round(100 * deel)

def toon_percentages(spelers):
    for s in spelers:
        print(s["naam"], str(percentage(s)) + "%")

toon_percentages(spelers)`,
    tests: [
      { t: 'percentage(Mila) == 80', s: 'goed' },
      { t: 'percentage(Joep) == 50', s: 'goed' },
      { t: 'Criterium M1 (Daan)', s: 'goed' },
    ],
    zeg: 'Het criterium van M1 slaagt, en iemand anders heeft het gezien. Nu is de kern klaar.',
  },
]
</script>

# Eerst het geraamte, dan één functie echt maken

<Vangnet :standen="standen" :maat="14" kolommen="minmax(0, 2.3fr) minmax(0, 1fr)" />

<!--
UITLEG stap 1 en VOORDOEN (0:07 tot 0:11). Vóór elke klik voorspelt de klas wat er verandert. Ze letten op welke test groen wordt en wat het scherm laat zien. Bij klik 3 legt een leerling uit waarom de kern pas nu klaar is. Ik loop de code regel voor regel na en zeg de waarden hardop.
Verbinding: dit is "eerst het geraamte" uit D1.19, nu met een groep, en de test is het acceptatiecriterium uit P.2. Eén nieuw idee: de dunste lijn bouw je met voorlopige versies voor de rest. De eis is M1 van de aanwezigheidslijst; jullie doen dit met jullie eigen eis uit P.2.
Klik 0: "Ik maak niet alles echt. Elk onderdeel heeft een voorlopige versie: de proefgegevens zijn de gegevens, percentage geeft altijd 0, het scherm print. Ik voer uit: Mila 0, Joep 0. Het draait van begin tot eind. De twee tests zijn nog rood."
Klik 1: "Nu maak ik één functie echt: percentage. Het deel dat aanwezig was, vermenigvuldig ik met honderd. Los getest: 80 en 50. Als het nu misgaat, zit het in deze regel."
Klik 2: "Dan het scherm: naam, spatie, procentteken. De hele lijn draait: Mila 80% en Joep 50%."
Klik 3: "Is dit de kern? Ik kijk naar het acceptatiecriterium van M1 uit P.2: Mila met 8 van 10 toont 80%. Dat klopt. Maar ik schreef het zelf, dus laat ik Daan het uitvoeren en lezen. Nu is de kern klaar."
-->

---
clicks: 1
---

# Wat bouw je eerst in ronde 1?

<Keuze :opties="['Alle schermen', 'Eén eis door alle onderdelen, met voorlopige versies', 'Alle logica voor alle eisen', 'Het bewaren in een bestand']" :goed="1" />

<!--
CONTROLE 2 (0:11 tot 0:12). Wisbordjes, tegelijk omhoog.
Goed is B. Wie A of C kiest, bouwt een onderdeel en heeft pas na ronde 3 iets dat werkt. Wie D kiest, bouwt iets wat bij een zou-moeten-eis hoort (S1) voordat de kern werkt.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 4, klik 1.
-->

---
clicks: 1
---

# Wanneer is de kern klaar?

<Keuze :opties="['Als alle functies getypt zijn', 'Als het scherm mooi is', 'Als het criterium van M1 slaagt, gezien door een ander', 'Als de docent het zegt']" :goed="2" />

<!--
CONTROLE 3 (0:12 tot 0:13). Wisbordjes, tegelijk omhoog.
Goed is C. Wie A kiest, telt regels in plaats van resultaat. Wie B kiest, verwart af met mooi. Wie D kiest, geeft de beslissing weg: het criterium zegt het, niet ik.
Vervolgvraag: "Waarom iemand anders?" Wie het zelf bouwde, ziet wat hij verwacht te zien.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 7, klik 3.
-->

---

# Elke les begint met een stand-up

1. Wat heb ik vorige les afgemaakt?
2. Wat ga ik nu doen?
3. Waar loop ik op vast?

<!--
UITLEG stap 2 (0:13 tot 0:14, één minuut). Eén nieuw idee: een stand-up duurt twee minuten, je staat, en iedereen beantwoordt drie vragen met één zin per vraag. Geen discussie: een probleem noteert de planner op het bord, daar praten jullie na de stand-up over.
Ik doe er één voor, in een halve minuut: "Vorige les: percentage() af en getest. Nu: toon_percentages(). Vast: ik wacht op de lijst van Yara." Dat zijn drie korte zinnen.
Waarom: vastlopen merk je zo na twee minuten in plaats van na tien. De planner werkt het bord bij.
-->

---
clicks: 1
---

# Welk antwoord hoort in een stand-up?

<Keuze :opties="['Het gaat wel goed', 'Ik werk aan het scherm', 'Ik heb weinig gedaan, sorry', 'Af: percentage(). Nu: scherm. Vast: wacht op de lijst']" :goed="3" />

<!--
CONTROLE 4 (0:14 tot 0:15). Wisbordjes, tegelijk omhoog.
Goed is D: een zin voor elk van de drie vragen, met een naam van iets wat af is.
Wie A kiest, zegt niets wat een ander kan gebruiken. Wie B kiest, geeft alleen het tweede deel. Wie C kiest, is eerlijk maar geeft geen informatie: wat is er wel gedaan, en wat houdt je tegen?
Heeft minder dan 80% het goed, dan ga ik terug naar slide 10 en schrijven we samen een stand-up voor één leerling.
-->

---

# Deel 1: stand-up, delen en geraamte

1. Opdracht 2: stand-up, twee minuten
2. Opdracht 3 en 4: lijn kiezen, delen
3. Opdracht 5: bouw samen het geraamte
4. Leg vast, deel en haal op

Vast? Eerst je groep, dan ik.

<Timer :minuten="14" />

<!--
PRACTICUM, deel 1 (0:15 tot 0:29). Werkblad opdracht 2 tot en met 5.
Ik zeg de zes punten: wat (opdracht 2 tot en met 5), hoe (in de groep, de eerste twee minuten zonder hulp: dat is de stand-up), hoe lang (de timer), hulp (eerst de groep, dan ik), het werk (ik loop langs het bord) en klaar (de volgende taak van het bord).
Eén ding nieuw in het geraamte: een eigen bestand importeer je net als `random` (`import logica`, dan `logica.percentage(s)`, zonder `.py`, dezelfde map). Dat staat met een voorbeeld op het werkblad bij opdracht 5; ik zeg het in één zin hardop bij de groepen die erom vragen.
Stand-up: twee minuten, staand, de planner houdt de tijd. Drie vragen per persoon, een zin per vraag. De planner noteert blokkades op het bord. Teken tijdens de stand-up de planning van P.4 af.
Het delen zet de docent vooraf klaar, de leerlingen volgen de stappen van het werkblad. Wie vastloopt, kijkt eerst op het werkblad, vraagt dan de buur en dan mij.
Voor opdracht 5a geef ik de map voorbeeld; die hoeven ze niet over te typen.
Het geraamte bouwen ze samen op één scherm: één typer, drie meelezers, zoals in D1.23. De functiekaarten uit P.3 liggen op tafel. Per onderdeel een bestand, met een voorlopige versie. Daarna vastleggen en delen. Iedereen haalt het geraamte op en voert uit.
Om 0:21 help ik eerst wie het delen nog niet werkend heeft. Om 0:26 help ik eerst wie nog geen draaiend geraamte heeft. Meestal ontbreekt een `import`.
Tijden: stand-up twee minuten, dunste lijn kiezen één, delen opzetten drie, geraamte acht.
Ik teken nog niets af: dat komt om 0:46.
-->

---

# Nu komt alles samen

1. Iedereen legt vast en deelt
2. Eén persoon haalt alles op
3. Die persoon voert `hoofd.py` uit

<!--
INTEGRATIE (0:29 tot 0:32). Eén nieuw idee: er is een vast moment waarop alle stukken samenkomen. Niet pas aan het einde.
Iedereen legt zijn taak vast met een boodschap die zegt wat er nu werkt, en deelt. Eén persoon (wissel per les) haalt alles op en voert de dunste lijn uit.
Werkt het, dan gaan we door. Werkt het niet, dan is het zoekgebied wat de laatste persoon toevoegde. Zoek met de vijf stappen van D2.2: naspelen, inperken, vermoeden, herstellen, opnieuw testen.
Wie zijn taak al af heeft, begint aan de volgende taak op het bord. Eigen bestand, eigen taak: niemand schrijft in andermans bestand zonder te vragen.
-->

---

# Deel 2: bouw de dunste lijn echt

1. Opdracht 6 en 7, vwo ook 8
2. Eerste twee minuten: geen hulp
3. Vast? Eerst je groep, dan ik
4. Klaar? Doe de extra onderaan

Kern af? Hand omhoog. Thuis: je taak, bord, stand-up en logboek.

<Timer :minuten="14" />

<!--
PRACTICUM, deel 2 (0:32 tot 0:46). Werkblad opdracht 6 (tien minuten) en 7 (vier minuten), vwo ook opdracht 8.
Ik zeg de zes punten: wat (opdracht 6 en 7, vwo ook 8), hoe (in de groep, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst de groep, dan ik), het werk (ik loop langs het bord en teken de kern af) en klaar (de volgende taak van het bord of de extra opdracht).
De leerlingen maken hun eigen taak echt, één tegelijk. Test los, leg vast, deel. Haal op voordat je begint.
Wie bij controle 2 of 3 fout had, werkt eerst met mij aan opdracht 3. Daarna loop ik rond en vraag ik "Hoe controleer je dat?".
Ik loop eerst langs de groepen waarvan de kaarten in P.4 geen klaar-als hadden. Ik geef geen code. Ik wijs naar de functiekaart of naar het klaar-als.
Mijlpaal: het criterium van M1 slaagt, gezien door iemand die de taak niet bouwde. Dan steekt de groep de hand op en ik kom kijken.
Om 0:44 zeg ik: "Leg vast met een goede boodschap en deel. Planner, werk het bord bij."
Is de kern niet af, dan kan dat ook in de eerste minuten van P.6, na de stand-up.
-->

---

# Wat neem je mee uit deze les?

1. Wat is jouw dunste lijn?
2. Het criterium van M1 slaagt niet. Is de kern klaar?
3. Schrijf je stand-up voor de volgende les
4. Wat snap je nog niet?

<!--
EXIT-TICKET (0:46 tot 0:50). Iedereen werkt alleen, op een briefje met naam, en levert het in bij de deur.
1) Eén eis, de onderdelen waar die doorheen gaat, en wat voorlopig is. Fout: een onderdeel, of alle eisen.
2) Nee: de kern is klaar als het criterium slaagt. De groep zoekt eerst het zoekgebied: wat er nieuw is sinds de vorige keer dat het werkte.
3) Drie zinnen: vorige les, nu, blokkade.
4) Geen doel; na de les noteer ik per antwoord het percentage en sorteer ik de briefjes op vraag 1.
Huiswerk: de eigen taak afmaken, het bord bijwerken, de eigen stand-up opschrijven en een logboekregel (drie zinnen). Ongeveer tien tot vijftien minuten.
-->

---
layout: end
---

# Volgende les: tests en bugs

Elke eis krijgt een test, en je herstelt wat de test vindt

<!--
AFSLUITING (0:50). Vooruitblik op P.6. Eerst de stand-up, dan een tabel met per eis een test. De tests vinden wat je nog niet ziet. Neem je bord en je geraamte mee.
-->

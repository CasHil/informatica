---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "D1.23 Eigen programma 2: de kern bouwen en testen"
info: Informatica havo/vwo, domein D Programmeren, subdomein D1 Ontwikkelen.
layout: cover
---

# Eigen programma 2: de kern bouwen en testen

Je programma zegt 1, het moet 2 zijn. Waar zoek je?

<!--
VOORAF. Les D1.23, de tweede van vier practicumlessen. Vorige les: idee, eisen en ontwerp (D1.22). Volgende les: uitbreiden en opknappen (D1.24).
Klaarleggen: werkblad D1.23 (één per leerling), wisbordjes en stiften, briefjes voor het exit-ticket, mijn lijst voor de regelvragen. De leerlingen hebben hun werkblad van D1.22 bij zich.
Eén computer met Python per tweetal (bijvoorbeeld Thonny). Het geraamte van de uitleenlijst staat klaar in de editor op het grote scherm.
-->

---
clicks: 1
---

# Er moet een getal uit komen. Welke voorlopige versie?

<Keuze :opties="['<code>print(0)</code>', '<code>return 0</code>', '<code>return</code>', '<code>return &quot;nog niet af&quot;</code>']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). Ophalen uit D1.19. De kaart: tel_spullen, erin de lijst en een naam, eruit een getal.
Iedereen schrijft een letter, op mijn teken tegelijk omhoog. Daarna pas klikken.
Goed is B: een voorlopige versie geeft iets terug van de soort die de kaart belooft.
Wie A kiest, haalt print en return door elkaar: de functie geeft None terug. Wie C kiest: een kale return geeft ook None.
Wie D kiest, kent de regel van D1.19 maar las de kaart niet: er moet een getal uit komen.
Vervolgvraag: "En toon_lijst, waar niets uit komt?" Die print dat hij nog niet af is.
Ophaalvraag uit een eerdere unit (S.2), mondeling: "In S.2 voerde je het foute stappenplan van Sam uit. Hoe vond je de foute regel?" Door het plan regel voor regel uit te voeren tot het misging. Ik wacht minstens drie seconden en kies de leerling met een naamstokje.
Brug: "Vandaag doe je dit voor je eigen functiekaarten. Over tien minuten draait je programma."
-->

---
clicks: 3
---

# Dezelfde fout. Wie vindt hem als eerste?

<Zoekgebied />

<!--
ONTDEKKEN (0:03 tot 0:07). CONTROLE 1, zonder norm. Finn en Yara bouwen allebei de uitleenlijst. In de proefgegevens heeft Noor twee spullen; het scherm zegt 1.
Finn typte alles en voerde één keer uit. Yara voerde uit na elke functie; alles werkte, tot ze tel_spullen typte. De blokken zijn stukken van het programma.
"Hoeveel regels moet Finn nalezen? En Yara? Schrijf twee getallen op." Alleen, één minuut. Bordjes omhoog. Dan pas klikken.
Klik 1: bij Finn alles, 31 regels. Hij weet van geen enkel stuk of het werkt.
Klik 2: bij Yara alleen tel_spullen, 6 regels.
De klas let op welke blokken blauw zijn: dat is nog niet getest. Voor klik 3 zegt een leerling in eigen woorden waarom. Klik 3: de naam. Het zoekgebied is wat nieuw is sinds de laatste keer dat het werkte.
"Wat moet Finn doen om zijn zoekgebied kleiner te maken?"
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Je programma laten draaien zonder foutmelding
- Een functie testen, ook met randgeval
- Zeggen waar je een fout zoekt

</Stagger>

<!--
DOELEN (0:07 tot 0:07.30). Per doel zeg ik hoe je het laat zien: de voorlopige versie van een functie, twee tests met een verwachting, en de plek waar je als eerste zoekt. Bij het exit-ticket kom ik erop terug.
Waarom dit ertoe doet: je eigen programma is groter dan alles wat je tot nu toe bouwde, en er is geen uitwerking om mee te vergelijken. Wie na elke functie test, zoekt een fout in zes regels en niet in dertig. Dat bepaalt of je kern vandaag af komt.
-->

---

# Vandaag: mijlpaal 2, en op weg naar 3

<Route :nu="2" />

<!--
DE ROUTE (0:07.30 tot 0:08). Les 2. Mijlpaal 2: het geraamte draait. Een buurtweetal tekent af. Mijlpaal 3: de kern werkt. Ook die tekent een buurtweetal af. In deze lessen stel ik jullie allebei één keer een vraag over een regel die je partner typte.
Wie mijlpaal 1 nog niet heeft: ik kom zo langs terwijl je het geraamte typt.
-->

---

# Zet proefgegevens in je programma

```python
# proefgegevens: zo typ ik niet bij elke test alles opnieuw
spullen = [
    {"wat": "rekenmachine", "wie": "Noor"},
    {"wat": "oplader", "wie": "Daan"},
    {"wat": "boek", "wie": "Noor"},
]
```

<!--
VOORDOEN, hardop denken (0:08 tot 0:10). Uitleg stap 1. Eerst in de editor: mijn geraamte, het hoofdprogramma met het menu en drie voorlopige versies. Uitvoeren en l kiezen. "Het draait. Het doet nog niets nuttigs."
Dan de slide. "Voor toon_lijst heb ik spullen in de lijst nodig. Moet ik die bij elke test opnieuw intypen? Daar heb ik geen zin in. Ik zet een vaste lijst in mijn programma: proefgegevens."
"Ik kies ze slim. Noor heeft twee spullen, Daan één, en Sam staat er niet in. Dan kan ik drie dingen testen zonder iets te typen."
De proefgegevens staan in het hoofdprogramma, boven het menu.
CONTROLE 2 (wisbordje), voordat ik p en Noor typ: "In mijn proefgegevens heeft Noor twee spullen. Wat zegt mijn geraamte: 2, 0 of een foutmelding?" Goed is 0: het geraamte draait, maar tel_spullen is nog een voorlopige versie. Wie 2 schrijft, denkt dat de functie al af is. Wie een foutmelding schrijft, denkt dat een geraamte nog niet kan draaien.
-->

---
clicks: 4
---

# Schrijf de tests op voordat je uitvoert

<FunctieTest />

<!--
VOORDOEN, hardop denken (0:10 tot 0:14). Uitleg stap 2. Ik heb tel_spullen getypt.
Stand 0: "Voer ik nu het hele programma uit en kijk ik of het goed voelt? Nee. Eerst opschrijven wat ik verwacht."
Klik 1: "Een gewoon geval: Noor heeft er twee. Dan de randen. Iemand die niets heeft: Sam. Wat verwacht ik?" Klas: 0. "En een lege lijst: ook 0. Zo'n test op de rand heet een randgeval."
Klik 2: "Nu pas uitvoeren, met drie regels print onder mijn proefgegevens. Noor: 1, fout. Sam: 0. Lege lijst: None, ook fout."
Ik loop de code regel voor regel na en noem de waarden hardop. Voor klik 3 voorspelt de klas waar ik zoek ("Waar zoek ik?"); een leerling verklaart daarna waarom de return te ver naar rechts staat. Klik 3: "De rest werkte al, dus in deze zes regels. None: de functie eindigt zonder return. Bij een lege lijst doet de lus niets, dus mijn return staat in de lus. En bij Noor gaat hij na het eerste spul al terug. Eén oorzaak: regel 6 staat te ver naar rechts."
Klik 4: "Return onder de lus. Alle drie de tests opnieuw: 2, 0, 0. Aankruisen, het hele programma uitvoeren, bewaren."
Zeg bij klik 2 ook: "Zonder randgeval had ik maar één fout gezien." Slotzin: "Eerst de tests opschrijven, dan uitvoeren. Dat doe je vandaag bij elke functie."
-->

---
clicks: 1
---

# Welke test is een randgeval?

<Keuze :opties="['<code>gemiddelde([6, 8])</code>', '<code>gemiddelde([7, 7, 7])</code>', '<code>gemiddelde([])</code>', '<code>gemiddelde([5, 9])</code>']" :goed="2" />

<!--
CONTROLE 3 (0:14 tot 0:15.30). Wisbordjes, tegelijk omhoog. De functie gemiddelde(cijfers) geeft het gemiddelde van een lijst cijfers.
Goed is C: de lege lijst zit op de rand van wat kan.
Wie A, B of D kiest, ziet een randgeval als "een andere invoer". Dat zijn alle drie gewone gevallen.
Vervolgvraag: "Wat gebeurt er bij gemiddelde([])?" Delen door 0: een ZeroDivisionError. Dat wil je weten voordat je gebruiker het ontdekt.
Minder dan 80% goed: slide 7 terug, klik 1. "Wat is de gekste lijst die je kunt bedenken?"
-->

---
clicks: 1
---

# Na functie vier klopt de uitvoer niet. Waar zoek je?

<Keuze :opties="['In de vierde functie', 'In het hoofdprogramma', 'In de eerste functie', 'Van boven naar beneden']" :goed="0" />

<!--
CONTROLE 4 (0:15.30 tot 0:17). Wisbordjes, tegelijk omhoog. Drie functies waren af en getest. De vierde is net getypt.
Goed is A: dat is het zoekgebied.
Wie B kiest, zoekt waar hij de fout ziet. Wie C kiest, zoekt waar het programma begint. Wie D kiest, doet wat Finn deed.
Vervolgvraag, iedereen schrijft: "Na functie vier geeft Python een foutmelding bij een regel in de eerste functie. Waar zoek je nu het eerst?" Nog steeds bij wat nieuw is: functie vier kan iets verkeerds doorgeven, en de eerste loopt daar dan op vast.
Minder dan 80% goed: slide 3 terug, klik 2.
-->

---

# Laat je geraamte draaien

- Werkblad stap 1 tot en met 3
- Eerste twee minuten: geen hulp
- Vast? Eerst een ander tweetal, dan ik
- Klaar? Schrijf alvast de tests

<Timer :minuten="13" />

<!--
PRACTICUM, deel 1 (0:17 tot 0:30). Werkblad stap 1 tot en met 3.
Ik zeg de zes punten: wat (stap 1 tot en met 3), hoe (in het tweetal, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst een ander tweetal, dan ik), het werk (een buurtweetal tekent mijlpaal 2 af) en klaar (alvast tests schrijven). De functiekaarten van D1.22 liggen naast het toetsenbord. De meelezer leest ze voor.
Mijlpaal 2 tekent een buurtweetal af dat zelf een draaiend geraamte heeft. De drie punten staan op het werkblad.
Ik teken nu de ontwerpen af die vorige les nog niet goedgekeurd waren (mijlpaal 1), en begin bij de tweetallen van wie de exit-tickets van D1.22 niet overeenkwamen.
Om 0:24: wie nog geen draaiend hoofdprogramma heeft, help ik eerst. Meestal een NameError: er ontbreekt een voorlopige versie.
Wie meteen een functie helemaal uitschrijft: "Draait je hoofdprogramma al?"
-->

---
clicks: 1
---

# Welke functie maak je als eerste af?

<Keuze :opties="['De moeilijkste', 'Een die je los kunt testen', 'De langste', 'Het maakt niet uit']" :goed="1" />

<!--
CONTROLE 5 (0:30 tot 0:32). Handen van het toetsenbord. Wisbordjes, tegelijk omhoog.
Goed is B: zoals geef_oordeel in D1.19. Je weet meteen of hij werkt, en vaak heeft een andere functie hem nodig.
Wie A kiest, zit lang zonder iets wat werkt. Wie C of D kiest: de volgorde maakt uit.
Vervolgvraag: "Wat schrijf je op voordat je uitvoert?" De tests: een gewoon geval en een randgeval.
Minder dan 80% goed: D1.19 ophalen. geef_oordeel kon je testen met getallen waarvan je de uitkomst al wist.
-->

---

# Maak de kern af, één functie tegelijk

- Werkblad stap 4 en 5
- Na elke functie wissel je
- Vast? Eerst een ander tweetal, dan ik
- Klaar? Een buurtweetal tekent af

Thuis: de kern afmaken en stap 5 invullen.

<Timer :minuten="14" />

<!--
PRACTICUM, deel 2 (0:32 tot 0:46). Werkblad stap 4 en 5: eerst de tests opschrijven, één functie afmaken, los testen, dan het hele programma. Na elke functie wisselen typer en meelezer.
Ik zeg de zes punten opnieuw: wat, hoe (de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst een ander tweetal, dan ik), het werk (een buurtweetal tekent mijlpaal 3 af; is er nog geen ander tweetal klaar, dan ik) en klaar (aftekenen; daarna de eis en de test van de eerste uitbreiding).
Ondertussen stel ik de regelvragen, twee minuten per tweetal: elke leerling krijgt er één over een functie die de ander typte (bijvoorbeeld: "Wat doet deze regel?", "Waar komt deze waarde vandaan?" of "Wat gebeurt er op de rand?").
Veel gezien: testen door het menu door te klikken. "Welke uitkomst had je vooraf opgeschreven?"
Een fout na veel nieuwe regels: "Wanneer werkte het voor het laatst? Wat kwam er sindsdien bij?"
Ik geef geen code. Ik wijs naar de functiekaart of naar de test.
Om 0:44: "Bewaar een kopie met de naam van vandaag. Stuur het programma naar je partner. Schrijf je logboek."
Niet af? Mijlpaal 3 kan ook aan het begin van volgende les.
-->

---

# Schrijf in je eentje op een briefje

1. De voorlopige versie van één functie
2. Twee tests: gewoon geval en randgeval
3. Nieuwe functie, foute uitvoer. Waar zoek je?
4. Wat is af en getest?

<!--
EXIT-TICKET (0:46 tot 0:50). Eerst bewaren en doorsturen. Dan op een briefje, alleen, naam erop, inleveren bij de deur.
1) De goede naam, de goede parameters, en een return van de soort die de kaart belooft.
2) Bij elke test staat wat je verwacht. Een randgeval zit op de rand: leeg, niets, precies op de grens.
3) In de nieuwe functie: de rest werkte al en is niet veranderd.
Na de les noteer ik per antwoord het percentage. Is vraag 3 onder de 80% goed, dan begin ik de volgende les met de vraag "Wanneer werkte het voor het laatst?".
Huiswerk: de kern afmaken en alle tests invullen, ongeveer 25 minuten. Wie mijlpaal 3 heeft, is klaar. Wie thuis iets verandert, stuurt het programma naar zijn partner. Nog geen uitbreidingen.
-->

---
layout: end
---

# Je kern werkt. Wat komt erbij?

Volgende les: uitbreiden zonder iets te breken

<!--
AFSLUITING (0:50). Vooruitblik op D1.24. Volgende les bouw je je eerste uitbreiding. Dan blijkt dat iets nieuws iets ouds kan breken, en test een ander tweetal jouw programma.
Neem beide werkbladen mee.
-->

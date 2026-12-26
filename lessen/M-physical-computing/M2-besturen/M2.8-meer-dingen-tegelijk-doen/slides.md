---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "M2.8 Meer taken tegelijk op één processor"
info: Informatica vwo, keuzethema M Physical computing, subdomein M2 Besturen.
layout: cover
---

# Meer taken op één processor

Hoe mis je niets terwijl je iets anders doet?

<!--
Les M2.8 (alleen vwo). Vorige les in het thema: M2.7 Soepel regelen: een kamer op precies 20 graden. Dit is de laatste les van thema M.
Klaarleggen: wisbordjes en stiften, werkblad M2.8 (één per leerling), exit-tickets, computers met Thonny en de map materiaal/ (sim_microbit.py, taken_wereld.py en taken_1 tot en met taken_4). Een micro:bit is niet nodig.
-->

---
clicks: 1
---

# Je drukt 0,2 seconde. Ziet het programma het?

Het programma doet `sleep(1000)` en kijkt daarna met `button_a.is_pressed()` (waar zolang je de knop vasthoudt).

<Keuze :opties="['Meteen', 'Na hooguit een seconde', 'Misschien helemaal niet', 'Altijd, want de micro:bit onthoudt het']" :goed="2" />

<!--
VOORKENNIS (0:00 tot 0:04), CONTROLE 0. Ophalen uit M2.3: een knop bekijken terwijl het programma slaapt. Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Goed: C. Tijdens sleep kijkt het programma niet. Is de knop weer los voordat de sleep klaar is, dan is de druk voorbij. Dan ziet is_pressed() niets meer.
Wie A kiest, denkt dat het programma altijd meekijkt. Wie B kiest, denkt aan een druk die lang genoeg duurt. Wie D kiest, denkt aan was_pressed(): dat onthoudt wel, maar de vraag gaat over is_pressed(). Ik noem het verschil in één zin en ga door.
Tweede vraag mondeling, uit D1.7: ik schrijf n = 0, while n < 3: en n = n + 1 op het bord. "Hoe vaak draait de lus, en wat is n erna?" Drie keer, en n is 3. Ik wacht minstens drie seconden en kies de leerling met een naamstokje.
-->

---
layout: statement
---

# Jij bent de micro:bit

Ogen dicht is `sleep()`. De klas is de knop.

<!--
ONTDEKKEN (0:04 tot 0:05). Een leerling is de processor en staat voor de klas. De rest van de klas is de knop: zij houden af en toe kort een hand omhoog.
Spelregels voor de processor: je doet één ding tegelijk en alleen wat op je kaart staat. Slaapt de processor, dan zijn de ogen dicht en wordt er niets gezien.
-->

---

# Dit staat op jouw kaart

```text
herhaal:
    lamp aan (hand omhoog)
    sleep: ogen dicht, tel tot twee
    lamp uit (hand omlaag)
    sleep: ogen dicht, tel tot twee
    kijk: houdt iemand een hand omhoog?
```

<!--
ONTDEKKEN (0:05 tot 0:08). Dit is taken_1_slaap.py op een kaart. De processor voert dit uit. De klas houdt op eigen moment kort een hand omhoog (een seconde of korter) en laat hem weer zakken.
Na twee of drie rondes vraag ik de klas: "Hoeveel handen zag de processor? Hoeveel stonden er echt?" De processor kan niets verklaren: hij had zijn ogen dicht.
Daarna krijgt een tweede leerling de taak om lamp en knop zelf in de gaten te houden, zonder ogen dicht. Hij bedenkt zelf hoe hij dat doet. Dat is de brug naar slide 6.
Dat doe ik alleen als de tijd het toelaat; anders ga ik direct door.
-->

---
clicks: 2
---

# Wanneer ziet het programma de knop?

<TaakTijdlijn :variant="1" :tot="[0, 3500, 7000]" />

<!--
ONTDEKKEN (0:08 tot 0:11). De klas voorspelt eerst: de drie dozen zijn de momenten waarop de knop ingedrukt is. Klik 0: "Welke ziet het programma? En hoe snel?"
Klik 1 (na 3,5 seconden): de tijdlijn loopt. Het programma slaapt twee keer per ronde en kijkt maar één keer per seconde. De eerste druk (2,2 tot 3,2 seconde) wordt pas om 3,0 gezien: 797 ms te laat.
Klik 2 (na 7 seconden): de tweede druk is helemaal gemist, de derde pas na 793 ms gezien.
Ik zeg waarop de klas let: de blokken waarin het programma slaapt. Een leerling verklaart waarom de tweede druk gemist wordt.
Ik zeg hardop: "De lamp knippert perfect, maar de knop is bijna blind."
-->

---
layout: statement
clicks: 1
---

# Hoe houd je knop en lamp tegelijk in de gaten?

<v-click>

Kijk steeds op de klok, <Marker>slaap niet</Marker>

</v-click>

<!--
ONTDEKKEN (0:11 tot 0:12). Eerst laat ik een paar leerlingen zeggen hoe de processor dat zou moeten doen. Vragen die helpen: "Wat moet de processor ELKE keer doen?" "Wat heeft hij nodig om te weten of de lamp aan de beurt is?" De klok.
Ik klik pas als iemand dit idee zelf zegt. Zegt niemand het, dan geef ik een hint: "Hoe weet jij of de pauze bijna voorbij is?"
Ik zeg: "Jullie bedachten net een manier om meer dingen tegelijk te doen. Eén processor doet nog steeds maar één ding tegelijk, maar hij wisselt zo snel af dat het lijkt alsof het tegelijk gaat."
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Uitleggen wat wachten een andere taak kost
- Meer taken in één programma schrijven
- Een trage taak in stukken knippen

</Stagger>

<!--
DOELEN (0:12 tot 0:13). Ze komen na het spel: de klas heeft het idee zelf gevonden.
Waarom dit ertoe doet: elke machine die meerdere dingen moet doen, van een wasmachine tot een auto, doet dat op een processor die steeds snel wisselt. Dit is de eerste stap naar dat idee.
Elk doel heeft een werkwoord en zegt hoe je het laat zien. Dat zijn de criteria.
Doel 1 controle ik in moment 3 en exit-ticket vraag 1. Doel 2 in moment 1 en 2, de spoortabel (werkblad opdracht 1) en vraag 2. Doel 3 in moment 4 en vraag 3.
-->

---
clicks: 12
---

# Elke taak heeft een eigen klok

<script setup>
const code = `KNIPPER = 500
laatste_knipper = 0
while True:
    nu = running_time()
    if nu - laatste_knipper >= KNIPPER:
        wissel_lamp()
        laatste_knipper = nu
    if button_a.is_pressed():
        noodstop()
    sleep(10)`
const stappen = [
  { regel: 1, vars: { KNIPPER: 500 }, zeg: 'De lamp wisselt om de 500 ms.' },
  { regel: 2, vars: { laatste_knipper: 0 }, zeg: 'Wanneer wisselde de lamp voor het laatst? Bij 0.' },
  { regel: 4, vars: { nu: 490 }, zeg: 'Kijk op de klok: nu is het 490 ms.' },
  { regel: 5, zeg: '490 min 0 is 490. Dat is kleiner dan 500: nog niet.' },
  { regel: 8, zeg: 'Is de knop ingedrukt? Nee.' },
  { regel: 10, zeg: 'Een korte pauze van 10 ms, daarna weer kijken.' },
  { regel: 4, vars: { nu: 500 }, zeg: 'Weer kijken: nu is het 500 ms.' },
  { regel: 5, zeg: '500 min 0 is 500. Dat is niet kleiner: de lamp is aan de beurt.' },
  { regel: 6, uit: 'de lamp wisselt', zeg: 'Wissel de lamp.' },
  { regel: 7, vars: { laatste_knipper: 500 }, zeg: 'Onthoud: de lamp wisselde bij 500.' },
  { regel: 8, zeg: 'Is de knop ingedrukt? Ja!' },
  { regel: 9, uit: 'noodstop', zeg: 'Noodstop, in dezelfde ronde.' },
]
</script>

<style>
.cs { grid-template-columns: minmax(0, 1.9fr) minmax(0, 1fr) !important; }
</style>

<CodeSpoor :code="code" :stappen="stappen" />

<!--
UITLEG stap 1 en VOORDOEN (0:13 tot 0:19). Bekend uit M2.3: `nu - laatste >= periode` voor één taak. Eén nieuw idee: meer taken in dezelfde lus, elk met een eigen laatste, en de lus kijkt elke ronde naar de knop. De klok lees je één keer per ronde (`nu = running_time()`), zodat alle taken dezelfde tijd zien.
Klik 1 en 2: "De lamp wisselt om de 500 ms. Ik onthoud wanneer het voor het laatst was: bij 0."
Klik 3: "Ik kijk op de klok. Nu is het 490." Klik 4: "490 min 0 is 490. Dat is minder dan 500. Nog niet aan de beurt." Klik 5: "Dan kijk ik of de knop is ingedrukt. Nee." Klik 6: "Korte pauze, 10 ms, en weer kijken."
Klik 7: "Nu is het 500." Klik 8: "500 min 0 is 500, niet minder dan 500. De lamp is aan de beurt." Klik 9 en 10: "Wissel de lamp en onthoud: laatste is nu 500."
Klik 11 en 12: "Is de knop ingedrukt? Ja. Noodstop, in dezelfde ronde."
Ik benadruk: de pauze van 10 ms is geen probleem, want die is korter dan wat de knop nodig heeft. Een sleep is niet verboden, een LANGE sleep is het probleem.
Nog niet: wat als een taak zelf lang duurt (stap 3), drift van de klok (alleen verdieping), meer dan twee taken (opdracht 3).
Ik loop de code regel voor regel na en noem de waarden hardop. Haakt iemand af, dan laat ik een leerling bij een nieuwe nu het verschil uitrekenen voordat ik klik. Verbinding: de code van één taak uit M2.3 is hier een lus met twee taken.
wissel_lamp() en noodstop() staan hier als functie om de slide kort te houden. In de bestanden staan de paar regels zelf (display.set_pixel, pin1.write_digital); leerlingen kunnen ze als functie schrijven (D1.10).
-->

---
clicks: 1
---

# Als nu 1340 is en laatste_knipper 800, wat gebeurt er dan?

<Keuze :opties="['Lamp wisselt, laatste_knipper wordt 1340', 'Niets, nog geen 500 ms', 'Lamp wisselt, laatste_knipper blijft 800', 'Lamp wisselt twee keer']" :goed="0" />

<!--
CONTROLE 1 (0:19 tot 0:20). De klas houdt de wisbordjes tegelijk omhoog. Doel 2.
Goed: A. 1340 min 800 is 540, dat is minstens 500. Dus wisselen, en laatste_knipper wordt nu: 1340.
Wie B kiest, rekent 1340 min 800 verkeerd uit of vergelijkt met 1340. Wie C kiest, vergeet bij te werken: de lamp zou dan elke ronde wisselen. Wie D kiest, denkt dat er twee periodes voorbij zijn: 540 is maar iets meer dan één.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 8 en doe ik klik 7 tot en met 10 opnieuw met deze getallen.
-->

---
clicks: 1
---

# Hoeveel laatste-variabelen heeft dit programma nodig?

De lamp wisselt om de 500 ms, er is een meting om de 2000 ms en de knop wordt elke ronde bekeken.

<Keuze :opties="['1', '2', '3', '4']" :goed="1" />

<!--
CONTROLE 2 (0:20 tot 0:22). Doel 2.
Goed: B (2). Lamp en meting hebben een periode en dus een laatste-variabele. De knop wordt elke ronde bekeken en heeft geen periode.
Wie A kiest, bedenkt één klok voor alles. Dat werkt niet: de lamp en de meting hebben een verschillend ritme. Wie C kiest, geeft de knop ook een klok. Dat is niet fout in de zin van "werkt niet", maar overbodig: elke ronde kijken is het snelst. Wie D telt `nu` mee.
Mondeling erachteraan, met een naamstokje: "Eén ronde is de korte sleep plus alle taken. Is de sensortaak van 750 ms dan één ronde?" Goed: nee, een ronde is één keer langs alle taken met een korte sleep. Zegt iemand ja, dan laat ik de stappen van slide 8 (klik 3 tot en met 6) tellen.
-->

---
clicks: 2
---

# Nu ziet hij elke knopdruk

<TaakTijdlijn :variant="2" :tot="[0, 3500, 7000]" />

<!--
UITLEG stap 2 (0:22 tot 0:25). Dezelfde drie knopdrukken als net. Het programma is taken_2_klok.py. Klik 1 en 2.
"Het programma slaapt nooit lang. Het kijkt elke 10 ms rond. De knop wordt binnen 10 ms gezien."
Ik zeg waarop de klas let: het getal bij elke druk. Een leerling verklaart het verschil met de vorige tijdlijn.
De leerlingen lezen de drie getallen af: 7, 5 en 3 ms. De metingen (donkere blokjes, 20 ms) zijn zo kort dat ze niemand hinderen.
Ik vraag: "Waarom is de reactietijd nooit meer dan 30 ms?" De ronde duurt hooguit 10 ms plus een meting van 20 ms.
-->

---
clicks: 1
---

# Je kijkt één keer per seconde naar de knop

Hoe lang moet de druk minstens duren om zeker gezien te worden?

<Keuze :opties="['10 ms', '100 ms', '500 ms', '1000 ms']" :goed="3" />

<!--
CONTROLE 3 (0:25 tot 0:26). Doel 1: hoe vaak het programma kijkt, bepaalt wat het kan zien. Ik denk hardop mee met is_pressed().
Goed: D. Een druk die korter is dan de tijd tussen twee keer kijken, kan er tussendoor vallen. Pas als de druk minstens even lang duurt als de tijd tussen twee blikken, ziet het programma hem zeker.
Wie A of B kiest, denkt dat een druk altijd gezien wordt. Wie C kiest, denkt niet aan het ergste geval: de druk kan precies tussen twee blikken vallen.
Ik vraag daarna: "Hoe vaak moet de knop dan bekeken worden als de druk 100 ms duurt?" Minstens elke 100 ms. Dat is de klok van taken_2: elke 10 ms.
-->

---
clicks: 1
---

# Het programma wacht 750 ms op de sensor

Hoe lang kan een knopdruk in het ergste geval onopgemerkt blijven?

<Keuze :opties="['10 ms', '100 ms', '750 ms', '2000 ms']" :goed="2" />

<!--
UITLEG stap 3 (0:26 tot 0:27). Voorspellen vóór het beeld, geen controle. De meeste leerlingen kiezen A of B: ze zijn net gerustgesteld door taken_2.
Ik klik en ga naar de volgende slide: daar staat de tijdlijn. Het programma is taken_3_trage_sensor.py: bij elke meting doet het sleep(750).
-->

---
clicks: 2
---

# Een trage taak maakt alle andere taken blind

<TaakTijdlijn :variant="3" :tot="[0, 3500, 7000]" />

<!--
UITLEG stap 3 (0:27 tot 0:29). Klik 1 en 2. Ik wijs de blokken aan: tijdens de lichtpaarse stukken (750 ms wachten) kijkt het programma niet.
Ik zeg waarop de klas let: de lichtpaarse blokken. Een leerling verklaart het antwoord van de vorige slide.
Eerste druk: 567 ms te laat. Tweede druk: helemaal gemist. Derde: net niet in een wachtblok, dus op tijd.
Ik wijs ook op de lamp: bij elke meting blijft hij een seconde in dezelfde stand in plaats van een halve. Het rapport zegt: tijd ertussen 500 tot 1000 ms.
Ik zeg: "Niet de sensor is het probleem, maar dat wij op de sensor WACHTEN. De sensor doet zijn werk zelf. Wij kunnen intussen iets anders doen."
-->

---
clicks: 4
---

# Onthoud de toestand, wacht niet

<MetingToestand />

<!--
UITLEG stap 3 en VOORDOEN (0:29 tot 0:31). Eén klik per stap. Dit is een toestandsdiagram (M2.1) met twee toestanden.
Klik 0: "Rust: het programma kijkt elke ronde of er weer gemeten moet worden." Klik 1: "2000 ms voorbij: ik start de meting en onthoud WANNEER." Klik 2: "Nu is de toestand bezig. Ik slaap niet: ik kijk verder naar lamp en knop."
Klik 3: "Elke ronde vraag ik: zijn de 750 ms voorbij? Nee? Dan verder." Klik 4: "Ja: lees de meting, en terug naar rust."
De leerlingen zeggen de twee zinnen "onthoud wanneer" en "kijk of het voorbij is" zelf.
Daarna laat ik taken_4_toestand.py even op het scherm zien: dezelfde tijdlijn als taken_2, met sensor 750 ms. Niet erbij: meerdere trage sensoren, onderbrekingen (interrupts), en dat een echt systeem dit voor je regelt (een besturingssysteem). Dat valt buiten deze lessen.
-->

---
clicks: 1
---

# Kan de knop binnen 30 ms reageren?

Taak A rekent 40 ms aan één stuk, zonder te slapen.

<Keuze :opties="['Ja, de knop is een eigen taak', 'Nee, de knop wacht tot taak A klaar is', 'Ja, met een kortere sleep', 'Ja, met was_pressed()']" :goed="1" />

<!--
CONTROLE 4 (0:31 tot 0:32). Doel 3, nu met een taak die rekent in plaats van slaapt.
Goed: B. De processor doet één ding tegelijk. Tijdens de 40 ms van taak A kijkt hij niet naar de knop. Wie net na het begin van taak A drukt, wacht bijna 40 ms: te laat voor 30 ms.
Wie A kiest, denkt dat een taak een eigen processor heeft. Wie C kiest, denkt dat de sleep het probleem is: het is de rekentijd zelf. Wie D kiest, denkt dat was_pressed() dit oplost: het onthoudt dat er gedrukt is, maar de reactie blijft 40 ms te laat. Tegenvoorbeeld: een noodstop die 40 ms te laat komt.
Heeft minder dan 80% het goed, dan ga ik terug naar slide 14 en het blok van 750 ms. Een rekenende taak is voor de processor net zo goed een blok.
Mondeling erachteraan: "Is `sleep(750)` een toestand?" Goed: nee, `meting_bezig = True` is de toestand; `sleep(750)` blokkeert. Zegt iemand ja, dan terug naar slide 15: wat onthoudt het programma in "bezig"?
-->

---

# Eerst samen, daarna zelf

Vragen over 1340, variabelen, één seconde en taak A goed? Doe de verdieping. Anders de basis.

- Basis maakt nu 1f, 1g, 2a–2c, 3a. Thuis 2d–2f, 3b–3d.
- Verdieping maakt nu 1f, 1g, 2a–2c, 4. Thuis 2d–2f, 4, 5.
- Eerst twee minuten alleen. Vast? Lees een hint.
- Klaar? Maak opdracht 6.

<Timer :minuten="10" />

<!--
BEGELEIDE INOEFENING (0:32 tot 0:36) en ZELFSTANDIG WERKEN (0:36 tot 0:46).
De route: had je moment 1 tot en met 4 (slide 9, 10, 12 en 16) goed, dan doe je de verdieping. Anders doe je de basis.
Ik zeg de zes punten: wat (de route; opdracht 1 deden we samen), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst een hint achteraan het werkblad, dan de buur, dan ik), het werk (ik kijk mee; wat huiswerk heet, doe je thuis) en klaar (opdracht 6).
Ik vraag naar de aanpak: "Hoe controleer je dat dit getal bij dit programma hoort?" en "Wat is je volgende stap?".
Eerst opdracht 1: de spoortabel van de lamp. Ik doe rij a (nu 490, laatste 0: nee), we doen rij b samen (nu 500), rij c tot en met e doen ze zelf. Na rij d schrijft iedereen het nieuwe laatste_knipper op het wisbordje en houdt het omhoog.
Ik begin pas met zelfstandig werken als ongeveer 80% 1d goed heeft (laatste wordt 1000). Anders doe ik eerst 1d en 1e klassikaal.
Eerst 1f en 1g (1 minuut). Basis: opdracht 2 (Python, 6 minuten met opstarten) en 3a (de drie stukjes code, 3 minuten); 2d tot en met 2f en 3b tot en met 3d zijn huiswerk. Verdieping: opdracht 2 (4 minuten, rapport lezen) en beginnen aan opdracht 4 (de trage sensor met toestanden, 5 minuten); de rest van 4 en opdracht 5 (rekenen aan de rondetijd) zijn huiswerk.
Zijn er geen computers? Dan lees ik de rapporten van de drie programma's voor of schrijf ik ze op het bord, en gebruiken we de tijdlijnen op slide 5, 11 en 14.
Is er een micro:bit? Dan is opdracht 6 (extra) taken_2_klok.py op het bordje.
-->

---

# Wat neem je mee uit deze les?

1. Een programma kijkt elke twee seconden naar een knop. Wat kan het missen?
2. Als nu 2600 is, laatste_knipper 2000 en KNIPPER 500, wat gebeurt er dan?
3. Een sensor heeft 800 ms nodig. Hoe zorg je dat het programma niet wacht?

<!--
EXIT-TICKET (0:46 tot 0:50). De klas schrijft de antwoorden op een briefje met naam erop en levert het in bij de deur.
Antwoorden: 1. Elke druk die korter is dan 2 seconden en tussen twee blikken valt (doel 1). 2. De lamp wisselt (600 is minstens 500) en laatste_knipper wordt 2600 (doel 2). 3. Onthoud het startmoment en de toestand bezig; kijk elke ronde of de 800 ms voorbij zijn, en lees dan pas (doel 3).
Na de les noteer ik per vraag het percentage goed en fout. Dit is de laatste les van thema M; is minder dan 80% goed bij vraag 3, dan geef ik die leerlingen taken_4_toestand.py als voorbeeld mee.
-->

---
layout: end
---

# Eén processor, veel taken

Einde van thema M

<!--
AFSLUITING (0:49). Terugblik op thema M: van sensor naar getal (M1), een regelkring (M2.2 en M2.7) en nu meer taken op één processor. Echte systemen doen dit precies zo, alleen sneller en met hulp van het besturingssysteem.
-->

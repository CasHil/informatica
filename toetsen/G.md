# Toetsvragen G: Algoritmiek

## G1.1-1 (T1, havo en vwo)

De tabel geeft het aantal stappen van twee programma's.

| | n = 20 | n = 21 | n = 40 |
| --- | --- | --- | --- |
| Programma A | 2000 | 2205 | 8000 |
| Programma B | 1 048 576 | 2 097 152 | 1 099 511 627 776 |

Groeit het werk van A polynomiaal of exponentieel? En dat van B? Laat zien hoe je dat uit de tabel haalt.

### Antwoord

- (1) A polynomiaal: bij dubbel zoveel n wordt het werk 4 keer zo groot, dus het groeit als n².
- (1) B exponentieel: bij één n erbij verdubbelt het werk, dus het groeit als 2ⁿ.

## G1.1-2 (T1, havo en vwo)

Een programma controleert alle combinaties van n schakelaars: 2ⁿ stappen. De computer doet 10⁹ stappen per seconde. Is het binnen een dag klaar bij 42 schakelaars? En bij 55? Laat je berekening zien.

### Antwoord

- (1) 2⁴² is ongeveer 4,4 × 10¹², dus ongeveer 4400 seconden. Dat is ruim een uur: ja.
- (1) 2⁵⁵ is ongeveer 3,6 × 10¹⁶, dus ongeveer 3,6 × 10⁷ seconden.
- (1) Dat is ongeveer 417 dagen: nee.

## G1.1-3 (I, havo en vwo)

Een algoritme doet 2ⁿ stappen en haalt n = 50 binnen een dag. De baas zegt: "We kopen een computer die 1000 keer zo snel is, dan halen we n = 50 000." Beoordeel dat. Tot welke n kom je ongeveer?

### Antwoord

- (1) Niet waar: elke n erbij verdubbelt het werk.
- (1) 1000 keer zo snel is ongeveer 10 verdubbelingen, want 2¹⁰ = 1024. Je komt dus tot ongeveer n = 60.

## G1.1-4 (R, havo en vwo)

Wat betekent de complexiteit van een algoritme?

- A. Hoe lang de code van het algoritme is.
- B. Hoe het aantal stappen in het ergste geval groeit met n.
- C. Hoe moeilijk het algoritme uit te leggen is.

### Antwoord

- (1) B

## G1.2-1 (R, havo en vwo)

Zet deze groeiklassen van langzaam naar snel groeiend: n³, n, 2ⁿ, log₂ n, n².

### Antwoord

- (1) `log₂ n` en `n` vooraan, in die volgorde.
- (1) Alles goed: log₂ n, n, n², n³, 2ⁿ.

## G1.2-2 (T2, havo en vwo)

Algoritme P doet n² stappen. Algoritme Q doet 40 · n stappen. Welk algoritme is sneller bij n = 10, en welk bij n = 1000? Bij welke n doen ze evenveel stappen?

### Antwoord

- (1) n = 10: P doet 100 stappen en Q 400, dus P is sneller.
- (1) n = 1000: P doet 1 000 000 stappen en Q 40 000, dus Q is sneller.
- (1) Bij n = 40 doen ze allebei 1600 stappen.

## G1.2-3 (I, havo en vwo)

Je moet een algoritme kiezen voor een app die nu 30 gebruikers heeft. Algoritme A is sneller tot n = 200 en algoritme B daarna. Welke vraag moet je eerst beantwoorden? Leg uit waarom de snelheid bij 30 gebruikers niet genoeg zegt.

### Antwoord

- (1) Hoe groot n gaat worden: hoeveel gebruikers verwacht je?
- (1) Bij kleine n zijn ze allebei snel. Het verschil gaat pas tellen bij grote n, en dan wint B steeds meer.

## G1.2-4 (R, havo en vwo)

Wat betekent log₂ n, en hoeveel is log₂ 64?

### Antwoord

- (1) Hoe vaak je n kunt halveren tot er 1 over is.
- (1) 6

## G1.3-1 (T1, havo en vwo)

Het aantal rondreizen langs n steden is (n − 1)! / 2. Hoeveel rondreizen zijn er langs 4 steden? En langs 13 steden?

### Antwoord

- (1) 4 steden: 3! / 2 = 6 / 2 = 3.
- (1) 13 steden: 12! / 2 = 479 001 600 / 2 = 239 500 800.

## G1.3-2 (T2, havo en vwo)

Een vuilniswagen vertrekt van de garage, haalt 11 containers leeg en rijdt terug naar de garage. Een computer rekent 1 miljoen rondreizen per seconde door. Het aantal rondreizen langs n plekken is (n − 1)! / 2. Is alles proberen binnen een dag klaar? Er komen 4 containers bij. En dan? Je mag gebruiken: 11! = 39 916 800 en 15! ≈ 1,3 × 10¹².

### Antwoord

- (1) De garage telt mee, dus n = 12: 11! / 2 = 19 958 400 rondreizen. Dat duurt 20 seconden: ja.
- (1) Met 4 erbij is n = 16: 15! / 2 is ongeveer 6,5 × 10¹¹ rondreizen.
- (1) Dat duurt ongeveer 650 000 seconden, ruim 7 dagen: nee.

## G1.3-3 (I, havo en vwo)

Iemand zegt: "Van één route zie ik zo hoe lang die is. Dus de kortste route vinden is ook makkelijk." Beoordeel dat.

### Antwoord

- (1) Eén route nakijken is makkelijk: je telt de afstanden op.
- (1) Voor de kortste moet je bij alles proberen elke route nakijken, en dat zijn er bij meer steden al snel veel te veel. Niemand kent een methode die altijd snel is.

## G1.4-1 (T1, havo en vwo)

In een rugzak mag 12 kg. Er zijn vier voorwerpen: tent (5 kg, 9 punten), kookstel (3 kg, 4 punten), boek (2 kg, 1 punt) en slaapzak (4 kg, 8 punten). Iemand stelt voor: tent, kookstel en slaapzak. Mag dat, en hoeveel punten is het waard? Hoeveel verschillende rugzakken zijn er in totaal, ook de lege en de te zware?

### Antwoord

- (1) 5 + 3 + 4 = 12 kg, dus het mag. De waarde is 21 punten.
- (1) 2⁴ = 16 rugzakken.

## G1.4-2 (T1, havo en vwo)

Is dit een rugzakprobleem, een kleurprobleem of geen van beide?

1. Tien klassen krijgen een lokaal. Klassen die tegelijk les hebben, mogen niet in hetzelfde lokaal.
2. Je zoekt de naam van de oudste leerling in een lijst.
3. Je hebt 90 minuten en kiest uit twaalf filmpjes met een lengte en een score.

### Antwoord

- (1) Twee goed.
- (1) Alle drie goed: 1 kleurprobleem, 2 geen van beide, 3 rugzakprobleem.

## G1.4-3 (T2, havo en vwo)

Acht vissen moeten over drie aquaria verdeeld worden. Sommige vissen vechten en mogen niet bij elkaar. Leg uit welk probleem dit is, met wat de knopen, de kanten en de kleuren zijn. Hoeveel verdelingen zijn er in totaal, ook de foute?

### Antwoord

- (1) Een kleurprobleem.
- (1) Een knoop is een vis, een kant betekent dat twee vissen vechten en een kleur is een aquarium.
- (1) 3⁸ = 6561 verdelingen.

## G1.4-4 (I, havo en vwo)

Een klasgenoot zegt: "Een lijst van een miljoen namen sorteren is moeilijker dan de beste rugzak zoeken uit 60 voorwerpen, want een miljoen is veel meer." Beoordeel dat.

### Antwoord

- (1) Niet waar: sorteren kan met een algoritme dat polynomiaal groeit, dus ook een miljoen namen is snel klaar.
- (1) Bij 60 voorwerpen zijn er 2⁶⁰ rugzakken. Het gaat om hoe het werk groeit, niet om hoeveel gegevens er zijn.

## G1.5-1 (T1, havo en vwo)

In een tas mag 8 kg. Kies gulzig op de meeste punten per kilo uit: lamp (2 kg, 10 punten), jas (4 kg, 16 punten) en boeken (5 kg, 15 punten). Schrijf elke stap op. Hoeveel punten heb je?

### Antwoord

- (1) De lamp heeft 5 punten per kilo, de jas 4 en de boeken 3. Eerst de lamp, dan de jas: samen 6 kg.
- (1) De boeken passen er niet meer bij. Je hebt 26 punten.

## G1.5-2 (T2, havo en vwo)

Een gulzige regel geeft een route van 63 km. De beste route is 50 km. Hoeveel procent langer is de gulzige route? Op een andere kaart geeft de regel precies de beste route. Mag je zeggen dat de regel goed is? Leg uit.

### Antwoord

- (1) 13 / 50 = 26 procent langer.
- (1) Nee, een gulzige regel belooft niet de beste oplossing.
- (1) Eén kaart kan toevallig goed uitvallen. Op de eerste kaart zat de regel er 26 procent naast.

## G1.5-3 (I, havo en vwo)

Een bezorgdienst kan kiezen: een heuristiek die in 1 seconde een route geeft die ongeveer 5 procent te lang is, of alles proberen, wat drie weken duurt. De routes veranderen elke dag. Geef een advies met twee redenen.

### Antwoord

- (1) De heuristiek: na drie weken is de route van vandaag waardeloos.
- (1) 5 procent te lang is een kleine prijs voor een antwoord dat op tijd is. Ook goed: het verbeteren van een route, zoals kruisingen weghalen, maakt het verschil nog kleiner.

## G1.5-4 (R, havo en vwo)

Wat is een heuristiek?

- A. Een methode die altijd de beste oplossing vindt.
- B. Een methode die snel een goede oplossing geeft, maar niet belooft dat het de beste is.
- C. Een methode die alle oplossingen probeert.

### Antwoord

- (1) B

## G1.6-1 (T1, vwo)

Gegeven zijn de getallen 7, 12, 20, 33 en 41. De vraag is of er een groepje is dat samen precies 60 is. Geef een voorstel dat klopt en laat zien hoe je het controleert. Hoeveel groepjes zijn er in totaal?

### Antwoord

- (1) 7 + 12 + 41 = 60 of 7 + 20 + 33 = 60. Controleren is optellen en vergelijken.
- (1) 2⁵ = 32 groepjes.

## G1.6-2 (I, vwo)

Iemand zegt: "NP betekent: niet in polynomiale tijd op te lossen." Beoordeel dat. Schrijf ook op wat niemand weet over P en NP, en leg uit waarom elk probleem in P ook in NP zit.

### Antwoord

- (1) Niet waar: bij een probleem in NP kun je een voorstel in polynomiale tijd controleren.
- (1) Of alle problemen in NP ook snel op te lossen zijn, weet niemand. Dat is de vraag P = NP.
- (1) Een probleem in P los je zelf snel op. Dan kun je een voorstel ook snel controleren, dus het zit in NP.

## G2.1-1 (T1, havo en vwo)

Een Turingmachine begint in q0 op het meest linkse teken. `_` is een leeg vakje.

| toestand | leest | schrijft | beweegt | nieuwe toestand |
| --- | --- | --- | --- | --- |
| q0 | 0 | 1 | rechts | q0 |
| q0 | 1 | 0 | rechts | q0 |
| q0 | _ | _ | rechts | stop |

Voer de machine uit op `01101`. Wat staat er aan het eind op de band? Hoeveel stappen duurt het?

### Antwoord

- (1) `10010`
- (1) 6 stappen: vijf tekens en één leeg vakje.

## G2.1-2 (T2, havo en vwo)

Een Turingmachine begint in q0 op het meest linkse teken. `_` is een leeg vakje.

| toestand | leest | schrijft | beweegt | nieuwe toestand |
| --- | --- | --- | --- | --- |
| q0 | a | a | rechts | q1 |
| q1 | b | b | rechts | q0 |
| q0 | _ | _ | rechts | stop |

Wat gebeurt er bij `abab`? En bij `abb`? Voor welke woorden komt deze machine in `stop`?

### Antwoord

- (1) Bij `abab` komt de machine in stop.
- (1) Bij `abb` loopt de machine vast: in q0 is er geen regel voor b.
- (1) Voor woorden die bestaan uit een aantal keer `ab` achter elkaar, ook nul keer.

## G2.1-3 (I, havo en vwo)

Een Turingmachine telt twee getallen op die als streepjes op de band staan. Iemand zegt: "Dan weet de machine wat optellen is." Beoordeel dat.

### Antwoord

- (1) Niet waar: de machine leest een teken, schrijft, schuift en kiest een toestand. Meer doet die niet.
- (1) Dat er een som uitkomt, is de bedoeling van wie de regels maakte. Met dezelfde regels weet de machine niet waar de streepjes voor staan.

## G2.1-4 (R, havo en vwo)

Een Turingmachine kijkt bij elke stap naar twee dingen om de goede regel te vinden. Welke twee?

### Antwoord

- (1) De toestand waarin de machine zit.
- (1) Het teken dat de kop leest.

## G2.2-1 (T1, havo en vwo)

Op de band staat een woord van de letters a en b. De kop begint op de eerste letter. Een machine moet na het woord één letter a erbij schrijven en dan stoppen. Schrijf de regeltabel, met per regel: toestand, leest, schrijft, beweegt en nieuwe toestand.

### Antwoord

- (1) q0 leest a: schrijft a, rechts, q0. Zo loopt de machine door.
- (1) q0 leest b: schrijft b, rechts, q0.
- (1) q0 leest een leeg vakje: schrijft a, rechts, stop.

## G2.2-2 (T1, havo en vwo)

Een machine moet in een woord van de letters a en b elke b vervangen door een a. Iemand schrijft deze regels en test met `bbb`. Dat gaat goed.

| toestand | leest | schrijft | beweegt | nieuwe toestand |
| --- | --- | --- | --- | --- |
| q0 | b | a | rechts | q0 |
| q0 | _ | _ | rechts | stop |

Bij welk woord van één letter gaat het mis? Welke regel ontbreekt?

### Antwoord

- (1) Bij `a`: er is geen regel voor q0 en a, dus de machine loopt vast.
- (1) q0 leest a: schrijft a, rechts, q0.

## G2.2-3 (R, havo en vwo)

Wanneer is een regeltabel van een Turingmachine compleet?

### Antwoord

- (1) Als elke toestand een regel heeft voor elk symbool dat daar kan voorkomen.

## G2.3-1 (T1, havo en vwo)

Is de vraag makkelijk, te traag of onmogelijk voor een computer?

1. Staat een naam in een lijst van 10 000 namen?
2. Stopt een willekeurig programma ooit?
3. Wat is de allerkortste rondreis langs 100 steden, door alles te proberen?

### Antwoord

- (1) Twee goed.
- (1) Alle drie goed: 1 makkelijk, 2 onmogelijk, 3 te traag.

## G2.3-2 (I, havo en vwo)

Een programma draait al een uur. De beheerder zegt: "Dan zit het in een oneindige lus." Beoordeel dat. Waarom helpt langer wachten niet om dat zeker te weten?

### Antwoord

- (1) Dat weet je niet: het programma kan een minuut later klaar zijn.
- (1) Hoelang je ook wacht, er kan altijd nog een laatste stap komen. Wachten bewijst alleen dat een programma stopt, nooit dat het niet stopt.

## G2.3-3 (I, vwo)

Stel dat er een functie `stopt(programma, invoer)` bestaat die altijd het goede antwoord geeft. Het programma `dwars(p)` vraagt `stopt(p, p)`. Bij `True` gaat het eeuwig door, bij `False` stopt het. Leg uit wat er gebeurt bij `dwars(dwars)` en wat dat bewijst.

### Antwoord

- (1) Zegt `stopt` dat `dwars(dwars)` stopt, dan gaat het juist eeuwig door.
- (1) Zegt `stopt` dat het niet stopt, dan stopt het juist.
- (1) Elk antwoord is fout, dus zo'n functie `stopt` kan niet bestaan.

## G2.3-4 (R, havo en vwo)

Wat betekent het dat een probleem onberekenbaar is?

- A. Er bestaat geen programma dat het voor elke invoer goed oplost.
- B. Een programma dat het oplost, duurt langer dan een dag.
- C. Niemand heeft er nog een programma voor geschreven.

### Antwoord

- (1) A

## G2.4-1 (T1, havo en vwo)

Een programma probeert alle kleuringen met 3 kleuren. Bij 12 knopen duurt dat 0,5 seconde. Elke knoop erbij maakt het 3 keer zo lang. Hoe lang duurt het bij 15 knopen? Tot hoeveel knopen ben je binnen een minuut klaar?

### Antwoord

- (1) 0,5 × 3 × 3 × 3 = 13,5 seconden.
- (1) 16 knopen: 40,5 seconden.
- (1) 17 knopen: 121,5 seconden. Dat is te lang, dus tot en met 16.

**Veelgemaakte fout.** Bij elke knoop 0,5 seconde optellen in plaats van met 3 vermenigvuldigen.

## G2.4-2 (T1, havo en vwo)

Een gulzige regel gaf op drie kaarten routes van 44, 60 en 66 km. De beste routes waren 40, 60 en 55 km. Hoeveel procent langer is de gulzige route op elke kaart?

### Antwoord

- (1) Twee goed.
- (1) Alle drie goed: 10, 0 en 20 procent.

## G2.5-1 (T2, havo en vwo)

Een reisbureau wil uit 56 uitstapjes de beste set kiezen voor een vast budget. Een computer kijkt 10⁹ sets per seconde na. Hoe lang duurt alles proberen? Wat raad je aan? Noem ook iets wat je niet zeker weet over je aanpak.

### Antwoord

- (1) 2⁵⁶ is ongeveer 7,2 × 10¹⁶ sets. Dat duurt ongeveer 7,2 × 10⁷ seconden, ruim 2 jaar.
- (1) Een heuristiek, bijvoorbeeld gulzig kiezen op de meeste punten per euro.
- (1) Je weet niet hoe ver de uitkomst van de beste set af zit.

## G2.5-2 (T1, havo en vwo)

Is het haalbaar, te traag of onmogelijk? Geef bij elk een reden.

1. 5000 kaartjes op stoelnummer zetten.
2. Van elk programma in een appwinkel zeggen of het ooit vastloopt in een oneindige lus.

### Antwoord

- (1) 1: haalbaar, want sorteren groeit polynomiaal.
- (1) 2: onmogelijk, want dit is het stopprobleem.

## G2.5-3 (I, havo en vwo)

Een klasgenoot schrijft in een advies: "De gulzige regel haalde op drie kaarten 95 procent van het beste. Dus de regel haalt altijd minstens 95 procent." Beoordeel dat en schrijf een betere zin.

### Antwoord

- (1) Drie metingen bewijzen niets over andere kaarten: op een vierde kaart kan de regel slechter uitvallen.
- (1) Bijvoorbeeld: "Op drie kaarten haalde de regel 95 procent. Hoe het op grotere kaarten gaat, weten we niet."

## G3.1-1 (T1, havo en vwo)

Een kluis heeft deze eis: "Als het alarm aan staat, dan is de deur op slot." Gebruik a voor "het alarm staat aan" en s voor "de deur is op slot". Schrijf de eis als formule. Voor welke waarden van a en s is de eis onwaar?

### Antwoord

- (1) a → s
- (1) Alleen als a waar is en s onwaar.

## G3.1-2 (T2, havo en vwo)

Een pretpark eist: "Je mag alleen in de achtbaan als je minstens 1,40 meter bent." Een programmeur schrijft deze functie.

```python
def mag_erin(lengte, met_ouder):
    return lengte >= 140 or met_ouder
```

Gebruik m voor "je mag erin" en g voor "je bent minstens 1,40 meter". Schrijf de eis als formule. Geef een invoer waarbij de functie de eis breekt. Schrijf er een test van met `assert`.

### Antwoord

- (1) m → g
- (1) Bijvoorbeeld lengte 120 met een ouder erbij: de functie geeft `True`, en dat mag niet.
- (1) `assert mag_erin(120, True) == False`

**Veelgemaakte fout.** g → m schrijven. Dat zegt dat iedereen van 1,40 meter erin mag, en dat staat er niet.

## G3.1-3 (T1, havo en vwo)

Vul de waarheidstabel in van p → (q ∧ r) voor deze drie rijen: p, q en r alle drie waar, p en q waar en r onwaar, p onwaar en q en r waar.

### Antwoord

- (1) Rij 1 is waar en rij 2 is onwaar.
- (1) Rij 3 is waar: als p onwaar is, wordt er niets beloofd.

## G3.1-4 (I, havo en vwo)

Een eis is "Als het regent, dan is het dak dicht." Een tester probeert drie dagen waarop het droog is, met het dak open. "De eis klopt drie keer, dus het systeem werkt." Beoordeel dat. Welk geval moet de tester proberen?

### Antwoord

- (1) Op een droge dag belooft de eis niets, dus die gevallen zijn altijd goed. Ze testen niets.
- (1) Een dag waarop het regent. Als het dak dan open is, is de eis gebroken.

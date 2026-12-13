# Lesplan G2.3: Het stopprobleem: wat geen computer kan

| | |
| --- | --- |
| **Code** | G2.3 |
| **Domein** | G Algoritmiek, berekenbaarheid en logica (keuzethema), subdomein G2 Berekenbaarheid |
| **Eindtermen** | G2 (berekeningen op verschillende abstractieniveaus karakteriseren; klassieke onberekenbare problemen herkennen: het stopprobleem als eerste onberekenbaar probleem) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | G2.2 Een Turingmachine programmeren |
| **Volgende les** | G2.4 Practicum: een moeilijk probleem aanpakken |
| **Voorkennis** | een machine die nooit stopt, in tegenstelling tot een machine die vastloopt (G2.1, G2.2 opdracht 4); een `while`-lus (D1.7), een functie met een parameter (D1.10, D1.11) en `True` en `False`; te traag door groei, het handelsreizigersprobleem (G1.1 tot en met G1.5); een bestand regel voor regel lezen met `with open(...)` en `for` (D1.18) voor vier regels code op slide 9 |

**De kern van de les.** Er bestaat geen programma `stopt(programma, invoer)` dat voor elk programma en elke invoer zegt of `programma(invoer)` ooit stopt. Het bewijs is de tegenspraak van Turing (1936) met het hulpprogramma `dwars`. De klas ontdekt de vraag eerst met het 3n+1-programma, waarvan niemand weet of het altijd stopt.

**Nieuwe woorden.** **Stopprobleem**. **Onberekenbaar**: er bestaat geen programma dat het voor alle invoer goed oplost (op de slides ook "onmogelijk"). **Tegenspraak**: twee dingen die niet allebei waar kunnen zijn. **Eeuwig doorgaan**: nooit stoppen, omdat er steeds een stap is; anders dan **vastlopen** (G2.1). **Dwars** is een hulpnaam, geen vakterm.

Niet in deze les: andere onberekenbare problemen (alleen genoemd), de stelling van Rice, "beslisbaar" als vakterm en een oplossing voor 3n+1 (dat is een open vraag).

## Leerdoelen

Aan het eind van de les kan de leerling:

1. **uitleggen** wat het stopprobleem is en waarom een uur wachten geen antwoord geeft (begrijpen). Je laat het zien in twee zinnen.
2. het bewijs dat `stopt` niet kan bestaan **navertellen**: wat `dwars` doet en waar de tegenspraak zit (begrijpen). Je laat het zien door op te schrijven wat `dwars(dwars)` doet als `stopt` True zegt.
3. een vraag **indelen** als makkelijk, te traag of onmogelijk (begrijpen). Je laat het zien bij drie voorbeelden.

De doelen komen op slide 6: de klas heeft de vraag dan zelf al gevoeld.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag: een machine die nooit stopt | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 5 | 3n+1 met de hand, daarna n = 27 | Rekent, voorspelt |
| 0:11 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:12 | Uitleg: de vraag precies | 7 tot 9 | `stopt`, controle 1 en 2, een programma is tekst | Zegt wat `stopt` geeft, wisbordje |
| 0:17 | Uitleg: dwars | 10 en 11 | Het programma `dwars`, controle 3 | Voorspelt per klik |
| 0:20 | Voordoen | 12 en 13 | Het bewijs, één klik per denkstap; controle 4 | Zegt wat er volgt |
| 0:25 | Uitleg: onberekenbaar | 14 en 15 | Naast makkelijk en te traag, controle 5 | Noemt het verschil met G1 |
| 0:28 | Begeleide inoefening | 16 | Drie vragen: M, T of O (controle 6) | Werkblad opdracht 2 |
| 0:32 | Zelfstandig werken | 17 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:44 | Afsluiting | 18 en 19 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 12: 4 minuten, en de klas zegt per klik wat er volgt.

> **Loopt de les uit?** Houd slide 9 op één zin en laat het tabelletje op slide 14 weg: noem alleen de laatste rij. Kort het zelfstandig werken in tot 8 minuten: iedereen maakt opdracht 3 en 4. Sla controle 1 tot en met 5 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Een machine uit G2.2, opdracht 4, op de band 101. Wat doet hij? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (hij stopt nooit). Na de laatste 1 zegt de derde regel steeds: "laat leeg, ga naar rechts, blijf in q0".
- A: denkt dat het einde van het getal het einde van de machine is. C: ziet de derde regel niet. D: verwart dit met plus één.

Vraag daarna: "Is dit vastlopen?" Nee: vastlopen is dat er geen regel is, en hier is er steeds een. Vraag ook: "Wat doet `while True: pass`?" (eindeloos herhalen). Dat heb je op slide 10 nodig.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Soms zie je niet van tevoren of een programma stopt, en wachten helpt niet | Bewijs, naam |
| 1 | 7 en 8 | De vraag precies: `stopt(programma, invoer)` zegt altijd True of False | Hoe `stopt` er van binnen uitziet |
| 2 | 9 | Een programma is tekst, dus het kan zichzelf als invoer krijgen | Turings universele machine (vwo, mondeling) |
| 3 | 10 en 12 | `dwars` doet het tegenovergestelde van wat `stopt` voorspelt; `dwars(dwars)` geeft een tegenspraak | Andere bewijzen |
| 4 | 14 | Onberekenbaar is iets anders dan te traag: er bestaat geen programma | Andere onberekenbare problemen |

**Slides 3 tot 5, 8 minuten.** Zeg niet hoe het programma heet of dat niemand het snapt.

1. Slide 3, 4 minuten: werkblad opdracht 1, in tweetallen. Doe n = 6 eerst samen: 6, 3, 10, 5, 16, 8, 4, 2, 1, acht stappen. Daarna kiest elk tweetal een eigen n tot en met 20. Vraag: "Wie heeft de meeste stappen?" (20, bij 18 en 19). Let op 3(n + 1) in plaats van 3n + 1.
2. Slide 4, 3 minuten: klik 0 is n = 6 (8 stappen), klik 1 is n = 7 (16). Laat dan voorspellen: kost 27 meer of minder dan 30 stappen? Klik 2: 111 stappen, met een piek bij 9232. Een leerling zegt wat hij ziet: het aantal stappen raad je niet van tevoren.
3. Slide 5, 1 minuut: "Stopt dit voor elk getal?" Goed: D, niemand weet het. Dit is een voorspelling, geen controle.

**Slide 7, 2 minuten.** Maak de vraag precies: `stopt(programma, invoer)` geeft voor elk programma en elke invoer altijd True of False. Stel meteen moment 1 op het wisbordje: "Is de vraag 'hoeveel stappen kost 3n+1 bij n = 6?' het stopprobleem, ja of nee?" (Nee: bij één getal reken je dat gewoon uit; het stopprobleem gaat over alle programma's en invoeren.)

**Slide 9, 2 minuten.** Zeg: "Een programma is een tekstbestand. Een ander programma kan het lezen, net als een Turingmachine regels als tekst op een band kan hebben." Laat de klas het toepassen op het wisbordje: "Kan een spellingscontrole zijn eigen broncode als tekst nakijken, ja of nee?" (Ja, want broncode is ook tekst.) Vwo, mondeling: Turing bouwde zo een machine die elke andere machine kan nadoen.

**Slide 14, 2 minuten.** Zet de drie rijen naast elkaar: makkelijk (in de tekst zoeken), te traag (de kortste route langs 40 steden: er bestaat een programma, maar het duurt te lang) en onmogelijk (het stopprobleem: er bestaat geen programma). Zeg erbij: "Het gaat om één programma voor alle programma's. Van veel kleine programma's kun je het wel zeggen."

**Verbinding:** op slide 14 staat het stopprobleem naast het handelsreizigersprobleem uit G1.3. Op slide 9 koppel je een programma als tekst aan de regels van de Turingmachine uit G2.1 en G2.2.

## Voordoen (hardop denken)

**Slide 12, 4 minuten.** Eén klik per denkstap. Vraag voor elke klik: "Wat volgt hieruit?" en laat een leerling antwoorden. Haakt iemand af, ga dan terug naar de twee bijschriften op slide 10.

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Stel dat `stopt` bestaat. Dan kan ik `dwars` schrijven en het zichzelf als invoer geven. Stopt dwars(dwars)? Er zijn twee antwoorden. Ik probeer ze allebei." |
| 1 | "Stel dat `stopt` ja zegt: dwars(dwars) stopt." |
| 2 | "Maar als `stopt` ja zegt, gaat dwars de lus in. Dwars(dwars) gaat eeuwig door." |
| 3 | "`stopt` zei dat hij stopt, en hij gaat eeuwig door. Een tegenspraak. Ja kan dus niet." |
| 4 | "Dan nee: dwars(dwars) gaat eeuwig door." |
| 5 | "Maar als `stopt` nee zegt, slaat dwars de lus over en stopt meteen." |
| 6 | "Weer een tegenspraak: `stopt` zei eeuwig door, en hij stopt." |
| 7 | "Geen van beide antwoorden klopt. Dwars volgt direct uit `stopt`; mijn enige aanname was dat `stopt` bestaat. Die aanname is fout." |

Zeg daarna: "Dit ligt niet aan een te domme programmeur. Het bewijs laat zien dat zo'n programma nooit kan bestaan."

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Is "hoeveel stappen kost 3n+1 bij n = 6?" het stopprobleem, ja of nee? | Nee | 1 | Zeg het verschil: één getal narekenen lukt; het stopprobleem vraagt voor elk programma en elke invoer of het ooit stopt |
| 2 | 8 | Waarom is "wacht een uur" geen `stopt`? | C (na een uur nee zeggen kan fout zijn) | 1 | Terug naar slide 4: na 50 stappen "nee" zeggen was bij 27 fout geweest |
| 3 | 11 | `stopt(p, p)` zegt True. Wat doet `dwars(p)`? | A (eeuwig door) | 2 | Terug naar slide 10, met een voorbeeld-p |
| 4 | 13 | `stopt` zegt nee voor `dwars(dwars)`. Wat doet dwars echt? | B (stopt meteen) | 2 | Terug naar slide 12, klik 4 tot en met 6 |
| 5 | 15 | Wat betekent onberekenbaar? | D (geen enkel programma kan het, ook later niet) | 3 | Terug naar slide 14: wat is het verschil met de tweede rij? |
| 6 | 16 | Drie vragen: M, T of O? | M, T, O | 3 | Terug naar slide 14 |

Wat een fout antwoord betekent:

- Moment 1, Ja: de leerling denkt dat het stopprobleem over één specifiek getal of over stappen tellen gaat.
- Moment 2, A: ziet het als een kwestie van tijd of geld. D: heeft de regel omgedraaid.
- Moment 3, B: leest `dwars` verkeerd (bij True komt de lus). C: verwart vastlopen met eeuwig doorgaan.
- Moment 4, A: gelooft `stopt` en niet het programma. D: denkt dat het van de machine afhangt.
- Moment 5, A: denkt dat een slimmere programmeur het later kan. B: verwart onberekenbaar met te traag.
- Moment 6, rij 2 met O: te traag is niet onmogelijk; alles proberen kan. Rij 3 met T: een uur wachten is geen antwoord.

**Slide 16, 4 minuten: werkblad opdracht 2.**

1. Rij 1 doe jij, hardop: "Staat er `while True`? Dan zoek ik in de tekst; ik hoef niets uit te voeren. Makkelijk."
2. Rij 2 doet de klas samen op het wisbordje; geef hulp als vraag ("Bestaat er een programma dat het kan uitrekenen, of niet?"), daarna klik je.
3. Rij 3 doet iedereen alleen, daarna klik je.

## Zelfstandig werken

**Slide 17, 12 minuten.** Begin pas als moment 5 en 6 goed gingen. Ging dat slecht, doe opdracht 4 dan klassikaal en laat iedereen alleen opdracht 3 maken.

De slide zegt het al: havo maakt opdracht 3, 4 en 5, vwo opdracht 3, 4 en 6. De eerste twee minuten werkt iedereen alleen. Wie klaar is, begint aan opdracht 7. Opdracht 7 is huiswerk (computer nodig, ongeveer 12 minuten); 7c en 7d zijn extra.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 1 | 3n+1 met de hand | samen | samen |
| 2 | Makkelijk, te traag of onmogelijk | samen | samen |
| 3 | Zes programma's: stopt het? | in de les | in de les |
| 4 | Het bewijs invullen | in de les | in de les |
| 5 | Een bugzoeker die alles vindt | a en b in de les, c huiswerk | huiswerk |
| 6 | `dwars` omdraaien; een `stopt` die "weet ik niet" zegt | niet | a tot en met c in de les, d huiswerk |
| 7 | 3n+1 in Python | huiswerk | huiswerk |

Wie bij moment 5 of 6 fout had, begint met jou aan opdracht 3 en gaat daarna zelf verder. Vraag tijdens het rondlopen "Hoe controleer je dat?" (opdracht 3) of "Welke aanname maak je hier?" (opdracht 4 en 6).

## Afsluiting (exit-ticket)

**Slide 18, 5 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur:

1. Waarom kun je het stopprobleem niet oplossen door een uur te wachten? (doel 1)
2. Wat doet `dwars(dwars)` als `stopt` True zegt, en waar zit dan de fout? (doel 2)
3. Noem iets wat onmogelijk is en iets wat alleen te traag is. (doel 3)

Na de les: vraag 1 goed … %. Vraag 2 goed, met tegenspraak … %. Vraag 3 goed … %. Heeft minder dan 80% vraag 2 goed, laat de klas dan aan het begin van de volgende les slide 12 stap voor stap navertellen.

**Slide 19, 1 minuut.** Vooruitblik: "Het stopprobleem is onmogelijk. In de praktijk zijn er ook problemen die te zwaar zijn om gewoon uit te rekenen. Wat doe je dan?" Dat is G2.4.

## Differentiatie havo/vwo

- **Havo:** de vraag stellen, 3n+1 als voorbeeld van "niet te voorspellen", het bewijs volgen en invullen (opdracht 4) en wat dat betekent voor een bugzoeker (opdracht 5).
- **Vwo:** daarnaast waarom `dwars` het tegenovergestelde moet doen en wat "weet ik niet" verandert (opdracht 6), en mondeling Turings machine die andere machines nadoet (slide 9).
- **Sneller klaar:** opdracht 7, 3n+1 in Python.
- **Meer steun nodig:** begin met opdracht 3; reken bij opdracht 4 slide 12 nog eens met de hand na.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Stopprobleem | stopprobleem | De vraag of een programma met een invoer ooit stopt | `stopt(dwars, dwars)` | Het aantal stappen van 3n+1 tellen |
| Onberekenbaar | onberekenbaar | Er bestaat geen programma dat het voor alle invoer goed oplost | Het stopprobleem | De kortste route langs 40 steden |
| Eeuwig doorgaan | eeuwig doorgaan | Nooit stoppen, omdat er steeds een stap is | `while True: pass` | Vastlopen (geen regel) |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Onberekenbaar is hetzelfde als te traag | Moment 5, B | Zet ze op slide 14 naast elkaar | Bij te traag bestaat er wel een programma | hypothese |
| Het kan nu niet, later wel | Moment 5, A | Zeg dat het niet aan de programmeur ligt | Het bewijs sluit uit dat het ooit kan | hypothese |
| Als je lang genoeg wacht, weet je het | Moment 2, A of D | Laat eerst voorspellen wat 27 kost (slide 4) | 27 kost 111 stappen; je weet nooit of de volgende stap de laatste is | hypothese |
| Vastlopen en eeuwig doorgaan zijn hetzelfde | Moment 3 of 4, C | Sluit slide 2 af met het verschil | Vastlopen: geen regel. Eeuwig door: steeds een regel | hypothese |
| Je kunt van geen enkel programma zeggen of het stopt | "Dan kan ik nooit iets weten" | Zeg op slide 14: het gaat om één programma voor alle programma's | Opdracht 3: bij kleine programma's lukt het wel | hypothese |
| De fout zit in `dwars` | "Dwars is een slecht programma" | Zeg bij klik 7 dat de enige aanname is dat `stopt` bestaat | Dwars volgt direct uit `stopt` | hypothese |
| 3n+1 bewijst het stopprobleem | "Het kan niet, want 3n+1 is niet te voorspellen" | Zeg op slide 5 dat 3n+1 een open vraag is | 3n+1 is de aanleiding; het bewijs is `dwars` | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Feiten: het stopprobleem en het bewijs komen van Alan Turing (artikel over berekenbare getallen, 1936). Het 3n+1-probleem heet ook het vermoeden van Collatz (1937). Niemand heeft bewezen dat het programma voor elk startgetal stopt; computers hebben het gecontroleerd tot ruim 10²⁰. Nakijken: jaartallen, de naam Collatz en de orde van grootte van de controle (bijvoorbeeld D. Barina, The Journal of Supercomputing, 2020) zijn niet opnieuw geraadpleegd. Ter controle: n = 27 kost 111 stappen met piek 9232; n = 97 kost 118 stappen.

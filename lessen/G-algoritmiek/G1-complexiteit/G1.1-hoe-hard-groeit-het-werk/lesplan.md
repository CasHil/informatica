# Lesplan G1.1: Hoe hard groeit het werk?

| | |
| --- | --- |
| **Code** | G1.1 |
| **Domein** | G Algoritmiek, berekenbaarheid en logica (keuzethema), subdomein G1 Complexiteit |
| **Eindtermen** | G1 (complexiteit van algoritmen: havo vergelijken, vwo het verschil tussen exponentiële en polynomiale complexiteit uitleggen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | geen in thema G (de kern eindigt bij B1.7, en voor vwo bij B1.10) |
| **Volgende les** | G1.2 Algoritmen vergelijken op groei |
| **Voorkennis** | stappen tellen, de verdubbelproef, lineair en kwadratisch (B1.7); het ergste geval (B1.2); binair zoeken (B1.3); machten van 2 en 2¹⁰ ≈ 1000 (wiskunde). Voor het huiswerk: `for`, een lijst met `append` (D1.8, D1.13, D1.14), `time.perf_counter()` (D1.21) |

**Havo en vwo.** Havo kent kwadratisch uit B1.7 maar nog geen exponentiële groei. Vwo zag exponentieel en de O-notatie al in B1.10; voor hen verdiept opdracht 4 en 5 het waarom. De O-notatie komt vandaag niet terug.

**Begrippen voor heel thema G.** Latere lessen gebruiken deze woorden zo:

- **Probleem en algoritme.** Een probleem is een vraag met een gewenst antwoord, een algoritme een manier om het op te lossen. Eén probleem kan snelle en trage algoritmen hebben.
- **n:** de omvang van de invoer (spelers, getallen, steden).
- **Complexiteit:** hoe het aantal stappen in het ergste geval groeit als n groter wordt.
- **Polynomiaal:** nᵏ voor een vaste k, of een som daarvan. Verdubbelen van n geeft een vaste factor (× 2ᵏ).
- **Exponentieel:** een vast getal tot de macht n, zoals 2ⁿ. Eén n erbij geeft een vaste factor.
- **Haalbaar:** klaar binnen een dag op een computer die 10⁹ stappen per seconde doet.

Niet in deze les: n log n en n! (G1.2, G1.3), problemen die zelf moeilijk zijn (G1.3), de formele O-definitie en geheugengebruik.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. uit een tabel met het aantal stappen bij n, 2n en n + 1 **afleiden** of het werk polynomiaal of exponentieel groeit (toepassen). Je laat het zien door de factoren uit te rekenen en de soort groei op te schrijven.
2. **uitleggen** wat complexiteit is en wat het verschil is tussen polynomiaal en exponentieel (begrijpen). Je laat het zien door in eigen woorden op te schrijven waar n staat en wat dat doet.
3. **bepalen** of een algoritme met een gegeven aantal stappen haalbaar is binnen een dag (toepassen). Je laat het zien door het aantal stappen om te rekenen naar een tijd.

De doelen komen pas op slide 8: de klas ziet eerst zelf dat het ene werk rustig groeit en het andere ontploft.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 en 3 | Wisbordvraag over kwadratisch, overzicht van het thema | Schrijft een letter op |
| 0:03 | Ontdekken | 4 tot 7 | Handdrukken en teams tellen, dan voorspellen | Telt in tweetallen, voorspelt |
| 0:13 | Leerdoelen | 8 | Noemt de drie doelen | Luistert |
| 0:14 | Uitleg: complexiteit | 9 tot 11 | Polynomiaal en exponentieel, wisbordvraag | Schrijft een letter op |
| 0:18 | Voordoen | 12 en 13 | Twee proefjes op vier algoritmen, wisbordvraag | Voorspelt, deelt mee |
| 0:25 | Uitleg: haalbaar | 14 en 15 | De tijdmuur, wisbordvraag | Voorspelt per klik, rekent |
| 0:31 | Begeleide inoefening | 16 | Werkblad opdracht 1 | Rekent factoren uit |
| 0:36 | Zelfstandig werken | 17 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:46 | Afsluiting | 18 en 19 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 12: 6 minuten, en de klas voorspelt bij elke klik.

> **Loopt de les uit?** Laat op slide 6 alleen n = 30 voorspellen en klik op slide 14 alleen n = 40, 50 en 60. Het zelfstandig werken wordt dan 7 minuten: alleen opdracht 2a. Sla controle 1 tot en met 5 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 2 minuten.** Een kwadratisch algoritme doet bij n = 100 ongeveer 10 000 stappen. Hoeveel bij n = 300? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: C (90 000). Drie keer zo breed en drie keer zo hoog is negen keer zoveel.
- A (30 000): de leerling denkt lineair.
- B (60 000): de leerling rekent 3 + 3 of zes keer.
- D (900 000): een nul te veel.

Vraag daarna mondeling: "Binair zoeken heeft bij 1000 getallen hoogstens 10 vergelijkingen. Hoeveel bij 2000?" Elf. Wie 20 zegt, denkt lineair; daar zet je vandaag exponentieel tegenover.

**Slide 3, 1 minuut.** Het overzicht van het thema. Zeg: "In dit thema leer je zien welk werk een computer niet meer aankan, ook niet de snelste."

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 4 tot 7 | Het ene werk groeit rustig, het andere ontploft | Namen |
| 1 | 9 en 10 | Complexiteit; polynomiaal (n onderaan) en exponentieel (n in de macht) | n log n, n!, O-notatie |
| 2 | 12 | Verdubbel n, of tel er één bij: welke factor blijft vast? | Een bewijs |
| 3 | 14 | Haalbaar is binnen een dag; bij 2ⁿ is n = 50 al te veel | Logaritmen (vwo, opdracht 4e) |

**Slides 4 tot 7, 10 minuten.** Zeg tot slide 7 niets over kwadratisch of exponentieel.

1. Slide 4, in tweetallen: "Neem drie spelers: Sam, Noor en Daan. Tel de handdrukken. Schrijf alle teams op, ook het lege team en het team met iedereen." Daarna vier spelers. Goed: 3 en 8, dan 6 en 16.
2. Slide 5: elke klik is één speler erbij. Laat voor elke klik voorspellen. Vraag: "Waarom verdubbelt het aantal teams?" Elk oud team kan de nieuwe speler wel of niet bevatten.
3. Slide 6: voorspel n = 10 en n = 30. Teams bij n = 30: ruim een miljard. Dat verrast bijna iedereen.
4. Slide 7: "Het ene werk groeit rustig, het andere ontploft." Meer niet.

Helpende vragen: "Wat gebeurt er met het getal als er één speler bij komt?" en "Hoe weet je dat je geen team mist?"

**Slides 9 en 10, 3 minuten.** Zeg: "Een algoritme dat alle paren langsloopt, doet n(n − 1)/2 stappen. Een algoritme dat alle teams langsloopt, doet 2ⁿ stappen." Benadruk dat het om het algoritme gaat, niet om het probleem. Stel op slide 9 meteen moment 1 op het wisbordje: "Op mijn laptop duurt dit programma 3 seconden. Is dat de complexiteit, ja of nee?" (Nee: complexiteit gaat over hoe het aantal stappen groeit met n, niet over seconden op één computer.)

**Slide 14, 5 minuten.** De computer doet een miljard stappen per seconde; de gele lijn is één dag. Vraag bij elke klik: "Welke balk haalt de lijn?" Verbind het met slide 6: n = 30 teams, één per seconde, duurt 34 jaar.

## Voordoen (hardop denken)

**Slide 12, 6 minuten.** Vier algoritmen A tot en met D, je weet alleen het aantal stappen bij n = 10. De klas voorspelt eerst, dan klik je.

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Ik wil weten hoe het werk groeit. Proefje 1: n twee keer zo groot." |
| 1 | "Ik deel elk nieuw getal door het oude. A: 2 en 2. B: 4 en 4. C: 8 en 8. D: 1024, en dan 1 048 576. Bij D blijft de factor niet gelijk." |
| 2 | "Proefje 2: n maar één erbij. A: 1,1. B: 1,21. C: 1,331. D: precies 2. Eén erbij en het werk verdubbelt." |
| 3 | "A, B en C: verdubbelen geeft een vaste factor. Polynomiaal. D: elke n erbij verdubbelt het werk. Exponentieel." |

Zeg erbij: "Vier getallen bewijzen niets. Ze laten een patroon zien; de formule bewijst het." Vwo doet dat in opdracht 4.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | "Op mijn laptop duurt dit programma 3 seconden." Is dat de complexiteit, ja of nee? | Nee | 2 | Vraag: "Verandert dat getal op een snellere laptop? En de groei met n?" |
| 2 | 11 | Welke teller is exponentieel? | B (2ⁿ) | 2 | Terug naar slide 10; vraag per optie "waar staat n?" |
| 3 | 13 | 800, 1600, 3200 stappen bij n = 10, 11, 12 | C (exponentieel) | 1 | Slide 12, klik 2; reken door tot n = 20 |
| 4 | 15 | 2ⁿ duurt bij n = 40 achttien minuten. Tot welke n binnen een dag? | A (n = 46) | 3 | Verdubbel 18, 36, 72 … samen op het bord |
| 5 | 16 | Opdracht 1b: welke groei, en welke factor van n = 10 naar 11? | exponentieel, × 2 | 1 | Doe 1b samen; zelfstandig werken wordt korter |

Wat een fout antwoord betekent:

- Moment 1, Ja: de leerling verwart rekentijd op één computer met hoe het aantal stappen groeit met n.
- Moment 2, A of C: de leerling ziet een macht, maar kijkt niet waar n staat. D: een grote factor maakt het niet exponentieel.
- Moment 3, A: de leerling ziet "twee keer zoveel" en denkt aan n verdubbelen. Vraag: "Wat is hier verdubbeld, n of de stappen?"
- Moment 4, B (120): de leerling telt 18 minuten op per n. C (41): stopt na één verdubbeling. D (50): rekent niet.
- Moment 5, polynomiaal: de leerling ziet niet dat de factor bij verdubbelen zelf groeit. × 1,1: de leerling kijkt naar het verschil.

**Slide 16, 5 minuten: werkblad opdracht 1.**

1. Doe het voorbeeld in het kader voor: "Ik deel 140 door 70 en 280 door 140: allebei 2. Eén erbij: 77 gedeeld door 70 is 1,1. Dus polynomiaal."
2. Doe de eerste factor van opdracht 1a samen op het wisbordje. Geef hulp als vraag: "Welke twee getallen deel je door elkaar voor n = 10 naar 20?" Daarna de rest van 1a in tweetallen.
3. Opdracht 1b alleen. Daarna moment 5 op het wisbordje, en pas dan klik je.

## Zelfstandig werken

**Slide 17, 10 minuten.** Begin pas als moment 4 en 5 goed gingen. Een rekenmachine mag.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 2a | Haalbaar binnen een dag? | in de les | in de les |
| 2b tot en met 2d | 1000 · n tegen 2ⁿ | huiswerk | huiswerk |
| 3a en 3b | Teams in de klas, een snellere computer | in de les | niet |
| 3c en 3d | Hoeveel helpt een snellere computer? | klaar of huiswerk | niet |
| 4a tot en met 4c | Waarom de factor vast is | niet | in de les |
| 4d en 4e | 2²ⁿ en de grens n = 46 | niet | klaar of huiswerk |
| 5 | Exponentieel met grondtal 1,01 | extra | huiswerk |
| 6 | Python: teams tellen en de tijd meten | huiswerk | huiswerk |

Opdracht 6 heeft een computer nodig, ongeveer 15 minuten. Wie bij moment 4 of 5 twijfelde, maakt eerst opdracht 2a met jou. Vraag tijdens het rondlopen "Hoe controleer je dat?" of "Wat is je volgende stap?".

## Afsluiting (exit-ticket)

**Slide 18, 3 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur:

1. n = 5, 6, 7 geeft 32, 64, 128 stappen. Welke groei, en hoeveel stappen bij n = 10? (doel 1; exponentieel, 1024)
2. Wat is exponentieel, in je eigen woorden? Noem één verschil met polynomiaal. (doel 2)
3. n² of 2ⁿ stappen, n = 100 000. Haalbaar in een dag? (doel 3; n² wel, 10 seconden; 2ⁿ niet)

Na de les: vraag 1 goed … %, vraag 2 goed … %, "heel snel" of "heel groot" … %, vraag 3 goed … %. Heeft minder dan 80% vraag 2 goed, geef dan in G1.2 extra tijd aan "n staat in de macht".

**Slide 19, 1 minuut.** Vooruitblik: twee algoritmen voor dezelfde taak. Wat betekent de groei voor je keuze?

## Differentiatie havo/vwo

- **Havo:** tabellen met n, 2n en n + 1 lezen en rekenen met een dag (opdracht 2 en 3). Geen formules, geen logaritme.
- **Vwo:** het waarom met formules (opdracht 4), de grens n = 46 met log₂ (4e) en een exponentiële groei die pas laat ontploft (opdracht 5).
- **Sneller klaar:** havo 3c, vwo 4d, of opdracht 6.
- **Meer steun nodig:** schrijf bij opdracht 1a de drie deelsommen op het bord (1200 : 300, 4800 : 1200, 363 : 300).

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Hoe het werk groeit met n | complexiteit | Hoe het aantal stappen in het ergste geval groeit met n | Alle teams langslopen: 2ⁿ | Seconden op mijn computer |
| n onderaan | polynomiaal | nᵏ voor een vaste k, of een som daarvan | n², n³ | 2ⁿ |
| n in de macht | exponentieel | Een vast getal tot de macht n | 2ⁿ | 1000n |
| Klaar binnen een dag | haalbaar | Binnen een dag klaar bij 10⁹ stappen per seconde | n² bij n = 1 000 000 | 2ⁿ bij n = 50 |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een grote factor maakt het exponentieel (1000n) | Moment 2, D | Vraag bij elke optie "waar staat n?" | Verdubbel n: 1000n wordt maar twee keer zoveel | hypothese |
| Exponentieel is gewoon heel snel groeien | "Het groeit heel hard" op het exit-ticket | Noem het woord altijd met "n in de macht" | Vraag waar n staat; proefje 2 | hypothese |
| Elke n erbij telt een vast aantal op | Moment 4, B | Laat eerst voorspellen op slide 6 | De verdubbelrij op het bord | Wagenaar en Sagaria (1975), Perception & Psychophysics 18 |
| Een snellere computer lost het op | Bij slide 14 | Laat de tijdmuur zien voor de snellere computer ter sprake komt | 1000 keer sneller is maar 10 erbij (opdracht 3c) | hypothese |
| Een klein getal in de tabel is een snel algoritme | Opdracht 2c | Vraag bij elke tabel "en bij grotere n?" | Verdubbel door tot de getallen elkaar inhalen | hypothese |
| Een traag algoritme betekent een moeilijk probleem | "Teams tellen is een moeilijk probleem" | Zeg steeds "dit algoritme" | G1.3 gaat over problemen zonder snelle aanpak | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket, rekenmachines.
- [`teams.py`](teams.py) voor opdracht 6, klaargezet in de digitale leeromgeving. Het draait in een paar seconden in elke Python 3-omgeving, zonder foutmelding. Bij n = 25 of hoger loopt het geheugen vol.
- 10⁹ stappen per seconde is een rekenafspraak; een gewone computer doet er ongeveer 10⁸ tot 10⁹. De leeftijd van het heelal (13,8 miljard jaar) komt van Planck Collaboration, Planck 2018 results VI, A&A 641, A6 (2020), arXiv:1807.06209, geraadpleegd 8 december 2026.

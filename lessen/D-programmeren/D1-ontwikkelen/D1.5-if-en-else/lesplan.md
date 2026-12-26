# Lesplan D1.5: Keuzes maken met if en else

Jij bent het poortje van een achtbaan: wie mag erin vanaf 140 centimeter? Bij 150 en 120 is iedereen het eens, bij precies 140 niet. Een programma stelt net zo'n vraag en kiest dan een van twee wegen. De leerlingen voorspellen welke regels Python uitvoert en welke niet, en schrijven zelf een programma dat met `if` en `else` een keuze maakt.

| | |
| --- | --- |
| **Code** | D1.5 |
| **Domein** | D Programmeren, subdomein D1 Ontwikkelen |
| **Eindtermen** | D1 (programmacomponenten ontwikkelen in een imperatieve taal: keuzes met een voorwaarde) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Fable 5.2; nagekeken: Claude Fable 5.2 |
| **Vorige les** | D1.4 Rekenen in Python |
| **Volgende les** | D1.6 Meer keuzes met elif, and, or en not |
| **Voorkennis** | een programma voert regels van boven naar beneden uit (D1.1); variabelen als vakjes, `=` stopt een waarde in een vakje (D1.2); `input()` geeft tekst, omzetten met `int()` en `float()`, `print()` met een komma (D1.3); een expressie wordt eerst één waarde, de rest met `%` (D1.4) |

## Leerdoelen

Aan het eind van de les kan de leerling:

1. de uitkomst (`True` of `False`) van een vergelijking met `==`, `!=`, `<`, `>`, `<=` of `>=` **bepalen**, en zeggen dat `=` bewaart en `==` vergelijkt (toepassen). Je laat het zien door bij vier vergelijkingen True of False te schrijven.
2. bij een programma met `if` en `else` en een gegeven invoer **voorspellen** welke regels draaien en wat er op het scherm komt (toepassen). Je laat het zien door de uitvoer op te schrijven.
3. zelf een programma **schrijven** dat met `if` en `else` kiest tussen twee mogelijkheden (toepassen). Je laat het zien door voor een nieuwe situatie een programma te typen dat werkt.

De doelen komen pas op slide 6, na het poortje van de achtbaan: de klas kiest eerst zelf op een vraag met ja of nee als antwoord.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over `%` | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 5 | Noemt lengtes, dan het stroomdiagram | Is het poortje: ja of nee |
| 0:10 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:11 | Uitleg: vergelijken | 7 | Vier vergelijkingen, eerst voorspellen | Schrijft True of False |
| 0:14 | Uitleg: `=` en `==` | 8 en 9 | Bewaren tegenover vergelijken, wisbordvraag | Schrijft op |
| 0:16 | Voordoen | 10 | Denkt hardop bij `if` met een blok | Voorspelt links of rechts |
| 0:20 | Controle van begrip | 11 | Wisbordvraag over inspringen | Schrijft op |
| 0:22 | Voordoen | 12 | Denkt hardop bij `else` | Zegt mee vanaf klik 2 |
| 0:26 | Controle van begrip | 13 | Wisbordvraag | Schrijft op |
| 0:28 | Begeleide inoefening | 14 | Doet 1a voor, laat dan los | Werkblad opdracht 1 |
| 0:34 | Zelfstandig werken | 15 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:45 | Afsluiting | 16 en 17 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar loopt van slide 7 tot 10: 9 minuten, met een wisbordvraag bij elke rij en op slide 9.

> **Loopt de les uit?** Klik op slide 4 snel door de tweede bezoeker (120). Havo maakt opdracht 2 en 4 dan thuis. Sla slide 11 en 13 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Je typt 7 in een programma dat `getal % 2` print. Wat komt er op het scherm? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (`1`). 2 past 3 keer in 7, er blijft 1 over.
- A (`3.5`): gewoon gedeeld. C (`3`): de hele keren. D (`0`): 7 is volgens de leerling deelbaar door 2.

Vraag daarna mondeling: "En als je 8 typt?" (0). "Aan de rest zie je dus of een getal even is." Dat heb je bij opdracht 1 nodig. Tweede vraag, uit S.1: "Bij de puzzel met de wolf, de geit en de kool zei je van elke toestand of die mocht. Welke twee antwoorden kon je geven?" (ja of nee). Zeg: "Een vraag met ja of nee: daar draait vandaag alles om."

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Het antwoord op een ja-neevraag bepaalt de weg | Python, `if`, True en False |
| 1 | 7 | Een vergelijking heeft als uitkomst `True` of `False` | `bool` als type, tekst vergelijken met `<` |
| 2 | 8 en 9 | `=` bewaart, `==` vergelijkt | `:=`, kommagetallen vergelijken |
| 3 | 10 en 11 | `if` met een blok: de inspringing bepaalt wat erbij hoort | `else`, een `if` in een `if` |
| 4 | 12 en 13 | `else`: bij `False` draait het andere blok | `elif`, `and`, `or`, `not` (D1.6) |

Het woord "voorwaarde" valt op slide 5, "blok" op slide 10. Zeg de hele les "blok" en "inspringen", niet "stuk code" of "tab".

**Slides 3 tot 5, 7 minuten.** Zeg tot slide 5 niets over `if`, voorwaarde, True of False.

1. Slide 3, zonder computer: "Jij bent het poortje van de achtbaan. Je mag erin vanaf 140 cm." Noem na elkaar 150, 120, 165, 139 en 140. Na elke lengte schrijft iedereen ja of nee.
2. Bij 140 verschillen de bordjes. Laat een leerling met ja en een met nee uitleggen waarom. De klas concludeert: "vanaf 140" betekent 140 of langer.
3. Vraag: "Wat had je nodig om te beslissen?" (de lengte en een vraag met ja of nee).
4. Slide 4: hetzelfde poortje als stroomdiagram, met drie bezoekers (150, 120 en 140). Laat voor de derde klik van elke bezoeker wijzen: links of rechts?
5. Vraag: "Wat is er anders dan bij alle programma's tot nu toe?" (één van de twee wegen wordt overgeslagen). Dan pas slide 5.

Helpende vragen: "Waarom mag 139 niet?" en "Welke lengte is het lastigst voor het poortje?"

**Slide 7, 3 minuten.** Laat bij elke rij eerst True of False opschrijven (moment 1).

**Slides 8 en 9, 2 minuten.** Zeg: "Eén teken bewaart, twee tekens vragen." Daarna moment 2.

**Verbinding:** wijs op slide 10 en 12 bij elke regel code de plek in het diagram van slide 4 aan: dezelfde keuze als diagram en als code.

## Voordoen (hardop denken)

**Slide 10, 4 minuten.** Het poortje in Python, nog zonder `else`. Wijs eerst drie dingen aan: het woord `if`, de dubbele punt en de vier spaties voor regel 3 en 4. Stel bij elke invoer dezelfde drie vragen:

1. "Wat is de vraag?"
2. "True of False?"
3. "Welke regels draaien, welke niet?"

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Ik typ 150. Regel 1 maakt er een getal van en stopt het in lengte." |
| 2 | "Wat is de vraag? Is 150 groter dan of gelijk aan 140?" |
| 3 | "True. Dan draait het blok: regel 3 en 4, want die springen in." |
| 4 | "Regel 5 springt niet in. Die hoort niet bij de if en draait altijd." |
| 5 | "Opnieuw, nu typ ik 120." |
| 6 | "Wat is de vraag? Is 120 groter dan of gelijk aan 140?" |
| 7 | "False. Python slaat het hele blok over en gaat verder bij regel 5." |

Laat voor klik 3 en 7 voorspellen: links of rechts in het diagram? Vraag na klik 7: "Hoe weet Python waar het blok ophoudt?" (aan de inspringing). Sluit af met moment 3 op het wisbordje: "Is `print("Stap maar in!")` de voorwaarde, ja of nee?" (nee: de voorwaarde is `lengte >= 140` achter `if`; de `print` hoort bij het blok eronder).

**Slide 12, 4 minuten.** Hetzelfde poortje met `else`. Wijs aan: `else` staat recht onder `if`, heeft geen voorwaarde en wel een dubbele punt. Vanaf klik 2 zegt de klas de drie vragen mee.

| Klik | Wat je zegt |
| --- | --- |
| 1 en 2 | "Ik typ 120. Is 120 groter dan of gelijk aan 140?" |
| 3 | "False. Het blok onder if sla ik over, het blok onder else draait." |
| 4 | "Regel 6 springt niet in en draait altijd. De twee wegen komen weer samen." |
| 5 en 6 | "Nu typ ik 140, de grens van het begin. Is 140 groter dan of gelijk aan 140?" |
| 7 | "Er staat 'of gelijk aan', dus True. Het blok onder if draait, else sla ik over." |
| 8 | "En weer regel 6. Er draait altijd precies één van de twee blokken." |

Laat voor klik 7 True of False op het wisbordje schrijven. Wie False schrijft, leest `>=` als `>`.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | `150 >= 140`, `120 >= 140`, `140 > 140`, `7 != 5` | True, False, False, True | 1 | `140 >= 140` en `140 > 140` onder elkaar op het bord |
| 2 | 9 | In `leeftijd` zit 15. Wat is `leeftijd == 16`? | D (`False`) | 1 | Op het bord: wat is `punten == 10`, en wat zit er daarna in `punten`? |
| 3 | 10 | Is `print("Stap maar in!")` de voorwaarde, ja of nee? | Nee | 2 | Wijs op slide 10 aan: `lengte >= 140` is de voorwaarde, de ingesprongen regels zijn het blok |
| 4 | 11 | Je typt 120, regel 4 springt niet in | B (twee regels) | 2 | Terug naar slide 10, klik 5 tot 7 |
| 5 | 13 | Je typt 50, de voorwaarde is `punten > 50` | B (verloren en klaar) | 1 en 2 | Teken het diagram van slide 12 voor dit programma |
| 6 | 14 | Opdracht 1c bij invoer 10 | `Level omhoog!` en `Je hebt 0 punten` | 2 | 1c samen op het bord |

Wat een fout antwoord betekent:

- Moment 1, rij 3 True: `>` gelezen als `>=`. Rij 4 False: `!=` gelezen als "is gelijk aan".
- Moment 2, B (`16`): `==` gelezen als `=`. A (`15`): de leerling denkt dat een vergelijking de waarde teruggeeft. C (`True`): niet in het vakje gekeken.
- Moment 3, ja: de leerling verwart de voorwaarde achter `if` met het blok dat eronder draait.
- Moment 4, A: de leerling leest wat het programma bedoelt, niet wat er staat. C: de `if` slaat volgens hem niets over. D: bij False stopt het programma.
- Moment 5, A: `>` gelezen als `>=`. C: beide blokken draaien. D: regel 6 hoort volgens hem bij de `else`.
- Moment 6, `Je hebt 10 punten`: `>=` gelezen als `>`, of regel 4 overgeslagen. Alleen `Level omhoog!`: regel 5 hoort volgens hem bij de `if`.

**Slide 14, 6 minuten: werkblad opdracht 1.**

1. Rij a (invoer 8) vul je in op het bord; de klas zegt voor. Reken de voorwaarde in twee stappen uit: "8 % 2 is 0. Dan staat er 0 == 0. Dat is True."
2. Rij b (invoer 7) in tweetallen: de een zegt welke regels draaien, de ander schrijft. Vraag bij wie twijfelt: "Wat is `7 % 2`?"
3. 1c alleen. Daarna de uitvoer bij invoer 10 op het wisbordje (moment 6).

## Zelfstandig werken

**Slide 15, 11 minuten.** Begin pas als moment 5 en 6 goed gingen. Anders doe je 1c klassikaal en maakt iedereen alleen opdracht 3.

De slide geeft de route: havo maakt opdracht 2, 3 en 4, vwo 3, 4 en 5. Wie moment 5 of 6 lastig vond, begint met 3. Opdracht 2 is op papier, opdracht 3 op de computer. De eerste twee minuten werkt iedereen alleen. Wie klaar is, maakt opdracht 7. Huiswerk: havo maakt 4 af en doet 6 (ongeveer 20 minuten), vwo doet 5d, 5e en 6 (ongeveer 15 minuten). Wie thuis geen Python heeft, schrijft opdracht 6 op papier en vult de tabel met de hand in.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 2 | vastzetting | Acht vergelijkingen: True of False | in de les | overslaan |
| 3 | synthese | Het poortje van de achtbaan, testen, de regel aanpassen | in de les | in de les |
| 4 | verdieping | Drie fouten in een programma met een wachtwoord | beginnen, thuis afmaken | in de les |
| 5 | verdieping | Grenswaarden kiezen; wat er misgaat zonder `int()` | extra | 5a tot 5c in de les, de rest thuis |
| 6 | synthese | Korting vanaf 50 euro | huiswerk | huiswerk |
| 7 | synthese | Het grootste van twee getallen | extra | extra |

Loop eerst langs wie bij de wisbordjes twijfelde; wie moment 5 of 6 fout had, begint met jou aan opdracht 3. Laat een foutmelding eerst zelf lezen, zoals in D1.1: welke regel, welk woord? Vraag over de aanpak: "Hoe controleer je dat?" of "Wat is je volgende stap?" Veel gezien:

- de dubbele punt vergeten (`SyntaxError: expected ':'`);
- `=` waar `==` moet (Python vraagt zelf of je `==` bedoelde);
- `else` laten inspringen, of het blok eronder juist niet;
- `int()` vergeten bij de invoer (een TypeError bij de vergelijking).

## Afsluiting (exit-ticket)

**Slide 16, 4 minuten.** Vier vragen op een briefje met naam, inleveren bij de deur. Het programma op de slide print `groot` als `getal > 12`, anders `klein`, en daarna altijd `klaar`.

1. True of False: `7 != 7` en `5 <= 5`? (doel 1, False en True)
2. Je typt 12. Wat print het programma? (doel 2, `klein` en `klaar`)
3. Schrijf zelf: onder 0 graden "Het vriest", anders "Geen vorst". (doel 3, bijvoorbeeld `if temperatuur < 0:` met `print("Het vriest")` en `else:` met `print("Geen vorst")`, met inspringing)
4. Wat snap je nog niet helemaal?

Na de les: vraag 1 goed … %, `7 != 7` True … %. Vraag 2 goed … %, `groot` … %. Vraag 3 werkt … %, dubbele punt of inspringing vergeten … %. Heeft minder dan 80% vraag 2 goed, teken dan het diagram van slide 12 bij de ophaalvraag van D1.6.

**Slide 17, 1 minuut.** Vooruitblik: met `if` en `else` kiest je programma uit twee wegen. Een bioscoop heeft drie soorten kaartjes. Hoe doe je dat?

## Differentiatie havo/vwo

- **Havo:** vergelijkingen uitrekenen (opdracht 2) hoort bij de basis. Bij opdracht 3 staat het programma klaar op drie plekken na.
- **Vwo:** slaat opdracht 2 over en redeneert in opdracht 5 over testen: welke drie waarden heb je minstens nodig bij een grens (net eronder, erop, net erboven)? En waarom is `"18" == 18` gevaarlijker dan een programma dat stopt?
- **Sneller klaar:** opdracht 7, het grootste van twee getallen.
- **Meer steun nodig:** teken bij opdracht 3 eerst het diagram van slide 4 na, en schrijf erbij welke regel bij welk blok hoort.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Vergelijking | vergelijking | Een expressie met als uitkomst `True` of `False` | `lengte >= 140` | `lengte = 140`, dat bewaart |
| Voorwaarde | voorwaarde | De vraag achter `if` | `lengte >= 140` achter `if` | Het blok eronder |
| Blok | blok | De ingesprongen regels onder `if` of `else` | Regel 3 en 4 op slide 10 | Regel 5, die niet inspringt |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| `=` en `==` zijn hetzelfde | B bij moment 2; typt `if x = 5:` | Zeg op slide 8: één teken bewaart, twee vragen | Slide 8 | [Kohn (2017)](https://doi.org/10.3929/ethz-a-010871088), §6.1.2 P; [Alzahrani en Vahid (2021)](https://peer.asee.org/36814.pdf), tabel 6, '= vs ==' |
| `>` telt de grens mee | Rij 3 bij moment 1; A bij moment 5 | Het poortje met 140 vóór de uitleg | 140 mag alleen erin als er `>=` staat | [Eckert en Kautz (2026)](https://arxiv.org/abs/2605.26966), §6.2 (5)(b)(i)(A), over `<` en `<=` |
| Wat bij de `if` hoort, zie je aan de betekenis | A bij moment 4 | Wijs op slide 10 de inspringing aan vóór de eerste klik | Slide 11: Python kijkt alleen naar de inspringing | [Eckert en Kautz (2026)](https://arxiv.org/abs/2605.26966), §6.1 (2)(a) |
| Bij False stopt het programma | D bij moment 4 | Laat op slide 10 links of rechts voorspellen | Slide 10, klik 7: Python gaat verder bij regel 5 | [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 26; [Eckert en Kautz (2026)](https://arxiv.org/abs/2605.26966), §6.1 (3)(b)(ii) |
| Na het if-blok draait ook het else-blok | C bij moment 5 | Zeg op slide 12: "er draait altijd precies één" | Slide 12 | [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 27; [Eckert en Kautz (2026)](https://arxiv.org/abs/2605.26966), §6.1 (3)(c)(i) |
| `else` heeft een voorwaarde nodig | Schrijft `else lengte < 140:` | Wijs op slide 12 `else` zonder voorwaarde aan | `else` betekent "in alle andere gevallen" | [Kohn (2017)](https://doi.org/10.3929/ethz-a-010871088), §6.1.1 G |
| Invoer kun je meteen met een getal vergelijken | Een TypeError bij `if input("...") >= 18:` | Laat bij de invoer altijd eerst `int()` typen | `input()` geeft tekst (D1.3) | [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 160 |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Computers met Python 3.11 of nieuwer voor opdracht 3, 6 en 7.
- De foutmeldingen zijn die van Python 3.11 en nieuwer. Python 3.9 en ouder zegt bij een vergeten dubbele punt en bij `=` in een voorwaarde alleen `SyntaxError: invalid syntax`, en bij de inspringing `IndentationError: expected an indented block` zonder het regelnummer van de `else`. De TypeError van opdracht 5b is in alle versies gelijk.
- Unplugged, als alternatief: [Kiezen met kaarten](https://www.informaticaunplugged.nl/de-werkvormen/kiezen-met-kaarten/) van Informatica Unplugged (TU Delft en Radboud Universiteit, CC BY-SA 4.0, ongeveer 15 minuten). Een kaartspel met steeds ingewikkelder keuzeregels; dient doel 2. Haal de bestanden van hun site.

# Lesplan D1.5: Keuzes maken met if en else

| | |
| --- | --- |
| **Code** | D1.5 |
| **Domein** | D Programmeren, subdomein D1 Ontwikkelen |
| **Eindtermen** | D1 (programmacomponenten ontwikkelen in een imperatieve taal: keuzes met een voorwaarde) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Fable 5.2; nagekeken: Claude Fable 5.2 |
| **Vorige les** | D1.4 Rekenen en expressies |
| **Volgende les** | D1.6 Meer keuzes: elif, and, or, not |
| **Voorkennis** | een programma voert regels van boven naar beneden uit (D1.1); variabelen als vakjes, `=` stopt een waarde in een vakje (D1.2); `input()` geeft tekst, omzetten met `int()` en `float()`, `print()` met een komma (D1.3); een expressie wordt eerst één waarde, de rest met `%` (D1.4) |

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. de uitkomst (`True` of `False`) van een vergelijking met `==`, `!=`, `<`, `>`, `<=` of `>=` **bepalen**, en zeggen of `=` bewaart en `==` vergelijkt (toepassen). Je laat het zien door bij vier vergelijkingen True of False te schrijven;
2. bij een programma met `if` en `else` en een gegeven invoer **voorspellen** welke regels worden uitgevoerd en wat er op het scherm komt, door op de inspringing te letten (toepassen). Je laat het zien door de uitvoer bij een gegeven invoer op te schrijven;
3. zelf een programma **schrijven** dat met `if` en `else` kiest tussen twee mogelijkheden (toepassen). Je laat het zien door voor een nieuwe situatie een programma te typen dat werkt.

Waarom dit ertoe doet: bijna elk programma kiest. Klopt het wachtwoord? Is er nog saldo? Heb je het level gehaald? Zonder keuzes doet een programma voor iedereen hetzelfde. Dit is ook de eerste keer dat een programma niet alle regels uitvoert, en dat idee komt terug in elke les hierna.

De doelen komen op slide 6, na het poortje van de achtbaan. Dat is een bewuste keuze: de leerlingen hebben dan zelf al gekozen op een vraag met het antwoord ja of nee, daarna krijgt die vraag een naam. De slide toont per doel het werkwoord en het criterium. Elk doel wordt na de uitleg gecontroleerd op hetzelfde niveau: doel 1 bij moment 1 en 2, doel 2 bij moment 3, 4 en 5, doel 3 in het exit-ticket (vraag 3) en bij opdracht 3.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Vraag over `%`, wisbordjes | Schrijft een letter, steekt het bordje op |
| 0:03 | Ontdekken | 3, 4, 5 | Noemt lengtes, daarna het stroomdiagram | Is het poortje: schrijft ja of nee, voorspelt de weg |
| 0:10 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:11 | Uitleg stap 1 | 7 | Vier vergelijkingen, eerst voorspellen | Schrijft per rij True of False |
| 0:14 | Uitleg stap 2 | 8, 9 | `=` tegenover `==`, wisbordvraag | Schrijft, steekt op |
| 0:16 | Uitleg stap 3 en voordoen | 10 | Denkt hardop bij `if` met een blok | Voorspelt links of rechts, noemt de overgeslagen regels |
| 0:20 | Controle van begrip | 11 | Wisbordvraag over inspringing | Schrijft, steekt op |
| 0:22 | Uitleg stap 4 en voordoen | 12 | Denkt hardop bij `else` | Zegt mee vanaf klik 2 |
| 0:26 | Controle van begrip | 13 | Wisbordvraag | Schrijft, steekt op |
| 0:28 | Begeleide inoefening | 14 | 1a op het bord, daarna loslaten | Werkblad opdracht 1 |
| 0:34 | Zelfstandig werken | 15 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route, deels op de computer |
| 0:45 | Afsluiting | 16, 17 | Exit-ticket, vooruitblik | Vult briefje in |

De tijden tellen op tot 50 minuten: 3 + 7 + 1 + 3 + 2 + 4 + 2 + 4 + 2 + 6 + 11 + 5.

Het langste stuk uitleg achter elkaar loopt van slide 7 tot en met 10 (0:11 tot 0:20): 9 minuten, met een wisbordvraag bij elke rij en op slide 9, en een voorspelling bij elke klik.

Loopt de les uit: laat op slide 4 de tweede bezoeker (120) vervallen door snel door te klikken, en kort het zelfstandig werken in. Havo slaat dan opdracht 2 over en maakt die thuis; opdracht 4 wordt voor havo helemaal huiswerk. Slide 11 en 13 (inspringing en `else`) sla ik niet over, en het exit-ticket ook nooit.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit D1.4. Je typt 7. Wat print dit programma?

```python
getal = int(input("Getal? "))
rest = getal % 2
print(rest)
```

Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (`1`). 2 past 3 keer in 7, er blijft 1 over.
- Wie A (`3.5`) kiest, deelt gewoon: dat is `7 / 2`.
- Wie C (`3`) kiest, geeft de hele keren: dat is `7 // 2`.
- Wie D (`0`) kiest, denkt dat 7 precies deelbaar is door 2.
- Vervolgvraag, mondeling: "En als je 8 typt?" Dan is de rest 0. "Aan de rest zie je dus of een getal even is." Dat heb ik nodig bij opdracht 1.

Brug naar vandaag: "Dit programma voert bij elke invoer dezelfde drie regels uit. Vandaag verandert dat."

De opener is een traceervraag over code. Wie hier fout zit, is nog niet klaar om te voorspellen welke regels draaien.

Tweede vraag, mondeling, uit S.1 (een eerdere unit): "Bij de puzzel met de wolf, de geit en de kool zei je van elke toestand of die was toegestaan. Welke twee antwoorden kon je geven?" Ja of nee. Ik wacht minstens drie seconden en kies een leerling met een naamstokje; een tweede leerling herhaalt het in eigen woorden. Brug: "Een vraag met ja of nee als antwoord: daar draait vandaag alles om." Noemt iemand een ander antwoord ("misschien", "bijna"), dan weet ik dat de klas nog moet wennen aan een vraag die precies twee antwoorden heeft.

Daarna het poortje van de achtbaan (slide 3): dat haalt voorkennis van buiten school op. Iedereen heeft weleens bij een attractie voor een meetlat gestaan.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Het antwoord op een ja-neevraag bepaalt welke weg je neemt (zelf ontdekt) | Geen Python, geen `if`, geen True of False |
| 1 | 7 | Een vergelijking is een expressie met als uitkomst `True` of `False` | Het type `bool` alleen als naam; geen vergelijkingen van tekst met `<` |
| 2 | 8, 9 | `=` bewaart, `==` vergelijkt | Geen `:=`, geen kommagetallen vergelijken met `==` |
| 3 | 10, 11 | `if` met een ingesprongen blok: het blok draait alleen bij `True`, de inspringing bepaalt wat erbij hoort | Geen `else`, geen if in een if |
| 4 | 12, 13 | `else`: het andere blok draait bij `False`, er draait er altijd precies één | Geen `elif`, geen `and`, `or`, `not` (D1.6) |

**Verbinding:** op slide 10 en 12 wijs ik bij elke regel van de code de plek in het diagram van slide 4 aan: dezelfde keuze in twee weergaven, diagram en code.

De woorden: op slide 5 valt "voorwaarde" (de vraag achter `if`), op slide 10 "blok" (de regels die inspringen). Ik zeg de hele les "blok" en "inspringen", niet afwisselend "stuk code" of "tab".

**Ontdekken (slide 3 tot en met 5, 7 minuten).**

1. Slide 3, zonder computer. "Jij bent het poortje van de achtbaan. Op het bord staat: vanaf 140 cm." Ik noem na elkaar 150, 120, 165, 139 en 140. Na elke lengte schrijft iedereen ja of nee en steekt het bordje op mijn teken omhoog.
2. Bij 140 verschillen de bordjes. Ik laat een leerling met ja en een leerling met nee uitleggen waarom. Conclusie van de klas: "vanaf 140" betekent 140 of langer, dus 140 mag. De regel moet precies zijn.
3. Ik vraag: "Wat had je nodig om te beslissen?" Ik luister naar: de lengte, en een vraag waarop het antwoord ja of nee is.
4. Slide 4. Hetzelfde poortje als stroomdiagram. Drie bezoekers (150, 120 en 140), elk drie klikken: de bezoeker komt aan, de vraag wordt gesteld, de bezoeker neemt een weg. Voor de derde klik wijst de klas: links of rechts?
5. Nog op slide 4 vraag ik: "Wat is er anders dan bij alle programma's tot nu toe?" Een leerling zegt het in eigen woorden: niet alles gebeurt, één van de twee wegen wordt overgeslagen. Daarna pas slide 5: "Eén vraag, twee wegen." Bij slide 4 zeg ik vooraf waar de klas op let: welke weg de bezoeker neemt en wat er bij 140 gebeurt. Een leerling verklaart waarom 140 naar links gaat.

Ik zeg tot slide 5 niets over `if`, voorwaarde, True of False. Vragen die helpen: "Waarom mag 139 niet?", "Welke lengte is het lastigst voor het poortje?"

## Voordoen (hardop denken)

**Slide 10, 4 minuten.** Het poortje in Python, nog zonder `else`. Ik loop de code regel voor regel na en noem de waarden hardop. Haakt een leerling af (hij voorspelt bij een klik links in plaats van rechts), dan loop ik hetzelfde programma nog eens na met een leerling die de regels aanwijst. Ik wijs eerst drie dingen aan: het woord `if`, de dubbele punt aan het eind van regel 2, en de vier spaties voor regel 3 en 4. Daarna typ ik 150. Ik stel mezelf bij elke invoer dezelfde drie vragen, zodat de leerlingen het patroon horen:

1. "Wat is de vraag?"
2. "True of False?"
3. "Welke regels draaien, welke niet?"

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Ik typ 150. Regel 1 maakt er een getal van en stopt het in het vakje lengte." |
| 2 | "Regel 2 begint met if. Wat is de vraag? Is lengte groter dan of gelijk aan 140. Ik kijk in het vakje: is 150 groter dan of gelijk aan 140?" |
| 3 | "True of False? True. Dan draait het blok dat inspringt: regel 3 en regel 4. Ze horen allebei bij de if, want ze staan allebei vier spaties naar rechts." |
| 4 | "Regel 5 springt niet in. Die hoort niet meer bij de if en draait altijd." |
| 5 | "Opnieuw, nu typ ik 120." |
| 6 | "Wat is de vraag? Is 120 groter dan of gelijk aan 140?" |
| 7 | "True of False? False. Welke regels draaien? Python slaat het hele blok over, regel 3 en 4, en gaat verder bij de eerste regel die niet inspringt: regel 5. Op het scherm staat alleen 'Volgende bezoeker.'" |

Voor klik 3 en voor klik 7 voorspelt de klas eerst: links of rechts in het diagram? Na klik 7 vraag ik: "Hoe weet Python waar het blok ophoudt?" Aan de inspringing. Er is geen haakje en geen woord "einde".

**Slide 12, 4 minuten.** Hetzelfde poortje met `else`. Ik wijs aan: `else` staat recht onder `if`, heeft geen eigen voorwaarde en wel een dubbele punt. Vanaf klik 2 zegt de klas de drie vragen mee.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Ik typ 120." |
| 2 | "Wat is de vraag? Is 120 groter dan of gelijk aan 140?" |
| 3 | "True of False? False. Het blok onder if sla ik over. Maar nu staat er een else: anders. Het blok onder else draait. De bezoeker krijgt nu ook iets te horen." |
| 4 | "Regel 6 springt niet in en draait altijd. De twee wegen komen daar weer samen." |
| 5 | "Nu typ ik 140. Het grensgeval van het begin van de les." |
| 6 | "Wat is de vraag? Is 140 groter dan of gelijk aan 140?" |
| 7 | "True of False? Er staat groter dan of gelijk aan, en 140 is gelijk aan 140. Dus True. Het blok onder if draait, het blok onder else sla ik over." |
| 8 | "En weer regel 6. Er draait altijd precies één van de twee blokken. Nooit allebei, nooit geen van beide." |

Voor klik 7 schrijft iedereen True of False op het wisbordje. Wie False schrijft, leest `>=` als `>`.

## Begeleide inoefening en controle van begrip

Vijf momenten waarop iedereen antwoordt, plus de voorkennisvraag. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Voorspel `150 >= 140`, `120 >= 140`, `140 > 140` en `7 != 5` | True, False, False, True | 1 | `140 >= 140` en `140 > 140` onder elkaar op het bord |
| 2 | 9 | In `leeftijd` zit 15. Wat is `leeftijd == 16`? | D (`False`) | 1 | Op het bord: in `punten` zit 10. Wat is `punten == 10`, en wat zit er daarna in `punten`? |
| 3 | 11 | Je typt 120, regel 4 springt niet in. Wat komt er op het scherm? | B (twee regels) | 2 | Terug naar slide 10, klik 5 tot en met 7; samen aanwijzen welke regels inspringen |
| 4 | 13 | Je typt 50, de voorwaarde is `punten > 50`. Wat print het programma? | B (verloren en klaar) | 1, 2 | Het diagram van slide 12 op het bord tekenen voor dit programma |
| 5 | 14 | De uitvoer van opdracht 1c bij invoer 10 | `Level omhoog!` en `Je hebt 0 punten` | 2 | 1c samen op het bord, regel voor regel |

**Begeleide inoefening (slide 14, 6 minuten), werkblad opdracht 1.** Het programma even of oneven. Per invoer vult de leerling in: de uitkomst van `getal % 2`, of de voorwaarde True of False is, welke regels draaien en wat er op het scherm komt.

- 1a (invoer 8): ik vul de rij op het bord in, de klas zegt voor (ik doe, jullie helpen). Ik reken de voorwaarde in twee stappen uit: "8 % 2 is 0. Dan staat er 0 == 0. Dat is True."
- 1b (invoer 7): in tweetallen (wij doen). Ik stel de tweetallen samen; de een zegt hardop welke regels draaien, de ander schrijft.
- 1c (een ander programma, invoer 10 en 9): alleen (jij doet).
- Na 1c op het wisbordje: de uitvoer bij invoer 10.

Wat de foute antwoorden betekenen:

- Moment 1, rij 3 True: de leerling leest `>` als `>=`. Dit is de grens van het poortje: gelijk telt alleen mee als er een `=` achter staat.
- Moment 1, rij 4 False: de leerling leest `!=` als "is gelijk aan". Het uitroepteken betekent "niet".
- Moment 2, antwoord B (`16`): `==` gelezen als `=`. Terug naar slide 8: twee tekens is een vraag.
- Moment 2, antwoord A (`15`): de leerling denkt dat een vergelijking de waarde van het vakje teruggeeft.
- Moment 2, antwoord C (`True`): de leerling weet dat er True of False uitkomt, maar kijkt niet in het vakje.
- Moment 3, antwoord A: de leerling leest wat het programma bedoelt, niet wat er staat. De inspringing beslist.
- Moment 3, antwoord C: de leerling denkt dat de `if` niets overslaat. Antwoord D: denkt dat het programma stopt bij False.
- Moment 4, antwoord A: `>` gelezen als `>=`. Antwoord C: denkt dat beide blokken draaien. Antwoord D: denkt dat regel 6 bij de `else` hoort.
- Moment 5, `Je hebt 10 punten` (zonder of met "Level omhoog!"): `>=` gelezen als `>`, of regel 4 overgeslagen. Alleen `Level omhoog!`: de leerling denkt dat regel 5 bij de `if` hoort.

## Zelfstandig werken

**Slide 15, 11 minuten.** Begin pas als moment 4 en 5 goed gingen. Anders doe ik eerst opdracht 1c klassikaal en kort ik de tijd voor zelfstandig werken in: iedereen doet dan alleen opdracht 3.

De instructie telt mee in de elf minuten en staat ook op de slide:

- Wat: havo opdracht 2, 3 en 4; vwo opdracht 3, 4 en 5. Vond je moment 4 of 5 lastig, begin dan met 3.
- Hoe: alleen. Opdracht 2 is op papier, opdracht 3 op de computer. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: elf minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat in de tabel huiswerk heet, doe je thuis.
- Klaar: opdracht 7.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 2 | vastzetting | Acht vergelijkingen: True of False (papier) | in de les | overslaan |
| 3 | synthese | Programma: het poortje van de achtbaan, testen met drie lengtes, daarna de regel aanpassen | in de les | in de les |
| 4 | verdieping | Drie fouten opsporen in een programma met een wachtwoord | in de les beginnen, thuis afmaken | in de les |
| 5 | verdieping | Grenswaarden kiezen om te testen; wat er misgaat zonder `int()` | extra | 5a en 5b in de les, 5c huiswerk |
| 6 | synthese | Programma: korting bij een bestelling vanaf 50 euro | huiswerk | huiswerk |
| 7 | synthese | Programma: het grootste van twee getallen | extra | extra |

Haalbaarheid: opdracht 2 kost drie minuten, opdracht 3 zes minuten (drie regels aanvullen, typen, drie keer testen, één teken aanpassen). Havo begint daarna aan opdracht 4. Vwo doet opdracht 3 in vijf minuten, opdracht 4 in drie minuten en begint aan 5a en 5b.

Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Wie bij moment 4 of 5 onder de balk zat, werkt de eerste minuten met mij aan opdracht 3 en gaat daarna zelfstandig verder. Over de aanpak vraag ik: "Hoe controleer je dat?" of "Wat is je volgende stap?" Ik geef opmerkingen, geen cijfer. Wat ik veel zie:

- de dubbele punt vergeten: Python meldt `SyntaxError: expected ':'`;
- `=` typen waar `==` moet: Python meldt een SyntaxError en vraagt zelf of je `==` bedoelde;
- `else` laten inspringen, of het blok eronder juist niet;
- `int()` vergeten bij de invoer: het programma stopt bij de vergelijking met een TypeError.

Ik laat leerlingen de foutmelding eerst zelf lezen, zoals in D1.1: welke regel, welk woord?

**Huiswerk.** Havo: opdracht 4 afmaken en opdracht 6, samen ongeveer 20 minuten. Vwo: opdracht 5c en opdracht 6, samen ongeveer 15 minuten. Opdracht 6 is op de computer; wie thuis geen Python heeft, schrijft het programma op papier en vult de tabel van 6b met de hand in.

## Afsluiting (exit-ticket)

**Slide 16, 4 minuten.** Vier vragen op een briefje, naam erop, inleveren bij de deur. Het programma staat op de slide:

```python
getal = int(input("Getal? "))
if getal > 12:
    print("groot")
else:
    print("klein")
print("klaar")
```

1. True of False: `7 != 7` en `5 <= 5`? (doel 1, bepalen; antwoord: False en True)
2. Je typt 12. Wat print het programma? (doel 2, voorspellen; antwoord: `klein` en `klaar`, want `12 > 12` is False)
3. Schrijf zelf: onder 0 graden "Het vriest", anders "Geen vorst". (doel 3, schrijven; antwoord: zie de [antwoorden](antwoorden.md))
4. Wat snap je nog niet helemaal?

Na de les noteer ik per antwoord het percentage. Vraag 1: False en True goed … %, `7 != 7` True … %, anders … %. Vraag 2: `klein` en `klaar` goed … %, `groot` en `klaar` … %, anders … %. Vraag 3: werkt … %, dubbele punt of inspringing vergeten … %, `=` in plaats van `<` … %. D1.6 opent met een programma met `if` en `else` waarvan de klas de uitvoer voorspelt (de ophaalvraag over `12 > 12`). Heeft minder dan 80% vraag 2 goed, dan doe ik het diagram van slide 12 bij die ophaalvraag nog een keer op het bord.

Slide 17 is de vooruitblik, in de laatste minuut: met `if` en `else` kiest je programma uit twee wegen. Een bioscoop heeft drie soorten kaartjes. Hoe doe je dat?

## Differentiatie havo/vwo

- **Havo:** vergelijkingen uitrekenen (opdracht 2, vastzetting) hoort bij de basis. Bij het programmeren staat het programma al klaar op drie regels na (opdracht 3, synthese). Fouten opsporen (opdracht 4, verdieping) begint in de les en gaat thuis verder.
- **Vwo:** slaat opdracht 2 over en redeneert in opdracht 5 (verdieping) over testen: welke drie invoerwaarden heb je minstens nodig om een voorwaarde met een grens te controleren (net eronder, erop, net erboven)? Vwo legt ook uit waarom `"18" == 18` zonder foutmelding False geeft en waarom dat gevaarlijker is dan een programma dat stopt.
- **Sneller klaar (beide):** opdracht 7 (synthese), het grootste van twee getallen, met de vraag wat er gebeurt als ze gelijk zijn.
- **Meer steun nodig:** bij opdracht 3 eerst het diagram van slide 4 natekenen en erbij schrijven welke regel bij welk blok hoort.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Vergelijking | vergelijking | Een expressie met als uitkomst `True` of `False` | `lengte >= 140` | `lengte = 140`, dat bewaart |
| Voorwaarde | voorwaarde | De vraag achter `if` | `lengte >= 140` achter `if` | Het blok eronder |
| Blok | blok | De ingesprongen regels die bij `if` of `else` horen | Regel 3 en 4 op slide 10 | Regel 5, die niet inspringt |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| `=` en `==` zijn hetzelfde | Antwoord B bij moment 2; typt `if x = 5:` | Slide 8 hardop: één teken bewaart, twee tekens vragen | Slide 8: één teken bewaart, twee tekens vragen | Hypothese |
| `>` telt de grens mee | Rij 3 fout bij moment 1; antwoord A bij moment 4 | Het poortje met 140 vóór de uitleg (slide 3) | Het poortje: 140 mag alleen binnen als er `>=` staat | Hypothese |
| Wat bij de `if` hoort, zie je aan de betekenis | Antwoord A bij moment 3 | Op slide 10 de inspringing aanwijzen vóór de eerste klik | Slide 11: Python kijkt alleen naar de inspringing | Hypothese |
| Bij False stopt het programma | Antwoord D bij moment 3 | Slide 10: eerst laten voorspellen links of rechts | Slide 10, klik 7: Python gaat verder bij de eerste regel die niet inspringt | Hypothese |
| Na het if-blok draait ook het else-blok | Antwoord C bij moment 4 | Slide 12 hardop: "er draait altijd precies één" | Slide 12: de andere weg vervaagt, er draait er altijd één | Hypothese |
| `else` heeft ook een voorwaarde nodig | Schrijft `else lengte < 140:` | Slide 12: `else` zonder voorwaarde aanwijzen | `else` betekent "in alle andere gevallen", daar hoeft niets achter | Hypothese |
| Een vergelijking verandert het vakje | Denkt dat `leeftijd == 16` de leeftijd op 16 zet | Slide 9: "na de vergelijking verandert er niets" | Moment 2, vervolgvraag: wat zit er daarna in het vakje? | Hypothese |
| `True` is tekst | Schrijft `"True"` met aanhalingstekens, of `true` | Slide 7 met hoofdletter en zonder aanhalingstekens laten zien | True en False zijn eigen waarden, met een hoofdletter en zonder aanhalingstekens | Hypothese |
| Invoer kun je meteen met een getal vergelijken | `if input("...") >= 18:` geeft een TypeError | Bij de invoer altijd eerst `int()` laten typen (slide 10) | D1.3: `input()` geeft tekst, eerst `int()` | Hypothese |

## Materiaal

- Unplugged-alternatief: [Kiezen met kaarten](https://www.informaticaunplugged.nl/de-werkvormen/kiezen-met-kaarten/) van Informatica Unplugged (TU Delft en Radboud Universiteit, CC BY-SA 4.0, ongeveer 15 minuten). Gebruik: kaartspel waarin steeds ingewikkelder keuzeregels bepalen wie scoort, dient doel 2. Haal de PowerPoint en het werkblad van de site; ze staan bewust niet in deze map.
- Deck: `slides.md` in deze map (`npm run les -- D1.5` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Computers met Python 3.11 of nieuwer (bijvoorbeeld Thonny) voor opdracht 3, 6 en 7.
- De foutmeldingen in deze les en in de antwoorden zijn die van Python 3.11 en nieuwer: `SyntaxError: expected ':'` bij een vergeten dubbele punt, `SyntaxError: invalid syntax. Maybe you meant '==' or ':=' instead of '='?` bij `=` in een voorwaarde, en `IndentationError: expected an indented block after 'else' statement on line 4`. Python 3.9 en ouder meldt in de eerste twee gevallen alleen `SyntaxError: invalid syntax`, zonder hint, en bij de inspringing `IndentationError: expected an indented block` zonder regelnummer van de `else`. De TypeError van opdracht 5b is in alle versies gelijk.
- Slide 4, 7, 10 en 12 hangen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld.

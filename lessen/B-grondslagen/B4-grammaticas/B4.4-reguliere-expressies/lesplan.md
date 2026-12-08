# Lesplan B4.4: Reguliere expressies

| | |
| --- | --- |
| **Code** | B4.4 |
| **Domein** | B Grondslagen, subdomein B4 Grammatica's |
| **Eindtermen** | B4 (grammatica's gebruiken om talen te beschrijven: een reguliere expressie als beschrijving van een taal), B3 (eindige automaten: elk patroon is een automaat) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | B4.3 Syntaxdiagrammen en BNF |
| **Volgende les** | B4.5 Grammatica en automaat: twee kanten van één taal (alleen vwo); voor havo is dit de laatste les van B3 en B4 |
| **Voorkennis** | een eindige automaat lezen en een woord erdoor laten lopen: toestand, overgang, begintoestand, eindtoestand, accepteren en afwijzen (B3.1 tot en met B3.3); toestanden die q0, q1, ... heten en de afspraak dat een ontbrekende pijl afgewezen betekent (B3.4); een taal als verzameling woorden die een grammatica beschrijft (B4.1 tot en met B4.3); `*` voor nul of meer keer en `+` voor één of meer keer in BNF, en `\|` voor "of" (B4.3); `import` van een bibliotheek (D1.21) en `None` als "er kwam niets terug" (D1.11); een functie met `return` die een bewering True of False teruggeeft (D1.10, D1.11); tekst als rij tekens (D1.15) |

**Aansluiting op B3 en op B4.1 tot en met B4.3.** De leerling kan een getekende automaat lezen. Sinds B3.4 heten de toestanden q0, q1, ... en mag een pijl ontbreken: de automaat zit dan vast en het woord is afgewezen. Alle automaten in deze les gebruiken die afspraak. Uit B4.1 kent de leerling "een taal" als een verzameling woorden die je met regels beschrijft.

Drie tekens zijn niet nieuw. In B4.3 lazen de leerlingen de regel voor een geheel getal in Python, `decinteger ::= nonzerodigit digit* | "0"+`: daar is `*` nul of meer keer, `+` één of meer keer en `|` "of". In een reguliere expressie betekenen ze hetzelfde. Ik haal ze op slide 7 en 9 op in plaats van ze opnieuw uit te leggen; nieuw zijn alleen `?`, de haakjes en de rechte haken. Eén verschil zeg ik erbij: in BNF staat een letterlijk teken tussen aanhalingstekens (`"0"+`), in een patroon niet (`0+`). Opdracht 4e sluit de cirkel: het getal van Python als patroon.

B4.3 belooft dat wie op het exit-ticket de BNF van een lus niet kon schrijven, bij de start van deze les een korte uitleg krijgt. Dat staat hieronder bij Voorkennis activeren. De koppeling tussen patroon en grammatica komt in B4.5 (alleen vwo); hier noem ik die in één zin op slide 5.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een reguliere expressie met letterlijke tekens, `|`, `*`, `+`, `?`, haakjes en tekenklassen zoals `[0-9]` **lezen** en van een woord **zeggen** of het bij het patroon past (toepassen). Je laat het zien door per woord ja of nee te kiezen en de uitkomst van `past` te voorspellen;
2. een reguliere expressie **schrijven** voor een eenvoudig patroon (bijvoorbeeld een postcode van vier cijfers en twee hoofdletters) en die met `re.fullmatch` in Python **testen** (toepassen). Je laat het zien door het patroon op te schrijven en met `past` te testen;
3. een eenvoudige reguliere expressie in een automaat **omzetten**, en bij een eenvoudige automaat de bijbehorende expressie **kiezen** (toepassen). Je laat het zien door de automaat te tekenen en het patroon bij een automaat aan te wijzen.

Waarom dit ertoe doet: een formulier dat een postcode afkeurt, een zoekopdracht met een jokerteken, een spamfilter: allemaal controleren ze een tekst met zo'n patroon. En een patroon is niets anders dan een automaat in een korte schrijfwijze, zodat je weet wat een patroon wel en niet kan.

De doelen komen op slide 6, na het raadspel. Dat is een bewuste keuze: de leerlingen bedenken eerst zelf hoe je een heel rijtje woorden kort beschrijft. Daarna krijgt het een naam. De slide toont per doel het werkwoord en het criterium.

Vaste woorden in deze les: **reguliere expressie** (zeg ook "patroon"; "regex" noem ik één keer), **past bij** (het hele woord voldoet), **herhalen** voor `*` en `+`, **groep** voor wat tussen haakjes staat, **tekenklasse** voor `[...]`. Ik zeg "past bij" en niet "matcht".

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag bij een getekende automaat, wisbordjes | Schrijft een letter, steekt het bordje op |
| 0:03 | Ontdekken | 3, 4, 5 | Verbergt een patroon en typt de woorden van de klas in | Noemt woorden, ziet wat past, schrijft de regel op |
| 0:11 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:12 | Uitleg stap 1, controle 1 | 7, 8 | `?`, `*`, `+` en haakjes: hoe vaak; wisbordvraag | Voorspelt per rij, schrijft, steekt op |
| 0:17 | Uitleg stap 2, controle 2 | 9, 10 | `\|` en `[ ]`: keuze; wisbordvraag | Schrijft, steekt op |
| 0:21 | Uitleg stap 3, controle 3 | 11, 12 | `re.fullmatch` in een functie; wisbordvraag | Voorspelt de uitkomst, schrijft, steekt op |
| 0:26 | Uitleg stap 4, controle 4 | 13, 14, 15 | Elk patroon is een automaat; wisbordvraag | Tekent a? op het wisbordje, kiest het patroon |
| 0:31 | Begeleide inoefening, controle 5 | 16 | Ik doe het eerste deel, wij doen de postcode | Schrijft het patroon op het wisbordje |
| 0:36 | Zelfstandig werken | 17 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 18, 19 | Exit-ticket, vooruitblik | Vult briefje in |

Het langste stuk uitleg achter elkaar is slide 7: 4 minuten, waarin de klas per rij voorspelt. Daarna volgt telkens een controlemoment.

Tijden: 3 + 8 + 1 + 5 + 4 + 5 + 5 + 5 + 10 + 4 = 50 minuten.

Loopt de les uit: sla de tweede ronde van het raadspel over (slide 4, "Volgend patroon"; de rij met `(ha)+` op slide 7 leg ik dan uit met ha, haha tegenover haa), sla slide 14 over (controle 4 kan met slide 13 alleen) en kort het zelfstandig werken in tot opdracht 3; opdracht 2 wordt dan ook voor havo huiswerk. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit B3.3 en B3.4: een automaat met drie toestanden staat getekend (het is de automaat van het patroon `a+b+`, maar dat zeg ik nog niet). Welk woord accepteert hij? Iedereen schrijft een letter op het wisbordje en steekt het bordje op mijn teken tegelijk omhoog.

- Goed antwoord: B (aab). q0 naar q1 met a, q1 blijft met a, dan b naar q2.
- Wie A (ba) of D (b) kiest, begint met een b: q0 heeft geen pijl voor b, de automaat zit vast, het woord is afgewezen.
- Wie C (abab) kiest, ziet niet dat q2 geen pijl voor a heeft.
- Vervolg: "Onthoud deze automaat. We komen er aan het eind van de les op terug." Die is straks de vraag bij moment 4. Dit is een traceervraag: de klas loopt het woord door de automaat.
- Tweede ophaalvraag, mondeling, uit D1.11 (een eerdere unit): "Wat geeft een functie zonder return terug?" Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Goed: `None`, het niets. Ik heb dit nodig op slide 12, waar `fullmatch` `None` geeft als het woord niet past.
- Belofte uit B4.3: lieten de briefjes van die les zien dat een deel van de klas de BNF van een lus niet kon schrijven, dan schrijf ik vóór de ophaalvraag het goede antwoord op het bord (`<lijst> ::= <cijfer> | <cijfer> "," <lijst>`, of korter `<cijfer> ("," <cijfer>)*`) en loop het in één minuut na. Die minuut haal ik uit ronde 2 van het raadspel.

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Een korte regel beschrijft een heel rijtje woorden (zelf ontdekt) | Nog geen tekens, geen Python |
| 1 | 7 | Het teken achter een letter of groep zegt hoe vaak. Nieuw: `?` en de groep tussen haakjes; `*` en `+` zijn bekend uit B4.3 | Geen `{3}`, geen punt als jokerteken |
| 2 | 9 | Kiezen: `[ ]` is "één teken uit een rij" (nieuw); `\|` is "of" (bekend uit B4.1 en B4.3) | Geen `^`, geen `$`, geen `\d`, geen ontsnappen met `\` |
| 3 | 11 | `re.fullmatch(patroon, tekst)` kijkt of de hele tekst past | Geen `search`, `findall`, `match`, geen groepen opvragen |
| 4 | 13, 14 | Elke letter is een pijl, `+` of `*` een lus, `?` een extra eindtoestand | Geen omzetting van complexe patronen, geen formele constructie |

**Ontdekken (slide 3 tot en met 5, 8 minuten).**

1. Slide 3 (1 minuut): ik leg de regels van het spel uit. Ik verberg een regel. Jullie noemen een woord, ik typ het in, en het komt links (past) of rechts (past niet). Wie de regel weet, zegt hem niet hardop.
2. Slide 4 (6 minuten): ronde 1 met het verborgen patroon `ba+!?`. Ik typ wat de klas noemt. Na ongeveer drie minuten schrijft iedereen op een wisbordje de regel in eigen woorden ("een b, dan een of meer a's, dan eventueel een uitroepteken"). Ik toon het patroon pas daarna. Ronde 2 met `(ha)+` gaat sneller: ha, haha, hahaha passen; haa en hah niet.
3. Slide 5 (1 minuut): "Eén korte regel voor een heel rijtje woorden." Ik noem de naam: reguliere expressie. Ik zeg dat dit net als een grammatica een taal beschrijft, met andere middelen.

**Demo's.** Slide 7: de klas voorspelt per rij bij welke woorden het past, let op wat het teken doet met het stuk ervoor, en na klik 3 verklaart een leerling het verschil tussen ster en plus. Slide 14: de klas voorspelt de pijlen en let op wat de b, de a, de lus en het uitroepteken worden; een leerling verklaart waarom q3 ook een eindtoestand is.

**Verbinding:** op slide 13 en 14 zeg ik hardop dat een patroon en een automaat twee weergaven van dezelfde taal zijn (van patroon naar automaat), en op slide 7 en 9 haal ik `*`, `+` en `|` uit B4.3 op.

Vragen die helpen: "Wat zeggen de woorden die niet passen?", "Wat verandert er als ik er een a bij zet?", "Waarom past haa niet bij het tweede patroon?"

## Voordoen (hardop denken)

**Slide 7, 4 minuten.** Eén klik per rij. Bij `a?` laat ik eerst raden. Bij `a*` en `a+` vraag ik: "Waar zagen jullie de ster en de plus vorige les?" (In de regel voor een getal in Python: `digit*` en `"0"+`.) Dan klik ik.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "a met een vraagteken: de a mag er zijn of niet. Nul of één keer. Past bij niets en bij a." |
| 2 | "a met een ster: nul of meer keer, net als in B4.3. Past bij niets, a, aa, aaa. Het verschil met het vraagteken: er is geen grens aan hoe vaak." |
| 3 | "a met een plus: één of meer keer, ook uit B4.3. Past niet bij niets, want er moet minstens één a zijn. Plus en ster verschillen alleen in het minimum." |
| 4 | "Haakjes maken van een stuk één eenheid. (ha) met een plus: de eenheid ha, één of meer keer. Dus ha, haha, hahaha. Zonder haakjes is ha+ een h met daarna een of meer a's: ha, haa, haaa. Daarom paste haa net niet bij het tweede patroon." |

**Slide 11, 3 minuten.** Eerst voorspellen, dan klikken. Ik loop de functie regel voor regel na en noem de waarden hardop: `patroon` is `ba+!?`, `tekst` is `baa!`, `fullmatch` geeft iets terug, dus `is not None` is True. Haken leerlingen af, dan doe ik één voorbeeld nog eens met de waarden onder elkaar en vraag ik: "Wat komt er terug?"

- "`import re` haalt de bibliotheek erbij, zoals `import random` in D1.21. `re.fullmatch` kijkt of de héle tekst bij het patroon past. Past de tekst, dan komt er iets terug; zo niet, dan komt er None terug, het niets dat jullie kennen van een functie zonder return (D1.11). `is not None` lees je als: er kwam wel iets terug. Mijn functie `past` maakt er zo True of False van."
- Klik 1: "baa! past: een b, een a erbij, een uitroepteken. True."
- Klik 2: "janee past niet. Het patroon is ja of nee, niet allebei. False. Dat komt door het woord *hele*: het hele woord moet passen."
- Klik 3: "2025 is één of meer cijfers. True."

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, ik wacht minstens drie seconden en geef de beurt willekeurig met een naamstokje, en ik ga pas verder als ongeveer 80% het goed heeft. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort, en pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Welk woord past niet bij `ab+c?` | C (ac) | 1 | Twee voorbeelden op het bord: past bij abc en abbb, past niet bij a en abcc |
| 2 | 10 | Welk woord past bij `[0-9][a-c]+` | A (7abc) | 1 | Het patroon hardop vertalen: één cijfer, dan één of meer van a, b, c |
| 3 | 12 | `past("[a-c]+", "abcd")` | B (False) | 2 | Slide 11, klik 2 (janee) nog eens |
| 4 | 15 | Welk patroon hoort bij de automaat van het begin | C (`a+b+`) | 3 | Slide 13, klik 3; aab en abb naspelen op de automaat |
| 5 | 16 | Schrijf het patroon voor een postcode op je wisbordje | `[1-9][0-9][0-9][0-9] ?[A-Z][A-Z]` | 2 | Het patroon deel voor deel op het bord: eerst de drie cijfers, dan de spatie, dan de letters; daarna schrijft iedereen het opnieuw |

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A (abb): de leerling denkt dat de c verplicht is. Het vraagteken hoort bij het patroon en slaat op de c: die mag ontbreken. Antwoord B of D: de leerling heeft de vraag omgedraaid gelezen (welk woord past).
- Moment 2, antwoord B (77a): de leerling laat twee cijfers toe; het patroon heeft één `[0-9]`, zonder plus. Antwoord C: de leerling mist het cijfer vooraan. Antwoord D: de leerling ziet niet dat d buiten a tot en met c valt.
- Moment 3, antwoord A: de leerling kijkt alleen naar het begin abc; `fullmatch` kijkt naar het hele woord. Antwoord C: de leerling verwacht een fout, maar een woord dat niet past is geen fout. Antwoord D: de leerling weet dat `fullmatch` `None` geeft maar vergeet `is not None`.
- Moment 4, antwoord A (`a*b*`): bij dat patroon is q0 zelf een eindtoestand, in de tekening niet. Antwoord B (`(ab)+`): de leerling leest ab als eenheid; de automaat heeft lussen op a en b apart. Antwoord D (`a|b`): de leerling denkt aan één teken.
- Moment 5: `[A-z]` in plaats van `[A-Z]` (dat laat ook kleine letters toe), spatie vergeten (1234 AB past niet), of `[0-9]+` in plaats van drie keer `[0-9]` (12345 AB past dan wel).

**Begeleide inoefening (slide 16, 5 minuten), werkblad opdracht 1.** Een Nederlandse postcode heeft vier cijfers, waarvan het eerste geen 0 is, dan een spatie die vaak wordt weggelaten, en twee hoofdletters. De lettercombinaties SA, SD en SS worden niet gebruikt. Onze versie is een vereenvoudiging: elke combinatie van twee hoofdletters mag.

- Ik doe: het eerste cijfer. "Niet nul, dus één teken uit de rij 1 tot en met 9: `[1-9]`." Klik 1.
- Wij doen (controle 5): de rest. Iedereen schrijft het volledige patroon op het wisbordje en laat het zien. Dan klik ik 2 en 3 en kijken we hoe iedereen het heeft aangepakt.
- Jij doet: opdracht 3b op de computer, in het zelfstandig werken: het patroon testen met de woorden uit de lijst.

## Zelfstandig werken

**Slide 17, 10 minuten.** Start alleen als moment 4 en 5 goed gingen. Anders loop ik eerst het postcodepatroon deel voor deel na op het bord en kort ik de tijd in tot 7 minuten.

De instructie telt mee in de tien minuten en staat ook op de slide:

- Wat: havo opdracht 2 en 3; vwo opdracht 3 en 4a tot en met 4c.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: tien minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat huiswerk is, doe je thuis.
- Klaar: opdracht 4d en 4e.

| Opdracht | Soort | Inhoud | Minuten havo | Minuten vwo |
| --- | --- | --- | --- | --- |
| 2 | vastzetting | Patronen lezen: past dit woord, ja of nee (papier) | 3 | huiswerk (3) |
| 3 | vastzetting | De functie `past` typen (vier regels), 3a voorspellen en draaien, 3b de postcode testen (computer; de computers staan al aan) | 7 | 5 |
| 4 | synthese | Patronen schrijven en testen (computer) | huiswerk: 4a tot en met 4c (6) | 4 (4a tot en met 4c); 4d huiswerk (2) |
| 5 | verdieping | Van patroon naar automaat en terug (papier) | huiswerk: 5a (4) | huiswerk: 5a en 5b (7) |
| 6 | synthese | Vwo, na B3.5: waarom bestaat er geen patroon voor a<sup>n</sup>b<sup>n</sup>? | niet | extra |

Havo in de les: opdracht 2 en 3 (3 + 7 = 10 minuten). Vwo in de les: opdracht 3 en 4a tot en met 4c (5 + 4 = 9 minuten, plus een minuut om te beginnen). Sneller klaar: 4d en 4e.

**Huiswerk:** havo opdracht 4a tot en met 4c en 5a, ongeveer 10 minuten; vwo opdracht 2, 4d en 5, ongeveer 12 minuten. Wie thuis geen Python heeft, schrijft de patronen van opdracht 4 op papier en test ze aan het begin van de volgende les.

Opdracht 2 en 5 kunnen op papier; opdracht 3 en 4 hebben een computer met Python nodig (Thonny is een voorbeeld). Wie bij moment 4 of 5 onder de balk zat, werkt de eerste minuten met mij aan opdracht 2, de makkelijkste, en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 en 3 vraag ik "Wat is je volgende stap?", bij opdracht 4 en 5 "Hoe controleer je dat?".

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Schrijf een patroon dat past bij a, ab en abb, maar niet bij b of ba. (doel 2; antwoord: `ab*`; ook goed zijn `ab?b?` en `a|ab|abb`)
2. Teken de automaat bij dat patroon. (doel 3; antwoord bij `ab*`: q0 heeft een pijl a naar q1; q1 is een eindtoestand met een lus voor b; q0 is geen eindtoestand en heeft geen pijl voor b)
3. Wat snap je nog niet helemaal?

Doel 1 is gecontroleerd bij moment 1 en 2. Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, fout … % (`ab+` of `a*b*`: plus en ster door elkaar). Vraag 2: goed … %, fout … % (q0 als eindtoestand, of een pijl voor b vanuit q0). Wie `+` en `*` door elkaar haalt, krijgt het briefje terug met de twee woorden erbij die het verschil laten zien (a en b). Vwo: in B4.5 (slide 3, de ontdekking) vraag ik wie plus en ster door elkaar haalde: "Waarom is dit a+b+ en niet a*b*?" Havo heeft geen volgende les in B, dus daar geven de teruggegeven briefjes de terugkoppeling.

Slide 19: elk patroon is een automaat. Vwo: in B4.5 komt de grammatica erbij, de derde manier om dezelfde taal te beschrijven. Havo: dit is de laatste les van B3 en B4; in de volgorde van `curriculum.md` volgt C1.1.

## Differentiatie havo/vwo

- **Havo:** opdracht 2 en 3 in de les: patronen lezen, en in Python voorspellen en testen. Thuis patronen schrijven (4a tot en met 4c) en bij een patroon de automaat tekenen (5a), met de voorbeelden van slide 13 en 14 erbij.
- **Vwo:** opdracht 3 en 4a tot en met 4c in de les. Thuis opdracht 2, 4d en 5; in 5b zoekt de leerling bij een automaat zelf het patroon `a(a|b)*b`. Opdracht 6 is extra en sluit aan op B3.5: een patroon is een automaat en een automaat kan niet tellen zonder grens, dus is er geen patroon voor a<sup>n</sup>b<sup>n</sup>.
- **Sneller klaar (beide):** opdracht 4d (geldbedrag) en 4e (het getal van Python uit B4.3 als patroon).
- **Meer steun nodig:** bij opdracht 2 per woord het patroon in woorden zeggen ("een a, dan nul of meer b's"), en de hulpkaart bovenaan het werkblad erbij.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Reguliere expressie | reguliere expressie (patroon) | Een korte regel die een heel rijtje woorden beschrijft | `ba+!?` | Een enkel woord zoals `baa!` |
| Past bij | past bij | Het hele woord voldoet aan het patroon | `ab*` past bij abb | `ab*` bij ba |
| Groep | groep | Wat tussen haakjes staat en als één eenheid telt | `(ha)+` | `ha+` |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| `ha+` en `(ha)+` zijn hetzelfde | Leerling zegt dat haa past bij het tweede patroon van het spel | Slide 4: ik vraag in ronde 2 "waarom past haa niet?" | Slide 7, klik 4: het teken slaat op wat er direct voor staat; haakjes maken een groep | Hypothese |
| `[0-9]` is tien tekens of een getal | Leerling schrijft `[0-9]` voor een getal van twee cijfers | Slide 9: ik zeg "één teken uit de rij" | Slide 9: één teken uit de rij; gebruik `+` voor meer | Hypothese |
| `a\|b+` betekent a of b herhaald | Antwoord op een leesvraag met `\|` en `+` | Slide 9: ik laat `(ja\|nee)!?` zien met haakjes | Haakjes: `(a\|b)+`; zonder haakjes is het `a` of `b+` | Hypothese |
| Het patroon zoekt een stukje in de tekst | Antwoord A bij moment 3 | Slide 11: ik benadruk "het hele woord" | `fullmatch`: het hele woord moet passen (slide 11, janee) | Hypothese |
| `*` en `+` zijn hetzelfde | `ab+` bij het exit-ticket in plaats van `ab*` | Slide 7: ik vraag naar het minimum bij ster en plus | Slide 13: bij `+` is de begintoestand geen eindtoestand, er moet minstens één a zijn | Hypothese |
| Een leeg woord is "niets" en dus altijd fout | Leerling slaat het lege woord over | Opdracht 2: `(ab)+` met het lege woord | `a*` past bij het lege woord; de begintoestand is dan een eindtoestand | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- B4.4` vanuit `tooling/projects/informatica`). Slide 4 is een spel dat ik bedien (het hangt niet aan het kliknummer); slide 13 en 14 hangen aan het kliknummer en werken bij terugklikken en springen. Bedien slide 4 in het venster dat de klas ziet, niet in de presentatorweergave.
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md). De tekening bij opdracht 5b staat in de map `afb/`. Het werkblad zet bij de codeopdrachten tussen haakjes traceren of schrijven; opdracht 1 is een schrijfopdracht die ik eerst klassikaal voordoe.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Het spel op slide 4 (`PatroonSpel`) dient doel 1: de klas ontdekt zelf wat een patroon beschrijft.
- Computers met Python 3.11 of nieuwer voor opdracht 3 en 4. Er staan geen foutmeldingen in deze les. Het gedrag van `re.fullmatch` is hetzelfde in alle Python 3-versies.
- Postcode: vier cijfers waarvan het eerste geen 0 is, een spatie die mag ontbreken, en twee hoofdletters; de combinaties SA, SD en SS worden niet gebruikt. Controleer de uitgesloten lettercombinaties zelf nog bij PostNL (postnl.nl, Hoe is een postcode in Nederland opgebouwd?): ik kon de bron hier niet openen, Wikipedia noemt SA, SD en SS (en ook de letters F, I, O, Q, U en Y als nooit gebruikt). Onze opdracht laat elke combinatie van twee hoofdletters toe en zegt dat ook; het patroon dat SA, SD en SS uitsluit staat in de antwoorden bij opdracht 1.
- Het spel op slide 4 toetst de woorden in de browser (JavaScript), de leerlingen testen in Python. Voor de tekens van deze les (letters, `?`, `*`, `+`, `|`, haakjes, rechte haken) geven beide dezelfde uitkomst.
- De componenten `AutomaatTekening` en `AutomaatSpoor` zijn kopieën van die in B3.4; `PatroonSpel` is nieuw en hangt niet aan het kliknummer. De automaten staan in `components/automaten.ts`.

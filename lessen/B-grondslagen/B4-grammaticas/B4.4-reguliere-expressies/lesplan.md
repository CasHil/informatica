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

B4.3 gebruikte al `*` (nul of meer keer), `+` (één of meer keer) en `|` (of) in de regel `decinteger ::= nonzerodigit digit* | "0"+`. In een patroon betekenen ze hetzelfde: haal ze op slide 7 en 9 op in plaats van ze opnieuw uit te leggen. Nieuw zijn `?`, de haakjes en de rechte haken. Zeg één verschil erbij: in BNF staat een letterlijk teken tussen aanhalingstekens (`"0"+`), in een patroon niet (`0+`).

## Leerdoelen

Aan het eind van de les kan de leerling:

1. een patroon met letters, `|`, `*`, `+`, `?`, haakjes en `[0-9]` **lezen** en van een woord **zeggen** of het past (toepassen). Je laat het zien door per woord ja of nee te kiezen en de uitkomst van `past` te voorspellen.
2. een patroon **schrijven** voor een eenvoudige taal, zoals een postcode, en het met `re.fullmatch` in Python **testen** (toepassen). Je laat het zien door het patroon op te schrijven en met `past` te testen.
3. een eenvoudig patroon in een automaat **omzetten**, en bij een eenvoudige automaat het patroon **kiezen** (toepassen). Je laat het zien door de automaat te tekenen en het patroon bij een automaat aan te wijzen.

Waarom het ertoe doet: een formulier dat een postcode afkeurt, een zoekopdracht of een spamfilter controleert tekst met zo'n patroon. En elk patroon is een automaat in een korte schrijfwijze. De doelen komen op slide 6, na het raadspel.

Vaste woorden: **patroon** (de officiële naam is reguliere expressie; "regex" noem je één keer), **past bij** (het hele woord voldoet; zeg niet "matcht"), **groep** voor wat tussen haakjes staat.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag bij een automaat | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 5 | Verbergt een patroon en typt de woorden van de klas in | Noemt woorden, schrijft de regel op |
| 0:11 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:12 | Uitleg: hoe vaak | 7 en 8 | `?`, `*`, `+` en haakjes, dan een wisbordvraag | Voorspelt per rij, schrijft op |
| 0:17 | Uitleg: kiezen | 9 en 10 | `\|` en `[ ]`, dan een wisbordvraag | Schrijft op |
| 0:21 | Uitleg: Python | 11 en 12 | `re.fullmatch` in een functie, dan een wisbordvraag | Voorspelt de uitkomst |
| 0:26 | Uitleg: automaat | 13 tot 15 | Elk patroon is een automaat, dan een wisbordvraag | Kiest het patroon |
| 0:31 | Begeleide inoefening | 16 | Het patroon voor een postcode | Werkblad opdracht 1 |
| 0:36 | Zelfstandig werken | 17 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:46 | Afsluiting | 18 en 19 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is slide 7: 4 minuten, en de klas voorspelt per rij.

> **Loopt de les uit?** Sla ronde 2 van het raadspel over; leg `(ha)+` dan op slide 7 uit met ha, haha en haa. Sla slide 14 over. Kort het zelfstandig werken in tot opdracht 3; opdracht 2 wordt dan voor havo huiswerk. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Welk woord accepteert deze automaat? Het is de automaat van `a+b+`, maar dat zeg je nog niet. Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (aab). q0 naar q1 met a, q1 blijft met a, dan b naar q2.
- A (ba) of D (b): q0 heeft geen pijl voor b, dus het woord is afgewezen. C (abab): q2 heeft geen pijl voor a.
- Zeg: "Onthoud deze automaat. Aan het eind van de les komen we erop terug." Hij komt terug bij moment 4.

Daarna, mondeling: "Wat geeft een functie zonder return terug?" Goed: `None`. Dat heb je op slide 12 nodig.

Was op het exit-ticket van B4.3 de BNF van een lus onder de 80%? Schrijf dan eerst `<lijst> ::= <cijfer> | <cijfer> "," <lijst>` op het bord en loop het in één minuut na. Die minuut haal je uit ronde 2 van het raadspel.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Een korte regel beschrijft een heel rijtje woorden | Tekens, Python |
| 1 | 7 | Het teken achter een letter of groep zegt hoe vaak | `{3}`, de punt als jokerteken |
| 2 | 9 | `[ ]` is één teken uit een rij, `\|` is "of" | `^`, `$`, `\d`, de backslash |
| 3 | 11 | `re.fullmatch(patroon, tekst)` kijkt of de hele tekst past | `search`, `findall`, `match` |
| 4 | 13 en 14 | Een letter is een pijl, `+` of `*` een lus, `?` een extra eindtoestand | Ingewikkelde patronen omzetten |

**Slides 3 tot 5, 8 minuten.**

1. Slide 3: leg het spel uit. Jij verbergt een regel. De klas noemt woorden en jij typt ze in; elk woord komt links (past) of rechts (past niet). Wie de regel weet, zegt hem niet hardop.
2. Slide 4, ronde 1 met `ba+!?`. Na ongeveer drie minuten schrijft iedereen de regel in eigen woorden op het wisbordje, bijvoorbeeld "een b, dan een of meer a's, dan misschien een uitroepteken". Toon het patroon pas daarna.
3. Slide 4, ronde 2 met `(ha)+`: ha, haha en hahaha passen, haa en hah niet. Vraag: "Waarom past haa niet?"
4. Slide 5: "Eén korte regel voor een heel rijtje woorden." Noem de naam: reguliere expressie, of patroon. Net als een grammatica beschrijft het een taal.

**Slides 13 en 14, 4 minuten.** Zeg hardop dat een patroon en een automaat twee schrijfwijzen voor dezelfde taal zijn. Laat op slide 14 de pijlen voorspellen bij `ba+!?`. Vraag na de laatste klik: "Waarom is q3 ook een eindtoestand?"

## Voordoen (hardop denken)

**Slide 7, 4 minuten.** Eén klik per rij. Laat bij elke rij eerst voorspellen. Vraag vóór klik 2: "Waar zagen jullie de ster en de plus in B4.3?" (In `digit*` en `"0"+`.)

| Klik | Wat je zegt |
| --- | --- |
| 1 | "a met een vraagteken: de a mag er zijn of niet. Past bij het lege woord en bij a." |
| 2 | "a met een ster: nul of meer keer, net als in B4.3. Past bij het lege woord, a, aa, aaa." |
| 3 | "a met een plus: één of meer keer. Past niet bij het lege woord. Plus en ster verschillen alleen in het minimum." |
| 4 | "Haakjes maken een groep. (ha)+ is ha, haha, hahaha. Zonder haakjes is ha+ een h met een of meer a's: ha, haa. Daarom paste haa niet." |

**Slide 11, 3 minuten.** Laat eerst voorspellen, klik dan.

1. "`import re` haalt de bibliotheek erbij, zoals `import random`. `re.fullmatch` kijkt of de hele tekst past. Zo niet, dan geeft hij `None`. Mijn functie `past` maakt er True of False van."
2. Klik 1: "baa! past: een b, een a, een uitroepteken. True."
3. Klik 2: "janee past niet: het is ja of nee, niet allebei. Het hele woord moet passen. False."
4. Klik 3: "2025 is één of meer cijfers. True."

Lukt het niet, doe dan één voorbeeld nog eens met de waarden van `patroon` en `tekst` onder elkaar.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Welk woord past niet bij `ab+c?` | C (ac) | 1 | Op het bord: past bij abc en abbb, niet bij a en abcc |
| 1b | 8 | Beschrijft `ba+!?` meer dan één woord? (ja of nee) | Ja | 1 | Laat drie woorden zien die passen: ba, baa!, baaa |
| 1c | 8 | Past haa bij `(ha)+`? (ja of nee) | Nee | 1 | Slide 7, klik 4: de haakjes maken van ha één groep |
| 2 | 10 | Welk woord past bij `[0-9][a-c]+` | A (7abc) | 1 | Vertaal het patroon hardop: één cijfer, dan een of meer van a, b en c |
| 3 | 12 | Wat geeft `past("[a-c]+", "abcd")`? | B (False) | 2 | Slide 11, klik 2 (janee) nog eens |
| 4 | 15 | Welk patroon hoort bij de automaat van het begin? | C (`a+b+`) | 3 | Slide 13, klik 3; speel aab en abb na op de automaat |
| 5 | 16 | Schrijf het patroon voor een postcode | `[1-9][0-9][0-9][0-9] ?[A-Z][A-Z]` | 2 | Bouw het deel voor deel op het bord; daarna schrijft iedereen het opnieuw |

Wat een fout antwoord betekent:

- Moment 1, A (abb): de leerling denkt dat de c verplicht is. B of D: de vraag omgedraaid gelezen.
- Moment 1b, nee: de leerling ziet een patroon als één woord. Moment 1c, ja: de leerling leest `(ha)+` als `ha+`.
- Moment 2, B (77a): het patroon heeft één `[0-9]`, zonder plus. C: het cijfer vooraan gemist. D: d valt buiten a tot en met c.
- Moment 3, A: de leerling kijkt alleen naar het begin. C: een woord dat niet past is geen fout. D: `is not None` vergeten.
- Moment 4, A (`a*b*`): dan is q0 zelf een eindtoestand. B (`(ab)+`): de lussen staan op a en b apart. D (`a|b`): één teken.
- Moment 5: `[A-z]` laat ook kleine letters toe; zonder ` ?` past 1234 AB niet; met `[0-9]+` past 12345 AB ook.

**Slide 16, 5 minuten: werkblad opdracht 1.** Een postcode heeft vier cijfers (het eerste is geen 0), een spatie die mag ontbreken, en twee hoofdletters.

1. Jij doet het voor: "Het eerste cijfer is geen nul, dus één teken uit 1 tot en met 9: `[1-9]`." Klik 1.
2. Samen: iedereen schrijft het hele patroon op het wisbordje (moment 5). Help wie twijfelt met een vraag: "Wat weet je nu al?" Klik 2 en 3.
3. Alleen: opdracht 3b, bij het zelfstandig werken. De leerling test het patroon in Python.

## Zelfstandig werken

**Slide 17, 10 minuten.** Begin pas als moment 4 en 5 goed gingen. Loop anders eerst het postcodepatroon deel voor deel na en kort het werken in tot 7 minuten.

Op de slide staat:

- Havo: opdracht 2 en 3. Vwo: opdracht 3 en 4a tot en met 4c.
- De eerste twee minuten werk je alleen.
- Vast? Eerst je buur, dan ik.
- Klaar? Maak opdracht 4d en 4e.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 1 | Een patroon voor een postcode (begeleid) | in de les | in de les |
| 2 | Past het woord? (papier) | in de les, 3 min. | thuis |
| 3 | Test patronen in Python (computer) | in de les, 7 min. | in de les, 5 min. |
| 4 | Pas een patroon aan, schrijf patronen (computer) | thuis: a tot en met c | in de les: a tot en met c; d thuis; e extra |
| 5 | Patroon en automaat (papier) | thuis: a en b | thuis |
| 6 | Evenveel a's als b's | overslaan | extra |

Opdracht 3 en 4 hebben een computer met Python nodig: zet de computers aan voordat de klas eraan toe is. Wie thuis geen Python heeft, schrijft de patronen van opdracht 4 op papier en test ze aan het begin van de volgende les.

Wie bij moment 4 of 5 onder de 80% zat, maakt eerst met jou opdracht 2. Vraag tijdens het rondlopen "Wat is je volgende stap?" (opdracht 2 en 3) of "Hoe controleer je dat?" (opdracht 4 en 5).

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur.

1. Schrijf een patroon dat past bij a, ab en abb, maar niet bij b of ba. (doel 2; `ab*`, ook goed: `ab?b?` of `a|ab|abb`)
2. Teken de automaat bij dat patroon. (doel 3; bij `ab*`: pijl a van q0 naar q1, q1 is een eindtoestand met een lus voor b)
3. Wat snap je nog niet helemaal?

Noteer na de les per vraag het percentage goed. Let op `ab+` of `a*b*` bij vraag 1 (plus en ster door elkaar) en op q0 als eindtoestand bij vraag 2. Geef wie plus en ster verwart het briefje terug met de woorden a en b erbij.

**Slide 19.** Vooruitblik. Vwo: in B4.5 komt de grammatica erbij, de derde schrijfwijze voor dezelfde taal. Havo: dit is de laatste les van B3 en B4.

## Differentiatie havo/vwo

- **Havo:** patronen lezen en in Python testen (opdracht 2 en 3); thuis patronen schrijven (4a tot en met 4c) en automaten tekenen (5a en 5b).
- **Vwo:** patronen schrijven en testen (opdracht 3 en 4); thuis in 5c bij een automaat zelf het patroon `a(a|b)*b` vinden. Opdracht 6 sluit aan op B3.5: er is geen patroon voor a<sup>n</sup>b<sup>n</sup>.
- **Sneller klaar:** opdracht 4d (geldbedrag) en 4e (het getal van Python uit B4.3).
- **Meer steun nodig:** laat bij opdracht 2 per rij het patroon in woorden zeggen, bijvoorbeeld "een a, dan nul of meer b's".

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Reguliere expressie | patroon | Een korte regel die een heel rijtje woorden beschrijft | `ba+!?` | Eén woord, zoals `baa!` |
| Past bij | past bij | Het hele woord voldoet aan het patroon | `ab*` past bij abb | `ab*` bij ba |
| Groep | groep | Wat tussen haakjes staat en als één geheel telt | `(ha)+` | `ha+` |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| `ha+` en `(ha)+` zijn hetzelfde | Zegt dat haa past bij `(ha)+` | Slide 4: "Waarom past haa niet?" | Slide 7, klik 4: het teken slaat op wat er direct voor staat | hypothese |
| `[0-9]` is een getal | Schrijft `[0-9]` voor twee cijfers | Slide 9: "één teken uit de rij" | Gebruik `+` voor meer tekens | hypothese |
| `a\|b+` is a of b, herhaald | Fout bij een leesvraag met `\|` en `+` | Slide 9: `(ja\|nee)!?` met haakjes | Zonder haakjes is het `a` of `b+`; herhalen kan met `(a\|b)+` | hypothese |
| Het patroon zoekt een stukje in de tekst | A bij moment 3 | Slide 11: "het hele woord" | Slide 11, klik 2 (janee) | hypothese |
| `*` en `+` zijn hetzelfde | `ab+` op het exit-ticket | Slide 7: vraag naar het minimum | Slide 13: bij `+` is q0 geen eindtoestand | hypothese |
| Het lege woord past nooit | Slaat het lege woord over | Opdracht 2: `(ab)+` en het lege woord | `a*` past bij het lege woord: q0 is dan een eindtoestand | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling. De tekening bij opdracht 5c staat op het werkblad.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Computers met Python 3.11 of nieuwer voor opdracht 3 en 4. `re.fullmatch` werkt in alle Python 3-versies hetzelfde.
- Het raadspel op slide 4 bedien je in het venster dat de klas ziet, niet in de presentatorweergave. Het hangt niet aan het kliknummer. Het spel test in de browser (JavaScript); voor de tekens van deze les geeft dat dezelfde uitkomst als Python.
- Postcode: in het echt worden de lettercombinaties SA, SD en SS niet gebruikt; het werkblad laat elke combinatie toe en zegt dat. Een patroon dat ze uitsluit is `[1-9][0-9][0-9][0-9] ?([A-RT-Z][A-Z]|S[BCE-RT-Z])`. Controleer de uitgesloten combinaties zelf bij PostNL.

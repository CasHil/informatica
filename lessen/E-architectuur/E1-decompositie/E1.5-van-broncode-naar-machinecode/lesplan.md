# Lesplan E1.5: Van Python-code naar machinecode

Een programmeur, een vertaler en een processor, samen aan één tafel. In de eerste ronde vertalen ze een programma regel voor regel, in de tweede alles vooraf. Wanneer merk je dan dat er een haakje ontbreekt? En wie heeft meer werk als het programma twee keer draait? Na dit spel vergelijken de leerlingen een interpreter met een compiler en zien ze dat Python van allebei iets heeft.

| | |
| --- | --- |
| **Code** | E1.5 |
| **Domein** | E Architectuur, subdomein E1 Decompositie |
| **Eindtermen** | E1 (structuur en werking van digitale artefacten uitleggen met de lagen fysiek, logisch en toepassing, hun componenten en de interactie daartussen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | E1.4 Wat doet het besturingssysteem? |
| **Volgende les** | E1.6 Hoe een bericht over internet reist |
| **Voorkennis** | de processor voert instructies uit, één tegelijk (E1.2, E1.3), de kleine machine met LAAD, TEL, AFTREK en BEWAAR op celnummers (E1.3), het besturingssysteem als software tussen programma en hardware (E1.4), Python schrijven en draaien (D1) |

De les gebruikt de kleine machine van E1.3, met twee nieuwe dingen; zeg ze hardop bij slide 7. Een `#` voor een getal betekent het getal zelf (`LAAD #3` zet 3 in A); zonder `#` blijft het een celnummer. `TOON a` laat een cel op het scherm zien. De vertaler is zelf een programma in de logische laag, net als het besturingssysteem uit E1.4.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. **uitleggen** waarom een Python-programma vertaald moet worden voordat de processor het kan uitvoeren, en dat machinecode bij één soort processor hoort (begrijpen). Je laat het zien door op te schrijven dat de processor alleen machinecode kent.
2. een interpreter en een compiler **vergelijken** (wanneer er vertaald wordt, wanneer je een fout ziet) en voor een situatie de passende kiezen (analyseren). Je laat het zien door een verschil te noemen en bij een situatie een keuze met een reden op te schrijven.
3. **benoemen** dat Python eerst naar bytecode vertaalt en die bytecode door een interpreter laat uitvoeren (onthouden). Je laat het zien door te schrijven wat Python van je programma maakt: bytecode.

De doelen komen pas op slide 6, na het rollenspel: de klas doet beide vertaalwijzen eerst zelf.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag: wat voert de processor uit? | Schrijft een letter op |
| 0:04 | Ontdekken | 3 tot 5 | Leidt het rollenspel in twee rondes | Speelt in drietallen: programmeur, vertaler, processor |
| 0:13 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:14 | Uitleg: machinecode | 7 en 8 | Vertaalt drie regels naar kaartjes, wisbordvraag | Voorspelt, schrijft een letter op |
| 0:18 | Uitleg: twee vertalers | 9 tot 12 | Speelt de tijdlijnen af, geeft de namen | Voorspelt, schrijft een letter op |
| 0:23 | Uitleg: bytecode | 13 en 14 | Demonstreert `dis` en twee fouten | Voorspelt, schrijft een letter op |
| 0:27 | Voordoen | 15 | Denkt hardop bij een spel voor twee miljoen telefoons | Zegt de drie vragen mee |
| 0:30 | Begeleide inoefening | 16 | Doet regel 1 voor, laat dan los | Werkblad opdracht 1a en 1b |
| 0:35 | Zelfstandig werken | 17 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:46 | Afsluiting | 18 en 19 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is stap 2 op slides 9 tot en met 12: 5 minuten, met twee wisbordvragen.

> **Loopt de les uit?** Sla slide 10 over en zeg de uitkomst (6 tegen 3 keer vertalen). Maak opdracht 3 huiswerk. Stop het rollenspel zodra de klas ziet dat de fout in ronde 2 eerder opviel. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 4 minuten.** Wat kan een processor rechtstreeks uitvoeren? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (instructies in machinecode).
- A of C: de leerling denkt dat de processor Python of elke taal leest. Precies wat de les onderzoekt; zeg het nog niet.
- D: verwart processor en besturingssysteem.

Vraag daarna: "Maar jij schrijft `print(b)`. Hoe komt dat bij de processor?" En uit D1.2: "`n = 4`, daarna `n = n + 1`, daarna `print(n)`. Wat komt er op het scherm?" (5). Dat idee heb je straks nodig bij BEWAAR.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | De processor kent alleen kaartjes; vertalen kan op twee momenten | Namen |
| 1 | 7 | Broncode wordt machinecode, en machinecode hoort bij één soort processor | Interpreter en compiler |
| 2 | 9 tot 11 | Interpreter: vertaalt tijdens het draaien. Compiler: vertaalt eerst alles | Snelheidsmetingen, just-in-time |
| 3 | 13 | Python vertaalt eerst naar bytecode; een interpreter voert die uit | Wat elke instructie doet |

**Slides 3 tot 5, 9 minuten: het rollenspel in drietallen.**

1. Rollen: de **programmeur** heeft het programma, de **vertaler** het vertaalblad, de **processor** een geheugenblaadje (cel 0, cel 1 en een vakje A). De processor snapt geen Python.
2. Het programma heeft drie regels, met een vergeten haakje in regel 3:

```python
a = 3 + 4
b = a + 1
print(b
```

3. **Ronde 1, 3 minuten: vertalen en uitvoeren, regel voor regel.** De vertaler zoekt per regel het patroon op en geeft de kaartjes één voor één aan de processor. Bij regel 3 vindt de vertaler geen patroon. De processor heeft dan al cel 0 en 1 gevuld.
4. **Ronde 2, 4 minuten: eerst alles vertalen.** De vertaler schrijft alle kaartjes vooraf op een strook en loopt bij regel 3 vast. De programmeur zet het haakje erbij, de vertaler maakt de strook af. De processor voert de strook twee keer uit, zonder vertaler.
5. **Slide 5.** "Wat was het verschil?" Verwacht: in ronde 2 zag je de fout eerder, en de vertaler werkte maar één keer. Vraag: "Het programma moet duizend keer draaien. Wat is dan handiger?"

Zeg tot slide 11 niets over interpreter of compiler. Help met: "Wie had al werk gedaan toen de fout kwam?"

**Slide 7.** Koppel elke regel Python aan de kaartjes van de kleine machine. Zeg erbij wat nieuw is: het hekje en TOON.

**Slide 13, 3 minuten: demo.** Open vooraf het programma van opdracht 5a in Thonny en voer het uit; dan bestaat `stap`. Weinig tijd? Sla `dis.dis` over: de uitvoer staat op de slide. De twee fouten laat je altijd zien. Voer in de Shell `dis.dis(stap)` uit en wijs de instructies aan die op de slide staan. Daarna twee bestanden van drie regels; laat de klas eerst voorspellen of "een" en "twee" verschijnen.

1. `print("een")`, `print("twee")`, `print("drie"`: alleen een `SyntaxError`, er wordt niets geprint.
2. Regel 3 wordt `pritn("drie")`: eerst "een" en "twee", dan pas de `NameError`.

Zeg: "Python vertaalt eerst de hele tekst. Een vergeten haakje maakt vertalen onmogelijk. Of een naam bestaat, ziet Python pas als het die regel uitvoert." Laat een leerling het verschil navertellen.

## Voordoen (hardop denken)

**Slide 15, 3 minuten.** Welke vertaalwijze past bij een spel dat twee miljoen mensen op hun telefoon zetten? Eén vraag per klik:

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Hoe vaak draait het? Op twee miljoen telefoons, elke dag. Elke keer opnieuw vertalen is zonde. Dus vertaal ik één keer, vooraf." |
| 2 | "Wie draait het? Spelers hebben geen vertaler. Ik lever dus machinecode, niet mijn broncode." |
| 3 | "Voor welke processor? Een telefoon en een oudere laptop hebben een andere soort. Ik vertaal dus voor elke soort apart." |

Daarna het tegenvoorbeeld: "Mijn scriptje dat ik elke dag aanpas en alleen zelf draai? Dan wil ik meteen zien of het werkt. Daar past een interpreter beter." Zeg erbij dat de drie vragen ook op het werkblad staan, bij opdracht 3.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Draait machinecode ook op een andere soort processor? | D (nee, opnieuw vertalen) | 1 | Slide 7 nog eens: "Voor welke processor?" |
| 1b | 8 | Is `print(b)` machinecode? (ja of nee) | Nee | 1 | Slide 7: `print(b)` is Python; de kaartjes ernaast zijn machinecode |
| 2 | 12 | Regel 3 heeft een fout. Wie ziet die vooraf? | A (de compiler) | 2 | Slide 9 nog eens; tel de regels die al waren uitgevoerd |
| 2b | 12 | Vertaalt een interpreter een bestand dat al machinecode is? (ja of nee) | Nee | 2 | Herhaal: de interpreter vertaalt broncode, machinecode kan de processor zelf aan |
| 3 | 14 | Wat doet Python met je tekst voordat regel 1 draait? | B (eerst alles vertalen) | 3 | De demo van slide 13 nog eens |
| 4 | 16 | Wat laat `TOON 1` zien? | 6 | 1 en 2 | Doe regel 2 nog eens hardop |

Wat een fout antwoord betekent:

- Moment 1, A: denkt dat machinecode overal werkt. C: een ander besturingssysteem vraagt ook iets anders, maar de processor komt eerst.
- Moment 1b, ja: de leerling ziet Python als machinecode.
- Moment 2b, ja: de leerling denkt dat een interpreter altijd vertaalt.
- Moment 2, B: draait het om; de interpreter had regel 1 en 2 al uitgevoerd. D: denkt dat fouten pas bij het draaien zichtbaar zijn.
- Moment 3, A: vergeet dat de bytecode nog uitgevoerd moet worden. D: denkt dat Python direct op de processor draait.
- Moment 4, 5: toont cel 0, of vergeet `TEL #1`. 14: `TEL #4` in plaats van `AFTREK #4`.

**Slide 16, 5 minuten: werkblad opdracht 1a en 1b.**

1. Doe regel 1 voor: "x = 9 - 4. LAAD #9, dan AFTREK #4, dan BEWAAR 0, want x is cel 0. Het getal krijgt een hekje, de 0 is een celnummer."
2. Regel 2 samen: de klas zegt de kaartjes, jij schrijft. Help met een vraag, niet met het antwoord: "Wat weet je nu al?"
3. Regel 3 en het uitvoeren alleen: wat laat `TOON 1` zien? Klik daarna het antwoord.
4. Koppel terug naar doel 2: "Het programma draait 10 keer. Hoeveel regels vertaalt de interpreter? En de compiler?" (30 en 3)

## Zelfstandig werken

**Slide 17, 11 minuten.** Begin pas als moment 4 goed ging.

De slide zegt het al: havo maakt opdracht 1c en 1d, 2 en 3; vwo opdracht 2, 3 en 4. De eerste twee minuten werkt iedereen alleen. Opdracht 5 is huiswerk van ongeveer 15 minuten, want daar is een computer voor nodig. Wie thuis geen Python heeft, schrijft alleen de voorspellingen van 5b op. Opdracht 6 is extra.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 1a en 1b | Samen vertalen en uitvoeren | samen | samen |
| 1c en 1d | Zelf vertalen en uitvoeren | in de les | overslaan |
| 1e | Van kaartjes terug naar Python | extra | extra |
| 2 | Hoeveel vertaalwerk? | in de les | in de les |
| 3 | Welke vertaalwijze past? | in de les | in de les |
| 4 | Bytecode | extra | in de les (d mag thuis) |
| 5 | Probeer het zelf in Python | huiswerk | huiswerk |
| 6 | Kan de compiler meer werk hebben? | extra | extra |

Wie bij moment 4 fout had, begint met jou aan opdracht 1c. Vraag tijdens het rondlopen "Wat is je volgende stap?" (opdracht 1 en 2) of "Hoe controleer je dat?" (opdracht 3).

## Afsluiting (exit-ticket)

**Slide 18, 3 minuten.** Vier vragen op een briefje met naam, inleveren bij de deur:

1. Waarom kan de processor Python niet direct uitvoeren? (doel 1)
2. Noem een verschil tussen een interpreter en een compiler. (doel 2)
3. Wat maakt Python van je programma voordat het draait? (doel 3)
4. Wat snap je nog niet helemaal?

Na de les: vraag 1 goed (de processor kent alleen machinecode) … %, "Python is een andere taal" … %, anders … %. Heeft minder dan 80% vraag 1 goed, begin E1.6 dan met één minuut over de kleine machine: elke instructie is een kaartje dat de processor kent.

**Slide 19.** Vooruitblik: hoe komt een bericht van jouw computer bij een andere computer? Volgende les, met papieren pakketjes.

## Differentiatie havo/vwo

- **Havo:** machinecode, de twee vertalers vergelijken en een keuze beargumenteren. Van bytecode hoeft havo alleen te weten dat Python die eerst maakt en dat de interpreter hem uitvoert. De namen van de instructies hoeven ze niet te kennen.
- **Vwo:** in opdracht 4 bytecode naast de kleine machine leggen, uitleggen waarom Python naar bytecode vertaalt, en het verschil tussen een `SyntaxError` en een `NameError` verklaren.
- **Sneller klaar:** opdracht 1e en 6.
- **Meer steun nodig:** vertaal bij opdracht 1c één regel tegelijk, met het vertaalblad ernaast.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Machinecode | machinecode | De instructies die één soort processor kent | LAAD #3 | `print(b)` |
| Interpreter | interpreter | Vertaalt tijdens het draaien, elke keer opnieuw | Thonny voert Python uit | Een bestand dat al machinecode is |
| Compiler | compiler | Vertaalt alle regels één keer vóór het draaien | Een spel voor twee miljoen telefoons | Een programma dat regel voor regel vertaalt en uitvoert |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De processor snapt Python (de machine begrijpt de taal waarin je schrijft) | Slide 2, A | Laat eerst de kaartjes van de processor zien | Slide 7: dezelfde regel met kaartjes erbij | [Sorva (2012)](https://aaltodoc.aalto.fi/server/api/core/bitstreams/6f1c730e-019e-42ed-9833-aae9b7c541ac/content), bijlage A, nr. 7 (du Boulay, 1986) |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Per drietal: het vertaalblad (staat bovenaan het werkblad), een geheugenblaadje met cel 0, cel 1 en een vakje A, strookjes papier en het programma van drie regels. In het spel is `a` cel 0 en `b` cel 1.
- Voor de demo op slide 13: Python met de module `dis`, een bestand met drie regels en een bestand met `pritn`. Controleer vooraf dat Thonny de uitvoer van `dis.dis` goed laat zien.
- Verschillen per Python-versie: `SyntaxError: '(' was never closed` en de suggestie `Did you mean: 'print'?` staan er vanaf 3.10. De uitvoer van `dis.dis` verschilt: 3.11 en 3.12 tonen een kolom met posities, 3.13 niet, en vanaf 3.14 heten twee instructies `LOAD_FAST_BORROW` en `LOAD_SMALL_INT`. De uitvoer is getest met Python 3.11, 3.12 en 3.15.
- Feiten voor jou: C, C++ en Rust worden meestal naar machinecode gecompileerd; Java vertaalt naar bytecode voor de Java Virtual Machine; telefoons hebben meestal een ARM-processor, veel laptops een x86-64-processor (bronnen: docs.oracle.com, doc.rust-lang.org, thonny.org, geraadpleegd 8 december 2026).
- Op slide 7, 9, 10 en 13 klik je per stap; terugklikken werkt ook.

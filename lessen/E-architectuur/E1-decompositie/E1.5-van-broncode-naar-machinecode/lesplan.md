# Lesplan E1.5: Van broncode naar machinecode

| | |
| --- | --- |
| **Code** | E1.5 |
| **Domein** | E Architectuur, subdomein E1 Decompositie |
| **Eindtermen** | E1 (structuur en werking van digitale artefacten uitleggen met de lagen fysiek, logisch en toepassing, hun componenten en de interactie daartussen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | E1.4 Het besturingssysteem |
| **Volgende les** | E1.6 Hoe komt een bericht aan? Pakketjes en lagen |
| **Voorkennis** | de processor voert instructies uit, één tegelijk (E1.2, E1.3), de kleine machine met LAAD, TEL, AFTREK en BEWAAR op celnummers (E1.3), het besturingssysteem als software tussen programma en hardware (E1.4), Python schrijven en draaien (D1) |

**Aansluiting op E1.1 tot en met E1.3.** E1.3 heeft de kleine machine met een accumulator A, een geheugen van cellen en de opdrachten LAAD, TEL, AFTREK, BEWAAR, SPRING en STOP; daar is het getal bij een opdracht altijd een celnummer (`LAAD 8` zet de inhoud van cel 8 in A). In deze les zijn twee dingen anders, en dat zeg ik hardop op slide 7. Eén: een `#` voor een getal betekent het getal zelf (`LAAD #3` zet 3 in A, `TEL #1` telt 1 op). Zonder `#` blijft het een celnummer, zoals in E1.3. Twee: `TOON a` laat een cel op het scherm zien. SPRING en STOP komen in deze les niet voor. De lagen uit E1.1 gebruik ik niet nieuw: de vertaler (compiler of interpreter) is zelf een programma in de logische laag, het besturingssysteem uit E1.4.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. **uitleggen** waarom een Python-programma vertaald moet worden voordat de processor het kan uitvoeren, en dat machinecode bij één soort processor hoort (begrijpen). Je laat het zien door op te schrijven dat de processor alleen machinecode kent;
2. een interpreter en een compiler **vergelijken** (wanneer er vertaald wordt, wanneer je een fout ziet) en voor een situatie de passende kiezen (analyseren). Je laat het zien door een verschil te noemen en bij een situatie een keuze met een reden op te schrijven;
3. **benoemen** dat Python eerst naar bytecode vertaalt en die bytecode daarna door een interpreter laat uitvoeren (onthouden). Je laat het zien door te schrijven wat Python van je programma maakt: bytecode.

Waarom dit ertoe doet: elk programma dat je schrijft of installeert, is eerst vertaald. Het verklaart waarom een app voor de ene processor niet op de andere draait, en waarom Python-programma's langzamer kunnen zijn dan programma's in C.

De doelen komen op slide 6, na het spel. Dat is een bewuste keuze: de leerlingen doen beide vertaalwijzen eerst zelf, daarna geef ik ze een naam en zeg ik wat ze ermee gaan kunnen. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag: wat voert de processor uit? | Schrijft een letter, houdt het bordje omhoog |
| 0:04 | Ontdekken, ronde 1 | 3 | Deelt materiaal uit, laat de vertaler naast de processor staan | Speelt in een groepje van drie: programmeur, vertaler, processor |
| 0:07 | Ontdekken, ronde 2 | 4 | Laat eerst alles vertalen | Vertaalt vooraf, verbetert de fout, draait twee keer |
| 0:11 | Ontdekken, nabespreking | 5 | Haalt de verschillen op | Zegt wat anders was |
| 0:13 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:14 | Uitleg stap 1: machinecode | 7, 8 | Laat een regel Python vertalen naar kaartjes, wisbordvraag | Voorspelt, antwoordt op controle 1 |
| 0:18 | Uitleg stap 2: twee vertalers | 9, 10, 11, 12 | Voorspelt, speelt de tijdlijn af, geeft de namen | Voorspelt, antwoordt op controle 2 |
| 0:23 | Uitleg stap 3: bytecode | 13, 14 | Demonstreert `dis` en een syntaxfout | Kijkt, antwoordt op controle 3 |
| 0:27 | Voordoen | 15 | Denkt hardop bij een spel voor twee miljoen telefoons | Kijkt, zegt de drie vragen mee |
| 0:30 | Begeleide inoefening | 16 | Ik doe, wij doen, jij doet met kaartjes | Werkblad opdracht 1a, controle 4 |
| 0:35 | Zelfstandig werken | 17 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 18, 19 | Exit-ticket, vooruitblik | Vult briefje in |

Het langste stuk uitleg achter elkaar is stap 2 op slide 9 tot en met 12: 5 minuten, waarin de klas voorspelt en twee keer op een wisbordje antwoordt.

Tijden bij elkaar: 4 + 9 + 1 + 4 + 5 + 4 + 3 + 5 + 11 + 4 = 50 minuten.

Loopt de les uit: laat slide 10 (twee keer draaien) vallen en zeg de uitkomst (6 tegen 3 keer vertalen); kort het zelfstandig werken in tot 8 minuten, dan wordt opdracht 3 huiswerk. Sla het exit-ticket nooit over. Loopt het rollenspel uit, stop dan na de vondst "in ronde 2 zag je de fout eerder" en rond af met de nabespreking.

## Voorkennis activeren

**Slide 2, 4 minuten.** Eén ophaalvraag uit E1.3: wat kan een processor rechtstreeks uitvoeren? Iedereen schrijft een letter op het wisbordje en houdt het op mijn teken tegelijk omhoog.

- Goed antwoord: B (instructies in machinecode).
- Wie A kiest (Python-regels zoals `print(b)`), denkt dat de processor Python leest. Dat is precies wat de les onderzoekt; ik zeg dat nu nog niet.
- Wie C kiest, denkt dat een processor elke taal begrijpt. Zelfde opvolging.
- Wie D kiest, verwart processor en besturingssysteem (E1.4): het besturingssysteem is ook een programma en heeft ook instructies nodig.
- Na de klik: "Maar jij schrijft `print(b)`. Hoe komt dat bij de processor?" Het rollenspel is het antwoord.
- Tweede vraag, mondeling, een traceervraag uit D1.2 (een eerdere unit): "`n = 4`, daarna `n = n + 1`, daarna `print(n)`. Wat komt er op het scherm?" 5. Ik wacht minstens drie seconden en kies een leerling met een naamstokje. Wie dit fout heeft, ziet nog niet dat een variabele een vakje is waar de nieuwe waarde de oude vervangt; dat heb ik straks nodig bij BEWAAR en cel 0.
- Was minder dan 80% goed bij vraag 1 van het exit-ticket van E1.4 (hoe kan één processor veel programma's tegelijk draaien?), dan besteed ik hier één minuut extra aan de beurten van Spel en Muziek (slide 8 van E1.4) voor ik het spel start.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | De processor kent alleen kaartjes, er moet vertaald worden, en dat kan op twee momenten (zelf ontdekt) | Nog geen namen |
| 1 | 7 | Broncode (wat jij schrijft) en machinecode (wat de processor uitvoert); machinecode hoort bij één soort processor | Nog geen interpreter en compiler |
| 2 | 9, 10, 11 | Interpreter: vertaalt tijdens het draaien. Compiler: vertaalt eerst alles | Geen snelheidsmetingen, geen JIT (alleen in een vwo-opdracht) |
| 3 | 13 | Python vertaalt eerst naar bytecode, een interpreter voert die uit | Niet wat elke bytecode-instructie precies doet, geen stapel |

**Verbinding:** op slide 7 koppel ik elke regel Python aan de kaartjes van de kleine machine uit E1.3 (van weergave naar weergave: dezelfde berekening als broncode en als machinecode). Ik zeg er hardop bij wat anders is: het hekje en TOON.

**Ontdekken (slide 3 tot en met 5, 9 minuten).** Het rollenspel, in groepjes van drie.

1. Rollen: **programmeur** (heeft het programma), **vertaler** (heeft het vertaalblad met patronen en kaartjes) en **processor** (heeft een geheugenblaadje met cel 0 en 1 en een vakje A, en voert alleen kaartjes uit). De processor snapt geen Python.
2. Het programma, drie regels met een vergeten haakje in regel 3:

```python
a = 3 + 4
b = a + 1
print(b
```

3. **Ronde 1 (3 minuten), de vertaler naast de processor.** De programmeur geeft één regel tegelijk. De vertaler zoekt het patroon op, schrijft de kaartjes en geeft ze één voor één aan de processor, die uitvoert en bijhoudt. Dan de volgende regel. Bij regel 3 vindt de vertaler geen patroon. De processor heeft dan al cel 0 en 1 gevuld, maar er is niets getoond. De groepjes turven hoeveel regels er zijn vertaald (3, de derde is mislukt).
4. **Ronde 2 (4 minuten), eerst alles vertalen.** Zelfde programma. De vertaler vertaalt alle regels vooraf op een strook papier en loopt bij regel 3 vast. De programmeur herstelt het haakje, de vertaler maakt de strook af. De processor krijgt de strook en voert hem twee keer uit (geheugenblaadje tussendoor wissen). Hij heeft de vertaler niet meer nodig; die zit achterover. De groepjes turven: 3 vertaalde regels.
5. **Nabespreking (slide 5).** "Wat was het verschil?" Verwacht: de fout was in ronde 2 eerder te zien, er was nog niets uitgevoerd; de vertaler hoefde één keer te werken. Dan: "Stel dat het programma duizend keer moet draaien: wat is dan handiger?"

Ik zeg tot slide 11 niets over interpreter of compiler. Vragen die helpen: "Wie had al werk gedaan toen de fout kwam?", "Wat deed de vertaler in de tweede ronde terwijl de processor werkte?"

## Voordoen (hardop denken)

**Slide 15, 3 minuten.** De vraag: welke vertaalwijze past bij een spel dat twee miljoen mensen op hun telefoon installeren? Ik stel dezelfde drie vragen en laat ze op de slide verschijnen, één klik per vraag:

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Eerste vraag: hoe vaak draait het? Twee miljoen telefoons, elke dag opnieuw. Dan is het zonde om elke keer opnieuw te vertalen. Eens vertalen loont." |
| 2 | "Tweede vraag: wie draait het? Spelers hebben geen Python en geen vertaler. Ik lever dus het eindresultaat, machinecode, niet mijn broncode." |
| 3 | "Derde vraag: welke processor? Een telefoon en een oudere laptop hebben een andere soort. Machinecode hoort bij één soort, dus ik vertaal voor elke soort apart." |

Daarna het tegenvoorbeeld, hardop: "Mijn scriptje dat ik elke dag aanpas en alleen zelf draai: één gebruiker, één processor, dagelijks nieuwe versie. Eens vertalen loont niet, ik wil direct zien of het werkt. Dan past een interpreter beter." Ik zeg erbij: de drie vragen zijn het stappenplan voor opdracht 3.

**Slide 13, demo voor de klas.** Python 3.11 of nieuwer. In de Shell of terminal:

```python
import dis

def stap(a):
    b = a + 1
    return b

dis.dis(stap)
```

De klas voorspelt vóór de demo welke regels verschijnen bij het vergeten haakje, en vóór de tweede demo wat er verandert bij `pritn`. Ik zeg waar ze op moet letten: of "een" en "twee" op het scherm komen. Na afloop verklaart een leerling, gekozen met een naamstokje, het verschil tussen een `SyntaxError` en een `NameError`.

De uitvoer heeft kolommen met regelnummers en positie; ik wijs de vier instructies aan die op de slide staan. Daarna twee bestanden van drie regels: `print("een")`, `print("twee")` en `print("drie"` (haakje vergeten): er verschijnt niets uit regel 1 en 2, alleen de `SyntaxError`. Dan regel 3 vervangen door `pritn("drie")`: nu verschijnen "een" en "twee", pas daarna de `NameError`. Ik leg uit: een vergeten haakje maakt vertalen onmogelijk en Python vertaalt eerst de hele tekst; of een naam bestaat, kan pas bij het uitvoeren.

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Draait machinecode ook op een andere soort processor? | D (nee, de broncode moet opnieuw vertaald) | 1 | Slide 7 nog een keer, bij elke klik vragen: voor welke processor? |
| 2 | 12 | Regel 3 heeft een fout. Waar zie je die vóór de eerste regel draait? | A (bij de compiler) | 2 | Slide 9 nog een keer, tel mee hoeveel regels de interpreter al heeft uitgevoerd |
| 3 | 14 | Wat doet Python met je tekst voordat regel 1 draait? | B (eerst alles vertalen, dan uitvoeren) | 3 | Demo van slide 13 herhalen en vragen: wat is vertaald, wat is uitgevoerd? |
| 4 | 16 | `x = 9 - 4`, `y = x + 1`, `print(y)`: wat laat `TOON 1` zien? | 6 | 1 en 2 | Regel 2 nog eens hardop, dan pas opdracht 1b |

**Begeleide inoefening (slide 16, 5 minuten), werkblad opdracht 1a.**

- Ik loop de code regel voor regel na en noem de waarden van A en de cellen hardop. Haakt een leerling af, dan doe ik die regel nog eens met de kaartjes op het bord.
- Ik doe regel 1: "x = 9 - 4. Eerst LAAD #9, dan AFTREK #4, dan BEWAAR 0, want x is cel 0. Het getal krijgt een hekje, de 0 is een celnummer."
- Wij doen regel 2: de klas zegt de kaartjes en ik schrijf ze op.
- Jij doet regel 3 en de uitvoering op het wisbordje: wat laat `TOON 1` zien? Daarna klik ik het antwoord.
- Als koppeling naar doel 2: "Het programma draait 10 keer. Hoeveel regels vertaalt de interpreter? En de compiler?" (30 en 3)

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A: denkt dat machinecode universeel is; B: verwart geheugen met instructies (E1.2); C: heeft deels gelijk (een ander besturingssysteem eist ook een ander formaat), maar de processor is de eerste voorwaarde.
- Moment 2, antwoord B: draait het om; de interpreter had regel 1 en 2 al uitgevoerd. Antwoord C: kijkt niet naar het moment van vertalen. Antwoord D: denkt dat fouten pas bij het draaien zichtbaar zijn.
- Moment 3, antwoord A: vergeet dat een interpreter de bytecode nog moet uitvoeren, er komt geen machinecode voor de processor uit. Antwoord C: past niet bij wat de demo liet zien. Antwoord D: denkt dat Python direct op de processor draait.
- Moment 4, antwoord 5: de leerling toont cel 0 in plaats van cel 1, of vergeet `TEL #1`. Antwoord 4: de leerling begint met x = 5 en vergeet de laatste optelling te onthouden. Bij antwoord 9 of 8: AFTREK en TEL door elkaar.

## Zelfstandig werken

**Slide 17, 11 minuten.** Begin pas als controle 4 goed ging. Anders eerst opdracht 1b klassikaal en het zelfstandig werken inkorten tot 8 minuten. Er is geen computer nodig voor de les; wie klaar is, begint aan de huiswerkopdracht.

De instructie telt mee in de elf minuten en staat ook op de slide:

- Wat: havo opdracht 1b, 2 en 3; vwo opdracht 2, 3 en 4.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: elf minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Opdracht 5 doe je thuis.
- Klaar: opdracht 5 is huiswerk; begin er alvast aan als je een computer hebt.

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 1b | vastzetting | Zelf vertalen en uitvoeren met kaartjes | in de les | overslaan | 4 |
| 1c | verdieping | Terugvertalen: van kaartjes naar Python | extra | extra | 3 |
| 2 | vastzetting | Tellen: hoeveel regels vertalen interpreter en compiler? | in de les | in de les | 3 |
| 3 | verdieping | Een vertaalwijze kiezen en beargumenteren | in de les | in de les | havo 4, vwo 3 |
| 4 | verdieping | Bytecode lezen en waarom Python dat doet (vwo: a tot en met c in de les, d thuis) | extra | in de les | 5 |
| 5 | vastzetting | `dis` en de twee foutbestanden zelf uitproberen (computer) | huiswerk | huiswerk | 10 (thuis) |

Telt per route: havo 4 + 3 + 4 = 11 minuten; vwo 3 + 3 + 5 = 11 minuten.

Wie bij controle 4 onder de 80% zat, werkt de eerste minuten met mij aan opdracht 1b (de makkelijkste) en gaat daarna zelfstandig verder. Ik geef opmerkingen over de aanpak, geen cijfer: bij opdracht 1b en 2 vraag ik "Wat is je volgende stap?", bij opdracht 3 "Hoe controleer je dat?".

**Huiswerk:** havo opdracht 5 (ongeveer 10 minuten, computer nodig, plus wat in de les niet af kwam); vwo opdracht 5, 4d en wat van opdracht 4 niet af is (ongeveer 15 minuten).

## Afsluiting (exit-ticket)

**Slide 18, 3 minuten, slide 19 de vooruitblik.** Vier vragen op een briefje, naam erop, inleveren bij de deur:

1. Waarom kan de processor niet direct Python uitvoeren? (doel 1)
2. Noem een verschil tussen een interpreter en een compiler. (doel 2)
3. Wat maakt Python van je programma voordat het draait? (doel 3)
4. Wat snap je nog niet helemaal?

Na de les sorteer ik de briefjes op vraag 1 en noteer ik per antwoord het percentage. Vraag 1: goed (de processor kent alleen machinecode) … %, "Python is een andere taal" … %, anders … %. Vraag 2 en 3: goed … %, fout … %. Is bij vraag 1 minder dan 80% goed, dan begin ik E1.6 met één minuut terug naar de kleine machine van E1.3: elke instructie is een kaartje dat de processor kent.

Slide 19 is de vooruitblik: de volgende les gaat over wat er gebeurt als een bericht van jouw computer naar een andere computer moet. Dat doen we met papieren pakketjes (E1.6).

## Differentiatie havo/vwo

- **Havo:** machinecode, de twee vertalers vergelijken en een situatie beargumenteren. Bytecode is een blik, geen toetsstof; opdracht 4 is extra.
- **Vwo:** opdracht 4 vraagt de bytecode van een functie naast de kleine machine te leggen, uit te leggen waarom Python eerst naar bytecode vertaalt (dezelfde bytecode op elke processor, alleen de interpreter is per processor gemaakt), en waarom een vergeten haakje wel en een verkeerd gespelde naam niet vooraf wordt gezien. Ook de vraag naar vertalen tijdens het draaien (just-in-time).
- **Sneller klaar (beide):** opdracht 1c, terugvertalen van kaartjes naar Python.
- **Meer steun nodig:** opdracht 1b met het vertaalblad ernaast; begin met één regel tegelijk.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Wat de processor uitvoert | machinecode | De instructies die één soort processor kent | LAAD #3 | `print(b)` |
| Vertalen tijdens het draaien | interpreter | Vertaalt de regel die aan de beurt is, elke keer dat het programma draait | Thonny voert Python uit | Een bestand dat al machinecode is |
| Vooraf alles vertalen | compiler | Vertaalt alle regels één keer vóór het draaien | Een spel voor twee miljoen telefoons | De Shell van Python |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De processor snapt Python | Antwoord A bij de ophaalvraag | Eerst de kaartjes van de processor laten zien (slide 3) | Slide 7: zelfde regel, kaartjes erbij | Hypothese |
| Machinecode is overal gelijk | Antwoord A bij moment 1 | Bij elke klik van slide 7 vragen "voor welke processor?" | Slide 7: elke soort processor eigen kaartjes; broncode opnieuw vertalen | Hypothese |
| Python is een interpreter, dus regel voor regel | Antwoord C bij moment 3 | Eerst laten voorspellen welke regels verschijnen (demo slide 13) | Demo slide 13: het vergeten haakje stopt alles vooraf | Hypothese |
| Gecompileerd is altijd beter | Zegt dit bij situatie 3b of 3d | De drie vragen van slide 15 steeds stellen | Opdracht 3: bij één gebruiker en dagelijkse aanpassing wint de interpreter | Hypothese |
| Een interpreter hoeft niets te vertalen | Zegt "hij voert gewoon uit" | Beide rondes van het spel naast elkaar zetten (slide 9) | Slide 9: de interpreter vertaalt ook, alleen op een ander moment | Hypothese |
| Een compiler is een programma dat alleen fouten zoekt | Zegt "de compiler controleert de code" | Eerst vragen wat de compiler als resultaat oplevert | De compiler vertaalt; het zoeken naar fouten is een bijwerking | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- E1.5` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket. De wisbordjes dienen de controlemomenten bij doel 1, 2 en 3.
- Per groepje van drie (doel 1 en 2: de leerlingen ontdekken dat vertalen op twee momenten kan): het vertaalblad hieronder, een geheugenblaadje (twee cellen en een vakje A), strookjes papier voor de kaartjes en het programma van drie regels.

| Python | Kaartjes |
| --- | --- |
| `x = n + m` (twee getallen) | LAAD #n, TEL #m, BEWAAR (cel van x) |
| `x = n - m` | LAAD #n, AFTREK #m, BEWAAR (cel van x) |
| `y = x + n` (variabele plus getal) | LAAD (cel van x), TEL #n, BEWAAR (cel van y) |
| `y = x - n` | LAAD (cel van x), AFTREK #n, BEWAAR (cel van y) |
| `print(x)` | TOON (cel van x) |

  In het spel is `a` cel 0 en `b` cel 1. In de slides en op het werkblad is `x` of `p` cel 0 en `y` of `q` cel 1.
- Voor de demo op slide 13: Python 3.11 of nieuwer met de module `dis` (zit in Python), een bestand met drie regels en een bestand met de variant `pritn`. Controleer vooraf dat de computer de uitvoer van `dis.dis` goed laat zien (Thonny toont die in de Shell).
- Wat verschilt per Python-versie. De melding `SyntaxError: '(' was never closed` staat in 3.10 en nieuwer; in 3.9 en ouder staat er `SyntaxError: unexpected EOF while parsing`. De `NameError: name 'pritn' is not defined. Did you mean: 'print'?` heeft de suggestie vanaf 3.10. De uitvoer van `dis.dis` verschilt per versie (3.11 en 3.12 tonen links ook de positie 0, 2, 4, 6, 10, 12, 14; 3.13 laat die weg; alle drie beginnen met `RESUME`, en 3.13 voegt twee opeenvolgende `LOAD_FAST`-instructies soms samen tot `LOAD_FAST_LOAD_FAST`); de ingekorte vier instructies van `b = a + 1` zijn in 3.11, 3.12 en 3.13 gelijk. Gecontroleerd met Python 3.11, 3.12 en 3.13 (7 december 2026).
- Feiten voor de docent: C, C++ en Rust worden meestal gecompileerd naar machinecode; Java vertaalt naar bytecode voor de Java Virtual Machine; telefoons hebben meestal een ARM-processor, oudere laptops en veel desktops een x86-64-processor, nieuwere Macs ook ARM; Thonny gebruikt standaard CPython (bron: Oracle, The Java Virtual Machine Specification (docs.oracle.com); The Rust Programming Language (doc.rust-lang.org); Thonny (thonny.org); Apple Newsroom (apple.com), https://docs.oracle.com/javase/specs/index.html, geraadpleegd 2026-12-08).
- Slide 7, 9, 10 en 13 zijn click-driven (`<Vertaal>` en `<Vertaling>`): klik in het venster dat de klas ziet; terug en springen werkt.

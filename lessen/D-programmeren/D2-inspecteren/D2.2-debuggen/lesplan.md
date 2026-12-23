# Lesplan D2.2: Debuggen, soorten fouten en een aanpak

Drie keer hetzelfde programma, drie keer kapot. De ene versie start niet, de andere stopt halverwege en de derde loopt gewoon door, met een verkeerde uitkomst. Welke is het gevaarlijkst? De leerlingen herkennen drie soorten fouten en lezen een foutmelding van onder naar boven. Voor de lastigste soort, de denkfout zonder melding, leren ze een aanpak in vijf stappen.

| | |
| --- | --- |
| **Code** | D2.2 |
| **Domein** | D Programmeren, subdomein D2 Inspecteren en aanpassen |
| **Eindtermen** | D2 (structuur en werking van gegeven programmacomponenten uitleggen, en ze aanpassen na evaluatie), A5 (hulpmiddelen gebruiken: de foutmeldingen van Python) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Fable 5.2; nagekeken: Claude Fable 5.2 |
| **Vorige les** | D2.1 Code lezen: voorspel de uitvoer |
| **Volgende les** | D2.3 Testen: testgevallen en randen |
| **Voorkennis** | een foutmelding lezen: regelnummer, pijltje, laatste regel (D1.1); `NameError` (D1.2), `TypeError` en `input()` geeft tekst (D1.3), `IndexError` (D1.13), `KeyError` (D1.16); een test met invoer en verwachte uitkomst (D1.9, D1.19); het zoekgebied (D1.23); functies die elkaar aanroepen en de bladwijzer bij de aanroep (D1.10, D1.11); het hoger-of-lagerspel (D1.9); eerst kijken, dan sporen, dan benoemen (D2.1) |

## Leerdoelen

Aan het eind van de les kan de leerling:

1. van een fout **benoemen** of het een syntaxfout, een uitvoeringsfout of een denkfout is, aan het moment waarop je hem merkt: vóór de start, onderweg met een melding, of pas aan de uitkomst (begrijpen). Je laat het zien bij controle 1 en exit-ticket vraag 1.
2. in een foutmelding met meerdere blokken **aanwijzen** wat er misging, op welke regel het programma stukging en welke aanroep daarheen leidde (toepassen). Je laat het zien bij controle 2, exit-ticket vraag 2 en opdracht 3d.
3. een denkfout **opsporen** in vijf stappen: naspelen, inperken met een print, vermoeden, herstellen en opnieuw testen (toepassen). Je laat het zien bij controle 3 en 4, exit-ticket vraag 3 en opdracht 1 en 4.

De doelen komen op slide 6, na de drie kapotte programma's: de klas ziet eerst zelf dat fouten zich op drie momenten laten merken.

Vaste woorden: **syntaxfout**, **uitvoeringsfout** (noem één keer "runtime error") en **denkfout** (noem één keer "logische fout"). **Debuggen** is fouten opsporen en herstellen. Een **blok** van een foutmelding is een regel `File ... line ...` met de coderegel eronder; het woord **traceback** noem je één keer, bij slide 9. **Verwacht** en **gekregen** gebruikt D2.3 ook.

Twee woorden betekenen iets anders dan in D1. **Naspelen** was daar een programma op het bord uitvoeren; hier is het stap 1: de fout opnieuw laten gebeuren met een invoer die je zelf kiest. Zeg dat op slide 11. En omdat een melding nu meerdere regelnummers heeft, begint het lezen bij de laatste regel; zeg dat op slide 9.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag bij een `NameError` | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 5 | Laat drie kapotte versies voorspellen, onthult ze | Voorspelt in tweetallen |
| 0:10 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:11 | Uitleg: drie soorten | 7 | Geeft de soorten een naam | Koppelt de versies aan een naam |
| 0:13 | Controle 1 | 8 | Wisbordvraag: welke soort? | Schrijft een letter op |
| 0:15 | Voordoen: melding lezen | 9 | Leest een melding van onder naar boven | Zegt bij elk blok de regel |
| 0:20 | Controle 2 | 10 | Wisbordvraag bij een nieuwe melding | Schrijft een letter op |
| 0:22 | Voordoen: vijf stappen | 11 | Zoekt hardop een denkfout | Voorspelt wat elke print laat zien |
| 0:29 | Controle 3 | 12 | Wisbordvraag over inperken | Schrijft een letter op |
| 0:31 | Begeleide inoefening, controle 4 | 13 | Doet 1a voor, laat dan los | Opdracht 1a tot en met 1c |
| 0:36 | Zelfstandig werken | 14 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:45 | Afsluiting | 15 en 16 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 11: 7 minuten, en de klas voorspelt vóór klik 3 en 4 wat de print laat zien.

> **Loopt de les uit?** Sla op slide 9 klik 3 over (het middelste blok). Is dat niet genoeg, vertel klik 4 op slide 11 in één zin en kort het zelfstandig werken in; havo maakt opdracht 3 dan thuis. Sla controle 4 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Een `NameError` met een typfout: waar kijk je het eerst? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: A (regel 3, een naam is verkeerd getypt).
- B: leest de melding niet en begint bovenaan in het programma.
- C: leest het regelnummer wel, de laatste regel niet.
- D: denkt dat het programma doorloopt. Een melding betekent dat het gestopt is.

Zeg daarna: "Deze fout wijst Python zelf aan. Vandaag gaat het over fouten waarbij Python minder helpt." Vraag mondeling: "Een lijst heeft vier elementen. Welke melding krijg je bij `lijst[4]`?" Een `IndexError`, want het laatste element heeft index 3; dat komt terug bij het exit-ticket.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Fouten merk je op drie momenten, en de gevaarlijkste geeft geen melding | Namen |
| 1 | 7 | De soorten heten syntaxfout, uitvoeringsfout en denkfout | Alle foutnamen van Python; `try` |
| 2 | 9 | Een melding lees je van onder naar boven; waar het stukgaat is niet altijd de oorzaak | Meldingen uit bibliotheken |
| 3 | 11 | Een print halverwege zegt in welke helft de denkfout zit | De debugger van de editor; testgevallen kiezen (D2.3) |

**Slides 3 tot 5, 7 minuten.** Zeg tot slide 5 niets over soorten fouten.

1. Slide 3: het werkende programma. Op het werkblad (Ontdekken) staan drie versies met telkens één andere regel.
2. Tweetallen, vier minuten: vraag a van Ontdekken. Helpende vraag: "Tot welke regel komt de computer?"
3. Slide 4: per versie eerst handen ("Wie dacht dat `Som:` op het scherm komt?"), dan klikken.
4. Vraag d: "Welke fout is het gevaarlijkst?" Twee leerlingen antwoorden met een reden. Dan slide 5.

**Slide 7, 2 minuten.** Geef de drie versies een naam. Vraag: "Bij welke soort helpt Python je het meest? En het minst?"

**Verbinding:** de blokken op slide 9 zijn de bladwijzers van aanroepen uit D1.10. Het inperken op slide 11 is hoger of lager uit D1.9, en maakt het zoekgebied uit D1.23 kleiner.

## Voordoen (hardop denken)

Noem bij code de waarden hardop. Kan de klas niet zeggen wat een print laat zien, ga dan een klik terug en laat een leerling de verwachte waarde narekenen.

**Slide 9, 5 minuten.** Vraag vóór de eerste klik: "Welke soort fout?" Boven de melding staat `Sam 7.0`, dus het programma was gestart: een uitvoeringsfout.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "In D1.1 zocht je eerst het regelnummer. Hier staan er drie. Daarom begin ik onderaan: delen door nul." |
| 2 | "Het blok erboven zegt waar het stukging: regel 5, in gemiddelde. len(cijfers) was dus 0." |
| na 2 | "Is regel 5 fout? Het is een prima regel. Hij kreeg een lege lijst. Van wie?" |
| 3 | "Een blok hoger: wie riep gemiddelde aan? Regel 8, in toon_rapport." |
| 4 | "En wie riep toon_rapport aan? Regel 11, met een lege lijst. Daar zit de oorzaak." |
| na 4 | "Waar het stukgaat, zit niet altijd de fout. De melding geeft je het spoor terug." |

Zeg erbij dat op hun eigen scherm onder sommige regels nog streepjes en dakjes staan.

**Slide 11, 7 minuten.** De eis: het eindcijfer is het gemiddelde van je cijfers, zonder het laagste cijfer. Eén klik per stap.

| Klik | Stap | Wat je zegt |
| --- | --- | --- |
| 1 | Naspelen | "Ik kies 6, 4 en 8. De 4 valt af: 14 gedeeld door 2 is 7. Ik krijg 4,67." |
| 2 | Inperken | "Een print na de lus. Ik verwacht laagste 4 en totaal 18." |
| 3 | Inperken | "Klopt. Tot en met regel 7 is alles goed. Van negen regels zijn er nog twee over." |
| 4 | Inperken | "Een print na regel 8. Ik verwacht 18 min 4 is 14. Klopt ook." |
| 5 | Vermoeden | "14 wordt gedeeld door 3, want er zijn 3 cijfers. Maar er tellen er maar 2 mee." |
| 6 | Herstellen | "Ik verander één ding: delen door één minder. De prints haal ik weg." |
| 7 | Opnieuw testen | "Weer 6, 4 en 8: 7.0. En 8, 2, 6 en 10: 24 gedeeld door 3 is 8.0." |

Vóór klik 3 en 4 zegt de klas wat de print laat zien. Na klik 3 legt een leerling uit waarom de fout in regel 8 of 9 zit.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Het programma vraagt je leeftijd en stopt met een melding. Welke soort? | B (uitvoeringsfout) | 1 | Terug naar slide 7, de drie versies samen benoemen |
| 1b | 8 | Een programma start en print `3.0` terwijl het `4.0` moest zijn. Is dat een uitvoeringsfout, ja of nee? | Nee | 1 | Slide 4, klik 3: een denkfout geeft geen melding |
| 2 | 10 | Op welke regel ging dit programma stuk? | D (regel 4) | 2 | Terug naar slide 9, klik 1 en 2 |
| 3 | 12 | De print halverwege klopt. Waar zit de fout? | C (onder de print) | 3 | Terug naar slide 11, klik 3 |
| 3b | 12 | Is iets veranderen tot het werkt inperken, ja of nee? | Nee | 3 | Slide 11: inperken is met een print weten in welke helft de fout zit |
| 4 | 13 | Op welke regel zit de fout in `korting_prijs`? | 10 | 3 | De drie prints samen nalopen en wegstrepen |

Wat een fout antwoord betekent:

- Moment 1, A: denkt dat elke melding een syntaxfout is. Vraag: "Is het programma begonnen?" C: let niet op het moment; een denkfout geeft geen melding.
- Moment 1b, ja: de leerling denkt dat elke fout een melding geeft. Moment 3b, ja: de leerling haalt inperken en proberen door elkaar.
- Moment 2, B (regel 6): leest van boven naar beneden en stopt bij het eerste regelnummer. A of C: heeft de melding niet gelezen.
- Moment 3, A: draait de redenering om. D: vergeet dat de uitkomst nog steeds fout is.
- Moment 4, 9: wijst de regel met het woord korting aan, maar die print klopte. 7 of 8: zoekt op gevoel.

**Slide 13, 5 minuten: werkblad opdracht 1.**

1. 1a doe je voor op het bord; de klas zegt voor. Verwacht 45.0, gekregen 30.
2. De eerste print van 1b in tweetallen.
3. De andere twee prints en 1c alleen.
4. Klik: het regelnummer op het wisbordje (moment 4).

## Zelfstandig werken

**Slide 14, 9 minuten.** Begin pas als moment 4 goed ging; doe anders eerst 1d tot en met 1f klassikaal. De eerste twee minuten werkt iedereen alleen. Wie bij moment 4 fout zat, maakt 1d tot en met 1f met jou.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 1d tot en met 1f | Vermoeden, herstel en test van opdracht 1 | in de les | in de les |
| 2 | Zes situaties: welke soort fout? | in de les | overslaan |
| 3a tot en met 3d | Een melding met drie blokken lezen | in de les | in de les |
| 3e en 3f | De oorzaak en het herstel | huiswerk | huiswerk |
| 4 | Zelf een denkfout opsporen op de computer, met een logboek | huiswerk (4a tot en met 4d) | in de les, rest thuis |
| 5 | Drie fouten in één programma | extra | huiswerk |
| 6 | Een fout verstoppen voor je buur | extra | extra |

Huiswerk: havo ongeveer 20 minuten, vwo ongeveer 25 minuten, allebei deels op de computer.

Loop eerst langs wie bij moment 4 geen 10 had. Vraag: "Waarom zet je de print juist daar?" Wie roept "hij doet het niet", krijgt drie vragen terug: "Welke soort fout? Wat verwachtte je? Waar heb je een print gezet?"

## Afsluiting (exit-ticket)

**Slide 15, 4 minuten.** Een melding met twee blokken en drie vragen, op een briefje met naam, inleveren bij de deur.

1. Welke soort fout is dit? (doel 1: een uitvoeringsfout, het programma was gestart)
2. Op welke regel ging het stuk? (doel 2: regel 9, het onderste blok; 12 is de aanroep)
3. Je krijgt 12, je verwachtte 15. Wat doe je eerst? (doel 3: naspelen met een kleine, vaste invoer; daarna een print halverwege)

Wie bij vraag 3 "de code doorlezen" of "het vragen" schrijft, heeft de aanpak nog niet. Is minder dan 80% goed bij vraag 1 of 3, begin D2.3 dan met de drie soorten of de vijf stappen.

**Slide 16, 1 minuut.** "Vandaag wist je al dat er een fout was. Volgende les kies je de invoer waarmee je een fout vindt voordat iemand anders hem vindt."

## Differentiatie havo/vwo

- **Havo:** de drie soorten herkennen (opdracht 2) en een melding lezen (opdracht 3). In opdracht 1 staan de prints al klaar; zelf prints zetten komt thuis in opdracht 4.
- **Vwo:** zet in de les zelf prints (opdracht 4) en vindt in 4e tot en met 4g een tweede fout die alleen op de grens van 5,5 zichtbaar is: de aanloop naar D2.3. Thuis opdracht 5.
- **Sneller klaar:** opdracht 6.
- **Meer steun nodig:** opdracht 1 nog een keer op het bord met `[40, 10]`, daarna opdracht 2.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Fout onderweg met een melding | uitvoeringsfout | Het programma start, stopt op een regel en geeft een melding | `ZeroDivisionError` op slide 9 | Een programma dat niet start |
| Fout zonder melding | denkfout | Het programma doet wat er staat, niet wat je bedoelde | `Gemiddelde: 3.0` op slide 4 | Een typfout in een naam |
| Het zoekgebied kleiner maken | inperken | Met een print halverwege weten in welke helft de fout zit | De print na regel 7 op slide 11 | Iets veranderen tot het werkt |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De fout zit op de plek die de melding aanwijst | Moment 2, B | "Is regel 5 fout?" (slide 9) | Slide 9, klik 4: de oorzaak zit bij de aanroep | [Marceau e.a. (2011)](https://doi.org/10.1145/2048237.2048241), §3 (interviews: "look inside here for the problem") |
| Debuggen is iets veranderen tot het werkt | Verandert drie dingen tegelijk | Eerst het vermoeden met "want" (slide 11) | "Welke van de drie hielp?" | [Michaeli en Romeike (2019)](https://doi.org/10.1109/educon.2019.8725282), samenvatting; [Murphy e.a. (2008)](https://doi.org/10.1145/1352135.1352191), samenvatting |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, naamstokjes, briefjes voor het exit-ticket.
- Computers met Python 3 voor opdracht 4 (vwo in de les, havo thuis) en opdracht 5. Zet het programma van opdracht 4 zo mogelijk klaar.
- Slide 9 en 11 zijn animaties. Je kunt erin terugklikken of naar een slide springen: het beeld blijft hetzelfde.
- De foutmeldingen zijn die van Python 3.11 en nieuwer (nagelopen met 3.11, 3.12 en 3.13 op 6 december 2026). Wat verschilt:
  - De streepjes en dakjes onder coderegels verschillen per versie; daarom zijn ze weggelaten uit de meldingen met meerdere blokken (slide 9, 10 en 15, opdracht 3).
  - Python 3.10 zet geen streepjes en dakjes onder een uitvoeringsfout.
  - Python 3.9 en ouder: versie 1 van Ontdekken geeft `SyntaxError: invalid syntax`, de hint `Did you mean` ontbreekt, en in opdracht 2 heten situatie 1 en 4 `SyntaxError: unexpected EOF while parsing` en `IndentationError: expected an indented block`.
  - Op het scherm staat bij `File` het volledige pad; de slides tonen alleen de bestandsnaam.

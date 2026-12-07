# Lesplan C4.1: Tellen met twee cijfers

| | |
| --- | --- |
| **Code** | C4.1 |
| **Domein** | C Informatie, subdomein C4 Standaardrepresentaties |
| **Eindtermen** | C4 (standaardrepresentaties van getallen gebruiken en aan elkaar relateren) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | C3.2 Representaties vergelijken |
| **Volgende les** | C4.2 Hexadecimaal en omrekenen |
| **Voorkennis** | de waarde van een plek in een gewoon getal (onderbouw wiskunde), `**` voor machten (D1.4), `int()` en tekst tussen aanhalingstekens (D1.3) |

Aanname over de buren: ik neem aan dat C3.1 en C3.2 laten zien dat dezelfde gegevens in verschillende vormen kunnen staan, en dat een representatie een keuze is. Ik bouw er niet op: de les begint met een gewoon getal en een kaartenspel. Ik neem ook aan dat C4.2 hexadecimaal als afkorting van vier bits behandelt, dat C4.3 negatieve getallen en kommagetallen doet, en dat C4.4 tot en met C4.6 tekst, beeld en geluid als rijen bytes laten zien. Daarom zeg ik in deze les alleen dat tekst, beeld en geluid ook uit bits bestaan, en laat ik het daarbij.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een binair getal van hoogstens 8 bits omzetten naar een decimaal getal door de waarden van de enen op te tellen;
2. een decimaal getal van 0 tot en met 255 omzetten naar binair door steeds de grootste waarde af te trekken die past;
3. uitleggen wat een bit en een byte zijn, en uitrekenen hoeveel getallen je met n bits kunt maken (2 tot de macht n) en wat het grootste is (dat getal min 1).

Waarom dit ertoe doet: een computer kent alleen aan en uit. Getallen, tekst, beeld en geluid worden uiteindelijk allemaal rijen nullen en enen. Wie begrijpt hoe een getal in bits staat, snapt de rest van dit blok en ziet waarom een computer soms "overloopt".

De doelen komen op slide 7, na het kaartenspel. Dat is een bewuste keuze: de leerlingen vinden eerst zelf dat elk getal één combinatie van open en dichte kaarten heeft, daarna krijgt het een naam en zeg ik wat ze ermee gaan kunnen.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over plekwaarde, wisbordjes | Schrijft een letter, steekt het bordje op |
| 0:03 | Ontdekken | 3, 4, 5, 6 | Legt de regels van het kaartenspel uit, bedient de kaarten, geeft het idee de naam bit | Maakt in tweetallen getallen met de kaarten, zegt wat ze vonden |
| 0:12 | Leerdoelen | 7 | Benoemt de drie doelen en het waarom | Luistert |
| 0:13 | Uitleg stap 1 en voordoen | 8, 9 | Leest 1011 hardop, daarna wisbordvraag | Zegt de zin mee, schrijft een letter |
| 0:18 | Uitleg stap 2 en voordoen | 10, 11 | Zet 13 om, daarna wisbordvraag | Zegt de zin mee, schrijft een letter |
| 0:25 | Uitleg stap 3 | 12, 13 | Voorspelt en laat verdubbelen, wisbordvraag | Voorspelt, schrijft een letter |
| 0:29 | Hulpmiddel | 14 | Laat Python narekenen | Voorspelt de uitvoer |
| 0:31 | Begeleide inoefening | 15 | 2a op het bord, daarna loslaten, wisbordje bij 2c | Werkblad opdracht 2 |
| 0:37 | Zelfstandig werken | 16 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 17, 18 | Exit-ticket, vooruitblik | Vult briefje in |

De tijden tellen op tot 50 minuten: 3 + 9 + 1 + 5 + 7 + 4 + 2 + 6 + 9 + 4 = 50.

Loopt de les uit: sla de Python-slide 14 over (opdracht 5 blijft huiswerk), laat in de begeleide inoefening 2b vervallen en kort het zelfstandig werken in tot opdracht 3a en 3b. Het exit-ticket en controle 4 sla ik nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag over plekwaarde: in 3407 telt de 4 voor hoeveel? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (400).
- Wie A (4) kiest, leest de cijfers los en kijkt niet naar de plek.
- Wie D (4000) kiest, telt de plek van links verkeerd: 3407 heeft de 4 bij de honderdtallen.
- Wie C (40) kiest, telt de plekken verkeerd van rechts.
- Vervolgvraag, mondeling: "Waarom is elke plek tien keer zoveel als de plek rechts ervan?" Omdat we tien cijfers hebben. Dat zeg ik hier met opzet: vandaag hebben we er twee.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5, 6 | Elk getal is op precies één manier te maken met open en dichte kaarten van 1, 2, 4, 8 (zelf ontdekt) | Nog geen namen, geen nullen en enen |
| 1 | 8 | Een binair getal lees je door de waarden van de enen op te tellen | Nog niet andersom |
| 2 | 10 | Een getal omzetten: begin bij de grootste kaart, vraag of hij past, trek hem af | Geen delen door 2 (vwo, opdracht 6) |
| 3 | 12 | n bits geven 2 tot de macht n getallen, van 0 tot en met dat getal min 1; acht bits is een byte | Geen kilobyte en megabyte, geen negatieve getallen of kommagetallen (C4.3) |

Slide 14 (Python) brengt geen idee maar een controlemiddel: `bin()` en `int(tekst, 2)`.

**Ontdekken (slide 3 tot en met 6, 9 minuten).**

1. Slide 3 (1 minuut). Ik leg de regels uit met het kaartenspel: vier kaarten met 1, 2, 4 en 8 stippen, elke kaart ligt open of dicht, je telt de stippen die je ziet. Ik doe er twee voor: 8 en 1 open is 9, 4 en 2 open is 6.
2. Slide 4 (4 minuten). In tweetallen, op papier (werkblad opdracht 1): maak 11 en 6, kan 11 op twee manieren, wat is het grootste getal, mist er een getal daaronder. Ik loop rond en luister. Wie vastloopt, vraag ik: "Waarom die kaart open?"
3. Slide 5 (3 minuten). Ik bedien de kaarten in het venster dat de klas ziet. De klas zegt wat ze vonden: 11 is 8, 2 en 1. Het grootste getal is 15. Er ontbreekt niets tussen 0 en 15. Ik controleer "kan 11 ook zonder de 8?" samen. Dan voorspellen: hoeveel getallen met een vijfde kaart? Klik op "Kaart erbij": 32.
4. Slide 6 (1 minuut). Pas nu de namen: bit, binair, decimaal.

Ik zeg tot slide 6 niets over bits, nullen en enen. Vragen die helpen: "Waarom die kaart?", "Wat weet je over de kaarten die dicht liggen?"

## Voordoen (hardop denken)

**Slide 8, 4 minuten.** 1011 lezen. Eén klik per kaart. Ik zeg elke keer dezelfde zin, zodat de leerlingen het patroon horen: "Is de kaart open of dicht? Telt hij mee?"

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Het eerste cijfer is een 1. Dat is de kaart met 8, en die is open. Telt hij mee? Ja, 8." |
| 2 | "Het tweede cijfer is een 0. Dat is de kaart met 4, en die is dicht. Telt hij mee? Nee." |
| 3 | "Een 1: de kaart met 2 is open. Hij telt mee, 2." |
| 4 | "Een 1: de kaart met 1 is open. Hij telt mee, 1. Samen: 8 plus 2 plus 1 is 11. Dit was jullie getal van net." |

Vanaf klik 3 zegt de klas de zin mee. Ik benoem dat het cijfer links het zwaarst telt, net als bij 3407.

**Slide 10, 5 minuten.** 13 omzetten. Eén klik per kaart, vier kaarten. Ik zeg elke keer dezelfde zin: "Past deze kaart in wat er nog bij moet? Zo ja: open, en ik trek hem af."

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Ik zet 13 om. Ik begin bij de grootste kaart. Past 8 in 13? Ja. Open. 13 min 8 is 5: er moet nog 5 bij." |
| 2 | "Past 4 in 5? Ja. Open. 5 min 4 is 1." |
| 3 | "Past 2 in 1? Nee. Dicht. Er moet nog steeds 1 bij. Een dichte kaart schrijf ik wel op: een 0." |
| 4 | "Past 1 in 1? Ja. Open. Er moet niets meer bij. Dat is 1101." |

Daarna zeg ik: "Ik controleer door terug te lezen: 8 plus 4 plus 1 is 13." Dat laat ik de klas altijd doen.

**Slide 12, 3 minuten.** Verdubbelen. Ik laat voorspellen voor ik klik: "Met 4 bits zijn het 16 getallen. Hoeveel met 8?" Elke klik komt er een kaart bij links, en ik wijs op de gele rij: 2, 4, 8, 16, 32, 64, 128, 256. Bij klik 7: "Acht bits samen noemen we een byte. Dat zijn 256 getallen, van 0 tot en met 255, want de 0 telt mee."

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | Welk getal is 1101? | C (13) | 1 | Terug naar slide 8, klik 1 tot en met 4 met 1101, klas zegt de zin |
| 2 | 11 | Welk binair getal is 22 (kaarten 16, 8, 4, 2, 1)? | B (10110) | 2 | Nog één getal op het bord (19), regel voor regel |
| 3 | 13 | Hoeveel getallen met 6 bits? | A (64) | 3 | Terug naar slide 12, klik 6 en 7 |
| 4 | 15 | Zet 37 om naar binair (wisbordje, schrijven) | 100101 | 2 | Samen 2c nog eens uitschrijven, zelfstandig werken beperken tot opdracht 3a en 3b |

**Begeleide inoefening (slide 15, 6 minuten), werkblad opdracht 2.** Drie getallen met de kaarten van 32 tot 1.

- 2a (6): ik schrijf de regels op het bord, de klas zegt voor (ik doe, jullie helpen).
- 2b (19): in tweetallen (wij doen).
- 2c (37): alleen (jij doet). Daarna op het wisbordje, klik op de slide voor het antwoord.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A (3): de leerling telt het aantal enen. De plek bepaalt de waarde, niet het aantal.
- Moment 1, antwoord B (11): de leerling leest van rechts naar links (1011 is 11).
- Moment 1, antwoord D (1101): de leerling leest het als een gewoon getal. Vraag: "Welke kaarten liggen open?"
- Moment 2, antwoord A (10101): de leerling zet de laatste 1 bij de kaart van 1 in plaats van bij die van 2 (dat is 21).
- Moment 2, antwoord C (11010): de leerling zet de 8 open waar de 4 hoort (dat is 26).
- Moment 2, antwoord D (01101): de leerling schrijft de kaarten van rechts naar links op (dat is 13).
- Moment 3, antwoord B (36): de leerling rekent 6 keer 6, de macht omgedraaid. Antwoord C (12): 6 keer 2. Antwoord D (128): 2 tot de macht 7, een bit te veel.
- Moment 4, antwoord 10101 (21): de leerling laat een 0 weg, vijf cijfers voor zes kaarten. Antwoord 100100 (36): de leerling laat de laatste 1 vallen terwijl er nog 1 bij moest.

## Zelfstandig werken

**Slide 16, 9 minuten.** Alleen starten als moment 4 goed ging. Anders eerst 2c klassikaal en iedereen doet alleen opdracht 3a en 3b.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 3a | Vier binaire getallen naar decimaal (2 minuten) | in de les | in de les |
| 3b | Omzetten naar binair: havo 9, 20, 45 (4 minuten), vwo 45, 100, 200 (3 minuten) | in de les | in de les |
| 3c | Sam denkt dat meer enen een groter getal is (1 minuut) | in de les | overslaan |
| 4 | Bits en bytes: aantallen en grootste getal (2 minuten voor a tot en met c) | in de les | in de les |
| 4d | Honderd levels: hoeveel bits (1 minuut) | extra | huiswerk |
| 6 | Delen door 2 met `//` en `%` (4 minuten voor a en b) | geen | in de les, c en d thuis |
| 5 | Python controleert (computer starten kost zelf al twee minuten) | huiswerk | huiswerk |
| 7 | Tellen op je vingers | extra | extra |

Haalbaarheid: havo doet 3a, 3b, 3c en 4a tot en met 4c in ongeveer negen minuten. Vwo doet 3a (1 minuut), 3b (3 minuten), 4 (2 minuten) en 6a en 6b (3 minuten). Opdracht 5 vraagt een computer en is daarom voor beide routes huiswerk.

Huiswerk: havo ongeveer 15 minuten (opdracht 3b afmaken, opdracht 5), vwo ongeveer 20 minuten (opdracht 4d, 5, 6c en 6d).

Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Wat ik veel zie: het aantal enen tellen in plaats van de plekken optellen, en de nul bij een dichte kaart vergeten bij het opschrijven.

## Afsluiting (exit-ticket)

**Slide 17, 3 minuten.** Vier vragen op een briefje, naam erop, inleveren bij de deur:

1. Zet 10110 om naar decimaal. (doel 1; antwoord: 22)
2. Zet 25 om naar binair. (doel 2; antwoord: 11001)
3. Wat is het grootste getal in één byte? Waarom? (doel 3; antwoord: 255, want een byte heeft 256 getallen en 0 telt mee)
4. Wat snap je nog niet helemaal?

Na de les sorteer ik de briefjes op vraag 2. Dat bepaalt de start van C4.2: bij veel foute antwoorden begin ik daar met één omzetting op het bord.

Slide 18 is de vooruitblik (1 minuut): acht cijfers voor één byte is veel om over te schrijven, en je schrijft er snel een fout in. Volgende les gaat over korter opschrijven.

## Differentiatie havo/vwo

- **Havo:** omzetten met de kaarten, tot en met 8 bits, en uitrekenen hoeveel getallen n bits geven. Opdracht 3c (meer enen is niet groter) hoort bij de basis.
- **Vwo:** daarnaast de tweede omzetmethode met delen door 2 (`//` en `%` uit D1.4), met de redenering waarom de resten de bits van rechts naar links geven (opdracht 6), en berekenen hoeveel bits een gegeven aantal mogelijkheden nodig heeft (opdracht 4d).
- **Sneller klaar (beide):** opdracht 7, tellen op je vingers, en opdracht 5 als de computer er al staat.
- **Meer steun nodig:** opdracht 2 heeft de kaarten van 32 tot 1 al voorgedrukt, en 3b mag met de kaarten ernaast worden gemaakt.

## Misconcepties

| Misconceptie | Hoe je hem herkent | Wat helpt |
| --- | --- | --- |
| Het aantal enen bepaalt de waarde | Antwoord A bij moment 1; opdracht 3c fout | Slide 8: de plek telt, 1000 is veel meer dan 0111 |
| Van rechts naar links lezen | Antwoord B bij moment 1, antwoord D bij moment 2 | De kaart van 8 staat links, net als de duizendtallen bij 3407 |
| De nul mag je weglaten | 10101 voor 37, of een nul tussen de enen weg | Slide 10 klik 3: een dichte kaart is een 0 en hoort erbij |
| 256 is het grootste getal in een byte | Exit-ticket vraag 3 | Slide 12: 256 getallen, maar 0 is er een van |
| Binair is een ander soort getal | "Is 1101 een ander getal dan 13?" | Het is hetzelfde getal in een andere schrijfwijze, zoals 13 en XIII |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- C4.1` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Optioneel: vier A4-bladen met 1, 2, 4 en 8 grote stippen (op de achterkant niets) om voor de klas vast te houden of op te hangen.
- Computers met Python (bijvoorbeeld Thonny) voor opdracht 5 en 6d, mag thuis.
- Slide 3 en 5 zijn interactief (de kaarten klik je zelf open en dicht) en hangen niet aan het kliknummer. Bedien ze in het venster dat de klas ziet, niet in de presentatorweergave. Slide 8, 10, 12 en 14 hangen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld.
- `bin()` en `int(tekst, 2)` werken in elke Python 3. Er staan geen foutmeldingen in deze les.

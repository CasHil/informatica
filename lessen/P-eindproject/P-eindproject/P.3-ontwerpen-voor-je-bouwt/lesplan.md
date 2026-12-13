# Lesplan P.3: Ontwerpen voor je bouwt

| | |
| --- | --- |
| **Code** | P.3 |
| **Domein** | P Eindproject kern, les 3 van 12 |
| **Eindtermen** | A1 (ontwerpen en ontwikkelen: een ontwerp maken met schetsen, gegevens, functies en een architectuur in lagen, voordat er wordt gebouwd) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten; les 3 van het eindproject (P.1 tot en met P.12) |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | P.2 Eisen opstellen |
| **Volgende les** | P.4 Samenwerken: taken, planning en versiebeheer |
| **Voorkennis** | de eisenlijst uit P.2 (moet-eisen met criteria); een kaart per ding en een lijst van dictionaries (C2.1, D1.16, D1.17); de functiekaart: naam, erin, eruit (D1.19); `print` tegenover `return` (D1.11); bestanden lezen en schrijven met `open` (D1.18); de drie vragen van een interface: wat kan ik hier doen, wat gebeurt er nu, wat als ik iets fout doe (F1.1); de drie lagen fysiek, logisch en toepassing (E1.1) |

**Aanname over de buren.** De groepen hebben een eisenlijst uit P.2 met vier tot zes moet-eisen. Een groep zonder eisenlijst ontwerpt vandaag met Noors vier moet-eisen uit P.2 (reacties invoeren, tonen wie komt, melden of er genoeg spelers zijn, bewaren in een bestand). E1.1 heeft de drie lagen behandeld. P.4 verdeelt de taken met dit ontwerp.

**Het project.** Deze les levert mijlpaal 3 op, het ontwerp (onderdeel 3 van het eindproject, 10 procent, samen). Lees het buiten de les en geef schriftelijk terugkoppeling.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een functiekaart **schrijven** waar een ander mee kan werken (toepassen): naam, erin, eruit (met het soort) en een voorbeeld met echte waarden. Je laat het zien door een kaart van je eigen product te schrijven waar de buurgroep een aanroep van kan maken;
2. een schets van een scherm **maken** (toepassen) die de drie vragen beantwoordt: wat kan ik hier doen, wat gebeurt er nu, wat als ik iets fout doe. Je laat het zien door bij een schets de ontbrekende vraag aan te wijzen en voor je eigen product op te schrijven wat de gebruiker na een foute invoer ziet;
3. de onderdelen van het eigen product **indelen** in de drie lagen (toepassen) en zeggen welke laag verandert als er iets verandert. Je laat het zien door te zeggen welke laag verandert bij een nieuwe functie en bij een nieuwe laptop.

De doelen komen op slide 6, nadat de klas heeft gezien dat twee goede functies niet op elkaar passen. Zeg erbij waarom: "Drie of vier mensen bouwen straks tegelijk. Een ontwerp is wat jullie elkaar beloven."

Dit is een projectles: er komt geen Python bij en niemand typt.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over gegevens | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 5 | Laat twee functies koppelen | Voorspelt, ziet de foutmelding |
| 0:11 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:12 | Uitleg en controle 1 | 7 en 8 | De functiekaart, wisbordvraag | Schrijft een letter op |
| 0:16 | Voordoen en controle 2 | 9 en 10 | Een schets met de drie vragen | Zegt de vraag mee, schrijft een letter op |
| 0:21 | Voordoen en controle 3 | 11 en 12 | Het product in drie lagen | Zegt de laag, schrijft een letter op |
| 0:27 | Begeleide inoefening, controle 4 | 13 | Laat kaarten ruilen met de buurgroep | Schrijft een kaart en een aanroep |
| 0:32 | Zelfstandig werken | 14 | Loopt langs, let op voorbeelden | Blad 5 tot en met 9, elk een eigen blad |
| 0:45 | Afsluiting | 15 en 16 | Exit-ticket, huiswerk | Vult het briefje alleen in |

Het langste stuk uitleg achter elkaar is het voordoen van de lagen op slide 11: 4 minuten, met een gok vooraf.

> **Loopt de les uit?** Ga snel door slide 3 en klik 1 van slide 4, en sla slide 5 over (zeg de zin bij klik 3). Laat de buurgroepen op slide 13 alleen schrijven en ruilen, zonder nabespreken. Blad 8 wordt dan huiswerk. Sla controle 1 en 2 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** "Hoe bewaar je 14 spelers met elk een naam en een status?" Bordjes tegelijk omhoog.

- Goed: B, een lijst van dictionaries. Eén kaart per speler.
- A (twee losse lijsten): als één lijst verschuift, klopt niets meer.
- C (één dictionary met 28 sleutels): je kunt niet met een lus langs de spelers.
- D (een lange tekst): daarin kun je niet rekenen.

Vraag daarna mondeling, met een naamstokje: "Welke drie lagen ken je, van onder naar boven?" Fysiek, logisch, toepassing. Laat een tweede leerling het herhalen. Weet de klas het niet, noem de namen dan bij elke klik van slide 11.

Brug: "Gegevens kiezen is één stap van een ontwerp. Er komen er vandaag drie bij."

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Twee goede functies passen niet als je niet afspreekt wat erin en eruit gaat | De naam ontwerp |
| 1 | 7 | De functiekaart krijgt het soort en een voorbeeld met echte waarden | Typeaanduidingen in Python |
| 2 | 9 | Een schets beantwoordt de drie vragen voor één scherm | Kleuren, knoppen |
| 3 | 11 | Het product ligt in drie lagen, en een laag praat alleen met zijn buren | Netwerk en server |

Taken verdelen komt in P.4. Het product werkt met tekst en bestanden, zonder database of knoppen.

**Slides 3 tot 5, 8 minuten.**

1. Slide 3: "Yara schreef `tel_komers`, Daan `genoeg_spelers`. Los werken ze prima. Wat gebeurt er als je ze koppelt? Schrijf op: werkt, foutmelding of verkeerd antwoord." Tel hardop.
2. Slide 4, klik 1: Yara's functie geeft een tekst ("2 spelers komen"), Daans functie verwacht een getal. Vraag: "Wie heeft het fout gedaan?" Niemand: ze hebben het nooit afgesproken.
3. Klik 2: lees de foutmelding samen. Een leerling legt uit waarom hij komt, een tweede zegt het na.
4. Klik 3: de kaart die ze vooraf hadden moeten maken. Yara verandert één regel: `return n`.
5. Slide 5: "Voor je bouwt, spreek je af hoe de delen passen. Dat heet een ontwerp."

Helpende vragen: "Wat had Yara aan Daan moeten laten weten?" en "Op welk woord zat het misverstand?" (getal en tekst).

**Verbinding:** de functiekaart uit D1.19 wordt hier een afspraak tussen bouwers (slide 7), en elke moet-eis uit P.2 krijgt een functie (slide 14).

## Voordoen (hardop denken)

**Slide 7, 2 minuten.** Vier klikken: naam, erin, eruit, voorbeeld. "De kaart uit D1.19 had naam, erin en eruit. Nu komen er twee dingen bij: bij eruit het soort, en een voorbeeld met echte waarden. Met deze kaart kan Daan zijn functie schrijven zonder Yara's code te lezen."

**Slide 9, 3 minuten.** Schets Noors scherm, één klik per vraag:

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Wat kan ik hier doen? Het menu staat er: reactie invoeren, lijst tonen, stoppen." |
| 2 | "Ik kies 2. Wat gebeurt er nu? Er staat hoeveel er komen, en hoeveel er nog nodig zijn." |
| 3 | "Wat als ik 7 typ? Er staat niet alleen 'fout', maar ook wat ik wel kan typen." |

**Slide 11, 4 minuten.** Vraag eerst: "Waar staat het bestand `spelers.txt`?" Laat gokken en klik dan vier keer.

1. "Ons programma zit in de toepassingslaag: menu, functies, de lijst met spelers."
2. "Daaronder het besturingssysteem. Dat weet hoe bestanden werken."
3. "Onderaan de laptop zelf, de fysieke laag."
4. "`bewaar_lijst` praat niet met de schijf. Het vraagt het besturingssysteem met `open`, en dat stuurt de schijf aan. Een laag praat alleen met zijn buren."

Slotzin: "Krijgt Noor een andere laptop, dan veranderen de onderste lagen en blijft onze code hetzelfde. Voegen wij een functie toe, dan verandert alleen de bovenste laag."

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Welke kaart kan Daan gebruiken zonder de code? | C (`tel_komers(spelers)` geeft een getal, bijvoorbeeld 2) | 1 | Terug naar slide 4, klik 3: welk woord maakte het verschil? |
| 2 | 10 | Je kiest 2 en er gebeurt niets. Welke vraag ontbreekt? | B (wat gebeurt er nu?) | 2 | Na een naam invoeren komt geen bevestiging: welke vraag? |
| 3 | 12 | De groep voegt een functie toe. Welke laag verandert? | A (toepassingslaag) | 3 | Noor krijgt een andere laptop: welke lagen? (de onderste twee) |
| 4 | 13 | Een aanroep van de functie van de buren, met uitkomst | Argument en uitkomst van het goede soort | 1 | Herschrijf samen de kaart van `genoeg_spelers` |

Wat een fout antwoord betekent:

- Moment 1, A of B: de kaart zegt wat de functie wil, niet hoe je hem gebruikt. D: geen voorbeeld, dus "het aantal" kan ook "2 spelers" zijn.
- Moment 2, A: het menu stond er wel. C: de gebruiker deed niets fout. D: terug naar slide 9, klik 2.
- Moment 3, B: de leerling denkt dat Python het besturingssysteem is. C of D: de leerling zoekt de verandering in de computer, niet in de code.
- Moment 4, een argument of uitkomst van het verkeerde soort: de kaart zegt niet duidelijk wat erin gaat of eruit komt.

**Slide 13, 5 minuten.**

1. Wij doen: vul samen de kaart van `genoeg_spelers` in (bovenaan het werkblad). Voorbeeld: `genoeg_spelers(8, 8)` geeft `True`.
2. Jij doet: elke groep schrijft de kaart van één eigen functie, met voorbeeld, en geeft hem aan de buurgroep. Twijfelt een groep, geef dan geen voorbeeld voor maar vraag: "Welke aanroep typt een ander, en wat komt er precies terug?"
3. De buren schrijven een aanroep en de uitkomst op het wisbordje, zonder iets te vragen. Bordjes tegelijk omhoog: moment 4.

## Zelfstandig werken

**Slide 14, 13 minuten, in de groep.** Begin pas als moment 2 tot en met 4 goed gingen; herhaal anders eerst moment 4 klassikaal. Elk groepslid neemt een eigen blad; de laatste 4 minuten lezen ze elkaars werk (blad 9).

| Blad | Inhoud | Minuten | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 5 | Gegevens met één voorbeeld uitgeschreven | 3 | in de les | in de les; tweede structuur thuis |
| 6 | Schetsen van twee momenten, met de drie vragen | 6 | in de les | in de les |
| 7 | Functiekaarten: minstens één per moet-eis | 7 | in de les | in de les; randgeval per kaart thuis |
| 8 | Het product in drie lagen | 3 | in de les | in de les; de drie situaties thuis |
| 9 | Past alles? | 4 | samen | samen |

De eerste twee minuten werkt iedereen zonder hulp. In een groep van drie neemt één leerling blad 5 en 8. Wat niet af is, is huiswerk; wie klaar is, schrijft kaarten bij de zou-moeten-eisen.

Wie bij moment 2, 3 of 4 fout zat, begint met jou aan blad 5. Vraag bij blad 7: "Kan de buurgroep deze kaart gebruiken?" en bij blad 6: "Waar staat het antwoord op de derde vraag?"

Tijdbewaking:

- 0:34: iedereen weet welk blad hij doet. Zo niet: "Wie neemt de gegevens, wie de schets, wie de kaarten?"
- 0:41: kijk of er voorbeelden bij de kaarten staan. Daarna lezen ze elkaars werk.

Wat je vaak ziet, en wat je dan vraagt:

| Wat je ziet | Wat je vraagt |
| --- | --- |
| Een kaart zonder voorbeeld | "Welke aanroep typ je? Wat komt eruit?" |
| Bij eruit staat "print" | "Wat kan het hoofdprogramma met die uitkomst?" (D1.11) |
| Een schets zonder foute invoer | "Wat staat er als ik 7 typ?" |
| Twee verschillende versies van de gegevens | "Welk voorbeeld klopt?" Leg het naast de kaarten |
| Het bestand in de toepassingslaag | "Wie schrijft het? Waar staat het?" |

**Huiswerk** (ongeveer 25 minuten, vwo 30): het ontwerp afmaken en inleveren. Elke moet-eis heeft een functie, elke functie een kaart met voorbeeld. Vwo: ook een randgeval per kaart, een tweede structuur met een keuze, en de drie situaties bij de lagen.

## Afsluiting (exit-ticket)

**Slides 15 en 16, 5 minuten.** Drie vragen op een briefje, alleen, met naam en groep:

1. Schrijf één functiekaart van jullie product, met een voorbeeld. (doel 1)
2. Wat ziet de gebruiker na een foute invoer in jullie product? (doel 2)
3. Welke laag verandert bij een nieuwe laptop? (doel 3)

Na de les: vraag 1 goed … %, vraag 2 goed … %, vraag 3 goed … %. Heeft minder dan 80% vraag 1 goed, begin P.4 dan met één kaart op het bord. Leg de briefjes per groep naast elkaar: geven twee leerlingen een ander soort bij eruit voor dezelfde functie, dan schrijf je die ontbrekende afspraak bij het ontwerp.

Slide 16: "Hoe verdelen jullie het werk dat in dit ontwerp staat?"

## Differentiatie havo/vwo

- **Havo:** gegevens, twee schetsen, kaarten met voorbeeld voor alle moet-eisen en het lagenplaatje.
- **Vwo:** daarnaast twee structuren voor de gegevens met een keuze, een randgeval per kaart en drie situaties bij de lagen (een andere laptop, een nieuwe functie, een bestand op een USB-stick).
- **Sneller klaar:** kaarten bij de zou-moeten-eisen en het hoofdprogramma in woorden.
- **Meer steun nodig:** zet de voorbeeldkaart van `tel_komers` (slide 7) en het schetsvoorbeeld (slide 9) op het bord naast het eigen blad.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Functiekaart | functiekaart | Een afspraak over een functie: naam, erin, eruit met het soort, en een voorbeeld | `tel_komers(spelers)` geeft 2 | "tel_komers: telt de spelers" |
| Schets | schets | Wat de gebruiker op één moment ziet, met antwoord op de drie vragen | Het menu met "Dat kan niet. Typ 1, 2 of 3." | Een plaatje met kleuren en een logo |
| Laag | laag | Een van de drie delen die alleen met zijn buren praat | Het programma in de toepassingslaag | Python als besturingssysteem |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een ontwerp is een mooi plaatje voor de docent | Een schets met kleuren | Slide 4: zonder afspraak gaat het mis | Het ontwerp is wat bouwers elkaar beloven | Hypothese |
| Een kaart zonder voorbeeld is genoeg | Moment 1, A, B of D | Slide 7: het voorbeeld is de vierde klik | Moment 4: kunnen de buren er een aanroep van maken? | Hypothese |
| `print` is wat eruit komt | "Eruit: print" | Slide 7: eruit zegt het soort | D1.11: print laat zien, return geeft terug | Hypothese |
| Een schets toont alleen het geval dat goed gaat | Geen antwoord op de derde vraag | Slide 9: de derde vraag heeft een eigen klik | "Wat als ik 7 typ?" | Hypothese |
| Python is het besturingssysteem | Moment 3, B | Slide 11 | Python voert ons programma uit, in de toepassingslaag | Hypothese |
| Het bestand staat in ons programma | Bestand in de toepassingslaag | De gok op slide 11 | Slide 11, klik 4: het staat op de schijf | Hypothese |
| Een laag kan met elke laag praten | Pijlen die een laag overslaan | Slide 11, klik 4 | Een laag praat alleen met zijn buren | Hypothese |
| Alle moet-eisen in één grote functie | Eén kaart met "erin: alles" | Blad 9 | Eén deeltaak per functie (D1.19) | Hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md) (één per leerling).
- De eisenlijst en het kansblad van elke groep.
- Wisbordjes en stiften, één A3-vel per groep (schetsen en lagen), briefjes voor het exit-ticket.
- Geen computers.
- De foutmelding op slide 4 (`TypeError: '>=' not supported between instances of 'str' and 'int'`) is in Python 3.10 en ouder dezelfde; alleen de pijltjes onder de coderegel ontbreken daar.

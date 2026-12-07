# Lesplan B3.5: Wat een eindige automaat niet kan

| | |
| --- | --- |
| **Code** | B3.5 |
| **Domein** | B Grondslagen, subdomein B3 Automaten |
| **Eindtermen** | B3 (eindige automaten gebruiken om algoritmen te karakteriseren: de grens van wat een eindige automaat kan) |
| **Niveau** | alleen vwo, met een basisroute en een verdiepingsroute bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | B3.4 Van automaat naar programma |
| **Volgende les** | B4.1 Een taal met regels: wat is een grammatica? (havo gaat van B3.4 direct naar B4.1) |
| **Voorkennis** | een eindige automaat lezen en tekenen: toestand, overgang, begintoestand, eindtoestand, accepteren en afwijzen (B3.1 tot en met B3.3); dat een ontbrekende pijl afwijzen betekent (B3.4); een functie met een lus en een variabele die groeit (D1.8, D1.14); `for teken in tekst` (D1.15) |

**Aansluiting op B3.1 tot en met B3.4.** De leerling kan een automaat lezen en tekenen, kent de eindtoestand (dubbele cirkel) en weet dat een woord is afgewezen als je na het laatste symbool niet in een eindtoestand staat (B3.3). Uit B3.1 komt het idee waar deze les op bouwt: dezelfde toestand, dezelfde toekomst (daar met de kluis). Uit B3.4 komen twee afspraken die ik hier aanhoud: toestanden heten q0, q1, ... (in B3.3 heetten ze naar wat ze onthouden; de automaat voor een even aantal a's had daar de toestanden even en oneven, hier q0 en q1), en een pijl mag ontbreken: de automaat zit dan vast en het woord is afgewezen. De toestanden waarin de telmachine b's terugtelt, heten r0, r1, .... Het lege woord (geen symbolen) hoort bij de taal a<sup>n</sup>b<sup>n</sup>, met n = 0; in de ontdekking mogen de leerlingen zelf kiezen of hun automaat het accepteert.

**Klopt het argument ook als een pijl mag ontbreken?** Ja. Een automaat die a<sup>n</sup>b<sup>n</sup> herkent, kan op een voorvoegsel met alleen a's niet vastzitten: achter a<sup>i</sup> past nog b<sup>i</sup>, en dat woord moet hij accepteren. Elk voorvoegsel a<sup>i</sup> eindigt dus in een echte toestand, en daar zijn er maar k van. Een leerling die hiernaar vraagt, heeft goed opgelet; het antwoord staat ook bij opdracht 4a.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. uitleggen dat een eindige automaat alleen zijn toestand onthoudt, en voorspellen dat twee woorden die in dezelfde toestand eindigen daarna hetzelfde worden behandeld;
2. met het duivenhokargument informeel laten zien dat geen eindige automaat de taal a<sup>n</sup>b<sup>n</sup> (n keer a, dan n keer b) of de taal "haakjes die kloppen" herkent;
3. van een gegeven taal beslissen of een eindige automaat hem kan herkennen, en dat beargumenteren met "heeft het getal een grens?".

Waarom dit ertoe doet: wie weet wat een eindig geheugen niet kan, weet ook wanneer een eindige automaat te weinig is. Haakjes in een som, tags in een webpagina, blokken in Python: allemaal talen waar tellen zonder grens bij komt kijken. Daarom bestaan er sterkere gereedschappen, zoals de grammatica's in B4. Het is ook de eerste keer dat de leerling iets *bewijst* over wat niet kan, niet alleen laat zien wat wel kan.

De doelen komen op slide 7, na het spel. Dat is een bewuste keuze: de leerlingen tekenen eerst zelf een automaat, zien hem breken op een langer woord, en zeggen zelf dat er altijd zo'n woord is. Pas daarna krijgt het een naam.

Vaste woorden in deze les: **geheugen** (alles wat de automaat weet staat in zijn toestand), **voorvoegsel** (het begin van een woord: leeg woord, a, aa, aaa), **achtervoegsel** of **staart** (wat erachter komt), **duivenhokargument** (meer voorvoegsels dan toestanden; in de wiskunde heet het duivenhokprincipe ook wel ladenprincipe of duiventilprincipe). Ik zeg "eindige automaat" en vermijd "eindige toestandsmachine".

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over de even-a-automaat, wisbordjes | Schrijft een letter, steekt het bordje op |
| 0:03 | Ontdekken | 3, 4, 5, 6 | Geeft de opdracht, klikt zijn eigen woord door hun automaat, vraagt of het altijd kan | Tekent een automaat voor ab en aabb, ziet hem vastlopen, bedenkt een grotere |
| 0:12 | Leerdoelen | 7 | Benoemt de drie doelen en het waarom | Luistert |
| 0:13 | Uitleg stap 1, controle 1 | 8, 9 | Laat zien dat twee woorden dezelfde toestand kunnen hebben; wisbordvraag | Volgt de klikken, schrijft, steekt op |
| 0:17 | Voordoen, controle 2 | 10, 11 | Denkt hardop bij het duivenhokargument; wisbordvraag | Voorspelt per klik, zegt mee, schrijft |
| 0:25 | Uitleg stap 3, controle 3 | 12, 13, 14 | Wat kan wel en niet; een programma kan het wel; wisbordvraag | Zegt per taal "heeft het getal een grens?" |
| 0:31 | Begeleide inoefening, controle 4 | 15, 16 | Ik doe a^n b^n, wij doen haakjes, jij doet een ander paar | Vult werkblad opdracht 1 in, schrijft de staart |
| 0:35 | Zelfstandig werken | 17 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 18, 19 | Exit-ticket, vooruitblik | Vult briefje in |

Tijden: 3 + 9 + 1 + 4 + 8 + 6 + 4 + 11 + 4 = 50 minuten.

Loopt de les uit: sla slide 5 over en vertel het bij slide 4 (k = 3 is dezelfde machine met een toestand meer), laat de derde regel van slide 8 weg, en kort het zelfstandig werken in tot opdracht 2 en 3; opdracht 5 wordt dan huiswerk. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag over de automaat "even aantal a's" uit B3.3 (daar met de toestanden even en oneven) en B3.4 (opdracht 1, met q0 en q1): de automaat leest 1001 keer a. In welke toestand eindigt hij? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (q1). Elke a wisselt van toestand; een oneven aantal brengt je in q1.
- Wie C ("nergens, het getal is te groot") of D ("hij raakt de tel kwijt") kiest, denkt dat een automaat echt telt en dat 1001 een probleem is. Dat is een goede aanloop: "dit kan hij wel, met twee toestanden; hij onthoudt alleen even of oneven."
- Vervolgvraag, mondeling: "Weet de automaat na 1001 a's hoeveel a's het waren?" Nee. Hij weet alleen even of oneven. Dat noteer ik op het bord: *de toestand is alles wat hij weet*. Dat is de les van de kluis uit B3.1: dezelfde toestand, dezelfde toekomst.

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5, 6 | Hoe groot je een automaat ook maakt, er is een te lang woord (zelf ontdekt) | Nog geen bewijs, geen naam |
| 1 | 8 | De toestand is het enige geheugen: dezelfde toestand betekent dezelfde toekomst | Nog geen voorvoegsels |
| 2 | 10 | Duivenhokargument: k toestanden, k + 1 voorvoegsels, dus twee delen er een | Geen formeel bewijs, geen "pompend lemma" |
| 3 | 12, 14 | Wat een grens heeft, kan wel; onbegrensd tellen kan niet; een programma onthoudt een getal | Geen classificatie van alle talen, geen grammatica's (B4) |

**Ontdekken (slide 3 tot en met 6, 9 minuten).**

1. Slide 3 (4 minuten): "Maak een automaat voor ab en aabb. a, b, aab, abb en ba moeten niet." Tweetallen, kladpapier. Ze tekenen meestal een ketting: q0 naar q1 naar q2 met a's, dan terug met b's. Wie uit gewoonte (B3.3) een toestand fout tekent voor alle ontbrekende pijlen, heeft hetzelfde met één toestand meer; dat is goed. Ik loop rond en vraag per toestand: "wat onthoudt deze toestand?"
2. Slide 4 (2 minuten): "Ik heb een woord dat jouw automaat niet kan: aaabbb." Ik klik het door de machine met drie toestanden voor a's: de derde a heeft geen pijl.
3. Slide 5 (2 minuten): "Dan maak je hem groter." Dezelfde machine met een toestand meer. Dan kies ik aaaabbbb: vast. De klas ziet het patroon.
4. Slide 6 (1 minuut): een leerling zegt de ontdekking in eigen woorden: "er past altijd een woord met één a meer".

Vragen die helpen: "Wat onthoudt q2?", "Kan ik altijd een langer woord vinden?", "Kun je een automaat tekenen die nooit vastloopt?"

## Voordoen (hardop denken)

**Slide 10, 6 minuten.** Stel dat er een automaat met drie toestanden is die alle woorden a<sup>n</sup>b<sup>n</sup> herkent. Ik laat zien dat dat niet kan. Eén klik per denkstap.

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Ik geef hem alleen a's: niets, a, aa, aaa. Vier voorvoegsels. In welke toestand eindigt elk?" |
| 1 | "Het lege woord: hij is nog in de begintoestand q0." |
| 2 | "Eén a: q1, bijvoorbeeld." |
| 3 | "Twee a's: q2. Tot nu toe zijn ze verschillend." |
| 4 | "Drie a's. Hij heeft maar drie toestanden en we hebben vier voorvoegsels. Eén toestand is dubbel. In dit voorbeeld zijn a en aaa allebei in q1. Bij een andere automaat kan het een ander paar zijn; er is altijd minstens één paar." |
| 5 | "Nu zet ik er b's achter. ab hoort erbij: één a, één b. aaab hoort er niet bij: drie a's, één b. Maar a en aaa staan in dezelfde toestand. Dezelfde toestand, dezelfde b: dezelfde uitkomst. Hij kan niet ja zeggen voor ab en nee voor aaab. Tegenspraak." |

Daarna zeg ik de algemene vorm: met k toestanden zijn er k + 1 voorvoegsels a<sup>0</sup> tot en met a<sup>k</sup>, dus twee delen een toestand. Het blijft werken voor elke k. Ik koppel terug naar slide 8: dezelfde toestand betekent dezelfde toekomst. Dit is geen formeel bewijs; het is de kern ervan.

**Slide 14, 2 minuten.** Een programma kan het wel (nieuw is alleen dat `"a" * 3` de tekst `"aaa"` geeft; dat staat op de slide): `n = len(woord) // 2` en dan `woord == "a" * n + "b" * n`. Hardop: "n is de helft van de lengte. Het woord moet precies n a's en dan n b's zijn. Het vakje n kan elk getal bewaren, ook duizend. Een automaat heeft alleen zijn toestand." Eerst laten voorspellen, dan klikken.

Een scherpe leerling zegt: "Een computer heeft ook maar eindig veel geheugen." Dat klopt. Mijn antwoord: "Het programma is niet aan één grens gebonden: bij een langer woord gebruikt het meer geheugen, en dat hoef ik niet vooraf te weten. Een automaat ligt vast op het moment dat ik hem teken. En kijk naar de prijs: voor duizend a's heeft de teller tien bits nodig, de telmachine 2001 toestanden."

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | Een onbekende automaat eindigt na abb en na bab in dezelfde toestand; je leest a erachter | A (allebei hetzelfde) | 1 | Slide 8 nog eens; voorbeeld met de even-a-automaat: na ab en na ba zit je in q1 |
| 2 | 11 | Vijf toestanden, zes voorvoegsels: wat is zeker? | B (minstens twee samen) | 2 | Klik 4 van slide 10 opnieuw, met tellen: "4 voorvoegsels, 3 toestanden" |
| 3 | 13 | Welke taal kan een eindige automaat niet? | C (haakjes die kloppen) | 3 | Terug naar slide 12; per taal vragen: heeft het getal een grens? |
| 4 | 16 | Welke staart maakt (( goed en ((( fout? | D (staart `))`) | 2 | Opdracht 1b klassikaal: per staart beide woorden schrijven |

Wat de foute antwoorden betekenen:

- Moment 1, antwoord B: de leerling geeft de automaat geheugen dat hij niet heeft (hij zou een verschil tussen de twee woorden moeten kennen). Antwoord C: geheugen over de lengte; ook dat moet in de toestand zitten. Antwoord D: de redenering is nog niet af; ze geldt voor elke automaat.
- Moment 2, antwoord A: de leerling telt de toestanden niet mee. Antwoord C: de leerling denkt dat alleen het lege woord in q0 eindigt; de rest kan overal komen. Antwoord D: de leerling mengt eindtoestanden erdoor; die spelen in het argument geen rol.
- Moment 3, antwoord D ("precies 100 a's"): de leerling denkt dat 100 te groot is voor een automaat. Dat is de belangrijkste misvatting van de les: 101 toestanden is gewoon een grote automaat. Antwoord A of B: de leerling kent alleen de voorbeelden uit B3.
- Moment 4, antwoord A (`)))`): de leerling kiest de staart die ((( goed maakt en (( fout. Dat is ook een verschil, en voor het argument even goed, maar de vraag was andersom. Antwoord B (`)`) of C (`))))`): een staart waarmee geen van beide woorden goed wordt; dan zie je geen verschil.

**Begeleide inoefening (slide 15 en 16, 4 minuten), werkblad opdracht 1.** Hetzelfde argument voor een andere taal: haakjes die kloppen.

- Ik doe (1a): het argument van slide 10 staat op het werkblad uitgeschreven in vier stappen. Ik wijs de vier stappen aan; opnieuw voorlezen hoeft niet.
- Wij doen (1b, controle 4): dezelfde vier stappen voor haakjes. De voorvoegsels met alleen `(` zijn het lege woord, `(`, `((` en `(((`: vier stuks, drie toestanden, dus twee eindigen samen. Welke twee weten we niet. Stel dat het `((` en `(((` zijn. Welke staart verraadt het? Op het wisbordje.
- Jij doet (1c): een ander paar, `(` en `(((`. Welke staart nu? (Antwoord: `)`.)

## Zelfstandig werken

**Slide 17, 11 minuten.** Alleen starten als moment 3 en 4 goed gingen. Anders eerst opdracht 1b klassikaal en de tijd inkorten tot 8 minuten.

| Opdracht | Inhoud | Minuten basis | Minuten verdieping |
| --- | --- | --- | --- |
| 2 | Vijf talen: kan een eindige automaat dit, ja of nee, met een reden (papier) | 5 | 4 (alleen 2a tot en met 2e) |
| 3 | De telmachine: 3a en 3b (papier); 3c is huiswerk | 4 | overslaan |
| 4 | Het duivenhokargument zelf invullen voor a<sup>n</sup>b<sup>n</sup> en voor "evenveel a's als b's" (papier) | extra | 7 (4a en 4b) |
| 5 | Een programma met een teller voor haakjes (computer) | huiswerk (10) | huiswerk (10) |
| 6 | Extra: een automaat voor "deelbaar door 3" in binair | extra | extra |

In de les: basis 5 + 4 = 9 minuten, verdieping 4 + 7 = 11 minuten; bij de basis zijn de twee overige minuten voor opstarten en nakijken. Huiswerk: basis opdracht 5 en 3c, ongeveer 13 minuten. Verdieping opdracht 4c en 5, ongeveer 15 minuten. Opdracht 6 is vrijwillig.

Opdracht 2, 3 en 4 kunnen op papier; opdracht 5 en 6 hebben een computer met Python nodig (Thonny is een voorbeeld) en zijn dus thuiswerk. Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden.

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Wat onthoudt een eindige automaat, en wat onthoudt hij niet? (doel 1; antwoord: alleen zijn toestand; niets over wat er daarvoor gelezen is, behalve wat in die toestand zit)
2. Kan een eindige automaat "precies 50 a's" herkennen? En "evenveel a's als b's"? Leg uit. (doel 3; antwoord: het eerste kan, met 51 toestanden, want er is een grens; het tweede niet, want het getal heeft geen grens)
3. Wat snap je nog niet helemaal?

Doel 2 is gecontroleerd bij moment 2 en 4 en in opdracht 1. Na de les sorteer ik de briefjes op vraag 2. Wie "te groot" noemt in plaats van "geen grens", krijgt in B4.5 een extra voorbeeld.

Slide 19: een programma met een teller kan het wel, een eindige automaat niet. De volgende les is B4.1 (grammatica's). In B4.1 (opdracht 6) schrijven de vwo-leerlingen al een grammatica voor ab, aabb, aaabbb, en in B4.5 (alleen vwo) komt a<sup>n</sup>b<sup>n</sup> terug: waarom kunnen regels deze taal wel maken?

## Differentiatie havo/vwo

- **Havo:** niet in het havo-programma; havo gaat van B3.4 direct naar B4.1. De havo-leerling die dit toch wil weten, krijgt slide 3 tot en met 6 als puzzel.
- **Basisroute (vwo):** opdracht 2 en 3 in de les, opdracht 5 thuis. De leerling herkent wat een grens heeft en wat niet, en ziet dat een programma met een teller verder komt. Geen eigen bewijs (opdracht 4 is extra).
- **Verdiepingsroute (vwo):** opdracht 2 en 4 in de les, opdracht 5 thuis. De leerling schrijft het duivenhokargument zelf op voor a<sup>n</sup>b<sup>n</sup> en voor "evenveel a's als b's", en legt uit waarom het niet werkt voor "even aantal a's".
- **Sneller klaar (beide):** opdracht 6, deelbaar door 3 in binair (binaire getallen: C4.1; wie die les nog niet had, slaat opdracht 6 over). Dat lijkt op tellen, maar het kan met drie toestanden, want je hoeft alleen de rest te onthouden.
- **Meer steun nodig:** opdracht 1b klassikaal, en bij opdracht 2 per taal één hulpvraag: "heeft het getal een grens?"

## Misconcepties

| Misconceptie | Hoe je hem herkent | Wat helpt |
| --- | --- | --- |
| Een automaat kan niet tot 100 tellen, want dat is te veel | Antwoord D bij moment 3, "te groot" op het exit-ticket | Slide 12: 101 toestanden is een grote maar gewone automaat. Het gaat om een grens, niet om hoe groot |
| Een automaat kan een heel getal onthouden zolang hij maar slim is | De leerling tekent steeds één toestand erbij | Slide 5: elke machine heeft een grens, en een woord erboven |
| De eindtoestand speelt een rol in het duivenhokargument | Antwoord D bij moment 2 | Het argument gaat over de toestand na het voorvoegsel, niet over accepteren |
| "Het kan niet" betekent "ik heb het nog niet gevonden" | Leerling blijft een grotere automaat tekenen | Slide 10: het gaat om elke automaat, niet om deze |
| Een programma en een automaat zijn even sterk | Leerling zegt dat Python het ook niet kan | Slide 14: een getal kan zo groot worden als je wilt, een toestand niet |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- B3.5` vanuit `tooling/projects/informatica`). Slide 4, 5, 10 en 12 hangen aan het kliknummer en werken bij terugklikken en springen.
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md). De tekening van de telmachine staat in de map `afb/`.
- Wisbordjes en stiften, kladpapier voor de ontdekking, briefjes voor het exit-ticket.
- Python 3.11 of nieuwer voor opdracht 5 en 6 (thuiswerk; in de les staan geen computers klaar). Er staan geen foutmeldingen in deze les.
- De componenten `AutomaatTekening`, `AutomaatSpoor`, `Telmachine` en `Duivenhok` staan in `components/`; de automaten van de ophaalvraag in `components/automaten.ts`. `AutomaatTekening` en `AutomaatSpoor` zijn kopieën van die in B3.4. Bedien slide 4, 5 en 10 in het venster dat de klas ziet, niet in de presentatorweergave.

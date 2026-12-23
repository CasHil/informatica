# Lesplan D1.17: Structuren in elkaar: een lijst van dictionaries

Van vier leerlingen heb je een kaart met naam, klas en cijfer. Hoe zet je die stapel in Python? De klas kent de twee onderdelen al, de lijst en de dictionary, en hoeft ze alleen nog te combineren. Zo zitten berichten, producten en afspeellijsten in elkaar. De leerlingen zoeken gegevens op, lopen met een lus langs alle kaarten en voegen er zelf een toe.

| | |
| --- | --- |
| **Code** | D1.17 |
| **Domein** | D Programmeren, subdomein D1 Ontwikkelen |
| **Eindtermen** | D1 (programmacomponenten ontwikkelen in een imperatieve taal: samengestelde gegevens bewaren en doorlopen), C3 (gegevens representeren in een geschikte datastructuur: een lijst van dictionaries als tabel) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Fable 5.2; nagekeken: Claude Fable 5.2 |
| **Vorige les** | D1.16 Dictionaries: opzoeken op naam |
| **Volgende les** | D1.18 Bestanden lezen en schrijven |
| **Voorkennis** | een dictionary schrijven, opzoeken met een sleutel, een waarde veranderen of een paar toevoegen met een toekenning, `KeyError` en `in` (D1.16); een lijst maken, een element opzoeken met zijn index (vanaf 0), `append`, `len` (D1.13); met `for` door een lijst lopen (D1.14); een totaal opbouwen in een lus (D1.8); `if` met `==` en `>=` (D1.5); functies met parameters en `return` (D1.11, alleen in opdracht 5 en 7) |

## Leerdoelen

Aan het eind van de les kan de leerling:

1. een waarde uit een lijst van dictionaries **opzoeken** met een index en een sleutel, zoals `leerlingen[1]["cijfer"]` (toepassen). Je laat het zien door de uitkomst van zo'n expressie op te schrijven.
2. met een `for`-lus door een lijst van dictionaries **lopen** en van elk element een waarde printen, selecteren of optellen (toepassen). Je laat het zien door op te schrijven wat zo'n lus print.
3. een waarde op één kaart **veranderen** en een nieuwe kaart **toevoegen** met `append` (toepassen). Je laat het zien door de twee regels te schrijven.

De doelen komen op slide 6, na de ontdekking: de klas zoekt eerst met de hand in kaarten en bedenkt zelf hoe je ze in Python bewaart.

Vaste woorden: een **kaart** is één dictionary in de lijst. Een kaart heeft een **index** in de lijst, en op de kaart staan paren van een **sleutel** en een **waarde**. De lijst heet in het meervoud (`leerlingen`), de lusvariabele in het enkelvoud (`leerling`).

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over een dictionary | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 5 | Laat zoeken in vier kaarten, vraagt naar de structuur | Werkblad opdracht 1 in tweetallen |
| 0:11 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:12 | Voordoen: opzoeken | 7 | Eerst de kaart, dan de sleutel | Voorspelt, zegt mee |
| 0:17 | Controle 3 | 8 | Wisbordvraag | Schrijft een letter op |
| 0:19 | Voordoen: de lus | 9 | Speelt de computer | Zegt mee vanaf de derde kaart |
| 0:24 | Controle 5 | 10 | Wisbordvraag | Schrijft een letter op |
| 0:26 | Voordoen: veranderen en toevoegen | 11 | Verandert een kaart, voegt er een toe | Voorspelt wat er verandert |
| 0:29 | Controle 6 | 12 | Wisbordvraag en één regel | Schrijft op |
| 0:31 | Begeleide inoefening | 13 | Doet 2a voor, laat dan los | Werkblad opdracht 2 |
| 0:37 | Zelfstandig werken | 14 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:46 | Afsluiting | 15 en 16 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is 5 minuten (slide 7 of 9). Na elk stuk volgt een wisbordvraag.

> **Loopt de les uit?** Klik op slide 9 de laatste twee kaarten vlot door en doe op slide 11 alleen het veranderen (klik 0 tot en met 2). Is dat niet genoeg, kort dan het zelfstandig werken in tot zes minuten; opdracht 4 wordt dan huiswerk. Sla slide 9 en 10 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** `speler["levens"] = speler["levens"] - 1` bij 3 levens: wat print `speler["levens"]`? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: A (2). Eerst rechts uitrekenen, dan bewaren bij de sleutel.
- B (3): denkt dat de dictionary niet verandert.
- C (-1): rekent alleen de min 1 uit.
- D (fout): denkt dat een sleutel niet links en rechts van de `=` mag staan.

Vraag daarna: "Wat beschrijft deze dictionary?" Eén speler; de sleutels zijn zijn eigenschappen. Viel vraag 1 van het exit-ticket van D1.16 tegen, teken dan de laatjes op het bord en vraag bij regel 2: "Bestaat de sleutel al?"

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Eén kaart is een dictionary, de stapel is een lijst | Code om iets op te zoeken |
| 1 | 7 | Twee paar haken lees je van links naar rechts: eerst de kaart, dan de sleutel | Een lus |
| 2 | 9 | In een lus is de lusvariabele elke ronde één hele kaart | Veranderen via de lusvariabele (vwo, opdracht 6) |
| 3 | 11 | Veranderen doe je op één kaart, toevoegen aan de lijst | Een kaart weghalen, sorteren |

**Slides 3 tot 5, 8 minuten.** Zeg tot slide 4 niets over Python.

1. Slide 3: tweetallen maken werkblad opdracht 1a tot en met 1c met de kaarten bovenaan het werkblad, en schrijven bij 1d hun idee op. Loop rond en luister hoe ze zoeken.
2. Bespreek na drie minuten alleen het hoe: "Wat deed je bij a, in welke volgorde?" Eerst de derde kaart, dan het cijfer. "En bij b?" Elke kaart langs en naar de klas kijken. Noem de antwoorden kort: 5.5, Noor en Yara, 6.75.
3. Slide 4: "Eén kaart heeft drie gegevens met elk een naam. Welke structuur ken je daarvoor?" Een dictionary. Klik. "Nu heb je er vier, of dertig?" Een lijst. Klik. Wijs de rechte haken, de accolades en de komma's tussen de kaarten aan. Zeg: "Tussen de haken mag je op een nieuwe regel verdergaan."
4. Slide 5: een lijst van kaarten, elke kaart een dictionary. Er is geen nieuwe structuur; nieuw is dat je ze in elkaar zet.

**Verbinding:** de drie vragen van opdracht 1 komen terug: vraag a op slide 7, vraag b op slide 9 en vraag c bij opdracht 2c. Op slide 7 zet je de index van D1.13 en de sleutel van D1.16 achter elkaar.

## Voordoen (hardop denken)

Op slide 7, 9 en 11 staat de lijst als rij kaarten, met de index boven elke kaart. Eén klik per denkstap. Je vaste vragen: "Welke kaart?" en "Welke sleutel?" Haakt een leerling af, ga dan een klik terug en stel de twee vragen opnieuw.

**Slide 7, 5 minuten: eerst de kaart, dan de sleutel.**

| Klik | Wat je zegt |
| --- | --- |
| 0 | "`leerlingen[1]["cijfer"]`: twee paar haken. Wat komt er op het scherm? Schrijf het op." |
| 1 | "Ik lees van links naar rechts. `leerlingen[1]` is de kaart op index 1: de hele kaart van Noor." |
| 2 | "Op die kaart zoek ik de sleutel cijfer, precies zoals vorige les." |
| 3 | "Daar staat 8.0. Eerst de kaart, dan de sleutel." |
| 4 | "`leerlingen[3]["naam"]`. Welke kaart? Welke sleutel?" De klas zegt het. |
| 5 | "Index 3, de sleutel naam: Yara." |

Vraag daarna: "Hoe vraag je het cijfer op de derde kaart op?" `leerlingen[2]["cijfer"]`.

**Slide 9, 5 minuten: de lus.** De lus print de namen van iedereen in 4B. Je vaste zinnen per ronde: "Welke kaart heb ik nu?" en "Wat staat er bij klas?"

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Wie zitten er in 4B? Dat zocht je net met de hand. Wat print de lus?" |
| 1 | "De lus pakt het eerste element: een hele kaart. `leerling` is nu de kaart van Sam. Ik heb geen index nodig." |
| 2 | "Wat staat er bij klas? 4A. Dat is geen 4B, dus ik sla het blok over." |
| 3 tot 5 | "De volgende kaart: Noor. Klas 4B. Ja, dus ik print van deze kaart de naam: Noor." |
| 6 tot 10 | De kaarten van Daan en Yara. De klas zegt de zinnen, jij klikt. |
| 11 | "De kaarten zijn op. Twee namen, zoals jullie met de hand vonden." |

Wijs daarna de namen aan: "`leerlingen` met een n is de lijst, `leerling` is één kaart. `leerlingen["klas"]` vraagt de lijst om een sleutel, en een lijst heeft alleen indexen."

**Slide 11, 3 minuten: veranderen en toevoegen.**

| Klik | Wat je zegt |
| --- | --- |
| 0 | "`leerlingen[2]["cijfer"] = 6.0`. Daan heeft een herkansing gemaakt. Wat verandert er?" |
| 1 en 2 | "Welke kaart? Index 2, Daan. Welke sleutel? cijfer. Die waarde wordt 6.0, alleen op deze kaart." |
| 3 | "Tess komt erbij. Ik maak een losse kaart met dezelfde drie sleutels, precies zo gespeld." |
| 4 | "`append` zet de kaart achteraan de lijst, op index 4. `append` is van de lijst." |
| 5 | "`len` telt de kaarten: vijf. Niet vijftien gegevens." |

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 4 | Is `[6.5, 8.0, 5.5]` een lijst van dictionaries, ja of nee? | Nee | 1 | Zet de lijst met getallen naast `leerlingen`: elk element moet een dictionary zijn |
| 2 | 7 | Is `leerlingen[1]` een losse waarde of een hele kaart? | Hele kaart | 1 | Slide 7, klik 1: de hele kaart licht op |
| 3 | 8 | Wat print `films[1]["titel"]`? | A (Nachttrein) | 1 | Doe samen `films[2]["jaar"]` met de twee vragen |
| 4 | 9 | Is `leerling` in `for leerling in leerlingen:` een index of een kaart? | Kaart | 2 | Slide 9, klik 1: de wijzer staat op de hele kaart |
| 5 | 10 | Een lus telt de leerlingen in 4A: wat wordt er geprint? | A (2) | 2 | Spoortabel op het bord: naam, klas, totaal |
| 6 | 12 | Welke regel geeft de tweede leerling een 9? Schrijf daarna de regel met `append` op | A, en `leerlingen.append(nieuw)` | 3 | Slide 11, klik 1 tot en met 4 opnieuw |
| 7 | 13 | Werkblad 2c: de uitvoer | `6.75` | 2 | Doe 2c samen op het bord met een spoortabel |

Wat een fout antwoord betekent:

- Moment 1, Ja: de leerling denkt dat elke lijst met gegevens een lijst van dictionaries is.
- Moment 2, losse waarde: de leerling ziet niet dat je zonder sleutel de hele dictionary krijgt.
- Moment 3, B (Zeewind): telt vanaf 1. C (2022): de goede kaart, de verkeerde sleutel. D (fout): denkt dat twee paar haken niet kan.
- Moment 4, index: de leerling denkt dat de lus een nummer geeft in plaats van een kaart.
- Moment 5, B (4): ziet de `if` niet. C (12.0): telt de cijfers op in plaats van 1. D (Sam Daan): denkt dat de lus namen print, maar de `print` staat buiten de lus.
- Moment 6, B: haken omgedraaid; de lijst heeft geen sleutels. C: telt vanaf 1. D: vervangt de hele kaart door het getal 9.
- Moment 6, tweede deel: `nieuw.append(leerlingen)` draait het om. `leerlingen[4] = nieuw` geeft een `IndexError`.
- Moment 7, `27.0`: de deling vergeten. `9.0`: gedeeld door het aantal sleutels. Vier getallen: denkt dat de `print` in de lus staat.

**Slide 13, 6 minuten: werkblad opdracht 2.** Gebruik de lijst `leerlingen` van het werkblad, met vier kaarten (Daan heeft 5.5).

- 2a: doe de eerste expressie op het bord met de twee vragen; de klas doet de andere twee hardop mee. Zeg bij `leerlingen[2]`: "Zonder tweede paar haken is dat de hele kaart."
- 2b in tweetallen: de een schrijft en zegt wat hij doet, de ander let op fouten. Help met een vraag ("Welke kaart heb je nu? Wat staat er bij `cijfer`?"), niet met het antwoord.
- 2c alleen. Daarna moment 7 op het wisbordje.

## Zelfstandig werken

**Slide 14, 9 minuten.** Begin pas als moment 5 en 7 goed gingen. Anders doe je 2c samen op het bord en kort je het zelfstandig werken in.

De slide zegt het al: havo maakt opdracht 3, dan 4a en 4b; vwo maakt opdracht 4a en 4b, dan 5a en 5b. De eerste twee minuten werkt iedereen alleen. Wie klaar is, maakt opdracht 7.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 1 | demo | Zoeken in de kaarten (ontdekken) | samen | samen |
| 2 | vastzetting | Lezen, lopen en rekenen | samen | samen |
| 3 | vastzetting | Een afspeellijst lezen op papier | in de les | overslaan |
| 4a en 4b | vastzetting | De afspeellijst op de computer: lus aanpassen en selecteren | in de les | in de les |
| 4c | verdieping | Een nummer toevoegen met `input` en `append` | huiswerk | in de les of huiswerk |
| 4d tot 4f | verdieping | Totale duur, langste nummer, een waarde veranderen | huiswerk | huiswerk |
| 5a en 5b | verdieping | Een dictionary met een lijst erin, een functie `gemiddelde` | overslaan | in de les |
| 5c tot 5e | verdieping | Het hoogste gemiddelde, een cijfer toevoegen | overslaan | huiswerk |
| 6 | verdieping | Is de lusvariabele een kopie? | overslaan | huiswerk |
| 7 | synthese | Een zoekfunctie die een kaart teruggeeft | extra | extra |

Huiswerk havo is ongeveer 20 minuten, vwo ongeveer 30 minuten, allebei op de computer. Zet de lijst `nummers` vooraf klaar als bestand `nummers.py`; anders kost overtypen drie minuten. Wie bij moment 5 of 7 fout had, maakt eerst met jou havo 3a of vwo 4a.

Vraag tijdens het rondlopen "Wat is je volgende stap?" (opdracht 3 en 4a) of "Hoe controleer je dat?" (4b en 5). Wat je vaak ziet:

- Een komma vergeten tussen twee kaarten: een `SyntaxError` op de regel erna.
- Een sleutel anders gespeld dan in de lijst: een `KeyError`.
- `nummers["titel"]` in de lus in plaats van `nummer["titel"]`: een `TypeError`. Vraag: "Welke van de twee is één kaart?"

## Afsluiting (exit-ticket)

**Slide 15, 4 minuten.** Op de slide staat de lijst `dieren`: Bo (hond, 4) en Mik (kat, 9). Vier vragen op een briefje met naam:

1. Wat geeft `dieren[1]["soort"]`? (doel 1, antwoord kat)
2. Schrijf een lus die van elk dier de naam print. (doel 2)
3. Geef het eerste dier de leeftijd 5. (doel 3, antwoord `dieren[0]["leeftijd"] = 5`)
4. Wat snap je nog niet?

Na de les: vraag 1 goed … %. Vraag 2: goede lus … %, `dieren["naam"]` … %. Vraag 3 goed … %. Heeft minder dan 80% vraag 2 goed, loop dan in D1.18 bij het zelfstandig werken eerst langs die leerlingen.

**Slide 16.** Vooruitblik: de kaart van Tess is weg zodra het programma stopt. Waar blijven je gegevens?

## Differentiatie havo/vwo

- **Havo:** een lijst van dictionaries lezen met index en sleutel, en doorlopen met een lus en een `if`. Opdracht 3 (op papier) hoort bij de basis.
- **Vwo:** slaat opdracht 3 over en zet de structuren een laag dieper in elkaar: een dictionary met een lijst erin en een functie die het gemiddelde teruggeeft (opdracht 5). In opdracht 6 ontdekken ze dat de lusvariabele de kaart zelf is en geen kopie; dat bouwt voort op het naamkaartje uit D1.13, dat havo niet heeft gehad.
- **Sneller klaar:** opdracht 7, een zoekfunctie.
- **Meer steun nodig:** laat bij elke expressie de twee vragen opschrijven ("Welke kaart? Welke sleutel?"), en bij een lus de kaarten op het werkblad met de vinger langsgaan.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Kaart | kaart | Eén dictionary in de lijst, met een eigen index | `leerlingen[1]`, de kaart van Noor | De hele lijst, of één waarde |
| Lijst van dictionaries | lijst van dictionaries | Een lijst waarvan elk element een dictionary is | `leerlingen` | Een lijst met getallen |
| Lusvariabele | lusvariabele | Het vakje dat elke ronde één element bevat, hier een hele kaart | `leerling` in `for leerling in leerlingen:` | Een index |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De volgorde van de haken maakt niet uit (twee indexen achter elkaar) | Moment 6, B | Lees elke expressie van links naar rechts | Slide 7, klik 1 en 2 | [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 152 |
| Een lijst en een dictionary werken hetzelfde: de lijst zelf heeft sleutels | `leerlingen["naam"]`; opdracht 3d | Lijst in het meervoud, kaart in het enkelvoud | "Welke van de twee is één kaart?" | [Stansbury (2015)](https://doi.org/10.1145/2676723.2691937), samenvatting; [Bart e.a. (2020)](https://ceur-ws.org/Vol-2734/paper8.pdf), §5.4 |
| `leerlingen[1]` is al een waarde | Moment 2; een naam of cijfer bij `leerlingen[2]` in opdracht 2a | Vraag eerst "welke kaart?", dan "welke sleutel?" | Slide 7, klik 1: de hele kaart licht op | [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 151 |
| De lusvariabele is een kopie van de kaart | Voorspelt bij 6a dat de lijst niet verandert | Havo verandert alleen via index en sleutel | Opdracht 6 (vwo); zeg tegen havo: "De lus krijgt de kaart zelf. Probeer het uit." | [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 66 |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, naamstokjes, briefjes voor het exit-ticket.
- Computers met Python (bijvoorbeeld Thonny) voor opdracht 4 tot en met 7. Opdracht 1, 2, 3 en 5a zijn op papier.
- Het bestand `nummers.py` met de lijst van opdracht 3 op het werkblad, klaargezet waar leerlingen hun werk ophalen.
- De foutmeldingen in deze les zijn die van Python 3.11 en nieuwer. De laatste regel is in oudere versies gelijk; vanaf 3.11 staat er een extra regel met `~` en `^` onder het stuk code waar het misging.

# Lesplan R2.2: Eenvoudige regels, ingewikkeld gedrag

| | |
| --- | --- |
| **Code** | R2.2 |
| **Domein** | R Computational science, subdomein R2 Simuleren |
| **Eindtermen** | R2 (modellen en simulaties bouwen en gebruiken om verschijnselen te onderzoeken: een model zonder toeval met ingewikkeld gedrag), R1 (aspecten modelleren in computationele termen: toestanden en regels per cel), D1 (programmacomponenten ontwikkelen: een lijst van lijsten, geneste lussen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | R2.1 Een epidemie simuleren |
| **Volgende les** | R2.3 Klopt het model? Vergelijken met metingen |
| **Voorkennis** | een model als toestanden plus regels, en alle toestanden tegelijk veranderen door te lezen uit het oude en te schrijven in een nieuw exemplaar (R2.1); twee haken achter elkaar lezen (D1.17, bij een lijst van dictionaries); `for` met `range` (D1.8); functies met `return` (D1.10, D1.11) |

**Overdracht.** Van R2.1 komen de woorden *toestand* (hier levend of dood in plaats van vatbaar, besmet, hersteld), *regel* voor een overgang en het patroon "lees uit het oude, schrijf in een kopie", dat in R2.1 `dag()` heet en hier `volgende()`. Van R1.2 en R1.3 komen *toestand* en *modelregel*; een generatie is hier een tijdstap (R1.3), elke generatie een stap van het model. De constanten bovenaan `leven.py` (`RIJEN`, `GENERATIES`, `START`) zijn instellingen (R1.1). Van R1.4 komt het woord *toeval*: dit model heeft er geen, en dat is het verschil met R2.1.

**Nieuw in deze les en nog niet eerder gegeven.** Een lijst van lijsten is in D1.13 en D1.17 niet als zodanig behandeld: D1.17 leert twee haken achter elkaar lezen bij een lijst van dictionaries (`leerlingen[1]["cijfer"]`), en een lus in een lus staat in D1.8 alleen als voorproefje voor vwo. Slide 13 introduceert daarom `rooster[r][k]` (eerst de rij, dan de kolom, vanaf 0) en slide 14 leest de geneste lus voor ("voor elke rij alle kolommen"); leerlingen schrijven ze niet zelf. Ook nieuw: het woord *emergent*, en `buren`, die alleen gelezen wordt. `[0] * KOLOMMEN` kennen ze uit R2.1 (`["V"] * AANTAL`).

R2.3 gebruikt niets uit deze les: R2.3 gaat over een afkoelmodel en een afwijking. Wat R2.2 R2.3 geeft, is alleen de vraag op slide 19 (klopt een model met de werkelijkheid?); R2.3 begint met een ophaalvraag uit R1.2.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. de drie regels van het rooster toepassen: de levende buren van een cel tellen en de nieuwe toestand bepalen, en zo één generatie met de hand uitrekenen;
2. in de code van `volgende` aanwijzen waar de nieuwe toestand wordt bepaald, en `rooster[r][k]` lezen als rij `r`, kolom `k`;
3. uitleggen dat het gedrag van een patroon (bewegen, groeien) uit de regels volgt zonder in de regels te staan (emergent gedrag), en dat dit model geen toeval gebruikt.

Waarom dit ertoe doet: veel verschijnselen die op een plan lijken, komen uit simpele regels per deel: een file, een zwerm vogels, wijken waar mensen vaker bij gelijken wonen. Met zo'n model onderzoek je welke regels genoeg zijn.

De doelen komen op slide 10, na de ontdekking. De klas ziet eerst zelf dat een patroon beweegt waar de regels niets over zeggen.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2, 3 | Twee ophaalvragen uit R2.1, wisbordjes | Schrijft een letter, steekt op |
| 0:04 | Ontdekken: de regels | 4 | Leest de drie regels voor | Luistert |
| 0:06 | Ontdekken: de knipper | 5 | Klas tekent de volgende generatie | Tekent op het wisbordje (controle 1) |
| 0:09 | Ontdekken: het zweefvliegtuig | 6, 7 | Wisbordvraag, dan vier klikken | Voorspelt, kijkt |
| 0:12 | Ontdekken: groei | 8, 9 | Vijf cellen worden 121, statement | Voorspelt een getal |
| 0:15 | Leerdoelen | 10 | Benoemt de drie doelen en het waarom | Luistert |
| 0:16 | Voordoen | 11 | Denkt hardop bij vier cellen en de nieuwe generatie | Kijkt, zegt vanaf klik 3 mee |
| 0:23 | Controle van begrip | 12, 13 | Twee wisbordvragen | Antwoordt (controle 2 en 3) |
| 0:26 | Uitleg stap 2 | 14 | `volgende` in code | Wijst regels aan |
| 0:30 | Controle van begrip | 15 | Wisbordvraag over emergent gedrag | Antwoordt (controle 4) |
| 0:32 | Begeleide inoefening | 16 | Doet de eerste cel van opdracht 1a voor | Opdracht 1a in tweetallen |
| 0:35 | Zelfstandig werken | 17 | Loopt rond | Werkblad, eigen route |
| 0:46 | Afsluiting | 18, 19 | Exit-ticket, vooruitblik | Vult briefje in |

Tijden: 4 + 2 + 3 + 3 + 3 + 1 + 7 + 3 + 4 + 2 + 3 + 11 + 4 = 50 minuten (voorkennis 4, regels 2, knipper 3, zweefvliegtuig 3, groei en statement 3, doelen 1, voordoen 7, controle 2 en 3 3, code 4, controle 4 2, samen 3, zelfstandig 11, afsluiting 4).

Loopt de les uit: schrap slide 8 (de groei) en controle 3 (slide 13); opdracht 2c tot en met 2e worden huiswerk. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2 en 3, 4 minuten.** Twee wisbordvragen uit R2.1, iedereen antwoordt tegelijk op mijn teken.

- Slide 2: waarom schrijft het epidemiemodel in een kopie? Goed: B (alle mensen veranderen tegelijk). Wie A of D kiest, zoekt het bij `random` of de seed.
- Slide 3: welke van deze is geen toestand in het epidemiemodel? Goed: D (overleden). Wie C kiest, haalt "hersteld" en "immuun" door elkaar.

Brug: "Vandaag zijn er maar twee toestanden, levend en dood, en geen toeval."

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 4 tot 9 | Drie regels per cel geven gedrag dat niet in de regels staat (zelf ontdekt) | Nog geen naam, geen code |
| 1 | 11 | Eerst de buren tellen, dan beslissen (de regels toepassen) | Buurten buiten het rooster anders dan "dood" |
| 2 | 13 | `rooster[r][k]`: eerst de rij, dan de kolom | Een lus over het rooster, `buren` |
| 3 | 14 | De generatie in code: lees uit het oude rooster, schrijf in een nieuw | Hoe `buren` zelf werkt; zelf een geneste lus schrijven |
| 4 | 15 | Het woord emergent | Voorbeelden uit andere vakken, behalve in woorden |

**Ontdekken (slide 4 tot en met 9, 11 minuten).**

1. Ik lees de drie regels voor. Ik zeg niets over wat ze doen.
2. Knipper (slide 5): iedereen tekent de volgende generatie van drie cellen op het wisbordje. Dat is controle 1.
3. Zweefvliegtuig (slide 6 en 7): iedereen voorspelt met een letter wat er na vier generaties gebeurt. Dan vier klikken. De stippelrand toont de cel van de vorige generatie.
4. Het R-pentomino (slide 8): vijf cellen, na 100 generaties 121. Ik laat een getal voorspellen voor ik klik.
5. Slide 9: "In de regels staat nergens bewegen." Pas daarna het woord emergent (slide 15 maakt het af).

Ik zeg tot slide 9 niets over "emergent", "Conway" of "Game of Life". Vragen die helpen: "Wat blijft er hetzelfde?", "Wat is er veranderd?".

## Voordoen (hardop denken)

**Slide 11, 7 minuten.** Het zweefvliegtuig in een rooster van 5 bij 5. Ik zeg per cel dezelfde vier zinnen: "Leeft deze cel?", "Hoeveel van de acht buren leven?", "Welke regel past?", "Wat wordt hij?"

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Dit is generatie 0. Alle cellen veranderen tegelijk, dus ik kijk steeds naar dit rooster, niet naar het nieuwe." |
| 1 | "De cel bovenaan leeft. Buren: alleen één cel leeft. Dat is één. Te weinig, dus dood." |
| 2 | "Deze cel is dood. Ik tel de buren: drie levende. Precies drie, dus hij wordt levend." |
| 3 | "Deze cel is dood. Ik tel vijf levende buren. Dat is niet precies drie. Dode cel blijft dood." (de klas zegt de vier zinnen mee) |
| 4 | "Deze cel leeft, drie buren. Twee of drie is goed, dus hij blijft leven." |
| 5 | "Zo ga ik voor alle 25 cellen. Dit is de nieuwe generatie." Ik wijs aan welke cellen doodgingen en welke erbij kwamen. |

**Slide 13, 2 minuten (stap 2).** Ik zeg: "Het rooster is een lijst met lijsten erin. `rooster[0]` is de hele bovenste rij. Daar pak ik met de tweede haak één cel uit: `rooster[0][1]` is de cel in rij 0, kolom 1. Eerst waar ik moet zijn, dan wat ik daar pak." Dezelfde twee haken als bij `leerlingen[1]["cijfer"]` in D1.17, maar nu met twee getallen.

**Slide 14, 4 minuten.** Elke klik markeert regels van `volgende`. De dubbele `for`: "De buitenste lus loopt over de rijen. Voor elke rij loopt de binnenste lus over alle kolommen. Samen komt elke cel één keer langs." Dit lees ik voor en laat ik niet schrijven. Dan het nieuwe rooster: "Het begint helemaal dood: wat ik niet op 1 zet, is dood. Dat is regel 3." Dan de twee `if`-takken. De functie `buren` laat ik zien in het bestand zonder uitleg; ik zeg alleen dat hij de acht cellen om `r` en `k` telt en cellen buiten het rooster overslaat.

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk geldt: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Ik doe: de voordoen op slide 11 en de eerste cel van opdracht 1a. Wij doen: controle 1 (knipper) en opdracht 1a. Jij doet: controle 2 tot en met 4 en het zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 5 | Teken de volgende generatie van drie cellen in een rij | drie cellen onder elkaar | 1 | Cel voor cel samen, zoals op slide 11 |
| 2 | 12 | Levend, 4 levende buren: wat wordt hij? | A: dood | 1 | Drie regels van slide 4 nog eens, zelf een cel tekenen |
| 3 | 13 | `rooster[0][1]`, `rooster[2][0]`, `rooster[1][1]` | 1, 1, 0 | 2 | Drie cellen aanwijzen met een teken op het bord |
| 4 | 15 | Waar staat dat het zweefvliegtuig beweegt? | C: nergens, samenspel | 3 | Terug naar slide 7: er is geen regel voor bewegen |

Wat de foute antwoorden betekenen:

- Moment 1, meer dan drie cellen: de leerling telt de levende cellen als "blijft altijd levend" en mist de geboorte. Minder dan drie: de leerling laat de uiteinden gewoon leven.
- Moment 2, B: de leerling onthoudt alleen "3". Moment 2, D: de leerling haalt de rand erbij.
- Moment 3, 0, 0 en 0: rij en kolom verwisseld. Een andere uitkomst: de leerling telt vanaf 1.
- Moment 4, A: de leerling wijst een regel aan die over één cel gaat. Moment 4, B: de leerling denkt aan toeval; dit model heeft geen toeval.

**Wij doen (slide 16, 3 minuten), werkblad opdracht 1a.** De L van drie cellen. Ik doe de eerste cel hardop, de klas doet de rest in tweetallen. Op het wisbordje: hoeveel cellen leven er in de nieuwe generatie? Goed: 4.

## Zelfstandig werken

**Slide 17, 11 minuten, waarvan 2 voor het opstarten van de computer.** Alleen starten als controle 2 tot en met 4 goed gingen. Anders eerst opdracht 1b klassikaal en de tijd inkorten. Het bestand `leven.py` (in deze map) staat klaar.

| Opdracht | Inhoud | Minuten | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 1b, 1c | Een T met de hand, twee generaties | 3 | in de les | in de les |
| 2 | `leven.py` draaien: zweefvliegtuig, knipper, blok | 6 | in de les | in de les |
| 3 | De T in de code: aantal cellen per generatie | 12 | huiswerk, of in de les als je klaar bent | overslaan |
| 4 | R-pentomino, 100 generaties, determinisme | 12 | extra | huiswerk, of in de les als je klaar bent |
| 5 | Een regel veranderen | 15 | extra | extra |

Huiswerk: havo ongeveer 12 minuten (opdracht 3), vwo ongeveer 12 minuten (opdracht 4). Opdracht 1b is op papier en kan meteen, ook terwijl de computers opstarten.

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Vier regels op een briefje, naam erop, inleveren bij de deur:

1. Levende cel, 1 levende buur: wat nu? Goed: dood (doel 1).
2. Welke rij en kolom is `rooster[2][4]`? Goed: rij 2, kolom 4, dat is de derde rij en de vijfde kolom (doel 2).
3. Waar staat de beweging van het zweefvliegtuig? Goed: nergens in de regels, het komt uit het samenspel; emergent gedrag (doel 3).
4. Wat snap je nog niet?

Na de les sorteer ik op vraag 2: bij veel fouten leg ik in R2.3 (waar `model[i]` en `meting[i]` staan) nog eens uit dat een index bij 0 begint.

Slide 19 is de vooruitblik: tot nu toe bouwden we modellen en draaiden we ze. In R2.3 vragen we of een model ook klopt met de werkelijkheid.

## Differentiatie havo/vwo

- **Havo:** de regels toepassen met de hand, de code lezen, een patroon in de code laten draaien (opdracht 3).
- **Vwo:** opdracht 4. Hetzelfde start geeft altijd dezelfde uitkomst (determinisme, tegenover de epidemie), en de regels van één cel voorspellen het geheel niet in een korte formule. Geen formele begrippen als berekenbaarheid.
- **Sneller klaar (beide):** opdracht 5, een regel veranderen en kijken wat er met het gedrag gebeurt.
- **Meer steun nodig:** opdracht 1b klassikaal en bij opdracht 2 alleen a, b en c.

## Misconcepties

| Misconceptie | Hoe je hem herkent | Wat helpt |
| --- | --- | --- |
| Het patroon beweegt omdat er een regel voor bewegen is | Controle 4, antwoord A of D | Slide 7: de cellen bewegen niet, de vorm wel |
| Levende cellen blijven altijd leven | Meer dan drie cellen bij controle 1 | De drie regels: "alle andere cellen zijn dood" |
| Meer buren is beter | Controle 2, antwoord B | Bij 4 buren is het te vol |
| Een cel verandert direct, de volgende kijkt naar het nieuwe | Opdracht 1: de rij verschuift | Slide 11: ik kijk steeds naar generatie 0 (de kopie van R2.1) |
| Er zit toeval in | Controle 4, antwoord B | Opdracht 4b: dezelfde start geeft dezelfde uitkomst |
| `rooster[r][k]`: eerst kolom, dan rij | Controle 3 | Eerst de rij: lijst van rijen |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- R2.2` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Het bestand [leven.py](leven.py): het rooster, de drie regels en vier patronen. Deel het uit of zet het op de leeromgeving.
- Wisbordjes en stiften, briefjes voor het exit-ticket. Computers met Python 3.11 of nieuwer (bijvoorbeeld Thonny).
- Bron voor de drie regels: het "Spel van het leven" van John Conway, bekendgemaakt door Martin Gardner in zijn rubriek in Scientific American, oktober 1970 (nakijken: de maand en de titel van de rubriek). De getallen in deze les (5, 11, 27, 79 en 121 levende cellen na 0, 10, 30, 60 en 100 generaties; 1103 generaties bij 116 cellen) heb ik zelf met `leven.py` en een rooster zonder rand nagerekend.
- Voor de vwo-leerling die ernaar vraagt: een bekend voorbeeld van een model uit de sociale wetenschap met eenvoudige regels per persoon is het segregatiemodel van Thomas Schelling, 1971 (nakijken: Journal of Mathematical Sociology, jaargang 1). Het staat niet in de les.
- De component `LifeSpoor` rekent zelf met dezelfde drie regels en een dode rand; de getallen in de component zijn gelijk aan die van `leven.py` (zelfde regels, zelfde start).
- Er staan geen foutmeldingen in deze les, dus er is geen verschil met oudere Python-versies te melden.

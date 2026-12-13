# Lesplan C3.1: Dezelfde gegevens, andere vorm

| | |
| --- | --- |
| **Code** | C3.1 |
| **Domein** | C Informatie, subdomein C3 Representeren |
| **Eindtermen** | C3 (gegevens representeren in een geschikte datastructuur en representaties vergelijken) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | C2.1 Welke gegevens zitten er in deze situatie? |
| **Volgende les** | C3.2 Representaties vergelijken |
| **Voorkennis** | een kaart per ding (C2.1); lijsten, `append` en `for` (D1.13, D1.14); dictionaries (D1.16); een lijst van dictionaries (D1.17); tekstbestanden (D1.18) |

## Leerdoelen

Aan het eind van de les kan de leerling:

1. dezelfde gegevens in twee representaties **opschrijven**, zoals een lijst van dictionaries en een dictionary (toepassen). Je laat het zien door een nieuwe situatie in die twee vormen te schrijven.
2. van een representatie **benoemen** welke gegevens er niet in staan (analyseren). Je laat het zien door een vraag op te schrijven die je er niet meer mee kunt beantwoorden.
3. **voorspellen** wat er na een `for`-lus staat die de ene vorm omzet in de andere (toepassen). Je laat het zien door de inhoud van de variabele op te schrijven.

De doelen komen pas op slide 6: de klas ziet eerst zelf dat twee van de vier vormen de klas weglaten.

Zeg tot slide 7 "vorm", daarna "representatie". Het woord "tabel" is geen vakterm in deze les; dat komt in C5.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 en 3 | Wisbordvraag over een dictionary, overzicht van C3 | Schrijft een letter op |
| 0:04 | Ontdekken | 4 en 5 | Vier vormen, klikt de markeringen | Vult ja of nee in, in tweetallen |
| 0:12 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:13 | Uitleg: representatie | 7 en 8 | Geeft het woord, wisbordvraag | Schrijft een letter op |
| 0:19 | Uitleg: terug kan niet | 9 en 10 | Rijk naar arm en terug, wisbordvraag | Voorspelt, schrijft een letter op |
| 0:25 | Voordoen: een lus | 11 en 12 | Denkt hardop bij de lus, wisbordvraag | Zegt mee, schrijft een letter op |
| 0:31 | Begeleide inoefening | 13 | Doet a voor, b samen | Werkblad opdracht 2 |
| 0:36 | Zelfstandig werken | 14 | Loopt rond | Werkblad, eigen route |
| 0:46 | Afsluiting | 15 en 16 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen van de lus op slide 11: 4 minuten, met één klik per denkstap.

> **Loopt de les uit?** Laat de voorspelling bij moment 4 weg. Laat bij het zelfstandig werken alleen opdracht 3 maken; opdracht 4 wordt huiswerk. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Wat print `fiets["band"]`? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: C (lek), de waarde bij de sleutel `"band"`.
- A (14): de leerling pakt de verkeerde waarde.
- B (band): de leerling print de sleutel in plaats van de waarde.
- D (KeyError): de leerling ziet `"band"` niet als sleutel. Wijs de aanhalingstekens aan.

Daarna mondeling, uit C1.1: "De app slaat elke rit op. Welk doel is dat?" Bewaren. Zeg erbij: "Vandaag gaat het om de vorm waarin je iets bewaart. Elke kaart van vorige les is zo'n dictionary. Kun je dezelfde gegevens ook anders opschrijven?"

**Slide 3, 1 minuut.** Vandaag: wat een vorm bewaart. Volgende les: welke vorm je kiest.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 4 en 5 | Niet elke vorm bewaart alles | Namen |
| 1 | 7 | Het woord representatie | Welke vorm beter is (C3.2) |
| 2 | 9 | Van rijk naar arm kan, terug niet | Hoe snel je iets vindt |
| 3 | 11 | Een lus zet de ene vorm om in de andere | `sum`, list comprehension, `split` |

**Slides 4 en 5, 8 minuten.** Zeg tot slide 7 niets over "representatie" of over welke vorm beter is.

1. Laat de vier vormen zien (werkblad opdracht 1).
2. Tweetallen, 4 minuten: vul opdracht 1a in.
3. Klik, 3 minuten. Vraag voor elke klik wat de tweetallen hebben. Klik 1: de klassen; vormen zonder klas krijgen een label. Klik 2: alles van Noor. Klik 3: de cijfers.
4. Een leerling zegt welke twee vormen de klas missen. Dan slide 5.

Helpende vragen: "Wat gebeurt er met de klas in vorm 1?" en "Welke vorm zou je kiezen voor een schoolagenda?"

**Slide 7, 3 minuten.** Zeg: "Dezelfde vier leerlingen in vier vormen. Elke vorm is een representatie. De gegevens veranderen niet, de vorm wel. En met de vorm verandert wat erin past." Sluit af met moment 1 op het wisbordje: "Is `{"Sam": 7.5}` een kaart van Sam, ja of nee?" (Nee: een kaart zet elk gegeven van één ding bij een eigen sleutel.)

**Slide 9, 4 minuten.** Links: "Van de kaart van Sam bewaar ik alleen naam en cijfer." Klik 1: "En nu terug. Wat was zijn klas? Ik weet het niet." Klik 2: "Wat je weglaat, krijg je niet terug. Kies je een armere vorm, dan kies je dat je die gegevens niet meer nodig hebt."

## Voordoen (hardop denken)

**Slide 11, 4 minuten.** Een lus zet twee kaarten om in een dictionary van naam naar cijfer. Noem bij elke klik de waarden hardop.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "De lijst met twee kaarten staat klaar. Ik maak een lege dictionary, vóór de lus." |
| 2 | "De lus pakt de eerste kaart: die van Sam." |
| 3 | "Ik haal de naam uit de kaart: `naam` is `"Sam"`." |
| 4 | "Naam als sleutel, cijfer als waarde. De klas laat ik liggen: mijn keuze." |
| 5 tot 7 | "Weer een kaart, weer een naam, weer een laatje erbij." |
| 8 | "Wat laat print zien? Wat denken jullie?" Klik pas na de voorspelling. |

Een leerling legt na klik 8 uit waarom de klas er niet in staat. Haakt iemand af, ga dan terug naar klik 1 en vraag: "Welke kaart pakt de lus nu?"

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Is `{"Sam": 7.5}` een kaart van Sam, ja of nee? | Nee | 1 | Zet vorm 2 en vorm 3 van slide 4 naast elkaar |
| 2 | 8 | Liedjes als `{"Zomer": 3.2, "Regen": 2.8}`: wat is weg? | B (de artiest) | 2 | Nog een voorbeeld: vorm 2 van slide 4 heeft geen klas |
| 3 | 10 | Kun je de klassen terugmaken uit naam en cijfer? | D (nee) | 2 | Terug naar slide 9: "Waar staat de klas van Sam?" |
| 4 | 12 | Wat staat er in `klassen` na de lus? | B (de klas van elke leerling) | 3 | Loop de lus met twee kaarten na op het bord |
| 5 | 13 | Opdracht 2c | "Wie schreef Maanbrug?" of "Welke boeken schreef Noor Smit?" | 1 en 2 | Doe opdracht 2b nog eens samen |

Wat een fout antwoord betekent:

- Moment 1, ja: de leerling noemt elke dictionary een kaart. Vraag: "Welke sleutels staan er in `{"Sam": 7.5}`?"
- Moment 2, A of C: de leerling leest de dictionary verkeerd. Vraag: "Wat is de sleutel, wat de waarde?"
- Moment 2, D: de leerling denkt dat er pas bij het omzetten iets verdwijnt. Het zit al in de vorm.
- Moment 3, A: de leerling denkt dat een lus nieuwe gegevens maakt. B: `len()` telt alleen. C: de leerling denkt dat de kaart van Sam nog ergens is.
- Moment 4, A of D: de leerling leest `kaart["naam"]` of `kaart["cijfer"]` in plaats van `kaart["klas"]`.
- Moment 4, C: de leerling denkt dat een lijst dubbele waarden weglaat. Het is `['4B', '4A', '4B', '4A']`.

**Slide 13, 5 minuten: werkblad opdracht 2.**

- Doe a voor: "Elk boek is een kaart, met drie sleutels: titel, schrijver en jaar."
- Doe b samen: de klas zegt wat er in de dictionary komt. Vraag bij twijfel: "Wat wordt de sleutel, en wat de waarde?"
- De klas doet c alleen. Daarna moment 5, en dan klik je.

## Zelfstandig werken

**Slide 14, 10 minuten.** Begin pas als moment 5 goed ging. Iedereen werkt op papier; de eerste twee minuten alleen. Loop eerst langs wie bij de wisbordjes twijfelde.

| Opdracht | Inhoud | Minuten | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 3 | Wat staat er na de lus? | 4 | in de les | in de les |
| 4 | De uitleningen in twee vormen | 6 | in de les | huiswerk |
| 5 | Een tekstbestand inlezen | 8 | extra | in de les |
| 6 | Je eigen gegevens in vier vormen | 10 | extra | extra |

Wat niet af is, is huiswerk. Wie wil, typt de lussen thuis over in Python. Vraag tijdens het rondlopen "Welke kaart pakt de lus nu?" (opdracht 3) of "Hoe controleer je dat?" (opdracht 4).

## Afsluiting (exit-ticket)

**Slide 15, 3 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur:

1. Wat bewaart een lijst met alleen namen en cijfers niet? (doel 2, antwoord: de klas)
2. Schrijf Sam (4B, 7,5) als kaart en als dictionary van naam naar cijfer. (doel 1)
3. Waarom kun je de klassen niet terughalen uit een dictionary van naam naar cijfer? (doel 2 en 3, antwoord: ze zijn bij het omzetten weggelaten)

Na de les: noteer per vraag hoeveel procent het goed had. Is dat minder dan 80%, begin de volgende les dan met een voorbeeld van een armere vorm.

**Slide 16.** Vooruitblik: "Vandaag zag je wat een vorm bewaart. Volgende les vergelijk je wat je eruit haalt, en hoeveel moeite dat kost."

## Differentiatie havo/vwo

- **Havo:** opdracht 3 en 4: de lus voorspellen en de uitleningen in twee vormen schrijven.
- **Vwo:** opdracht 3 en 5: een tekstbestand inlezen met `split(";")` en `float()`. Ze zien dat een tekstbestand alles als tekst bewaart: "7.5" is geen 7.5.
- **Sneller klaar:** opdracht 6.
- **Meer steun nodig:** doe opdracht 3a met de leerling samen.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Representatie | representatie | De vorm waarin gegevens zijn vastgelegd | Een lijst van dictionaries | De gegevens zelf |
| Kaart | kaart | Eén dictionary met alle gegevens van één ding | `{"naam": "Sam", "klas": "4B", "cijfer": 7.5}` | `{"Sam": 7.5}` |
| Omzetten | omzetten | Met een lus van de ene representatie een andere maken | Van kaarten naar een dictionary van naam naar cijfer | Weggelaten gegevens terugkrijgen |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De vorm maakt niet uit | Opdracht 1: overal ja | Slide 4: eerst zelf invullen | "Wat gebeurt er met de klas?" | hypothese |
| Omzetten laat alles heel | Moment 3, C; exit-ticket vraag 3 | Slide 9: zeg hardop dat de klas wegvalt | "Waar staat de klas van Sam?" | hypothese |
| Een lus haalt weggelaten gegevens terug | Moment 3, A | Slide 11: de lus verwerkt wat er staat | Een lus maakt geen gegevens bij | hypothese |
| Een lijst laat dubbele waarden weg | Moment 4, C | Slide 12: eerst voorspellen | Vier ronden, vier elementen | hypothese |
| Een tekstbestand telt niet als vorm | Opdracht 1: vorm 4 overgeslagen | Slide 4: vorm 4 staat ernaast | Het bewaart alles, maar als tekst | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket. Geen computer nodig.
- Python toont een dictionary met enkele aanhalingstekens (`{'Sam': 7.5}`). Zeg dat bij slide 11.

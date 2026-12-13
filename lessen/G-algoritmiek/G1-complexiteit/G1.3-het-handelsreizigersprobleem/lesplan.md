# Lesplan G1.3: Het handelsreizigersprobleem

| | |
| --- | --- |
| **Code** | G1.3 |
| **Domein** | G Algoritmiek, berekenbaarheid en logica (keuzethema), subdomein G1 Complexiteit |
| **Eindtermen** | G1 (complexiteit van algoritmen: havo klassieke moeilijke problemen herkennen, vwo het verschil tussen exponentiële en polynomiale complexiteit uitleggen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | G1.2 Algoritmen vergelijken op groei |
| **Volgende les** | G1.4 Meer moeilijke problemen: rugzak, roosters, kleuren |
| **Voorkennis** | n, groeiklasse, exponentieel en haalbaar binnen een dag bij 10⁹ stappen per seconde (G1.1); de ladder van groeiklassen, het grootste n bij een aantal stappen en het kruispunt van twee algoritmen (G1.2); een graaf met knopen, kanten en gewichten (B1.9); machten van 2 en vermenigvuldigen met een rekenmachine. Voor het huiswerk: een programma uitvoeren, `for`, een lijst en een tuple (D1.8, D1.13) |

**Nieuwe begrippen.** **Rondreis**: langs alle steden en terug naar het begin. **Faculteit**: n! = n · (n − 1) · … · 1. **Aantal rondreizen**: (n − 1)! / 2. **Nakijken** (n optellingen) tegenover **vinden** (de beste zoeken). **Klassiek moeilijk probleem**: een bekend probleem waarvoor niemand een methode kent die voor elke invoer snel (polynomiaal) is. Het woord NP komt niet voor; vwo ziet dat in G1.6.

**Wat bekend is.** Niemand kent een polynomiale methode voor het handelsreizigersprobleem, en niemand heeft bewezen dat die niet bestaat (de open vraag P tegenover NP). Er bestaan wel slimmere methodes dan alles proberen, zoals die van Held en Karp met ongeveer n² · 2ⁿ stappen, en praktische oplossers voor grote invoer.

Niet in deze les: heuristieken (G1.5), andere moeilijke problemen (G1.4), het woord NP en de O-notatie.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. het aantal rondreizen bij n steden **uitrekenen** met (n − 1)! / 2 (toepassen). Je laat het zien door het product en de deling op te schrijven.
2. **bepalen** of alles proberen haalbaar is binnen een dag (toepassen). Je laat het zien door het aantal rondreizen om te rekenen naar een tijd.
3. **uitleggen** waarom het handelsreizigersprobleem een klassiek moeilijk probleem is (begrijpen). Je laat het zien door in twee zinnen nakijken en vinden naast elkaar te zetten.

De doelen komen pas op slide 6: de klas telt eerst zelf de rondreizen en ziet de tijd ontploffen.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over het kruispunt | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 5 | Kortste rondreis zoeken, rondreizen tellen, de tijd | Zoekt in tweetallen, voorspelt |
| 0:13 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:14 | Uitleg: faculteit | 7 en 8 | n! op de ladder, wisbordvraag | Rekent, schrijft op |
| 0:18 | Voordoen | 9 en 10 | Zeven steden: keuzes tellen, wisbordvraag | Volgt mee, rekent |
| 0:24 | Uitleg: nakijken en vinden | 11 tot 13 | Nakijken is snel, vinden niet; wisbordvraag | Telt mee, kiest |
| 0:30 | Begeleide inoefening | 14 | Werkblad opdracht 1 | Rekent mee |
| 0:35 | Zelfstandig werken | 15 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:46 | Afsluiting | 16 en 17 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is 5 minuten: het voordoen op slide 9, en slide 11 en 12 samen. De klas voorspelt bij elke klik.

> **Loopt de les uit?** Sla slide 12 over en zeg de zin bij controle 4. Klik op slide 5 alleen tot 20 steden. Het zelfstandig werken wordt dan 8 minuten: opdracht 2a en 3a tot en met 3d. Sla controle 1 tot en met 5 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** "X doet 100 · n stappen, Y doet n². Bij welke n doen ze evenveel?" Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: A (n = 100).
- B (n = 10): de leerling kijkt naar n = 10, waar Y 100 doet en X 1000.
- C en D: een of twee nullen te veel.

Onder de 80%: vul n = 10, 100 en 1000 in op het bord. Vraag daarna mondeling: "Neem je bij elke kruising de kortste weg, krijg je dan altijd de kortste route?" Nee (B1.9). Dat zie je terug op slide 3.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Het aantal rondreizen is een product van keuzes, en de tijd ontploft | Een naam voor het product |
| 1 | 7 | Het product heet faculteit; n! staat boven 2ⁿ op de ladder | Een bewijs |
| 2 | 11 en 12 | Nakijken kost n optellingen, vinden (n − 1)! / 2 rondreizen; niemand kent een snelle methode | NP, heuristieken |

**Slides 3 tot 5, 10 minuten.** Zeg tot slide 6 niets over n!.

1. Slide 3, 4 minuten, werkblad opdracht 0 in tweetallen: "Zoek de kortste rondreis. Schrijf elke rondreis op die je probeert." Goed: A, C, B, E, D, A met 32 km (er zijn 12 rondreizen). Vraag daarna: "Hoe weet je dat je alle rondreizen hebt?"
2. Slide 4, 3 minuten: stel eerst moment 1 op het wisbordje ("Is A, C, B, E, D zonder terug naar A een rondreis, ja of nee?"). Per klik schrijft de klas het aantal keuzes op: 4, 3, 2, 1. Product 24, gedeeld door 2: 12. Vergelijk met wat de tweetallen vonden.
3. Slide 5, 3 minuten: de klas voorspelt per klik de tijd. De sprong van 44 seconden (15 steden) naar bijna twee jaar (20 steden) verrast bijna iedereen.

Helpende vragen: "Wat is hier anders dan bij 2ⁿ?" en "Waarom deel ik door 2?"

**Slides 11 en 12, 5 minuten.** Laat op slide 11 de afstanden van slide 3 zien als graaf, zoals in B1.9. Tel mee: 20 optellingen om na te kijken, 6 · 10¹⁶ rondreizen om alles te proberen. Zeg op slide 12: "Niemand kent een methode die dit voor elke invoer snel doet. Bewezen onmogelijk is het ook niet."

## Voordoen (hardop denken)

**Slide 9, 5 minuten.** Zeven steden, één klik per denkstap.

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Ik begin in A. Dat ligt vast, want een ronde heeft geen begin. Hoeveel keuzes heb ik voor de eerste stad erna?" |
| 1 | "Zes steden over, dus zes keuzes." |
| 2 | "Eén stad is gebruikt, dus vijf keuzes." |
| 3 tot 5 | "Vier. Drie. Twee." |
| 6 | "Nog één stad, één keuze. 6 · 5 · 4 · 3 · 2 · 1 = 720." |
| 7 | "Maar heen en achterstevoren is dezelfde ronde. Elke ronde zit er twee keer in. Ik deel door 2: 360." |

Sluit af met: "Ik controleer met een kleiner geval: bij vijf steden kwam ik op 12, en dat klopte met onze lijst."

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 4 | Is A, C, B, E, D (zonder terug naar A) een rondreis langs vijf steden, ja of nee? | Nee | 1 | Wijs op de kaart: hoeveel wegen heb je gereden, en ben je weer bij het begin? |
| 2 | 8 | Hoeveel rondreizen bij 7 steden? | B (360) | 1 | Terug naar slide 4: keuzes, product, delen |
| 3 | 10 | 18 steden (1,8 · 10¹⁴ rondreizen): een dag genoeg? | C (nee, ongeveer 2 dagen) | 2 | Eerst delen door 10⁹, dan door 86 400 |
| 4 | 13 | Welke zin klopt? | D (nakijken snel, snelle methode om te vinden onbekend) | 3 | Slide 11 opnieuw: 20 tegen 6 · 10¹⁶ |
| 5 | 14 | Opdracht 1c: 9 steden | 20 160 | 1 | Doe 1c samen met de keuzes 8, 7, …, 1 |

Wat een fout antwoord betekent:

- Moment 1, Ja: de leerling vergeet dat een rondreis ook terugkeert naar de startstad.
- Moment 2, A: rekent 7 · 7. C: vergeet te delen door 2. D: neemt 7! in plaats van 6!, dus vergeet dat A vastligt.
- Moment 3, A of B: verwart 10¹⁴ met 10¹³ of rekent in minuten. D: onthoudt "20 steden is twee jaar".
- Moment 4, A: verwart nakijken met alles proberen. B: onbekend is niet bewezen onmogelijk. C: denkt dat de computer het probleem is.
- Moment 5: 40 320 (niet gedeeld), 362 880 (9! in plaats van 8!), 81 of 18.

**Slide 14, 5 minuten: werkblad opdracht 1.**

1. Doe 1a voor: "Zes steden. A ligt vast, dan vijf keuzes: 5 · 4 · 3 · 2 · 1 = 120. Gedeeld door 2: 60."
2. Doe 1b samen op het wisbordje (8 steden). Geef hulp als vraag ("A ligt vast. Hoeveel keuzes heb je voor de eerste stad erna?"), niet als antwoord (2520).
3. 1c alleen, daarna moment 5 op het wisbordje.

## Zelfstandig werken

**Slide 15, 11 minuten.** Begin pas als moment 4 en 5 goed gingen. Een rekenmachine mag; de faculteiten staan op het werkblad.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 2a | Past alles proberen in een dag? | in de les | in de les |
| 2b | Tot hoeveel steden? | huiswerk | huiswerk |
| 3a tot en met 3d | Rondreizen nakijken, zeker weten | in de les | in de les |
| 3e | Nakijken tegenover vinden bij 20 steden | huiswerk | huiswerk |
| 4a | Een 1000 keer snellere computer | in de les | niet |
| 4b en 4c | Waarom dat weinig helpt | klaar of huiswerk | niet |
| 5a en 5b | Een slimmere methode: n² · 2ⁿ | niet | in de les |
| 5c tot en met 5f | Nog steeds exponentieel; n! tegenover cⁿ | niet | klaar of huiswerk |
| 6 | Python: alle rondreizen proberen | huiswerk | huiswerk |

Opdracht 6 heeft een computer nodig, ongeveer 15 minuten. Wie bij moment 4 of 5 twijfelde, maakt eerst opdracht 2a met jou. Vraag tijdens het rondlopen "Hoe controleer je dat?" of "Wat is je volgende stap?".

## Afsluiting (exit-ticket)

**Slide 16, 3 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur:

1. Hoeveel rondreizen zijn er bij 6 steden? (doel 1; 60)
2. Past alles proberen binnen een dag bij 15 steden? En bij 25? (doel 2; ja, ongeveer 44 seconden; nee, ongeveer 9,8 miljoen jaar)
3. Een rondreis nakijken is snel, de beste vinden niet. Leg uit. (doel 3)

Na de les: vraag 1 goed … %, vraag 2 beide goed … %, vraag 3 met het verschil tussen nakijken en vinden … %, alleen "moeilijk" … %. Wie alleen "moeilijk" schrijft, maakt thuis opdracht 3e opnieuw. Is minder dan 80% goed bij vraag 3, begin G1.4 dan met: "Wat kost nakijken van een rondreis, en wat kost alles proberen?"

**Slide 17, 1 minuut.** Vooruitblik: "Is dit het enige moeilijke probleem?" Dat is G1.4.

## Differentiatie havo/vwo

- **Havo:** rondreizen tellen, haalbaar binnen een dag, nakijken tegenover vinden en wat een snellere computer oplevert (opdracht 2, 3 en 4).
- **Vwo:** de slimmere methode die nog steeds exponentieel is (opdracht 5a tot en met 5d) en waarom n! elk cⁿ inhaalt (5e en 5f).
- **Sneller klaar:** havo 4b, vwo 5c, of opdracht 6.
- **Meer steun nodig:** laat bij opdracht 1 eerst de keuzes uitschrijven (5 · 4 · 3 · 2 · 1) en dan pas rekenen.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Langs alle steden en terug | rondreis | Een route langs alle steden die eindigt waar hij begon | A, C, B, E, D, A | A, C, B (niet terug) |
| n · (n − 1) · … · 1 | faculteit | n! is het product van alle getallen van n tot 1 | 5! = 120 | 5 · 2 |
| Geen snelle methode bekend | klassiek moeilijk probleem | Niemand kent een methode die voor elke invoer snel is | De kortste rondreis vinden | Een rondreis nakijken |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Het aantal rondreizen is n! of n² | 720 of 49 bij 7 steden | Tel eerst de keuzes vanaf een vaste startstad (slide 4) | Terug naar slide 4 | hypothese |
| Heen en terug zijn twee rondreizen | 24 in plaats van 12 bij 5 steden | Vraag: "Welke rondreis is dezelfde als deze?" | Schrijf één rondreis achterstevoren op | hypothese |
| Moeilijk betekent onmogelijk | Moment 4, B | Zeg dat onbekend iets anders is dan bewezen onmogelijk | "Kleine gevallen kan het wel" | hypothese |
| Een snellere computer lost het op | Moment 4, C | Laat slide 5 eerst voorspellen | 1000 keer sneller geeft 3 steden erbij (opdracht 4a) | hypothese |
| Vinden is net zo makkelijk als nakijken | Moment 4, A | Doe nakijken en vinden apart voor op slide 11 | 20 optellingen tegen 6 · 10¹⁶ rondreizen | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md) (één per leerling, met de afstanden voor slide 3).
- Wisbordjes en stiften, briefjes voor het exit-ticket, rekenmachines.
- [`rondreis.py`](rondreis.py) voor opdracht 6, klaargezet in de digitale leeromgeving. Het draait zonder foutmelding in elke Python 3-versie. n = 11 duurt ongeveer tien seconden, n = 13 ongeveer twintig minuten.
- Feiten: (n − 1)! / 2 geldt als de afstand heen en terug gelijk is. Held, M. en Karp, R.M. (1962), "A Dynamic Programming Approach to Sequencing Problems", J. SIAM 10(1), 196-210, doi:10.1137/0110015. De Concorde-oplosser loste een rondreis langs 85 900 steden op: W. Cook, https://math.uwaterloo.ca/tsp/pla85900/index.html. De leeftijd van het heelal komt van Planck Collaboration (2020), A&A 641, A6, arXiv:1807.06209. Alle drie geraadpleegd op 8 december 2026.

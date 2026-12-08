# Antwoorden G1.6: P en NP

## Opdracht 1

De tabel (T1):

| Vraag | Voorstel | Controle | Soort |
| --- | --- | --- | --- |
| Groep met som 267? | een groep getallen | optellen en vergelijken met 267 | NP |
| Kaart met 3 kleuren? | een kleur per gebied | bij elke grens kijken of de kleuren verschillen | NP |
| Rugzak met minstens 20 punten bij hoogstens 10 kilo? | een keuze van voorwerpen | gewicht en punten optellen | NP |
| Sorteer de lijst | een lijst die gesorteerd zou zijn | naast elkaar liggende getallen vergelijken (en nagaan dat het dezelfde getallen zijn) | P |
| Rondreis onder 900 km? | een rondreis | afstanden optellen, elke stad een keer | NP |
| Is dit de kortste rondreis? | een rondreis | alle andere rondreizen vergelijken | ? |

Toelichting: NP bij kleuren, rugzak en rondreis betekent dat een voorstel snel te controleren is en dat voor zover bekend niemand een snelle methode heeft om het te vinden. Bij sorteren kun je het zelf snel oplossen, dus P (en dus ook NP). Bij "is dit de kortste" moet je alle rondreizen langs, dat is niet snel: een vraagteken. Wie bij sorteren "NP" schrijft heeft geen fout gemaakt maar het kleinste hokje gemist: vraag "kun je het ook zelf snel doen?".

**b.** (I) Als je een probleem zelf snel kunt oplossen, los je het op en vergelijk je de uitkomst met het voorstel. Dat is ook snel, dus het voorstel is snel te controleren: het probleem zit ook in NP.

## Opdracht 2

**a.** (T1)

| grens | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| tussen | A en B | A en C | B en C | B en D | C en E | D en E | D en F | E en F |
| kleuren | rood, groen | rood, blauw | groen, blauw | groen, rood | blauw, groen | rood, groen | rood, blauw | groen, blauw |
| verschillend? | ja | ja | ja | ja | ja | ja | ja | ja |

Voorstel 1 klopt.

**b.** (T1) Bij grens 2 (A en C): beide rood. Ook bij grens 7 (D en F) gaat het mis: beide blauw. De andere zes grenzen zijn goed. Voor het antwoord volstaat de eerste fout die je vindt.

**c.** (T1) 8 grenzen. Bij 16 grenzen: 16 (dubbel zoveel grenzen, dubbel zoveel werk, lineair).

**d.** (T1) 3⁶ = 729.

**e.** (T2) Nee. A, B en C grenzen alle drie aan elkaar (grens 1, 2 en 3). Met twee kleuren krijgen twee van de drie dezelfde kleur, en die grenzen aan elkaar.

## Opdracht 3

**a.** (T1)

| n | controleren | alles proberen |
| --- | --- | --- |
| 10 | 10 | 10 240 |
| 20 | 20 | 20 971 520 |
| 30 | 30 | 32 212 254 720 |

**b.** (T2) n = 30: 32 212 254 720 stappen, bij een miljard per seconde ongeveer 32 seconden. n = 60: ongeveer 7 · 10¹⁹ stappen, gedeeld door 10⁹ is 7 · 10¹⁰ seconden, gedeeld door 3 · 10⁷ is ongeveer 2300 jaar.

**c. (huiswerk)** (I) Nee, voor zover bekend niet. Een groep die wel werkt laat je zien en je telt hem snel op. Voor "er is geen groep" bestaat geen korte controle: je moet alle 4096 groepen langs, of een slim argument hebben. Een "ja" heeft dus een kort bewijs (het voorstel), een "nee" voor zover bekend niet. Dat is een verschil tussen ja en nee dat verder gaat dan deze les; een goed antwoord noemt dat "nee" moeilijker te controleren is.

## Opdracht 4

**a.** (T1) `Daan: True` en `Gevonden: [31, 49, 39, 78, 70] in 0.003 seconden` (de tijd verschilt per computer).

**b.** (T2) Voorbeeld op een gewone laptop: 12 getallen 0,005 s, 14 getallen 0,022 s, 16 getallen 0,105 s, 18 getallen 0,463 s (de tijden springen per computer; één meting kan 3 of 5 keer zoveel geven, het gaat om de orde van grootte). Bij elke twee getallen erbij wordt het ongeveer 4 keer zoveel (2 getallen erbij = 2² = 4 keer zoveel voorstellen; een beetje meer dan 4 omdat `controleer` langer wordt).

**c.** (T2) Vanaf 0,46 s bij n = 18: n = 20 ongeveer 2 s en n = 22 ongeveer 8 s (circa 4 keer zoveel per twee getallen erbij; bij n = 24 zou het ongeveer 35 s zijn; echte tijden hangen van de computer af, een voorspelling binnen een factor 2 is goed).

**d.** (I) Eén keer per getal: 24 keer bij 24 getallen. De totale tijd groeit door het aantal voorstellen, 2²⁴ = 16 777 216: elk voorstel is klein werk, maar er zijn er zoveel.

## Opdracht 5

**a.** (T1) 89 × 97 = 8633. Eén vermenigvuldiging (en een vergelijking).

**b.** (T1) Bij 89: 89 is een deler (8633 : 89 = 97). Je hebt de getallen 2 tot en met 89 geprobeerd: 88 getallen.

**c.** (T2) Ongeveer 10⁵⁰ pogingen in het ergste geval; controleren is één vermenigvuldiging van twee getallen van 100 cijfers (polynomiaal in het aantal cijfers).

**d.** (I) Zeker: een voorstel (twee getallen) is snel te controleren, dus het probleem (als ja-nee-vraag "heeft n een deler tussen 1 en k?") zit in NP. Niet zeker: of het in P zit; er zijn betere methoden dan delers proberen, maar voor zover bekend geen polynomiale. Een goed antwoord noemt dat dit onbekend is. Bron: W. Gasarch, Very few problems are in NP intersect coNP but not known to be in P (Computational Complexity blog, 2024).

## Exit-ticket

1. (T1) Het voorstel is een kleur per gebied. Je controleert door bij elke grens te kijken of de twee kleuren verschillen. Aantal stappen: het aantal grenzen (doel 1). Veelgemaakte antwoorden: alle kleuringen langs (dat is vinden, niet controleren) of het aantal gebieden in plaats van het aantal grenzen.
2. (R) P: problemen die je zelf snel oplost. NP: problemen waarvan je een voorstel snel kunt controleren. P ligt in NP, want wat je snel oplost, controleer je ook snel (doel 2). Veelgemaakte antwoorden: NP is "niet polynomiaal" of "heel moeilijk", en P en NP als twee losse hokjes.
3. (R) Is P gelijk aan NP: is alles wat je snel kunt controleren ook snel te vinden? Niemand weet het (doel 3). Veelgemaakte antwoorden: "het is bewezen dat het niet kan" en "of computers sneller worden".

## Veelgemaakte fouten

- NP uitleggen als "niet polynomiaal": NP zegt iets over controleren, niet over de moeilijkheid van vinden.
- P en NP als twee losse hokjes tekenen.
- "Is dit de kortste rondreis?" een NP-vraag noemen: de ja-nee-vorm "is er een rondreis onder k?" is wel te controleren.
- "Het is bewezen dat het niet snel kan" zeggen: dat is niet bewezen, dat is de open vraag.

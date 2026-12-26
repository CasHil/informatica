# Antwoorden G1.6: P en NP: makkelijk te controleren, moeilijk te vinden

## Opdracht 1

**a.**

| Vraag | Voorstel | Controle | Soort |
| --- | --- | --- | --- |
| Groep met som 267? | een groep getallen | optellen en vergelijken met 267 | NP |
| Kaart met 3 kleuren? | een kleur per gebied | bij elke grens kijken of de kleuren verschillen | NP |
| Rugzak met minstens 20 punten en hoogstens 10 kilo? | een keuze van voorwerpen | gewicht en punten optellen | NP |
| Route van A naar B korter dan 10 km? | een route | afstanden optellen en vergelijken met 10 | P |
| Rondreis van minder dan 900 km? | een rondreis | elke stad één keer, afstanden optellen | NP |
| Is dit de kortste rondreis? | een rondreis | alle andere rondreizen vergelijken | ? |

NP bij kleuren, rugzak en rondreis: een voorstel is snel te controleren, en voor zover bekend kent niemand een snelle manier om het te vinden. De route van A naar B zit in P (en daarmee ook in NP): de methode van B1.9 vindt de kortste route snel. Wie daar NP schrijft, heeft het niet fout, maar mist het kleinste hokje: vraag "Kun je het ook zelf snel?". Bij "is dit de kortste?" moet je alle rondreizen langs; dat is niet snel.

**b.** Als je een probleem zelf snel oplost, heb je het voorstel niet eens nodig: je rekent zelf snel uit of het antwoord ja is. Dus kun je een ja-antwoord ook snel controleren. Dat is ook snel, dus het probleem zit in NP.

## Opdracht 2

**a.**

| grens | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| kleuren | rood, groen | rood, blauw | groen, blauw | groen, rood | blauw, groen | rood, groen | rood, blauw | groen, blauw |
| verschillend? | ja | ja | ja | ja | ja | ja | ja | ja |

**b.** Ja, voorstel 1 klopt.

**c.** Bij grens 2 (A en C zijn allebei rood). Grens 7 (D en F zijn allebei blauw) gaat ook mis. De eerste fout noemen is genoeg.

**d.** 8 grenzen. Bij 16 grenzen: 16. Twee keer zoveel grenzen is twee keer zoveel werk.

**e.** 3⁶ = 729.

**f.** Nee. A, B en C grenzen alle drie aan elkaar (grens 1, 2 en 3). Met twee kleuren krijgen twee van de drie dezelfde kleur, en die grenzen dan aan elkaar.

## Opdracht 3

**a.**

| n | controleren | alles proberen |
| --- | --- | --- |
| 10 | 10 | 10 240 |
| 20 | 20 | 20 971 520 |
| 30 | 30 | 32 212 254 720 |

**b.** 32 212 254 720 ÷ 10⁹ ≈ 32 seconden.

**c.** 7 · 10¹⁹ ÷ 10⁹ = 7 · 10¹⁰ seconden. Gedeeld door 3 · 10⁷ is dat ongeveer 2300 jaar.

**d.** Nee, voor zover bekend niet. Een groep die klopt, tel je snel op. Voor "er is geen groep" bestaat geen korte controle: je moet alle 4096 groepen langs, of een slim argument hebben. Een goed antwoord zegt dat "nee" lastiger te controleren is dan "ja".

## Opdracht 4

**a.** Verwacht: `Daan: True` en Daans groep getallen. Uitvoer: `Daan: True` en `Gevonden: [31, 49, 39, 78, 70] in 0.002 seconden`. De tijd verschilt per computer.

**b.** Een meting op een laptop: 12 getallen 0,003 s; 14 getallen 0,013 s; 16 getallen 0,061 s; 18 getallen 0,281 s. Op een andere computer kan het 3 tot 5 keer sneller of trager zijn; het gaat om de verhouding.

**c.** Ongeveer 4 keer (iets meer). Twee getallen erbij is 2² = 4 keer zoveel voorstellen, en `controleer` wordt ook iets langer.

**d.** Met 0,28 s bij 18 getallen: 20 getallen ongeveer 1,2 s, 22 getallen ongeveer 5 s. Een voorspelling binnen een factor 2 is goed.

**e.** Eén keer: bij 24 getallen 24 stappen.

**f.** Door het aantal voorstellen: 2²⁴ = 16 777 216. Elk voorstel is weinig werk, maar het zijn er heel veel.

## Opdracht 5

**a.** 89 × 97 = 8633. Eén vermenigvuldiging en een vergelijking.

**b.** Bij 89: 8633 ÷ 89 = 97.

**c.** 2 tot en met 89: 88 getallen.

**d.** Ongeveer 10⁵⁰.

**e.** Eén vermenigvuldiging van twee getallen van 50 cijfers. Dat is polynomiaal in het aantal cijfers.

**f.** Zeker: een voorstel is snel te controleren, dus het zit in NP. Niet zeker: of het in P zit. Er zijn betere methoden dan delers proberen, maar voor zover bekend geen polynomiale. Bron: W. Gasarch, *Very few problems are in NP intersect coNP but not known to be in P* (Computational Complexity blog, 2024).

## Exit-ticket

1. Het voorstel is een kleur per gebied. Je kijkt bij elke grens of de twee kleuren verschillen; dat kost evenveel stappen als er grenzen zijn (doel 1). Veelgemaakt: alle kleuringen langs (dat is vinden), of het aantal gebieden tellen in plaats van de grenzen.
2. P: problemen die je zelf snel oplost. NP: problemen waarvan je een voorstel snel controleert. P ligt binnen NP (doel 2). Veelgemaakt: NP is "niet polynomiaal" of "heel moeilijk", of P en NP als twee losse hokjes.
3. Is P gelijk aan NP: is alles wat je snel controleert ook snel te vinden? Niemand weet het (doel 3). Veelgemaakt: "het is bewezen dat het niet kan" of "of computers sneller worden".

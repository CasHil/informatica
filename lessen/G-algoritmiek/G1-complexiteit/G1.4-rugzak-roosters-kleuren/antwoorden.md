# Antwoorden G1.4: Rugzak, rooster en kleuren: meer moeilijke problemen

Alle getallen zijn met Python nagerekend (aantal rugzakken, kleuringen, tijden bij 10⁹ kandidaten per seconde).

## Opdracht 1

**a.** (T1) Er zijn twaalf goede kleuringen. Een voorbeeld: A2, B3, C1, D1, E2, F3, G1, H3. Controle: bij elk van de 12 kanten staan twee verschillende cijfers.

**b.** (T2) Nee. A, B en D zijn alle drie elkaars buur. Die drie knopen hebben drie verschillende kleuren nodig.

**c.** (T2) Knoop H krijgt kleur 3. A en H botsten (allebei 2). A kan niet veranderen, want de buren van A gebruiken alle drie de kleuren. H heeft buren A (2) en C (1), dus alleen 3 is vrij.

Veelgemaakte fout: de leerling verandert A en schuift de botsing door. Vraag dan welke buren A heeft.

## Opdracht 2

| | Antwoord | Waarom |
| --- | --- | --- |
| a (T1) | R | Maximaal 20 kilo, en een vergoeding per pakket |
| b (T2) | K | Proefwerken zijn knopen, dezelfde leerling is een kant, tijdsloten zijn kleuren |
| c (T1) | G | Zoeken in een gesorteerde lijst: binair zoeken (B1.3) |
| d (T2) | K | Podia zijn knopen, "dicht bij elkaar" is een kant, frequenties zijn kleuren |
| e (T2) | R | Breedte is het gewicht (30 cm), winst is de waarde |
| f (T1) | G | Sorteren is snel (B1.4 tot en met B1.6) |

Bij c en f denken leerlingen soms "veel gegevens, dus moeilijk". Vraag: "Moet je hier alle mogelijkheden proberen?"

## Opdracht 3

**a.** (T1) 4 + 3 + 2 = 9 kg, past. Punten: 9 + 7 + 5 = 21.

**b.** (T1) 4 + 3 + 2 + 2 = 11 kg. Te zwaar.

**c.** (T1) 8 stappen en 1000 stappen: één stap per voorwerp.

**d.** (T1) Lineair: het werk is n stappen.

**e.** (T2) Nee. Yara maakt sk en bi, en die staan allebei in tijdslot 3. De andere vijf hebben geen probleem.

**f.** (T1) 14 keer: Sam 3, Noor 2, Daan 2, Yara 3, Lotte 2, Finn 2.

## Opdracht 4

**a.** (T1) 2¹⁰ = 1024; 2¹⁵ = 32 768; 2²⁰ = 1 048 576.

**b.** (T1) 3⁵ = 243; 3¹⁰ = 59 049.

**c.** (T1) Drie keer zoveel.

**d.** (T2) 2⁵⁰ ≈ 1,13 · 10¹⁵ kandidaten, gedeeld door 10⁹ is ongeveer 1,13 · 10⁶ seconden. Gedeeld door 86 400: ongeveer **13 dagen**.

**e.** (T2) 3²⁵ = 847 288 609 443 ≈ 8,5 · 10¹¹. Gedeeld door 10⁹: ongeveer 847 seconden, ongeveer **14 minuten**.

Veelgemaakte fouten: 2 · 50 = 100 of 50² = 2500 in plaats van 2⁵⁰.

## Opdracht 5 (vwo)

**a.** (I) Elk voorwerp gaat erin of eruit: twee mogelijkheden. De keuze bij het ene voorwerp hangt niet af van de andere. Dus 2 · 2 · … · 2 (n keer) = 2ⁿ.

**b.** (T2) 3⁷ = 2187 kleuringen, drie keer minder dan 3⁸ = 6561.

**c.** (I) 3³⁹ ≈ 4,05 · 10¹⁸ kandidaten: ongeveer 128 jaar (zonder de truc 385 jaar). Niet haalbaar. Een vaste factor helpt niet tegen exponentiële groei: één knoop erbij maakt het weer drie keer zoveel (G1.1).

## Opdracht 6

**a.** (T1) 2¹⁸ = 262 144 rugzakken. Twee voorwerpen erbij is 2 · 2 = 4 keer zoveel rugzakken, dus ongeveer 4 keer zoveel tijd (iets meer, want elke rugzak heeft ook twee voorwerpen extra om na te kijken).

**b.** (T1) De tijden hangen af van de computer. Eén meting: 0,001 s, 0,003 s, 0,014 s, 0,063 s en 0,28 s. Een schoolcomputer is vaak twee tot drie keer trager. Kijk vooral naar 14 voorwerpen en meer.

**c.** (T2) Ongeveer 4 tot 5 keer zoveel. Twee voorwerpen erbij is 2 · 2 = 4 keer zoveel rugzakken, en elke rugzak kost iets meer werk.

**d.** (T2) Van 18 naar 24 is drie keer "twee erbij": ongeveer 4³ = 64 keer zoveel tijd. Bij 0,28 seconde voor 18 voorwerpen is dat ongeveer 18 seconden; op een tragere computer ongeveer een minuut. Wie 2 · 6 = 12 keer zegt, rekent lineair: laat 20 en 22 voorwerpen uitrekenen.

## Exit-ticket

1. (T1) Slaapzak, kookset, eten, boek: 3 + 2 + 3 + 2 = 10 kg, past. Punten: 7 + 5 + 8 + 3 = 23 (doel 1). Veelgemaakte antwoorden: past niet, omdat 10 kg "niet onder de 10" is (de functie geeft alleen -1 bij meer dan 10), en 8 kg of 20 punten (een voorwerp vergeten).
2. (T1) 3⁹ = 19 683 (doel 2). Veelgemaakte antwoorden: 27 (9 × 3) en 81 (9²): keer drie per knoop verward met één keer vermenigvuldigen of een andere macht.
3. (T2) Kleuren: de kinderen zijn knopen, een ruzie is een kant, de teams zijn kleuren (doel 3). Veelgemaakte antwoorden: rugzak ("verdelen over"), of geen van beide.

## Opdracht 7 (extra)

(I) Geef een knoop kleur 1, al zijn buren kleur 2, hun buren weer kleur 1, en zo verder. Een knoop die al een kleur heeft, controleer je alleen. Botsen twee buren, dan kan het niet: je had nergens iets te kiezen. Hangt de graaf niet aan elkaar, begin dan opnieuw in een los deel. Je bekijkt elke knoop en elke kant maar een paar keer, dus het werk groeit lineair met hun aantal. Met twee kleuren is dit dus geen moeilijk probleem, met drie kleuren kent niemand zo'n snelle methode.

## Controlemomenten (slides)

- Moment 1 (slide 7): Nee, de lijst voorwerpen is de kandidaat en 30 is de waarde.
- Moment 2 (slide 8): 4 + 3 + 2 + 1 + 2 = 12 kg, dus antwoord B.
- Moment 3 (slide 9): 2³⁰ = 1 073 741 824, ruim een miljard, antwoord D.
- Moment 4 (slide 11): alleen kant A-H botst, antwoord C.
- Moment 5 (slide 14): klussen met dezelfde medewerker (kant), tijdvakken: kleuren, antwoord B.
- Moment 6 (slide 16): rugzak, geen, kleuren.

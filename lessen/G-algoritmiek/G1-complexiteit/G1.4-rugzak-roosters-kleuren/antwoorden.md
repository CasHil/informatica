# Antwoorden G1.4: Meer moeilijke problemen

Alle getallen zijn met Python nagerekend (aantal rugzakken, kleuringen, tijden bij 10⁹ kandidaten per seconde).

## Opdracht 1

**1a.** (T1) Er zijn twaalf goede kleuringen: twee verschillende indelingen, elk met de kleuren op 6 manieren verwisseld. Een voorbeeld: A2, B3, C1, D1, E2, F3, G1, H3. Controle: elke van de 12 kanten heeft twee verschillende cijfers.

**1b.** (T2) Nee. A, B en D zijn alle drie elkaars buur (kanten A-B, A-D, B-D). Drie knopen die elkaar allemaal raken, hebben drie verschillende kleuren nodig. Met twee kleuren komt er altijd een botsing.

**1c.** (T2) Knoop H wordt kleur 3. De botsing was A-H (beide 2). A kan niet veranderen: de buren B (3), D (1), C (1) en H (2) gebruiken alle drie de kleuren. H heeft buren A (2) en C (1), dus alleen 3 is vrij.

Veelgemaakte fouten: een leerling verandert A en schuift de botsing door; vraag dan welke buren A heeft. Een leerling kleurt twee knopen met één kant tussen elkaar hetzelfde "omdat het ver uit elkaar staat".

## Opdracht 2

| | Antwoord | Waarom |
| --- | --- | --- |
| a (T1) | R | Gewicht (maximum 20 kg) en vergoeding per pakket: kiezen wat mee mag |
| b (T2) | K | Proefwerken zijn knopen, twee proefwerken met dezelfde leerling een kant, tijdsloten zijn kleuren |
| c (T1) | G | Zoeken in een gesorteerde lijst is binair zoeken (B1.3): snel |
| d (T2) | K | Podia zijn knopen, "dicht bij elkaar" is een kant, frequenties zijn kleuren |
| e (T2) | R | Breedte is het gewicht (30 cm), winst is de waarde |
| f (T1) | G | Sorteren is snel (B1.4 tot en met B1.6) |

Bij c en f denken leerlingen soms "veel gegevens, dus moeilijk". Vraag: "Hoeveel kandidaten zijn er, en hoe zoek je?" Bij c en f hoef je niet alle mogelijkheden te proberen.

## Opdracht 3

**3a.** (T1) 4 + 3 + 2 = 9 kg, past. Punten: 9 + 7 + 5 = 21.

**3b.** (T1) 4 + 3 + 2 + 2 = 11 kg. Te zwaar (de functie geeft -1).

**3c.** (T1) 8 stappen en 1000 stappen: één stap per voorwerp. Het werk is n, het groeit lineair met het aantal voorwerpen.

**3d.** (T2) Tijdslot 3 bevat sk en bi, en Yara maakt allebei: Yara heeft een probleem. De andere vijf leerlingen hebben geen botsing (Sam 1, 2, 3; Noor 1, 2; Daan 2, 3; Lotte 3, 1; Finn 2, 1). Nakijken: Sam 3 toetsen, Noor 2, Daan 2, Yara 3, Lotte 2, Finn 2: samen 14 keer.

## Opdracht 4

**4a.** (T1) 2¹⁰ = 1024; 2¹⁵ = 32 768; 2²⁰ = 1 048 576.

**4b.** (T1) 3⁵ = 243; 3¹⁰ = 59 049. Eén knoop erbij: drie keer zoveel.

**4c.** (T2) 2⁵⁰ ≈ 1,13 × 10¹⁵. Gedeeld door 10⁹ is dat ongeveer 1,13 × 10⁶ seconden. Eén dag is 86 400 seconden, dus 1,13 × 10⁶ / 86 400 ≈ 13 dagen.

**4d.** (T2) 3²⁵ = 847 288 609 443 ≈ 8,5 × 10¹¹. Gedeeld door 10⁹: ongeveer 847 seconden, dat is 14 minuten.

Veelgemaakte fouten: 2 × 50 = 100 (verdubbelen met optellen verward), of 50² = 2500.

## Opdracht 5 (vwo)

**5a.** (I) Elk voorwerp heeft twee mogelijkheden: erin of eruit. De keuze bij het ene voorwerp hangt niet af van de keuze bij een ander. Dus 2 × 2 × ... × 2 (n keer) = 2ⁿ rugzakken.

**5b.** (I) Met A vast op kleur 1 blijven 3⁷ = 2187 kleuringen over, drie keer minder dan 3⁸ = 6561. Bij 40 knopen: 3³⁹ ≈ 4,05 × 10¹⁸, dat is ongeveer 129 jaar (voor 40 knopen zonder de truc 386 jaar). Niet haalbaar. Een constante factor, hier 3, helpt niet tegen een exponentiële groei: één knoop erbij maakt het weer drie keer zo erg (zie G1.1).

## Opdracht 6 (huiswerk)

**6a.** (T1) De tijden hangen af van de computer. Gemeten op een snelle computer: 10 voorwerpen 0,001 s, 12 voorwerpen 0,006 s, 14 voorwerpen 0,03 s, 16 voorwerpen 0,1 s, 18 voorwerpen 0,5 s. Een schoolcomputer is vaak twee tot drie keer trager. Kleine tijden zijn onnauwkeurig; kijk vooral naar 14 en hoger.

**6b.** (T2) Ongeveer 4 tot 5 keer zoveel: twee voorwerpen erbij is 2 × 2 = 4 keer zoveel rugzakken, en elke rugzak kost iets meer werk om na te kijken.

**6c.** (T2) Van 18 naar 24 voorwerpen is drie keer "twee erbij", dus ongeveer 4³ = 64 keer zoveel tijd. Bij 0,5 seconde voor 18 voorwerpen is dat ruim een halve minuut; op een tragere computer ongeveer een minuut. Leerlingen die 2 × 6 = 12 keer zoveel zeggen, rekenen lineair: laat ze 20 en 22 voorwerpen uitrekenen.

## Exit-ticket

1. (T1) Slaapzak, kookset, eten, boek: 3 + 2 + 3 + 2 = 10 kg, past. Punten: 7 + 5 + 8 + 3 = 23 (doel 1). Veelgemaakte antwoorden: past niet, omdat 10 kg "niet onder de 10" is (de functie geeft alleen -1 bij meer dan 10), en 8 kg of 20 punten (een voorwerp vergeten).
2. (T1) 3¹⁰ = 59 049 (doel 2). Veelgemaakte antwoorden: 30 (10 × 3) en 100 (10²): keer drie met plus drie of een macht verward.
3. (T2) Kleuren: de kinderen zijn knopen, een ruzie is een kant, de teams zijn kleuren (doel 3). Veelgemaakte antwoorden: rugzak ("verdelen over"), of geen van beide.

## Controlemomenten in het deck (voor de docent)

- Moment 1 (slide 8): 4 + 3 + 2 + 1 + 2 = 12 kg, dus antwoord B.
- Moment 2 (slide 9): 2²⁰ = 1 048 576, ruim een miljoen, antwoord D.
- Moment 3 (slide 11): alleen kant A-H botst, antwoord C.
- Moment 4 (slide 14): klussen met dezelfde medewerker (kant), tijdvakken: kleuren, antwoord B.
- Moment 5 (slide 16): rugzak, geen, kleuren.

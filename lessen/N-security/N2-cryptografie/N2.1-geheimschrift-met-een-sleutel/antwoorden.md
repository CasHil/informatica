# Antwoorden N2.1: Versleutelen met één sleutel

Alle antwoorden zijn met Python nagerekend.

## Opdracht 1: Kraak het briefje

Het onderschepte briefje is: `WE ZIJN MORGEN OM HALF NEGEN BIJ DE FIETSENSTALLING DAN GAAN WE SAMEN NAAR HET MUSEUM NEEM JE PASJE MEE EN VERTEL HET NIET AAN DE ANDEREN`. De sleutel (onder A tot en met Z): `XYLKWBFZTNJRQAHVGMUOPDICSE`.

**a.** (T1) Het totaal is 111 letters.

| A | B | C | D | E | F | G | H | I | J | K | L | M |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 16 | 2 | 0 | 1 | 1 | 4 | 0 | 2 | 2 | 0 | 4 | 0 | 4 |

| N | O | P | Q | R | S | T | U | V | W | X | Y | Z |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 4 | 6 | 2 | 7 | 4 | 0 | 5 | 5 | 1 | 25 | 12 | 1 | 3 |

**b.** (T1) De W (25 keer).

**c.** (T2) In het Nederlands is E de vaakste letter, dus W is waarschijnlijk E. Goede leerlingen noemen ook dat A (16) dan een N is (N is de tweede letter van het Nederlands).

**d.** (T1) `WE ZIJN`. In het briefje staat `IW ETNA`: I is W, W is E, E is Z, T is I, N is J, A is N.

**e.** (R) Nul. Je hebt geen enkele sleutel geprobeerd; je hebt alleen geteld. Er zijn 26! = 403 291 461 126 605 635 584 000 000 sleutels (ongeveer 4 · 10^26). Bij 10^12 sleutels per seconde duurt alles proberen ongeveer 12,8 miljoen jaar (4,03 · 10^14 seconden gedeeld door 3,156 · 10^7 seconden per jaar).

## Opdracht 2: Versleutel met een sleutelwoord

**a.** (T1) `OIHN` met BED: O min 1 is N, I min 4 is E, H min 3 is E, N min 1 is M. Antwoord: `NEEM`.

**b.** (T1) `TEP`: T min 1 is S, E min 4 is A, P min 3 is M. Antwoord: `SAM`.

**c.** (T1) `WAT`: W plus 1 is X, A plus 4 is E, T plus 3 is W. Antwoord: `XEW`.

Veelgemaakte fouten:

- `XBU`: alles met 1 geschoven, dus maar één letter van het sleutelwoord gebruikt.
- `VWQ`: teruggeschoven in plaats van vooruit.
- `ZEU`: sleutelwoord in de verkeerde volgorde (DEB).

**d.** (T1) `VERTEL HET NIET AAN IEMAND`. Het sleutelwoord loopt door over de groepjes heen (de vijfde letter krijgt dus de schuif van de vijfde plek: 4, niet opnieuw 1).

| Plek | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Versleuteld | W | I | U | U | I | O | I | I | W | O | M |
| Schuif terug | 1 | 4 | 3 | 1 | 4 | 3 | 1 | 4 | 3 | 1 | 4 |
| Tekst | V | E | R | T | E | L | H | E | T | N | I |

De rest volgt op dezelfde manier. Een leerling die bij elk groepje opnieuw met B begint, krijgt onzin: noem dit bij het nakijken.

**e.** (T2) Eigen werk. Controleer of de leerling terug schuift bij ontsleutelen en geen echt wachtwoord gebruikt.

## Opdracht 3: Vergelijk twee versleutelde plaatjes

De plaatjes komen van een boom met 4 kleuren: lucht (0), bladeren (1), stam (2) en grond (3). Origineel: 32 keer 0, 18 keer 1, 6 keer 2 en 8 keer 3.

**a.** (T1)

| Cijfer | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- |
| Plaatje X | 8 | 32 | 18 | 6 |
| Plaatje Y | 14 | 16 | 17 | 17 |

**b.** (T2) Plaatje X is gemaakt met een vaste vervanging (elk cijfer plus 1, na 3 weer 0). De tellingen zijn precies die van het origineel (32, 18, 6 en 8), alleen met andere cijfers: 32 keer een 1 is de lucht, 18 keer een 2 zijn de bladeren. Plaatje Y is met een verschuiving per plek gemaakt: de tellingen liggen dicht bij elkaar (14 tot 17), dus er valt niets uit af te leiden.

**c.** (T2) De 2'en geven alleen de kruin van een boom, een driehoek van bladeren. De stam is van 3'en.

**d.** (T2) Alleen ruis: de 2'en staan verspreid.

**e.** (I) De vaste vervanging verraadt het patroon: gelijke cijfers (kleuren) blijven gelijk, dus de vorm blijft zichtbaar en de tellingen blijven zoals ze waren. De sleutel is nergens voor nodig.

## Opdracht 4: Kies een versleuteling

**a.** (T2) Van minst naar meest veilig: 1 (Caesar), 2 (gehusseld alfabet), 3 (sleutelwoord van 12 letters), 4 (AES-128 in een bekende app). Voorstel 1 en 2 staan in de goede volgorde omdat 2 meer sleutels heeft; allebei zijn ze met tellen te kraken. Een leerling die 2 en 1 omdraait met een reden, krijgt ook krediet als de reden klopt (bijvoorbeeld: "geen van beide is veilig").

**b.** (I) Een gehusseld alfabet heeft 4 · 10^26 sleutels, maar elke letter wordt altijd dezelfde letter. Het patroon (hoe vaak elke letter voorkomt) blijft zichtbaar, dus je kunt de letters raden door te tellen. Het aantal sleutels maakt dan niets uit.

**c.** (I) AES is door veel mensen jarenlang getest en heeft geen bekend patroon dat de letters verraadt. Een zelfbedachte methode is door niemand anders getest; fouten zie je zelf niet. Daarbij: voorstel 3 is sterker dan 2, maar bij veel tekst is het nog te kraken (vwo-opdracht 5d laat zien hoe), en de sleutel moet even geheim blijven. Goed antwoord bevat: geteste standaard, niet zelf bedenken.

**d.** (I) Het risico dat iemand meeleest op het netwerk of bij een tussenstation (afluisteren).

**e.** (T1) De vertrouwelijkheid.

**f.** (I) Een afspraak, bijvoorbeeld: gaat een bestuurslid weg, dan komt er een nieuwe sleutel en gaat diens toegang eraf; op elke telefoon staat een schermvergrendeling. Ook goed: hoe iedereen aan de sleutel komt zonder dat een buitenstaander hem ziet; dat is het onderwerp van N2.2. Een sterke leerling noemt ook het apparaat (de telefoon kan kwijtraken of gestolen worden) of de mens (iemand die een bericht doorstuurt).

## Opdracht 5: Ontdek waarom je een sleutel niet hergebruikt (vwo)

Alle getallen zijn modulo 26.

**a.**

1. (T2) Schuiven van `BLIJF` naar `RHOLF`: R min B is 16, H min L is 22 (want 7 min 11 is min 4, plus 26), O min I is 6, L min J is 2, F min F is 0. Dus 16, 22, 6, 2 en 0.
2. (I) Nee. Voor elk woord van vijf letters bestaat een sleutel die `RHOLF` ervan maakt (zoals hierboven voor `BLIJF`), en elke sleutel is even waarschijnlijk. De uitkomst zegt niets over het bericht. Dit heet een eenmalig sleutelblok en het is de enige versleuteling waarvan het bewezen is dat hij niet te kraken is. Het nadeel: de sleutel is net zo lang als het bericht en moet een keer veilig bij de ander komen.

**b.**

1. (T2) `RHOLF` min `IEKHQ`: 9, 3, 4, 4, 15.
2. (I) De schuif zit in beide versleutelde letters. Als je ze van elkaar aftrekt, valt hij weg: (m1 plus k) min (m2 plus k) is m1 min m2. Dus de uitkomst is ook eerste bericht min tweede bericht. De kraker hoeft de sleutel niet te kennen.
3. (T2) Het tweede bericht is eerste min de uitkomst: K min 9 is B, O min 3 is L, M min 4 is I, N min 4 is J, U min 15 is F. Antwoord: `BLIJF`. De kraker leest het tweede bericht, zonder de sleutel ooit te zien.

Conclusie: een sleutel mag je maar één keer gebruiken. Moderne versleuteling bouwt hiervoor een eenmalige startwaarde in, die per bericht anders is.

**c.** (T2) `EENEENEEN` wordt `FIQFIQFIQ`: E plus 1 is F, E plus 4 is I, N plus 3 is Q, en dan herhaalt het zich. Het patroon van de tekst blijft zichtbaar.

**d.** (I) Alle letters op plek 1, 4 en 7 hebben dezelfde schuif, plek 2, 5 en 8 dezelfde, plek 3, 6 en 9 dezelfde. Dus als je alleen elke derde letter bekijkt (plek 1, 4, 7, ...), heb je een gewone Caesar-code, en die kraak je met tellen. Een kraker gokt de lengte van het sleutelwoord en kraakt elke kolom apart. Zo wordt een kort sleutelwoord toch gekraakt, mits er genoeg tekst is. Vwo-leerlingen hoeven de methode niet uit te voeren, alleen te verklaren waarom het werkt.

## Opdracht 6: Programmeer het geheimschrift

**a.** (T1) `HIHO`. G plus 1 is H, E plus 4 is I, E plus 3 is H, N plus 1 is O.

**b.** (T1) `schuif` is 1 (B staat op plek 1) en `letter` is 6 (G staat op plek 6). De uitkomst is `ALFABET[(6 + 1) % 26]`, dus H.

**c.** (T2) Bijvoorbeeld:

```python
def ontsleutel(tekst, sleutelwoord):
    uit = ""
    for plek in range(len(tekst)):
        sleutelletter = sleutelwoord[plek % len(sleutelwoord)]
        schuif = ALFABET.find(sleutelletter)
        letter = ALFABET.find(tekst[plek])
        uit = uit + ALFABET[(letter - schuif) % 26]
    return uit
```

`ontsleutel("HIHO", "BED")` geeft `GEEN`. Python geeft bij `%` een uitkomst van 0 tot 25, ook als het getal ervoor negatief is, dus er is geen extra stap nodig.

**d.** (T2) De functie slaat de spaties over. De uitvoer is `A 16`, `B 2`, `D 1`, `E 1`, `F 4`, `H 2`, `I 2`, `K 4`, `M 4`, `N 4`, `O 6`, `P 2`, `Q 7`, `R 4`, `T 5`, `U 5`, `V 1`, `W 25`, `X 12`, `Y 1`, `Z 3`. De letters die niet voorkomen worden overgeslagen door `if letter in telling:`.

**e.** (T1) W (25 keer), daarna A (16).

**f.** (T1) `FIQFIQFIQ`, hetzelfde als opdracht 5c.

## Opdracht 7: Versleutel twee keer (extra)

**a.** (T1) Eerst `HIHO`, daarna `JIIQ`.

**b.** (I) Ja: `DEE`. Elke plek schuift twee keer, en de schuiven mag je optellen: BED is 1, 4, 3 en CAB is 2, 0, 1. Samen is dat 3, 4, 4, dus D, E, E.

**c.** (I) Ja: `BFDCEE`, zes letters lang (schuiven 1, 5, 3, 2, 4, 4). `EENEEN` wordt in beide gevallen `FJQGIR`.

**d.** (I) Met twee woorden die even lang zijn niet: het is hetzelfde als één ander woord van die lengte. Met lengtes 3 en 2 werkt het als een woord van 6 letters. Dat herhaalt minder snel, maar het herhaalt nog steeds.

## Exit-ticket

1. (R) De letters komen even vaak voor als eerst: een vaste vervanging laat het patroon zien, dus tellen verraadt de letters. Het aantal sleutels (ook 10^30) helpt dan niet. (Doel 1 en 3.) Veelgemaakte foute antwoorden: "Omdat een computer alle sleutels probeert" (er is geen sleutel geprobeerd, alleen geteld) en "Omdat het alfabet te kort is".
2. (T1) `DAN`: E min 1 is D, E min 4 is A, Q min 3 is N. (Doel 2.) Veelgemaakte foute antwoorden: `FIT` (vooruit geschoven in plaats van terug), `DDP` (alles met 1 teruggeschoven, dus één letter van het sleutelwoord) en `BAP` (sleutelwoord in de verkeerde volgorde, DEB).
3. (I) Het aantal sleutels is niet genoeg; kijk of het patroon verraden wordt. En gebruik een geteste versleuteling zoals AES in plaats van een zelfbedachte methode. (Doel 3.) Veelgemaakte foute antwoorden: "Ja, want niemand kent jouw methode" en "Ja, want er zijn veel sleutels".
4. Geen label. Ik lees de vragen na de les en neem de meestgestelde vraag mee naar het begin van de volgende les.

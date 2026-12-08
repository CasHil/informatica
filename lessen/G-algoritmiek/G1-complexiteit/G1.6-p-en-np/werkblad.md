# Werkblad G1.6: P en NP

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

In deze les is een **voorstel** een mogelijke oplossing (een groep getallen, een rondreis, een kleuring). **Controleren** is nagaan of één voorstel klopt. **P** is een probleem dat je zelf snel oplost. **NP** is een probleem waarvan je een voorstel snel kunt controleren. Snel betekent: polynomiaal.

## Opdracht 1: voorstel, controle en soort (iedereen, 6 minuten)

Vul de tabel in. De eerste regel doen we samen. In de laatste kolom schrijf je **P**, **NP** of **?**. Schrijf **?** als een voorstel niet snel te controleren is voor zover je weet.

| Vraag | Wat is het voorstel? | Hoe controleer je het? | P, NP of ? |
| --- | --- | --- | --- |
| Is er een groep getallen met som 267? | een groep getallen | de getallen optellen, kijken of het 267 is | NP |
| Kan deze kaart met 3 kleuren worden gekleurd? | | | |
| Is er een rugzak met minstens 20 punten bij hoogstens 10 kilo? | | | |
| Sorteer deze lijst van 100 getallen. | | | |
| Is er een rondreis langs alle steden onder 900 km? | | | |
| Is dit de kortste rondreis langs alle steden? | | | |

**b.** Waarom ligt elk probleem in P ook in NP? Schrijf het in één zin.

## Opdracht 2: kleuren controleren (basis, 6 minuten)

Een kaart heeft zes gebieden: A, B, C, D, E en F. Twee gebieden die aan elkaar grenzen moeten een andere kleur krijgen. Dit zijn de grenzen:

| grens | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| tussen | A en B | A en C | B en C | B en D | C en E | D en E | D en F | E en F |

**a.** Voorstel 1 gebruikt drie kleuren: A rood, B groen, C blauw, D rood, E groen, F blauw. Controleer het. Vul voor elke grens in of de kleuren verschillen.

| grens | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| verschillend? | | | | | | | | |

Klopt voorstel 1? ........

**b.** Voorstel 2: A rood, B groen, C rood, D blauw, E groen, F blauw. Bij welke grens gaat het mis?

**c.** Hoeveel grenzen heb je bij voorstel 1 bekeken om te controleren? ........ En hoeveel als de kaart 16 grenzen had?

**d.** Hoeveel verschillende voorstellen zijn er met drie kleuren voor deze zes gebieden? Elk gebied kiest één van drie kleuren. ........

**e.** Kan deze kaart met twee kleuren? Leg uit met de gebieden A, B en C.

## Opdracht 3: controleren tegenover alles proberen (verdieping, 5 minuten in de les)

Bij een deelsom met n getallen kost controleren van één voorstel ongeveer n stappen. Alles proberen is 2ⁿ voorstellen controleren, dus ongeveer n · 2ⁿ stappen.

**a.** Vul de tabel in.

| n | controleren van één voorstel | alles proberen (n · 2ⁿ) |
| --- | --- | --- |
| 10 | 10 | |
| 20 | 20 | |
| 30 | 30 | |

**b.** Een computer doet een miljard stappen per seconde. Hoe lang duurt alles proberen bij n = 30? En bij n = 60, als je weet dat 60 · 2⁶⁰ ongeveer 7 · 10¹⁹ is? Reken het tweede antwoord om naar jaren (een jaar is ongeveer 3 · 10⁷ seconden).

**c. (huiswerk)** Een bedrijf zegt: "Er is geen groep met som 267 in deze lijst." Kun je dat net zo snel controleren als een groep die wel werkt? Leg uit wat je zou moeten doen.

## Opdracht 4: Python (huiswerk, 15 minuten)

Het bestand `som.py` bevat `controleer` en `alles_proberen`.

**a.** Draai het bestand. Welke twee regels staan er bovenaan in de uitvoer?

**b.** Onderaan staan vier tijden voor 12, 14, 16 en 18 getallen. Schrijf ze op. Met hoeveel vermenigvuldigt de tijd bij elke twee getallen erbij?

| n | tijd in seconden |
| --- | --- |
| 12 | |
| 14 | |
| 16 | |
| 18 | |

**c.** Voorspel de tijd voor n = 20 en n = 22. Zet `[12, 14, 16, 18]` in de `for`-regel om in `[20, 22]` en controleer je voorspelling (let op: dit kan even duren).

**d.** Hoeveel keer loopt `controleer` door de getallen voor één voorstel? Waarom blijft dat bij 24 getallen ongeveer even klein, terwijl de totale tijd zo groeit?

## Opdracht 5: factoriseren (verdieping, huiswerk, 10 minuten)

Iemand zegt dat 8633 het product is van twee getallen groter dan 1.

**a.** Voorstel: 89 en 97. Controleer het. Hoeveel rekenstappen kost dat?

**b.** Vinden zonder voorstel: probeer de getallen 2, 3, 4, ... als deler. Bij welk getal stop je? Hoeveel getallen heb je dan geprobeerd?

**c.** Bij een getal van 100 cijfers zijn de delers ongeveer 10⁵⁰. Hoeveel deelpogingen heb je in het ergste geval met deze methode? En hoeveel stappen kost het controleren van een voorstel?

**d.** Zit dit probleem in NP? Zit het in P? Schrijf op wat je zeker weet en wat niet (nakijken: wat is bekend over snelle methoden voor factoriseren).

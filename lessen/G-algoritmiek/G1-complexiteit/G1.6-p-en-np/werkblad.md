# Werkblad G1.6: P en NP: makkelijk te controleren, moeilijk te vinden

Naam: ............................................  Klas: ..............

**Dit leer je.** Je leert waarom sommige puzzels voor een computer veel lastiger zijn dan andere.

> **Woorden van deze les.** Een **voorstel** is een mogelijke oplossing: een groep getallen, een rondreis, een kleuring. **Controleren** is nagaan of één voorstel klopt. **P**: problemen die je zelf snel oplost. **NP**: problemen waarvan je een voorstel snel kunt controleren. Snel betekent polynomiaal: het aantal stappen groeit zoals n of n².

## Opdracht 1: voorstel, controle en P of NP

**a.** Vul de tabel in. De eerste regel is al ingevuld. Schrijf in de laatste kolom **P**, **NP** of **?**. Schrijf **?** als je geen snelle manier kent om een voorstel te controleren.

| Vraag | Wat is het voorstel? | Hoe controleer je het? | P, NP of ? |
| --- | --- | --- | --- |
| Is er een groep getallen met som 267? | een groep getallen | de getallen optellen en kijken of het 267 is | NP |
| Kan deze kaart met 3 kleuren worden gekleurd? | | | |
| Is er een rugzak met minstens 20 punten en hoogstens 10 kilo? | | | |
| Is er een route van A naar B korter dan 10 km? | | | |
| Is er een rondreis langs alle steden van minder dan 900 km? | | | |
| Is dit de kortste rondreis langs alle steden? | | | |

**b.** Waarom zit elk probleem uit P ook in NP? Schrijf het op in één zin: ........................................

## Opdracht 2: een kleuring controleren (basis)

Een kaart heeft zes gebieden: A tot en met F. Twee gebieden die aan elkaar grenzen, krijgen een andere kleur. Dit zijn de grenzen:

| grens | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| tussen | A en B | A en C | B en C | B en D | C en E | D en E | D en F | E en F |

**a.** Voorstel 1: A rood, B groen, C blauw, D rood, E groen, F blauw. Vul per grens in of de twee kleuren verschillen.

| grens | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| verschillend? | | | | | | | | |

**b.** Klopt voorstel 1? Schrijf ja of nee: ........

**c.** Voorstel 2: A rood, B groen, C rood, D blauw, E groen, F blauw. Schrijf één grens op waar het misgaat: ........

**d.** Tel de grenzen die je bij voorstel 1 bekeek: ........ En bij een kaart met 16 grenzen: ........

**e.** Elk gebied krijgt één van de drie kleuren. Reken uit hoeveel verschillende voorstellen er zijn voor deze zes gebieden: ........

**f.** Kan deze kaart met twee kleuren? Leg het uit met de gebieden A, B en C.

## Opdracht 3: controleren tegenover alles proberen (verdieping)

Je zoekt een groep met een bepaalde som uit n getallen. Eén voorstel controleren kost ongeveer n stappen. Alles proberen is 2ⁿ voorstellen controleren, dus ongeveer n · 2ⁿ stappen.

**a.** Vul de tabel in.

| n | één voorstel controleren | alles proberen (n · 2ⁿ) |
| --- | --- | --- |
| 10 | 10 | |
| 20 | 20 | |
| 30 | 30 | |

**b.** Een computer doet een miljard stappen per seconde. Reken uit hoeveel seconden alles proberen duurt bij n = 30: ........

**c.** Bij n = 60 is n · 2ⁿ ongeveer 7 · 10¹⁹. Reken uit hoeveel jaar alles proberen dan duurt: ........ Gebruik 3 · 10⁷ seconden per jaar.

**d.** Iemand zegt: "In een andere lijst van 12 getallen is er geen groep met som 267." Kun je dat net zo snel controleren als een groep die wel klopt? Leg uit wat je zou moeten doen.

## Opdracht 4: controleren en alles proberen in Python

Je docent geeft je het bestand `som.py`. Open het in je programmeeromgeving. Het bestand bevat de functies `controleer` en `alles_proberen`.

**a.** Lees regels 27 tot en met 33. Wat verwacht je in de eerste twee regels van de uitvoer? Draai daarna het bestand en vergelijk met je voorspelling.

**b.** Daaronder staan de tijden voor 12, 14, 16 en 18 getallen. Vul de tabel in.

| n | tijd in seconden |
| --- | --- |
| 12 | |
| 14 | |
| 16 | |
| 18 | |

**c.** Met hoeveel wordt de tijd ongeveer vermenigvuldigd als er twee getallen bij komen?

**d.** Voorspel de tijd voor 20 en voor 22 getallen. Verander daarna `[12, 14, 16, 18]` in `[20, 22]` en draai het opnieuw. Klopte je voorspelling? Dit kan even duren.

**e.** Hoe vaak loopt `controleer` door de lijst voor één voorstel? Schrijf ook op hoeveel stappen dat zijn bij 24 getallen.

**f.** Waarom groeit de totale tijd dan toch zo hard?

## Opdracht 5: factoriseren (extra)

Een getal als product van twee kleinere getallen schrijven heet factoriseren. Iemand zegt dat 8633 het product is van twee getallen groter dan 1.

**a.** Het voorstel is 89 en 97. Controleer het. Hoeveel rekenstappen kost dat?

**b.** Zonder voorstel probeer je 2, 3, 4, … als deler. Bij welk getal vind je een deler, en stop je dus?

**c.** Hoeveel getallen heb je dan geprobeerd?

**d.** Een getal van 100 cijfers heeft delers rond 10⁵⁰. Hoeveel deelpogingen kost het met deze methode in het ergste geval?

**e.** Hoeveel stappen kost het om een voorstel voor zo'n getal te controleren?

**f.** Bekijk de ja-nee-vraag: heeft n een deler groter dan 1 en hoogstens k (bijvoorbeeld n = 8633 en k = 90)? Zit dit probleem in NP? Zit het in P? Schrijf op wat je zeker weet en wat niet.

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Een voorstel is iets wat iemand je geeft. Wat zou je bij deze vraag krijgen?
- **Opdracht 1, hint 2.** Bij de kaart is het voorstel een kleur per gebied. Bedenk nu hoe je dat nakijkt.
- **Opdracht 2, hint 1.** Zet de kleur bij elke letter. Kijk dan per grens naar de twee letters.
- **Opdracht 2, hint 2.** Bij e: A heeft drie kleuren om uit te kiezen. Hoeveel heeft B er, los van A?
- **Opdracht 3, hint 1.** Reken eerst 2ⁿ uit. Doe dat daarna keer n.
- **Opdracht 3, hint 2.** Deel het aantal stappen door een miljard. Dan heb je seconden.
- **Opdracht 4, hint 1.** Kijk naar regel 28 en 33. Welke woorden staan daar tussen aanhalingstekens?
- **Opdracht 4, hint 2.** Bij c: deel de tijd van 14 door de tijd van 12. Doe dat ook bij 16 en 18.
- **Opdracht 5, hint 1.** Een voorstel controleren is hier één som. Welke?
- **Opdracht 5, hint 2.** Bij f: kun je een deler die iemand je geeft snel controleren? En snel zelf vinden?

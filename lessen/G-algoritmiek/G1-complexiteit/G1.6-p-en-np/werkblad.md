# Werkblad G1.6: P en NP: makkelijk te controleren, moeilijk te vinden

Naam: ............................................  Klas: ..............

> **Woorden van deze les.** Een **voorstel** is een mogelijke oplossing: een groep getallen, een rondreis, een kleuring. **Controleren** is nagaan of één voorstel klopt. **P**: problemen die je zelf snel oplost. **NP**: problemen waarvan je een voorstel snel kunt controleren. Snel betekent polynomiaal.

## Opdracht 1: voorstel, controle en P of NP

**a.** Vul de tabel in. De eerste regel is al ingevuld. Schrijf in de laatste kolom **P**, **NP** of **?**. Schrijf **?** als je geen snelle manier kent om een voorstel te controleren.

| Vraag | Wat is het voorstel? | Hoe controleer je het? | P, NP of ? |
| --- | --- | --- | --- |
| Is er een groep getallen met som 267? | een groep getallen | de getallen optellen en kijken of het 267 is | NP |
| Kan deze kaart met 3 kleuren worden gekleurd? | | | |
| Is er een rugzak met minstens 20 punten en hoogstens 10 kilo? | | | |
| Sorteer deze lijst van 100 getallen. | | | |
| Is er een rondreis langs alle steden van minder dan 900 km? | | | |
| Is dit de kortste rondreis langs alle steden? | | | |

**b.** Waarom zit elk probleem uit P ook in NP? Schrijf het op in één zin.

## Opdracht 2: een kleuring controleren (basis)

Een kaart heeft zes gebieden: A tot en met F. Twee gebieden die aan elkaar grenzen, krijgen een andere kleur. Dit zijn de grenzen:

| grens | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| tussen | A en B | A en C | B en C | B en D | C en E | D en E | D en F | E en F |

**a.** Voorstel 1: A rood, B groen, C blauw, D rood, E groen, F blauw. Vul per grens in of de twee kleuren verschillen.

| grens | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| verschillend? | | | | | | | | |

**b.** Klopt voorstel 1?

**c.** Voorstel 2: A rood, B groen, C rood, D blauw, E groen, F blauw. Bij welke grens gaat het mis?

**d.** Hoeveel grenzen heb je bekeken om voorstel 1 te controleren? En hoeveel zijn dat bij een kaart met 16 grenzen?

**e.** Elk gebied krijgt één van de drie kleuren. Hoeveel verschillende voorstellen zijn er voor deze zes gebieden?

**f.** Kan deze kaart met twee kleuren? Leg het uit met de gebieden A, B en C.

## Opdracht 3: controleren tegenover alles proberen (verdieping)

Je zoekt een groep met een bepaalde som uit n getallen. Eén voorstel controleren kost ongeveer n stappen. Alles proberen is 2ⁿ voorstellen controleren, dus ongeveer n · 2ⁿ stappen.

**a.** Vul de tabel in.

| n | één voorstel controleren | alles proberen (n · 2ⁿ) |
| --- | --- | --- |
| 10 | 10 | |
| 20 | 20 | |
| 30 | 30 | |

**b.** Een computer doet een miljard stappen per seconde. Hoe lang duurt alles proberen bij n = 30?

**c.** Bij n = 60 is n · 2ⁿ ongeveer 7 · 10¹⁹. Hoeveel jaar duurt alles proberen dan? Reken met 3 · 10⁷ seconden per jaar.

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

**e.** Hoe vaak loopt `controleer` langs de getallen voor één voorstel?

**f.** Waarom groeit de totale tijd dan toch zo hard?

## Opdracht 5: factoriseren (extra)

Een getal als product van twee kleinere getallen schrijven heet factoriseren. Iemand zegt dat 8633 het product is van twee getallen groter dan 1.

**a.** Het voorstel is 89 en 97. Controleer het. Hoeveel rekenstappen kost dat?

**b.** Zonder voorstel probeer je 2, 3, 4, … als deler. Bij welk getal vind je een deler, en stop je dus?

**c.** Hoeveel getallen heb je dan geprobeerd?

**d.** Een getal van 100 cijfers heeft delers rond 10⁵⁰. Hoeveel deelpogingen kost het met deze methode in het ergste geval?

**e.** Hoeveel stappen kost het om een voorstel voor zo'n getal te controleren?

**f.** Bekijk de ja-nee-vraag: heeft n een deler groter dan 1 en hoogstens k (bijvoorbeeld n = 8633 en k = 90)? Zit dit probleem in NP? Zit het in P? Schrijf op wat je zeker weet en wat niet.

# Werkblad G2.2: Een Turingmachine programmeren

Naam: ______________________  Klas: __________

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## De machine plus één (staat ook op het bord)

`_` is een leeg vakje. `→` is een vakje naar rechts, `←` een vakje naar links. In `stop` is de machine klaar.

| toestand | leest | schrijft | ga | nieuwe toestand |
| --- | --- | --- | --- | --- |
| q0 | 0 | 0 | → | q0 |
| q0 | 1 | 1 | → | q0 |
| q0 | _ | _ | ← | q1 |
| q1 | 1 | 0 | ← | q1 |
| q1 | 0 | 1 | ← | stop |
| q1 | _ | 1 | ← | stop |

## Opdracht 0: jij bent de kop (in de les, tweetallen)

Eén van jullie is de band en houdt dit blad. De ander is de kop en kijkt niet naar de band. De kop zegt "lees", de band zegt alleen wat er in het vakje onder je vinger staat. Dan zegt de kop "schrijf ... en ga naar links" (of rechts) of "stop". Begin op het meest linkse cijfer.

| _ | _ | 1 | 0 | 1 | 1 | _ | _ |
| --- | --- | --- | --- | --- | --- | --- | --- |

Ronde 1: maak van 1011 het getal 1100.

| _ | _ | 1 | 1 | 1 | _ | _ | _ |
| --- | --- | --- | --- | --- | --- | --- | --- |

Ronde 2 (wissel van rol): maak van 111 het getal 1000.

**0a.** Wat moest je als kop onthouden terwijl je bezig was? Schrijf het op in één zin.

**0b.** Je plan voor ronde 1 had twee delen. Noem ze.

## Opdracht 1: even of oneven aantal enen (in de les, samen)

De machine telt de enen op de band. Is het aantal even, dan schrijft hij een `E` achter de rij; is het oneven, dan een `N` (niet even). Hij begint in toestand `even`, op het eerste symbool.

**1a.** (schrijven) Vul de tabel aan. De eerste twee regels zijn gegeven.

| toestand | leest | schrijft | ga | nieuwe toestand |
| --- | --- | --- | --- | --- |
| even | 0 | 0 | → | even |
| even | 1 | 1 | → | oneven |
| even | _ | | | |
| oneven | 0 | | | |
| oneven | 1 | | | |
| oneven | _ | | | |

**1b.** (traceren) Band 1001. Wat schrijft de machine? Hoeveel stappen? (Dit is controle 4.)

**1c.** (traceren) Band 111. Wat schrijft de machine? Hoeveel stappen?

## Opdracht 2: de spoortabel van plus één (havo in de les, vwo huiswerk)

**2a.** (traceren) Band 1101. Begin in q0 op het meest linkse cijfer. Vul per stap een rij in. In de laatste kolom schrijf je de hele band (zonder lege vakjes aan de randen).

| stap | toestand | de kop leest | schrijft | ga | nieuwe toestand | band daarna |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | | | | | | |
| 2 | | | | | | |
| 3 | | | | | | |
| 4 | | | | | | |
| 5 | | | | | | |
| 6 | | | | | | |
| 7 | | | | | | |

**2b.** (traceren) Welk getal staat er na afloop op de band? Controleer met C4.1: 1101 is dertien, en één meer is ...?

## Opdracht 3: testen (havo en vwo in de les)

**3a.** (traceren) Gebruik de machine plus één. Vul in wat de machine doet, zonder alle stappen op te schrijven. Een gewoon geval is een invoer waar de machine zijn normale weg volgt; een randgeval is een invoer bij een rand (alles enen, nul, of een lege band).

| invoer | gewoon geval of randgeval? | wat staat er na afloop op de band? | klopt het? |
| --- | --- | --- | --- |
| 1001 | | | |
| 1111 | | | |
| 0 | | | |
| (lege band) | | | |

**3b.** (uitleggen) Welke regel van de machine gebruiken 1111 en de lege band, maar 1001 niet?

**3c.** (traceren en uitleggen) Iemand maakt dit tabelletje. Het moet een machine zijn die op een binair getal niets verandert en stopt aan het eind.

| toestand | leest | schrijft | ga | nieuwe toestand |
| --- | --- | --- | --- | --- |
| q0 | 0 | 0 | → | q0 |
| q0 | 1 | 1 | → | q0 |
| q0 | _ | _ | → | q0 |

Voer 6 stappen uit op band 101. Stopt de machine ooit? Wat is de fout, en welke regel zet je op de plaats van de derde regel?

**3d (huiswerk).** (uitleggen) Sam test plus één met 1011, 1001, 1101, 11 en 10. Alles klopt. "Dan is mijn machine af", zegt Sam. Welke twee soorten invoer heeft Sam niet getest? Noem er van elk soort één.

## Opdracht 4: zelf een machine ontwerpen (havo; vwo slaat over en doet 5 en 6)

In de les schrijf je bij 4a het plan; de tabel is huiswerk als je tijd tekortkomt.

**4a.** (schrijven) Een machine zet een 0 achter een binair getal: 101 wordt 1010 (het getal wordt keer twee). Schrijf eerst je plan in fasen. Vul dan de tabel aan. De machine begint in q0 op het meest linkse cijfer.

Plan: ____________________________________________

| toestand | leest | schrijft | ga | nieuwe toestand |
| --- | --- | --- | --- | --- |
| q0 | 0 | 0 | → | q0 |
| q0 | 1 | | | |
| q0 | _ | | | |

**4b (huiswerk).** (schrijven) Een machine maakt van elke 0 een 1 en van elke 1 een 0: 1001 wordt 0110. Schrijf het plan en de tabel (één toestand is genoeg).

**4c (huiswerk).** (traceren) Test machine 4b op 1001 en op de lege band. Welke is het gewone geval en welke het randgeval? Wat doet de machine?

## Opdracht 5: hoeveel stappen kost plus één? (vwo)

Een getal heeft n cijfers. Het eindigt op k enen achter elkaar (1011 heeft k = 2, 1110 heeft k = 0).

**5a.** (traceren) Vul in: het aantal stappen van de machine plus één.

| invoer | n | k | stappen |
| --- | --- | --- | --- |
| 1011 | 4 | 2 | 8 |
| 1001 | | | |
| 1110 | | | |
| 1111 | | | |

**5b.** (uitleggen) Er past een formule bij: stappen = n + k + 2. Klopt dat voor je tabel? Wat is het hoogste aantal stappen bij n cijfers, en bij welke invoer?

**5c (huiswerk).** (uitleggen) Hoeveel stappen kost het in het slechtste geval bij een getal van 100 cijfers? Is dit lineaire groei (G1.1)? Python telt `getal + 1` als één opdracht. Wat zegt dat over de abstractieniveaus uit G2.1?

## Opdracht 6: min één (vwo)

Een machine trekt 1 af van een binair getal: 1100 wordt 1011. Het plan: eerst naar rechts lopen tot het lege vakje, dan terug en elke 0 in 1 veranderen tot je een 1 vindt, die je in 0 verandert.

**6a.** (schrijven) Schrijf de regels van q1 (de regels van q0 zijn gelijk aan die van plus één).

| toestand | leest | schrijft | ga | nieuwe toestand |
| --- | --- | --- | --- | --- |
| q1 | 0 | | | |
| q1 | 1 | | | |

**6b (huiswerk).** (traceren) Voer je machine uit op 1100, op 1 en op 0. Hoeveel stappen? Wat staat er na afloop op de band, en in welke toestand eindigt de machine?

**6c (huiswerk).** (uitleggen) Wat vind je dat de machine bij 0 moet doen? Is vastlopen hier goed, of voeg je een regel toe? Leg uit.

## Opdracht 7: verzin zelf een machine (extra)

Verzin een taak voor een machine met 0 en 1 op de band. Schrijf het plan in fasen en de tabel. Laat je buur testen met een gewoon geval en een randgeval en schrijf op wat er gebeurde.

## Opdracht 8: Python (huiswerk, computer)

Je hebt `turing.py` uit les G2.1. Een regel is daar `regels[toestand][symbool] = [schrijft, richting, nieuwe toestand]`. Zet de machine plus één erin:

```python
regels = {
    "q0": {"0": ["0", "rechts", "q0"], "1": ["1", "rechts", "q0"], "_": ["_", "links", "q1"]},
    "q1": {"1": ["0", "links", "q1"], "0": ["1", "links", "stop"], "_": ["1", "links", "stop"]},
}
```

**8a.** (traceren) Draai de machine op `["1", "0", "1", "1"]`. Wat staat er op de band en hoeveel stappen?

**8b.** (traceren) Draai hem op 1101. Klopt het aantal stappen met je spoortabel van opdracht 2?

**8c.** (schrijven) Draai hem op 111. Wat zegt het programma? Waarom? Pas `draai` aan: geef de functie een extra parameter `kop` (de beginplek, in plaats van `kop = 0` in de functie) en zet er een leeg vakje voor: band `["_", "1", "1", "1"]` met `kop = 1`. Wat staat er nu op de band?

**8d (extra).** (schrijven) Maak een lus die voor elk getal van 0 tot en met 15 de machine draait en het aantal stappen print. Welke getallen kosten het meest?

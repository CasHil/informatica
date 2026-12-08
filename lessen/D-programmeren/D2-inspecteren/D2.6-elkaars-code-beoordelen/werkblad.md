# Werkblad D2.6: Elkaars code beoordelen

Naam: ............................................  Klas: ..............  Partner: ............................................

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Je beoordeelt code op drie **criteria**:

| criterium | de vraag | waar kijk je? |
| --- | --- | --- |
| **werkt** | Doet het wat de eisen zeggen, ook bij een rand en bij ongeldige invoer? | Je gebruikt het programma, met de eisen en de eindbalans ernaast (D1.24, D1.25, D2.3) |
| **leesbaar** | Kan een ander het lezen? Staat er iets dubbel? | Je leest de code: de vijf vragen van D1.20, en D2.5 |
| **getest** | Staan er tests? Welke soorten: gewoon, rand, ongeldig? | Je leest de tests in de code en op de eindbalans (D2.3) |

Een bruikbare opmerking heeft drie delen:

1. **Waar**: de regel of de functie.
2. **Wat ik merkte**: als gebruiker (wat ik deed, wat ik verwachtte, wat er gebeurde), als lezer of als tester.
3. **Voorstel**: wat zou helpen? Bij een **top**: wat de makers moeten houden.

Schrijf over de code, niet over de makers. "De naam `s` zegt niet wat erin zit", niet "je bent slordig".

## Het programma van Sem

```text
 1  # Spaarplan van Sem
 2
 3  def weken(doel, per_week):
 4      w = 0
 5      s = 0
 6      while s < doel:
 7          s = s + per_week
 8          w = w + 1
 9      return w
10
11  def kan(doel, per_week):
12      if weken(doel, per_week) <= 10:
13          return True
14      return False
15
16  assert weken(50, 10) == 5
17  print(weken(45, 10), kan(45, 10))
```

Het programma print `5 True`. De eisen: het programma zegt hoeveel weken je moet sparen voor een doel, en of dat binnen tien weken lukt.

## Ontdekken: jij bent Sem

Drie klasgenoten schreven een opmerking bij het programma.

- A: "Ziet er goed uit!"
- B: "Je bent echt slordig met namen."
- C: "Regel 4 en 5: ik moest de hele lus lezen om te snappen dat `s` het gespaarde geld is. Misschien `gespaard`?"

**a.** (uitleggen) Wat verander je als Sem bij elke opmerking? Schrijf een regelnummer, of een streep als je het niet weet.

A: ............  B: ............  C: ............

**b.** (uitleggen) Wat heeft opmerking C dat A en B niet hebben?

............................................................................................

## Opdracht 1: samen, het programma van Sem beoordelen

**a.** (schrijven) Een top bij leesbaar. Die doen we samen.

............................................................................................

**b.** (schrijven) Een tip bij leesbaar over de functie `kan` (regel 11 tot en met 14). Met de drie delen.

............................................................................................

............................................................................................

**c.** (schrijven) Een tip bij getest over de functie `kan`. Met de drie delen. Schrijf hem ook op je wisbordje.

............................................................................................

............................................................................................

## Opdracht 2: het beoordelingsformulier (havo en vwo)

(schrijven) Jullie beoordelen samen het programma van een ander tweetal. Kijk op de lijst bij de deur welk programma. Schuif door naar die computer. Lees eerst hun eisen en eindbalans (het werkblad van D1.25 naast de computer).

| wat | tijd |
| --- | --- |
| Werkt: gebruik het programma met twee eisen van de eindbalans, een rand en iets ongeldigs | 3 minuten |
| Leesbaar: loop de vijf vragen van D1.20 na. Staat er iets dubbel? | 3 minuten |
| Getest: lees de tests in de code en op de eindbalans | 2 minuten |
| Opschrijven en nalezen: heeft elke tip de drie delen? Staat er minstens één top? Gaat elke zin over de code? | 2 minuten |

Schrijf bij elk criterium een tip, en minstens één top. Vwo: ook een tip over de opbouw, met je voorstel in code.

Wij beoordelen het programma van: ............................................................

Beoordeeld door: ............................................................

| criterium | top: waar, en wat is goed? | tip: waar, wat ik merkte, voorstel |
| --- | --- | --- |
| werkt | | |
| leesbaar | | |
| getest | | |
| opbouw (vwo) | | |

Hulp, als je vastloopt: "Op regel … merkte ik dat … Misschien …?"

Laat het formulier na tien minuten naast de computer liggen. Ga terug naar je eigen programma.

## Opdracht 3: feedback ontvangen (havo en vwo)

(uitleggen) Lees het formulier dat bij je eigen programma ligt. Eerst alles lezen. Leg niets uit aan de beoordelaars: zij schreven op wat zij merkten, en dat is waar, ook als jij het anders bedoelde.

Kies bij elke tip een besluit: **overnemen**, **niet overnemen** (schrijf de reden op) of **navragen** (schrijf je vraag op).

| tip (kort) | besluit | reden of vraag |
| --- | --- | --- |
| | | |
| | | |
| | | |
| | | |

Welke top verraste je? ............................................................

## Opdracht 4: verwerken (huiswerk: havo één tip, vwo twee)

(schrijven) Verwerk de tips die je overneemt. Vwo: één van de twee is herschrijven (D2.5).

1. Bewaar een kopie en voer alle tests uit.
2. Is het een wens (het gedrag verandert)? Schrijf eerst de test erbij. Is het herschrijven? Dan blijven de tests gelijk.
3. Eén stap, alle tests. Rood? Terug.

| tip | wens of herschrijven? | wat ik veranderde | alle tests groen? |
| --- | --- | --- | --- |
| | | | |
| | | | |

## Opdracht 5: feedback op de feedback (vwo huiswerk; havo extra)

(schrijven) Schrijf de beoordelaars één bericht van twee zinnen: welke opmerking hielp jullie het meest, en waarom? Gebruik zelf de drie delen.

............................................................................................

............................................................................................

## Opdracht 6: extra, terugblik op D2

(uitleggen) Schrijf bij elke les van D2 één ding dat je bij je eigen programma hebt gedaan of nu anders zou doen.

| les | wat ik ermee doe |
| --- | --- |
| D2.1 code lezen | |
| D2.2 debuggen | |
| D2.3 testen | |
| D2.4 andermans code aanpassen | |
| D2.5 herschrijven | |
| D2.6 beoordelen | |

## Exit-ticket

Op het briefje dat je bij de deur inlevert.

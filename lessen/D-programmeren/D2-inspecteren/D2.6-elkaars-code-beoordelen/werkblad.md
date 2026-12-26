# Werkblad D2.6: Elkaars code beoordelen

Naam: ............................................  Klas: ..............  Partner: ............................................

**Dit leer je.** Je bekijkt code van een ander en zegt wat goed is en wat beter kan.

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

## Ontdekken: welke opmerking helpt Sem?

Drie klasgenoten schreven een opmerking bij het programma.

- A: "Ziet er goed uit!"
- B: "Je bent echt slordig met namen."
- C: "Regel 5: ik moest de hele lus lezen om te snappen dat `s` het gespaarde geld is. Misschien `gespaard`?"

**a.** Stel dat jij Sem bent. Wat verander je bij elke opmerking? Schrijf een regelnummer, of een streep als je het niet weet.

A: ............  B: ............  C: ............

**b.** Wat heeft opmerking C dat A en B niet hebben?

............................................................................................

## Opdracht 1: beoordeel samen het programma van Sem

Je beoordeelt code op drie **criteria**: punten waarop je let.

| criterium | de vraag | waar kijk je? |
| --- | --- | --- |
| **werkt** | Doet het wat de eisen zeggen, ook bij een rand en bij ongeldige invoer? | Je gebruikt het programma, met de eisen en de eindbalans ernaast (uit het practicum en de les over testen) |
| **leesbaar** | Kan een ander het lezen? Staat er iets dubbel? | Je leest de code. Let op duidelijke namen, getallen als constante bovenaan en één zin boven elke functie. Staan eerst de constanten, dan de functies, dan het hoofdprogramma? Staat er iets dubbel? |
| **getest** | Staan er tests? Welke soorten: gewoon, rand, ongeldig? | Je leest de tests in de code en op de eindbalans (zie de les over testen) |

> **Zo schrijf je een opmerking.** Een bruikbare opmerking heeft drie delen:
>
> 1. **Waar**: de regel of de functie.
> 2. **Wat ik merkte**: als gebruiker (wat ik deed, wat ik verwachtte, wat er gebeurde), als lezer of als tester.
> 3. **Voorstel**: wat zou helpen? Bij een **top**: wat de makers moeten houden.
>
> Schrijf over de code, niet over de makers: "De naam `s` zegt niet wat erin zit", niet "je bent slordig".

**a.** Schrijf een top bij leesbaar: wat is goed, en wat moet Sem houden? Je docent doet dit voor.

............................................................................................

**b.** Schrijf een tip bij leesbaar over de functie `kan` (regel 11 tot en met 14), met de drie delen.

............................................................................................

............................................................................................

**c.** Schrijf een tip bij getest over de functie `kan`, met de drie delen. Zet hem ook op je wisbordje.

............................................................................................

............................................................................................

## Opdracht 2: beoordeel het programma van een ander tweetal

Op de lijst bij de deur staat welk programma jullie samen beoordelen. Schuif door naar die computer. Lees eerst hun eisen en eindbalans: het werkblad van D1.25 naast de computer.

| wat | tijd |
| --- | --- |
| Doorschuiven, eisen en eindbalans lezen | 2 minuten |
| Werkt: probeer één eis, een rand en iets ongeldigs | 2 minuten |
| Leesbaar: kijk naar namen, constanten, commentaar en opbouw. Staat er iets dubbel? | 2 minuten |
| Getest: lees de tests in de code en op de eindbalans | 2 minuten |
| Opschrijven en nalezen: heeft elke tip de drie delen? Staat er minstens één top? Gaat elke zin over de code? | 2 minuten |

Schrijf bij elk criterium een tip, en minstens één top. Vwo: ook een tip over de opbouw (staan constanten, functies en hoofdprogramma in die volgorde?), met je voorstel in code.

Vul het losse formulier in. Je werkblad houd je zelf.

Wij beoordelen het programma van: ............................................................

Beoordeeld door: ............................................................

| criterium | top: waar, en wat is goed? | tip: waar, wat ik merkte, voorstel |
| --- | --- | --- |
| werkt | | |
| leesbaar | | |
| getest | | |
| opbouw (vwo) | | |

Hulp, als je vastloopt: "Op regel … merkte ik dat … Misschien …?"

Laat het losse formulier na tien minuten naast de computer liggen. Ga terug naar je eigen programma.

## Opdracht 3: lees de feedback op je eigen programma

Lees eerst het hele formulier dat bij je eigen programma ligt. Een tip gaat over de code, niet over jou. Leg niets uit aan de beoordelaars: zij schreven op wat zij merkten, en dat is waar, ook als jij het anders bedoelde.

Kies bij elke tip een besluit: **overnemen**, **niet overnemen** (schrijf de reden op) of **navragen** (schrijf je vraag op).

| tip, met het regelnummer | besluit | reden of vraag |
| --- | --- | --- |
| | | |
| | | |
| | | |
| | | |

Welke top verraste je? ............................................................

## Opdracht 4: verwerk de tips

Verwerk de tips die je overneemt: havo één tip, vwo twee, waarvan één herschrijven is.

1. Bewaar een kopie en voer alle tests uit.
2. Is het een wens (het gedrag verandert)? Schrijf eerst de test erbij. Is het herschrijven? Dan blijven de tests gelijk.
3. Zet één stap en voer alle tests uit. Mislukt er een, draai de stap dan terug.

| tip | wens of herschrijven? | wat ik veranderde | slagen alle tests? |
| --- | --- | --- | --- |
| | | | |
| | | | |

## Opdracht 5: geef feedback op de feedback (vwo)

Schrijf de beoordelaars een bericht van twee zinnen: welke opmerking hielp jullie het meest, en waarom? Gebruik zelf de drie delen.

............................................................................................

............................................................................................

## Opdracht 6: controleer een tip die is overgenomen (extra)

Sem neemt een tip over. Bij `per_week` 0 of lager geeft `weken` nu -1. De test op regel 16 slaagt nog.

**a.** Voorspel wat `kan(50, 0)` nu geeft. Klopt dat volgens jou? ............................................................

**b.** Schrijf een `assert` die hierop controleert.

............................................................................................

**c.** Verander `kan` zo dat jouw test slaagt.

............................................................................................

............................................................................................

**d.** Schrijf hierover een tip aan Sem, met de drie delen.

............................................................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Bij b: lees alleen regel 11. Weet je nu wat `kan` controleert?
- **Opdracht 1, hint 2.** Bij c: welke functie test regel 16, en welke niet?
- **Opdracht 1, hint 3.** Bij c: reken uit bij welk bedrag je met 10 euro per week precies 10 weken spaart.
- **Opdracht 2, hint 1.** Gaat alles goed? Typ dan eens tekst waar een getal hoort.
- **Opdracht 2, hint 2.** Begin je zin met: "Op regel … merkte ik dat …".
- **Opdracht 3, hint 1.** Vraag bij elke tip: wordt ons programma hier beter van?
- **Opdracht 4, hint 1.** Begin met de kleinste tip. Voer eerst alle tests uit.
- **Opdracht 6, hint 1.** Wat geeft `weken(50, 0)` nu? Vergelijk dat getal op regel 12 met 10.
- **Opdracht 6, hint 2.** Welke uitkomst van `weken` kan nooit een echt aantal weken zijn? Vraag daar in `kan` met `if` naar.

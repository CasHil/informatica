# Antwoorden B2.6: De hashtabel

## Opdracht 1

(T1)

| naam | codes | som | som % 7 = emmer |
| --- | --- | --- | --- |
| Bo | 66, 111 | 177 | 2 |
| Ravi | 82, 97, 118, 105 | 402 | 3 (7 × 57 = 399, rest 3) |
| Kai | 75, 97, 105 | 277 | 4 (7 × 39 = 273, rest 4) |
| Mila | 77, 105, 108, 97 | 387 | 2 (7 × 55 = 385, rest 2): botsing met Bo |
| Fenna | 70, 101, 110, 110, 97 | 488 | 5 (7 × 69 = 483, rest 5) |
| Lars | 76, 97, 114, 115 | 402 | 3: botsing met Ravi |

| emmer | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| namen | | | Bo, Mila | Ravi, Lars | Kai | Fenna | |

Lars zoeken: emmer 3, daar staan Ravi en Lars. Ravi is het niet, Lars wel: **2 vergelijkingen**.

Veelgemaakte fouten: een lettercode verkeerd opzoeken (de hoofdletter en de kleine letter hebben andere codes); de rest bij delen vervangen door het gehele deel van de deling; bij een botsing de eerste naam eruit halen in plaats van de nieuwe achter de oude te zetten.

## Opdracht 2

**a.** (T1)

| naam | codes | som | emmer |
| --- | --- | --- | --- |
| Max | 77, 97, 120 | 294 | 0 |
| Anne | 65, 110, 110, 101 | 386 | 1 |
| Cato | 67, 97, 116, 111 | 391 | 6 |
| Nina | 78, 105, 110, 97 | 390 | 5 |
| Bram | 66, 114, 97, 109 | 386 | 1 |
| Noor | 78, 111, 111, 114 | 414 | 1 |

**b.** (T1)

| emmer | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| namen | Max | Anne, Bram, Noor | | | | Nina | Cato |

**c.** (T1) Emmer 1, met drie namen (Anne, Bram, Noor). Anne en Bram hebben dezelfde som (386): dat is toeval.

**d.** (T1) Noor: emmer 1, de derde naam: **3 vergelijkingen**. Tim: 84 + 105 + 109 = 298, 298 % 7 = 4 (7 × 42 = 294). Emmer 4 is leeg: **0 vergelijkingen**, Tim zit er niet in.

## Opdracht 3

**a.** (T1) Alle 1000 namen staan in emmer 0, achter elkaar. Je loopt gemiddeld halverwege: ongeveer 500 vergelijkingen ((1000 + 1) / 2 = 500,5). De emmer is dan een gewone lijst, dus niet sneller dan lineair zoeken.

**b.** (T1) 100 namen per emmer. Gemiddeld (100 + 1) / 2 = 50,5, dus ongeveer 50 vergelijkingen. Veel beter dan 500, maar nog niet 1.

**c.** (I) Er zijn veel meer mogelijke namen dan emmers (bij elke lengte en combinatie van letters), maar slechts tien emmers. Een regel die van veel mogelijkheden een paar getallen maakt, geeft altijd sommige namen hetzelfde getal. Zo'n botsing kun je beperken, niet uitsluiten.

**d.** (I) Nee. De 1 is een gemiddelde bij een goede hashfunctie en een tabel die niet te vol is. Als bijna alle sleutels in dezelfde emmer komen (een slechte functie, of een tabel met te weinig emmers), kost zoeken in het ergste geval n vergelijkingen.

## Opdracht 4

**a.** (T1) `[[['Max', 8]], [['Anne', 6], ['Bram', 5], ['Noor', 9]], [], [], [], [['Nina', 7]], [['Cato', 9]]]` en daaronder `9` en `niet gevonden`, elk op een eigen regel. Nagelopen met Python 3.11, 3.12 en 3.13.

**b.** (T2)

```python
def zoek(emmers, sleutel):
    nummer = mijn_hash(sleutel, len(emmers))
    vergeleken = 0
    for paar in emmers[nummer]:
        vergeleken = vergeleken + 1
        if paar[0] == sleutel:
            return [paar[1], vergeleken]
    return ["niet gevonden", vergeleken]
```

Noor geeft `[9, 3]`, Anne `[6, 1]`, Tim `['niet gevonden', 0]`.

Veelgemaakte fout: `vergeleken` pas na de `if` ophogen. Dan telt de vergelijking waarbij je de sleutel vindt niet mee en geeft Noor 2.

**c.** (T2) Met `return 0` staan alle zes paren in emmer 0 en zijn de andere emmers leeg: `[[['Max', 8], ['Anne', 6], ['Cato', 9], ['Nina', 7], ['Bram', 5], ['Noor', 9]], [], [], [], [], [], []]`. Noor zoeken kost 6 vergelijkingen (de laatste van de zes).

## Opdracht 5

**a.** (T2) Nieuwe som: 289 + 284 = 573 (Sam is 289, Eva is 284). 573 % 10 = 3. Python zoekt nu in emmer 3, terwijl de sleutel nog in emmer 9 staat.

**b.** (I) Python kijkt in de verkeerde emmer en vindt de sleutel niet meer: de waarde is kwijt, ook al staat hij nog in de tabel. Daarom staat Python alleen sleutels toe die niet kunnen veranderen.

**c.** (I) Een tekst of getal verandert niet nadat je hem hebt gemaakt. Zijn hashwaarde blijft dus gelijk, en hij blijft in de goede emmer.

## Opdracht 6

**a.** (T1) 30 sleutels in 10 emmers: 3 per emmer, gemiddeld (3 + 1) / 2 = 2 vergelijkingen. In 30 emmers: 1 per emmer, 1 vergelijking. (In het echt is de verdeling nooit precies gelijk; dan kom je iets boven de 1 uit.)

**b.** (T1) Bij 10 emmers: 293 % 10 = 3. Bij 20 emmers: 293 % 20 = 13 (20 × 14 = 280, rest 13). De emmer hangt af van het aantal emmers, dus als de tabel groter wordt, moet elke sleutel opnieuw uitgerekend en verplaatst worden. Laat je hem staan, dan zoekt Python bij de nieuwe tabel in de verkeerde emmer.

**c.** (I) De tabel groeit steeds minder vaak: 10, 20, 40, 80 enzovoort. Groeien kost veel stappen, maar als je die over alle toevoegingen verdeelt, komen er maar een paar stappen per sleutel bij. Zo blijft de tabel dun gevuld en kost zoeken gemiddeld ongeveer 1 stap. Het is dezelfde redenering als bij `append` in B2.1, opdracht 6: bij verdubbelen verhuist elke sleutel gemiddeld maar een paar keer.

**d.** (T2) De dictionary groeit bij sleutel 1, 6, 11, 22, 43 en 86 (nagelopen met CPython 3.11, 3.12 en 3.13; het aantal bytes verschilt per versie, de sleutels niet). Bij sleutel 1 krijgt de lege dictionary zijn eerste tabel, van 8 plekken. Daarna: de tabel van 8 groeit als de 6e sleutel komt, er staan er dan 5 in. De tabel van 16 groeit bij 10 sleutels, die van 32 bij 21, die van 64 bij 42, die van 128 bij 85. Dat is steeds ongeveer twee derde van de tabel: Python wacht niet tot de tabel vol is, want een volle tabel geeft veel botsingen.

## Opdracht 7

(T2)

Voorbeeld: Sam (289) en Roos (419) komen allebei in emmer 9. Bij tien emmers vind je vaak al na ongeveer vijf namen twee in dezelfde emmer. Dat lijkt veel te vroeg, maar het is hoe botsingen werken: je hoeft niet te wachten tot alle emmers vol zijn.

## Exit-ticket

1. (T1, doel 1) 76 + 111 + 116 = 303. 303 % 7 = 2 (7 × 43 = 301). Emmer 2. Wie 43 schrijft, neemt de uitkomst van de deling in plaats van de rest. Andere veelgemaakte fout: een lettercode verkeerd opzoeken (hoofdletter en kleine letter hebben andere codes).
2. (R, doel 2) Twee sleutels die dezelfde emmer krijgen. De tabel zet ze allebei in die emmer en bij zoeken vergelijk je ze één voor één. Veelgemaakte fouten: "dan gaat een naam verloren" of "de tweede naam gaat in de volgende emmer".
3. (I, doel 3) De hashfunctie zegt direct in welke emmer je moet zoeken, en daar staan maar een paar sleutels. Het is traag als bijna alle sleutels in één emmer zitten, door een slechte hashfunctie of een tabel met te weinig emmers.
4. Wat snap je nog niet helemaal? (geen label)

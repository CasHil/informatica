# Antwoorden B2.2: Stapel en wachtrij

## Opdracht 1

**a.** (T1)

| na regel | stapel | uitvoer |
| --- | --- | --- |
| 1 | `[]` | |
| 2 | `[3]` | |
| 3 | `[3, 8]` | |
| 4 | `[3]` | 8 |
| 5 | `[3, 5]` | |
| 6 | `[3]` | 5 |
| 7 | `[]` | 3 |

Uitvoer: `8`, `5`, `3`.

Veelgemaakte fout: `3`, `8`, `5`. De leerling geeft de volgorde van het erop leggen: dat is de wachtrij.

**b.** (T1) `3`, `8`, `5`. Na regel 4 staat `[8]` in de wachtrij, na regel 5 `[8, 5]`, na regel 6 `[5]`, na regel 7 `[]`.

**c.** (T2) `[2, 4, 7] [4, 6, 7]`.

Uitleg: de stapel haalt met `pop()` de 6 eraf en krijgt de 7 erbovenop: `[2, 4, 7]`. De wachtrij haalt met `pop(0)` de 2 eruit en krijgt de 7 achteraan: `[4, 6, 7]`.

Veelgemaakte fouten: `[2, 4, 7]` bij beide (de leerling haalt `pop(0)` en `pop()` door elkaar), of `[4, 6, 7]` bij de stapel (de leerling doet `pop(0)` bij de stapel).

## Opdracht 2

**a.** (T1)

| | volgorde van eruit komen |
| --- | --- |
| stapel | 3, 1, 8, 5 |
| wachtrij | 5, 3, 8, 1 |

Uitleg stapel: 5 en 3 erop, eraf 3. Dan 8 en 1 erop, eraf 1, eraf 8, eraf 5. Uitleg wachtrij: 5 en 3 erbij, eruit 5. Dan 8 en 1 erbij. De wachtrij is nu 3, 8, 1: eruit 3, eruit 8, eruit 1. Dus 5, 3, 8, 1.

**b.** (T2) Stapel: 5, 4, 3, 2, 1. Wachtrij: 1, 2, 3, 4, 5. De stapel draait de volgorde om. De wachtrij houdt de volgorde.

## Opdracht 3

**a.** (T1) Een stapel. De laatste streek moet het eerst ongedaan worden: laatste erin, eerste eruit.

**b.** (T1) Een wachtrij. De opdracht die het eerst werd verstuurd, moet het eerst printen: eerste erin, eerste eruit.

**c.** (T2) Een stapel. Terug gaat naar de laatste pagina, dan naar de pagina daarvoor: laatste erin, eerste eruit.

**d.** (T2) Een wachtrij. Wie het eerst belde, wordt het eerst geholpen.

Punten om op te letten: de leerling noemt de regel (laatste erin of eerste erin), niet alleen "stapel" of "wachtrij".

## Opdracht 4

**a.** (T1)

| bouw | erop of erbij, n = 1000 | eraf of eruit, n = 1000 | eraf of eruit, n = 2000 |
| --- | --- | --- | --- |
| stapel op een lijst (`append` en `pop()`) | 1 | 1 | 1 |
| wachtrij op een lijst (`append` en `pop(0)`) | 1 | 1000 | 2000 |
| wachtrij als keten met kop en staart | 3 | 2 | 2 |

Uitleg wachtrij op een lijst, eruit: het voorste eruit halen (1) en de 999 anderen een vakje opschuiven (999): samen 1000. Bij n = 2000 is dat 2000.

**b.** (T2)

1. 1000 × 1001 / 2 = **500 500** stappen op een lijst.
2. 1000 keer 2 stappen = **2000** stappen als keten.
3. Bij 2000 klanten: op een lijst 2000 × 2001 / 2 = 2 001 000 stappen, ongeveer **vier keer zoveel**. Als keten 4000 stappen, **twee keer zoveel**. Dat is de verdubbelproef van B1.7: lijst kwadratisch, keten lineair.

Veelgemaakte fout bij 1: 1000 × 1000 = 1 000 000. Daarbij vergeet de leerling dat de wachtrij korter wordt. Een leerling die dit schrijft, heeft het goede idee; de uitkomst is bijna het dubbele.

**c.** (I) De keten met kop en staart (of `deque`). Bij 100 000 opdrachten kost elke keer eruit op een lijst ongeveer 100 000 stappen, in de keten 2. Het totaal is dan ongeveer 5 miljard stappen tegen 200 000.

Controle van het getal: 100 000 × 100 001 / 2 = 5 000 050 000; keten: 100 000 × 2 = 200 000.

## Opdracht 5

**a.** (T2) Eén mogelijke oplossing:

```python
def haakjes_kloppen(tekst):
    paar = {")": "(", "]": "["}
    stapel = []
    for teken in tekst:
        if teken == "(" or teken == "[":
            stapel.append(teken)
        elif teken in paar:
            if len(stapel) == 0:
                return False
            if stapel.pop() != paar[teken]:
                return False
    return len(stapel) == 0
```

**b.** (T1)

| tekst | verwacht | gekregen |
| --- | --- | --- |
| `(a[b]c)` | `True` | `True` |
| `(]` | `False` | `False` |
| `((` | `False` | `False` |
| `)(` | `False` | `False` |

Uitleg `(]`: de `(` gaat op de stapel. Bij `]` haal je `(` eraf, maar `paar["]"]` is `[`: dat klopt niet. Uitleg `((`: de lus is klaar zonder fout, maar er staan nog twee openhaken op de stapel, dus de laatste regel geeft `False`. Uitleg `)(`: bij `)` is de stapel nog leeg, dus meteen `False`.

Veelgemaakte fout: `return True` aan het eind. Dan geeft `((` verkeerd `True`.

**c.** (I) Bij een lege stapel geeft `pop()` een foutmelding (`IndexError: pop from empty list`) en stopt het programma: er is geen bovenste openhaak om mee te vergelijken. Een sluithaak zonder openhaak betekent dat de tekst niet klopt, dus je geeft `False` terug voordat je `pop()` doet.

## Opdracht 6

**a.** (T1)

| stap | stapel | uit |
| --- | --- | --- |
| na de `for`-lus | `["s", "a", "m"]` | `""` |
| na 1 keer `pop()` | `["s", "a"]` | `"m"` |
| na 2 keer `pop()` | `["s"]` | `"ma"` |
| na 3 keer `pop()` | `[]` | `"mas"` |

**b.** (T1) `"roon"`.

**c.** (I) Wat als eerste erop ging (de `s`), komt als laatste eraf. Een stapel keert dus de volgorde om. Een wachtrij met `pop(0)` zou het woord gewoon in dezelfde volgorde teruggeven: `"sam"`.

## Opdracht 7

**a.** (T2) `pop(0)` op de lijst: vier keer zoveel (n keer pop(0), elk n stappen: n keer n, dus vier keer zoveel bij twee keer zo groot n, zoals in opdracht 4b). `deque`: twee keer zoveel (een vast aantal stappen per keer).

**b.** (T1) Voorbeelduitvoer (de getallen verschillen per computer): voor n = 25 000, 50 000 en 100 000 ongeveer 0,04, 0,21 en 0,88 seconden voor de lijst (verhouding ongeveer 4) en 0,001 tot 0,002 seconden voor de `deque`. Bij die korte tijden van de `deque` schommelt de verhouding sterk: soms 2, soms 0,7 of 2,5. Dat is meetruis, geen fout van de leerling. De lijst komt steeds rond 4 (tussen 3,5 en 4,5).

**c.** (T2) Een `deque` schuift niet op. Hij houdt van binnen bij waar de voorkant en de achterkant zijn, zoals de kop en staart in opdracht 4. Daardoor kost eruit halen een vast aantal stappen. (De precieze bouw is stukken van geheugen aan elkaar gekoppeld; dat hoeft de leerling niet te weten.)

## Exit-ticket

1. (T1) Doel 1. Er blijft **1** over. Erop 1, erop 2, eraf (2), erop 3, eraf (3): de 1 ligt onderop. Veelgemaakte fout: 2 of 3 (de leerling schrijft op wat eraf kwam in plaats van wat erin blijft).
2. (T1) Doel 2. **5**. De wachtrij is `[5, 7, 9, 4]`, `pop(0)` haalt de voorste: 5. Veelgemaakte fouten: 4 (de leerling doet `pop()` in plaats van `pop(0)`), 7 (de leerling slaat de voorste over) en `[7, 9, 4]` (de leerling schrijft de rest van de lijst op in plaats van wat `print` afdrukt).
3. (T2) Doel 3. **500**: het voorste eruit halen (1) en de 499 anderen opschuiven. Wie wil, noemt de keten met kop en staart (2 stappen) als betere bouw. Veelgemaakte fouten: 1 (de leerling denkt aan een stapel), 499 (het eruit halen zelf niet meegeteld) en 2 (de leerling denkt aan de keten).

# Antwoorden D2.6: Elkaars code beoordelen

Alle code is uitgevoerd met Python 3.13 op 2026-12-06. Het programma van Sem print `5 True`. Nagerekend: `weken(100, 10)` is 10 en `kan(100, 10)` is `True`; `weken(101, 10)` is 11 en `kan(101, 10)` is `False`; `weken(0, 10)` is 0. `weken(50, 0)` stopt niet: `s` blijft 0, dus `s < doel` blijft waar (in de test met een tijdslimiet van twee seconden afgebroken). Een negatief bedrag per week, zoals `weken(50, -5)`, stopt ook niet.

## Ontdekken

**a.** (T1) A: een streep. Sem weet niet wat goed is, en dus ook niet wat hij moet houden. B: een streep, of "alle namen". Welke namen? En B gaat over Sem ("je bent slordig"), niet over de code; wie zo'n opmerking krijgt, gaat zich verdedigen. C: regel 5, en overal waar `s` staat (regel 6 en 7).

**b.** (I) C noemt de plek (regel 5), zegt wat de lezer merkte (ik moest de hele lus lezen), en doet een voorstel (`gespaard`). En C gaat over de code, niet over Sem.

## Opdracht 1

Voorbeelden van goede antwoorden. Andere zijn ook goed, als ze de drie delen hebben en over de code gaan.

**a.** (T1) "Regel 3: de naam `weken` zegt wat eruit komt. Ik hoefde de functie niet te lezen om te weten wat `weken(50, 10)` geeft."

**b.** (T2) "Regel 11: bij `kan` moest ik de functie lezen om te weten wat er kan. Ik zag pas bij regel 12 dat het om tien weken gaat. Misschien `lukt_binnen_tien_weken`?" Vwo mag ook een tip over de opbouw geven: "Regel 12 tot en met 14: de vergelijking geeft zelf al `True` of `False` (D2.5). Misschien `return weken(doel, per_week) <= 10`?" Nagerekend: die ene regel geeft voor 45, 100 en 101 euro hetzelfde als de drie regels.

**c.** (T2) "Regel 16: er is alleen een test voor `weken`. Ik weet niet of `kan` bij precies 10 weken `True` geeft. Voeg `assert kan(100, 10) == True` en `assert kan(101, 10) == False` toe?"

Veelgemaakte fouten:

- Geen regel: "Je moet meer testen."
- Geen "wat ik merkte": "Voeg tests toe." De makers weten dan niet waarom.
- Een verkeerde verwachting: `kan(100, 10) == False`. 100 euro met 10 per week is precies 10 weken, en `10 <= 10` is `True`.
- Een tip over `weken` terwijl de vraag over `kan` gaat.

## De opmerkingen van slide 9

| criterium | soort | opmerking |
| --- | --- | --- |
| werkt | top | Regel 6 tot 8: de lus stopt precies als het doel gehaald is. |
| werkt | tip | Regel 6: ik riep `weken(50, 0)` aan en verwachtte een melding; het programma bleef hangen. Eerst kijken of `per_week` groter is dan 0? |
| leesbaar | tip | Regel 12: waarom 10? Ik moest raden dat het om weken gaat. Een constante `MAX_WEKEN`? |
| getest | tip | Regel 16: alleen een gewoon geval. Klopt `kan` bij precies 10 weken? Test 100 en 101 euro? |

## Slide 11: de besluiten van Sem

| tip | besluit | waarom |
| --- | --- | --- |
| Regel 12: waarom 10? Een constante `MAX_WEKEN`? | overnemen | Sem moest het zelf ook raden. Dit is herschrijven: de tests blijven gelijk |
| Gebruik een for-lus in plaats van while | niet overnemen | De lus stopt als het doel gehaald is, niet na een vast aantal rondes; dat zie je aan `while` meteen (D1.7, D1.8). Zonder "wat ik merkte" is deze tip smaak |
| Regel 3: de naam is verwarrend | navragen | Welke naam, `weken` of `doel`? En wat verwachtte de beoordelaar? |

Als Sem ook de tip bij werkt overneemt (een melding bij 0 euro), is dat een wens: het gedrag verandert. Eerst afspreken wat eruit moet komen, bijvoorbeeld -1, dan de test `assert weken(50, 0) == -1`, dan de verandering. Daarna alle tests: die slagen, want geen test roept `kan(50, 0)` aan. Toch geeft `kan(50, 0)` nu `True`, want -1 is kleiner dan 10. Kijk dus ook waar `weken` gebruikt wordt: voeg `assert kan(50, 0) == False` toe, pas `kan` aan en doe alle tests opnieuw (D2.4).

## Opdracht 2

(I) Eigen werk. Zo ziet een goed formulier eruit, en zo kijk ik het na (geen cijfer; ik geef het mee aan de makers):

| | onvoldoende | voldoende | goed |
| --- | --- | --- | --- |
| Per criterium | een criterium ontbreekt | bij elk criterium een tip, en minstens één top | bij elk criterium een tip en meer dan één top, de tip bij werkt met wat ik deed, verwachtte en wat er gebeurde |
| Drie delen | geen regel of geen voorstel | de meeste tips hebben de drie delen | elke tip heeft de drie delen, ook de tops zijn precies |
| Toon | over de makers ("jullie", "slordig", "altijd") | over de code | over de code, en een voorstel dat de makers in tien minuten kunnen doen |
| Vwo: opbouw | ontbreekt | een tip over dubbele code of een te lange functie | met het voorstel in code |

Wat leerlingen vaak vinden bij werkt: tekst waar een getal hoort (een `ValueError` bij `int(input())`), een naam die niet in de dictionary staat (een `KeyError`), een lege lijst. Bij leesbaar: namen van één letter, getallen zonder naam, geen zin boven een functie. Bij getest: alleen gewone gevallen, en tests die alleen op papier staan en niet als `assert`.

## Opdracht 3

(I) Eigen werk. Goed is: bij elke tip een besluit, en bij "niet overnemen" een reden die over het programma gaat ("de eisen vragen dit niet", "for kan niet, want …"), niet over de beoordelaar ("zij snappen het niet").

## Opdracht 4

(T2) Eigen werk. Controle: in het logboek slagen na elke stap alle tests, en bij een wens staat er een nieuwe test.

## Opdracht 5

(T2) Een voorbeeld: "Jullie tip bij regel 8 hielp het meest: we wisten niet dat een lege naam het programma liet stoppen. Met jullie invoer konden we de fout meteen naspelen."

## Opdracht 6

**a.** (I) `True`: `weken(50, 0)` geeft -1, en -1 is kleiner dan of gelijk aan 10. Dat klopt niet, want met 0 euro per week haal je het doel nooit.

**b.** (T2) `assert kan(50, 0) == False`

**c.** (T2) Bijvoorbeeld:

```python
def kan(doel, per_week):
    aantal = weken(doel, per_week)
    if aantal >= 0 and aantal <= 10:
        return True
    return False
```

Ook goed: bovenaan `kan` een `if per_week <= 0:` met `return False`.

**d.** (I) Bijvoorbeeld: "Regel 12: ik riep `kan(50, 0)` aan en verwachtte `False`, maar kreeg `True`. Misschien eerst kijken of `weken` -1 geeft?"

## Exit-ticket

```python
def gem(l):
    t = 0
    for x in l:
        t = t + x
    return t / len(l)
```

1. (T2) Bijvoorbeeld: "Regel 1: bij `l` moest ik de lus lezen om te weten dat het een lijst cijfers is. Misschien `cijfers`, en `cijfer` voor `x`?" Ook goed: een opmerking over `gem` of `t`, met de drie delen. (doel 2) Veelgemaakte fouten: geen regel, geen voorstel, of een zin over de maker ("je bent slordig").
2. (T1) Werkt: het gaat over wat er gebeurt als je het gebruikt. `gem([])` stopt met `ZeroDivisionError: division by zero` (de laatste regel is in elke versie van Python 3 gelijk). Wie "getest" schrijft omdat er geen test voor de lege lijst is, heeft een tweede goede opmerking gevonden, maar dat is niet wat deze zin zegt. (doel 1) Veelgemaakte fout: "getest" of "leesbaar" schrijven.
3. (T2) Afspreken (of navragen) wat er bij een lege lijst uit moet komen, bijvoorbeeld 0. Daar een test voor schrijven, zoals `assert gem([]) == 0`. Eén verandering, zoals vóór de lus `if len(l) == 0:` met `return 0`. Alle tests opnieuw, ook de oude, bijvoorbeeld `assert gem([6, 8, 7]) == 7.0`. (doel 3) Veelgemaakte fouten: de test pas aan het eind uitvoeren, of niet eerst afspreken wat er bij een lege lijst uit moet komen.
4. Geen goed of fout. Ik gebruik de antwoorden om te kiezen wat ik bij het eindproject eerst herhaal.

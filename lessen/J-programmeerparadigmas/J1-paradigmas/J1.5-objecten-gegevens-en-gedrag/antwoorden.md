# Antwoorden J1.5: Objectgeoriënteerd programmeren: gegevens en gedrag samen

Alle code is uitgevoerd met Python 3.13; de foutmeldingen zijn die van 3.11 en nieuwer.

## Ophaalvraag (slide 2)

Antwoord B: `scores` is de lijst waar `append` voor werkt. De methode is `append`, het argument is 12. Bij `naam.upper()` is `naam` het ding en `upper` de methode.

## Ontdekken

**a.** (T1) Bijvoorbeeld: het saldo kan onder nul komen; iemand kan een verkeerd bedrag schrijven; iemand kan de verkeerde kaart pakken; niemand houdt bij waarom het saldo veranderde.

**b.** (T1)

| bericht | mag het? | saldo daarna |
| --- | --- | --- |
| Noor, stort 30 | ja | 50 |
| Noor, neem 80 op | nee, 80 is meer dan 50 | 50 |
| Noor, neem 15 op | ja | 35 |

**c.** (R) Noor weet het saldo, op haar eigen kaart. Zij beslist ook of een opname mag. De docent (het programma) weet niets over hoe zij beslist.

## Opdracht 1

**a.** (T1) `True` en `15`. Na `storten(5)` is het saldo 25. De opname van 10 is niet groter dan 25, dus hij lukt: het saldo wordt 15. Veelgemaakte fout: 20 als saldo (de storting vergeten).

**b.** (T1) Elke aanpassing van één getal waardoor de opname mislukt, is goed. Bijvoorbeeld `noor.opnemen(30)`: het programma print `False` en `25`, want het saldo verandert niet. Of beginsaldo 4 in plaats van 20: `False` en `9`. Veelgemaakte fout: een getal kiezen waarbij het opnamebedrag niet boven het saldo uitkomt.

**c.** (T1)

```python
self.titel = titel
self.uitgeleend = False
```

**d.** (T1)

```python
def uitlenen(self):
    if self.uitgeleend:
        return False
    self.uitgeleend = True
    return True
```

**e.** (T1) `True False`. De eerste aanroep lukt en zet `uitgeleend` op `True`. De tweede aanroep ziet dat het boek al is uitgeleend. Veelgemaakte fouten: `True True` (de `if` niet gelezen), `False False` (niet gezien dat de eerste aanroep lukt), alleen `True` (maar één aanroep gelezen).

## Opdracht 2 (T1)

| aanroep | geeft terug | saldo van sam | saldo van noor |
| --- | --- | --- | --- |
| begin | | 100 | 20 |
| `sam.storten(50)` | | 150 | 20 |
| `noor.opnemen(30)` | `False` | 150 | 20 |
| `noor.storten(15)` | | 150 | 35 |
| `sam.opnemen(150)` | `True` | 0 | 35 |
| `noor.opnemen(35)` | `True` | 0 | 0 |

Let op de randgevallen: Sam neemt precies zijn saldo op (150 is niet groter dan 150, dus het mag), en Noor ook (35 is niet groter dan 35). Veelgemaakte fout: het saldo van de verkeerde kaart veranderen, of de weigering (`noor.opnemen(30)`) toch laten werken.

## Opdracht 3

**a.** (T1) De foutmelding is `UnboundLocalError: cannot access local variable 'saldo' where it is not associated with a value`. In een methode is `saldo` zonder `self.` een gewone naam in het kader van de methode. Die naam heeft nog geen waarde. Het saldo van het object is het attribuut `self.saldo`. Goed: `self.saldo = self.saldo + bedrag`.

**b.** (T1) De foutmelding is `TypeError: Rekening.storten() takes 1 positional argument but 2 were given`. Python geeft twee waarden mee: het object voor de punt (`sam`) en 30. De methode heeft maar één parameter, `bedrag`. Goed: `def storten(self, bedrag):`.

**c.** (T2) Neem een rekening met saldo 20 en `opnemen(20)`. Het hoort te lukken: je neemt precies je saldo op, `True`, saldo 0. Met `>=` wordt het geweigerd: `False`, en het saldo blijft 20. Het is een randgeval: de grens zelf.

## Opdracht 4 (T2)

Verwachte uitvoer:

```
130
False
True
0
```

`sam.opnemen(200)` is `False` (200 is groter dan 130); `sam.opnemen(130)` is `True` en het saldo is daarna 0.

## Opdracht 5 (T2)

```python
def overboeken(self, ander, bedrag):
    if self.opnemen(bedrag):
        ander.storten(bedrag)
        return True
    return False
```

Uitvoer:

```
True
70 50
False
70 50
```

De eerste keer lukt het: 30 van Sam (100 naar 70) naar Noor (20 naar 50). De tweede keer is 100 meer dan 70: `opnemen` geeft `False`, en dan gebeurt er niets. Het mooie is dat `overboeken` de controle niet zelf hoeft te doen: `opnemen` kent de regel al. Veelgemaakte fout: eerst `ander.storten` doen, dan komt er geld bij zonder dat het is afgegaan.

## Opdracht 6

```python
class Thermostaat:
    def __init__(self):
        self.instelling = 18

    def warmer(self):
        if self.instelling < 25:
            self.instelling = self.instelling + 1

    def koeler(self):
        if self.instelling > 10:
            self.instelling = self.instelling - 1
```

**a.** (T2) Na tien keer `warmer()` staat hij op 25 (18 plus 7, dan blijft hij op 25). Na twintig keer `koeler()` staat hij op 10.

**b.** (T2) 18. Elke thermostaat heeft zijn eigen `instelling`. Bij het tweede object is hij 19 na één keer `warmer()`, en het eerste object blijft zoals het was.

## Opdracht 7 (T2)

```python
class Rekening:
    def __init__(self, eigenaar, saldo):
        self.eigenaar = eigenaar
        self.saldo = saldo
        self.geschiedenis = []

    def storten(self, bedrag):
        self.saldo = self.saldo + bedrag
        self.geschiedenis.append(("storten", bedrag))

    def opnemen(self, bedrag):
        if bedrag > self.saldo:
            return False
        self.saldo = self.saldo - bedrag
        self.geschiedenis.append(("opnemen", bedrag))
        return True
```

**a.** Bij het programma van opdracht 2 is de geschiedenis van `noor`: `[('storten', 15), ('opnemen', 35)]`. De mislukte opname van 30 staat er niet in.

**b.** (I) Ja: stort een negatief bedrag. Bij saldo 20 maakt `noor.storten(-50)` er -30 van. Herstel: zet de regels van `storten` in `if bedrag > 0:`. Weiger ook in `opnemen` een bedrag onder nul, met `return False`. Anders wordt het saldo door "opnemen" hoger.

## Exit-ticket (slide 16)

1. (T1) `a.helderheid` is 6 en `b.helderheid` is 5. Veelgemaakte fouten: 6 en 6 (denkt dat `self` alle lampen is) of 5 en 5 (ziet de aanroep niet).
2. (T2) Bijvoorbeeld:

   ```python
   def dimmen(self):
       if self.helderheid > 0:
           self.helderheid = self.helderheid - 1
   ```

   Veelgemaakte fouten: `self` weglaten in de parameters (dan een `TypeError`), `self.` weglaten bij `helderheid` (meestal een `UnboundLocalError` of `NameError`; ontbreekt het alleen links van de `=`, dan verandert de lamp niet), en de controle `if` vergeten (dan wordt de helderheid negatief).
3. (R) Bijvoorbeeld: gegevens en gedrag zitten samen in één object; je gebruikt het object via zijn methoden; het object beheert zijn eigen gegevens. Veelgemaakte antwoorden: "het gebruikt klassen" of "het is sneller", zonder de twee kenmerken.
4. Vrije vraag, geen label.

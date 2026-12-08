# Antwoorden M2.1: Een proces als toestandsdiagram

## Opdracht 1

**a.** (T1)

| toestand | actie | gebeurtenis | volgende toestand |
| --- | --- | --- | --- |
| uit | lamp uit | knop | aan |
| aan | lamp aan | 25 s | knipperen |
| knipperen | lamp knippert | knop | aan |
| knipperen | lamp knippert | 5 s | uit |

**b.** (T1) Aan. De knop in "knipperen" geeft weer 25 seconden licht.

**c.** (T1) Vanuit uit: knop geeft aan. 25 s geeft knipperen. 5 s geeft uit. Knop geeft aan. Antwoord: **aan**.

Veelgemaakte fout: de knop in "knipperen" laten leiden naar "uit". Lees de beschrijving: de knop geeft weer 25 seconden aan.

## Opdracht 2

**a.** (T2) Vijf toestanden:

| toestand | actie van de boom |
| --- | --- |
| dicht | boom dicht |
| openen | boom gaat open (2 s) |
| open | boom open |
| wachten | boom open |
| sluiten | boom gaat dicht (2 s) |

"Open" en "wachten" hebben dezelfde actie (de boom staat open) maar zijn verschillende toestanden: in "open" kijk je naar sensor B, in "wachten" loopt een timer van 3 seconden. Dat is hetzelfde patroon als "groen" en "herstel" in de les.

**b.** (T2)

| toestand | actie | gebeurtenis | volgende toestand |
| --- | --- | --- | --- |
| dicht | boom dicht | sensor A ziet een auto | openen |
| openen | boom gaat open | 2 s | open |
| open | boom open | sensor B ziet niets meer | wachten |
| wachten | boom open | 3 s | sluiten |
| sluiten | boom gaat dicht | 2 s | dicht |

**c.** (I) (vwo) Komt er een auto onder de boom terwijl hij sluit, dan sluit de boom gewoon verder en raakt de auto. Komt er een auto bij tijdens de 3 seconden wachten, dan sluit de boom toch na 3 seconden, ook al staat er weer een auto onder.

**d.** (I) (vwo) Twee extra rijen:

| toestand | actie | gebeurtenis | volgende toestand |
| --- | --- | --- | --- |
| wachten | boom open | sensor B ziet een auto | open |
| sluiten | boom gaat dicht | sensor B ziet een auto | openen |

Veelgemaakte fout: "wachten" en "open" samenvoegen. Dan weet het systeem niet of de 3 seconden al lopen.

## Opdracht 3

**a.** (T2)

| toestand | actie | gebeurtenis | volgende toestand |
| --- | --- | --- | --- |
| rustig | display toont . | knop A | ingeschakeld |
| ingeschakeld | display toont I | knop B | alarm |
| ingeschakeld | display toont I | knop A | rustig |
| alarm | display toont ! | knop A | rustig |

**b.** (T1) (vwo) Vanuit rustig: A: ingeschakeld. B: alarm. B: in alarm staat geen pijl voor B, dus alarm blijft. A: rustig. A: ingeschakeld. B: alarm. Antwoord: **alarm**.

## Opdracht 4

Uitvoer van `oversteek.py` (de nagebootste klok loopt in stapjes van 20 ms, daarom 3020 en niet 3000):

```
[     0 ms] display: toont 'G'
[  3020 ms] display: toont 'O'
[  5040 ms] display: toont 'V'
[ 10060 ms] display: toont 'G'
[ 15020 ms] display: toont 'O'
[ 17040 ms] display: toont 'V'
[ 20000 ms] simulatie klaar (sim.stop_na = 20000 ms)
```

**a.** (T1) De knoppen van 7 s (tijdens oversteken) en 11 s (tijdens herstel) hebben geen gevolg: in die toestanden staat geen pijl voor de knop. De knoppen van 3 s en 15 s werken, want het systeem zit dan in groen.

**b.** (T2) Zonder die regel (regel 18 op de slide) wordt het al op **14,1 s** oranje (dat is vlak nadat herstel eindigt), in plaats van op 15 s. De knop van 11 s is tijdens herstel onthouden en wordt in groen meteen gezien. Uitvoer:

```
[     0 ms] display: toont 'G'
[  3020 ms] display: toont 'O'
[  5040 ms] display: toont 'V'
[ 10060 ms] display: toont 'G'
[ 14100 ms] display: toont 'O'
[ 16120 ms] display: toont 'V'
[ 20000 ms] simulatie klaar (sim.stop_na = 20000 ms)
```

**c.** (T2) Met `sleep(3000)` in oranje wordt het oversteken op 6,04 s en herstel begint op 11,06 s, tot 15,06 s. De knop van 15 s valt net binnen herstel en wordt weggegooid door die regel. Er gebeurt daarna dus niets meer. Uitvoer:

```
[     0 ms] display: toont 'G'
[  3020 ms] display: toont 'O'
[  6040 ms] display: toont 'V'
[ 11060 ms] display: toont 'G'
[ 20000 ms] simulatie klaar (sim.stop_na = 20000 ms)
```

**d.** (T2) (extra) Nieuwe rijen: oversteken, voetganger groen, 5 s, knipperen; knipperen, voetganger knippert, 3 s, herstel. De rij oversteken naar herstel verdwijnt (die pijl wijst nu naar knipperen).

## Opdracht 5 (vwo)

Code van de nieuwe toestand en de aangepaste overgang:

```python
    elif toestand == "oversteken":
        display.show("V")
        sleep(5000)
        toestand = "knipperen"
    elif toestand == "knipperen":
        for keer in range(3):
            display.show("V")
            sleep(500)
            display.show(".")
            sleep(500)
        toestand = "herstel"
```

**a.** (T2) (1) Een nieuwe `elif`-tak voor "knipperen" (met een `for`-lus voor het knipperen). (2) In de tak "oversteken" wordt de volgende toestand "knipperen" in plaats van "herstel". Wie het tweede vergeet, ziet de nieuwe tak nooit draaien.

**b.** (T1) Uitvoer:

```
[     0 ms] display: toont 'G'
[  3020 ms] display: toont 'O'
[  5040 ms] display: toont 'V'
[ 10560 ms] display: toont '.'
[ 11060 ms] display: toont 'V'
[ 11560 ms] display: toont '.'
[ 12060 ms] display: toont 'V'
[ 12560 ms] display: toont '.'
[ 13080 ms] display: toont 'G'
```

De eerste `V` van het knipperen is niet te zien als nieuwe regel, want de display toonde al een `V`.

**c.** (I) Open antwoord. Een goede manier: een lijst met toestanden waarin knop A naar "rustig" gaat (`if toestand in ["ingeschakeld", "alarm"] and button_a.was_pressed()`), of een dictionary met een overgangstabel zoals in B3.4.

## Controlevragen en exit-ticket

- Slide 2: A (open).
- Controle 1: B. Controle 2: C (herstel). Controle 3: A. Controle 4: B. Controle 5: aan.
- Exit-ticket:
  1. (R) Doel 1. Een toestand is wat het systeem onthoudt (met zijn acties), een gebeurtenis is wat het systeem van de ene naar de andere toestand brengt (knop, sensor, tijd). Veelgemaakte fout: "een toestand is wat je ziet" of "een gebeurtenis is wat het systeem doet" (dat is de actie).
  2. (T1) Doel 2. Niets: er staat geen pijl voor de knop bij oversteken. Veelgemaakte fout: "dan wordt het herstel" (dat is de pijl van 5 s) of "de lamp gaat uit".
  3. (R) Doel 3. Een `elif toestand == "naam"` met de actie erin, en daarin een `if` of `sleep` per pijl die `toestand` verandert. Veelgemaakte fout: alleen een `if` zonder toestandsvariabele, of een nieuwe `while`-lus per toestand.

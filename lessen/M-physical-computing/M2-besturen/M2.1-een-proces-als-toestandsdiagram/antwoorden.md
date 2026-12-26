# Antwoorden M2.1: Een apparaat beschrijven met een toestandsdiagram

## Opdracht 1

**a.** (T1)

| toestand | actie | gebeurtenis | volgende toestand |
| --- | --- | --- | --- |
| uit | lamp uit | knop | aan |
| aan | lamp aan | 25 s | knipperen |
| knipperen | lamp knippert | knop | aan |
| knipperen | lamp knippert | 5 s | uit |

**b.** (T1) Aan. De knop geeft in "knipperen" weer 25 seconden licht.

**c.** (T1) Knop: aan. 25 s: knipperen. 5 s: uit. Knop: aan. Antwoord: **aan**.

Veelgemaakte fout: de knop in "knipperen" naar "uit" laten gaan. De beschrijving zegt dat de knop dan weer 25 seconden licht geeft.

## Opdracht 2

**a.** (T2)

| toestand | actie van de boom |
| --- | --- |
| dicht | boom dicht |
| openen | boom gaat open (2 s) |
| open | boom open |
| wachten | boom open |
| sluiten | boom gaat dicht (2 s) |

"Open" en "wachten" hebben dezelfde actie, maar zijn verschillende toestanden: in "open" kijkt het systeem naar sensor B, in "wachten" loopt een tijd van 3 seconden. Dat is hetzelfde als "groen" en "herstel" in de les.

**b.** (T2)

| toestand | actie | gebeurtenis | volgende toestand |
| --- | --- | --- | --- |
| dicht | boom dicht | sensor A ziet een auto | openen |
| openen | boom gaat open | 2 s | open |
| open | boom open | sensor B ziet niets meer | wachten |
| wachten | boom open | 3 s | sluiten |
| sluiten | boom gaat dicht | 2 s | dicht |

**c.** (I) Komt er een auto onder de boom terwijl hij sluit, dan sluit hij gewoon door en raakt de auto. Komt er tijdens het wachten een auto bij, dan sluit de boom toch na 3 seconden, terwijl er weer een auto onder staat.

**d.** (I)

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

**b.** (T1) A: ingeschakeld. B: alarm. B: in "alarm" staat geen pijl voor B, dus het blijft alarm. A: rustig. A: ingeschakeld. B: alarm. Antwoord: **alarm**.

**c.** (I) Eigen antwoord. Bijvoorbeeld één regel voor beide toestanden: `if toestand in ["ingeschakeld", "alarm"] and button_a.was_pressed():`, of een dictionary met een overgangstabel zoals in B3.4.

## Opdracht 4

Uitvoer van `oversteek.py`. De nagebootste klok loopt in stapjes van 20 ms, daarom staat er 3020 en niet 3000.

```
[     0 ms] display: toont 'G'
[  3020 ms] display: toont 'O'
[  5040 ms] display: toont 'V'
[ 10060 ms] display: toont 'G'
[ 15020 ms] display: toont 'O'
[ 17040 ms] display: toont 'V'
[ 20000 ms] simulatie klaar (sim.stop_na = 20000 ms)
```

**a.** (T1)

| tijd (ms) | display |
| --- | --- |
| 0 | G |
| 3020 | O |
| 5040 | V |
| 10060 | G |
| 15020 | O |
| 17040 | V |

**b.** (T1) De drukken na 7 s (tijdens "oversteken") en na 11 s (tijdens "herstel"). In die toestanden staat geen pijl voor de knop. Na 3 s en 15 s zit het systeem in "groen", en daar werkt de knop wel.

**c.** (T2) Al na **14100 ms** in plaats van 15020 ms: vlak nadat "herstel" afloopt. De druk na 11 s wordt nu onthouden en in "groen" meteen gezien. Uitvoer:

```
[     0 ms] display: toont 'G'
[  3020 ms] display: toont 'O'
[  5040 ms] display: toont 'V'
[ 10060 ms] display: toont 'G'
[ 14100 ms] display: toont 'O'
[ 16120 ms] display: toont 'V'
[ 20000 ms] simulatie klaar (sim.stop_na = 20000 ms)
```

**d.** (T2) Er gebeurt niets mee. Het oversteken begint nu op 6040 ms en "herstel" duurt van 11060 tot 15060 ms. De druk na 15 s valt dus nog in "herstel" en wordt weggegooid. Uitvoer:

```
[     0 ms] display: toont 'G'
[  3020 ms] display: toont 'O'
[  6040 ms] display: toont 'V'
[ 11060 ms] display: toont 'G'
[ 20000 ms] simulatie klaar (sim.stop_na = 20000 ms)
```

## Opdracht 5 (vwo)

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

**a.** (T2) Een nieuwe `elif`-tak voor "knipperen", met een `for`-lus. En in de tak "oversteken" wordt de volgende toestand "knipperen" in plaats van "herstel". Wie het tweede vergeet, ziet de nieuwe tak nooit draaien.

**b.** (T1) Uitgevoerd:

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

De eerste `V` van het knipperen geeft geen nieuwe regel, want het display toonde al een `V`.

**c.** (I) Nee, niet met één druk. Net na het oversteken zit het systeem in "herstel". De druk wordt onthouden, maar de regel `button_a.was_pressed()` na `sleep(4000)` gooit hem weg. Hij moet nog een keer drukken.

**d.** (I) Zet de regel `button_a.was_pressed()` vóór `sleep(4000)`. Een druk van tijdens het oversteken vervalt dan nog steeds. Een druk tijdens "herstel" blijft onthouden. Na de 4 seconden groen wordt het meteen oranje. Uitgevoerd: het display toont dan bij 14100 ms `O`, door de druk na 11 s.

## Controlevragen en exit-ticket

- Slide 2: A (open).
- Moment 1: B. Moment 2: Nee. Moment 3: C (herstel). Moment 4: A. Moment 5: B. Moment 6: aan.

Exit-ticket:

1. (R, doel 1) Een toestand is waar het systeem zit en wat het daar doet; een gebeurtenis brengt het systeem van de ene toestand naar de andere (knop, sensor, tijd). Veelgemaakte fouten: "een toestand is wat je ziet", of de actie een gebeurtenis noemen.
2. (T1, doel 2) Herstel: bij "oversteken" en bij "herstel" staat geen pijl voor de knop, dus beide drukken doen niets. Veelgemaakte fouten: "groen" (de 4 s van herstel zijn nog niet voorbij) of "oranje" (een druk als pijl gelezen).
3. (R, doel 3) Een `elif toestand == "naam":` met de actie erin, en daarin per pijl een `if` of `sleep` die `toestand` verandert. Veelgemaakte fouten: een `if` zonder toestandsvariabele, of een eigen `while`-lus per toestand.

# Werkblad M2.7: Soepel regelen

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

De kamer: het doel is 20 graden. De regelaar krijgt de meting en geeft een vermogen tussen 0 en 100 procent.

De formule van de proportionele regelaar: **afwijking = doel min meting, vermogen = KP maal afwijking**, daarna begrenzen: boven 100 wordt het 100, onder 0 wordt het 0.

## Opdracht 1: het vermogen uitrekenen (samen)

KP is 40. Vul de tabel in. Rij a doe ik voor, rij b doen we samen, de rest doe je zelf.

| | meting | afwijking (20 min meting) | 40 maal afwijking | vermogen (0 tot 100) |
| --- | --- | --- | --- | --- |
| a | 18 | 2 | 80 | 80 |
| b | 19,2 | | | |
| c | 16 | | | |
| d | 20 | | | |
| e | 21 | | | |

**f.** Nu is KP 10 en de meting 19. Vermogen: ........

**g.** Bij meting 19: welke regelaar vraagt meer vermogen, KP 10 of KP 40? ........

## Opdracht 2: kijk wat KP doet (Python, basis)

Open `materiaal/regelaar.py` in Thonny (of een andere editor). Bovenaan staat `KP = 40`. Het programma tekent de kamer met een aan/uit-regeling en daarna met jouw regelaar, en geeft vier getallen.

**a. (traceren)** Verander `KP` in 10 en draai het programma. Doe hetzelfde voor 100 en 400. Vul de tabel in met de getallen onder het tweede plaatje (na `--- proportioneel`).

| KP | hoogste temperatuur | laagste na minuut 20 | afwijking na 60 minuten |
| --- | --- | --- | --- |
| 10 | | | |
| 40 | 20,5 | 18,9 | 0,6 |
| 100 | | | |
| 400 | | | |

**b. (uitleggen)** Welke KP geeft de kleinste afwijking na 60 minuten? ........

**c. (uitleggen)** Welke KP schiet het verst door het doel heen? ........

**d. (uitleggen)** Het aan/uit-plaatje bovenaan geeft hoogste temperatuur 21,9. Met welke KP lijkt de proportionele regeling hier het meest op? Wat zegt dat over aan/uit? ........

**e. (uitleggen)** Je moet een KP kiezen voor een kamer waar het nooit meer dan een graad te warm mag worden (hoogstens 21,0). Welke KP uit de tabel mag, en welke is dan het nauwkeurigst? Wat kost dat? ........

## Opdracht 3: waarom hij niet op 20 komt (papier)

De kamer verliest warmte aan buiten (10 graden). Om op temperatuur te blijven heeft de verwarming **3 maal (temperatuur min 10)** procent vermogen nodig. De regelaar vraagt **40 maal (20 min temperatuur)** (KP is 40, het vermogen is niet begrensd in dit deel).

**a.** Vul de tabel in en schrijf erbij of de kamer warmer wordt, koeler wordt of blijft.

| kamer | regelaar vraagt | nodig om te blijven | de kamer wordt ... |
| --- | --- | --- | --- |
| 19,0 | 40 | 27 | warmer |
| 19,2 | | | |
| 19,3 | | | |
| 19,4 | | | |
| 20,0 | | | |

**b.** Bij ongeveer welke temperatuur blijft de kamer? Hoe groot is de blijvende afwijking? ........

**c.** Leg in twee zinnen uit waarom de temperatuur nooit precies op 20 komt. ........

### Alleen voor de verdieping

**d.** Zet de afwijking op e. De regelaar vraagt KP maal e. Er is nodig 3 maal (10 min e), want de temperatuur is 20 min e. Maak vraag en nodig gelijk en los e op in KP. Formule: e = ........

**e.** Controleer je formule: KP is 10. Wat voorspelt hij? En wat zag je in opdracht 2? ........

**f.** Welke KP is minimaal nodig voor een afwijking van hoogstens 0,1? ........

**g.** Waarom kies je dan toch niet KP 1000? ........

## Opdracht 4 (extra, vwo, huiswerk): de afwijking wegwerken

Vervang in `regelaar.py` de functie `regel` door deze. Zet `geheugen` boven de functie. De regelaar telt nu elke minuut de afwijking op en onthoudt het totaal.

```python
geheugen = {"som": 0}

def regel(meting):
    afwijking = DOEL - meting
    geheugen["som"] = geheugen["som"] + afwijking
    vermogen = KP * afwijking + 0.5 * geheugen["som"]
    if vermogen > 100:
        vermogen = 100
    if vermogen < 0:
        vermogen = 0
    return vermogen
```

Zet `KP` weer op 40 en draai het programma.

**a. (traceren)** Wat is de afwijking na 60 minuten? En de hoogste temperatuur? ........

**b. (uitleggen)** Leg uit waarom de afwijking nu wel verdwijnt. Tip: wat gebeurt er met `geheugen["som"]` zolang de kamer onder 20 zit? ........

**c. (uitleggen)** Wat is het nadeel in de grafiek? ........

## Opdracht 5 (extra, micro:bit)

Heb je een micro:bit? Zet `materiaal/microbit_kamer.py` erop (Mu of de online editor). Zonder micro:bit kun je het bestand ook op de computer draaien, met `sim_microbit.py` in dezelfde map: dan zie je het laatste beeld van de ledjes als tekst. Op de ledjes zie je de temperatuur, het zwakke rijtje in het midden is 20 graden. Knop A en B veranderen KP.

**a.** Welke KP houdt het ledje het dichtst bij het midden na 60 minuten? ........

**b.** Zie je doorschieten? Bij welke KP? ........

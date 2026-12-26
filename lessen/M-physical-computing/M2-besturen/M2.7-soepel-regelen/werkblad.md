# Werkblad M2.7: Soepel regelen: een kamer op precies 20 graden

Naam: ............................................  Klas: ..............

**Dit leer je.** Je laat de computer een verwarming regelen en onderzoekt hoe dicht hij bij 20 graden komt.

> **De proportionele regelaar.** Het vermogen is evenredig met de afwijking. Het doel is 20 graden. De regelaar krijgt de meting en geeft een vermogen tussen 0 en 100 procent. **KP** is het aantal procent vermogen per graad afwijking.
>
> **afwijking = doel min meting** en **vermogen = KP maal afwijking**. Daarna begrens je: boven 100 wordt het 100, onder 0 wordt het 0.

## Opdracht 1: het vermogen uitrekenen

KP is 40. Rij a is al ingevuld. Vul rij b tot en met e in.

| | meting | afwijking (20 min meting) | 40 maal afwijking | vermogen (0 tot 100) |
| --- | --- | --- | --- | --- |
| a | 18 | 2 | 80 | 80 |
| b | 19,2 | | | |
| c | 16 | | | |
| d | 20 | | | |
| e | 21 | | | |

**f.** Nu is KP 10 en de meting 19. Reken het vermogen uit. ........

**g.** De meting is 19. Welke regelaar vraagt meer vermogen: KP 10 of KP 40? ........

## Opdracht 2: KP veranderen op de computer

Je docent geeft je het bestand `regelaar.py`. Open het in Thonny of een andere editor. Wil je thuis verder? Neem `regelaar.py` mee naar huis of open het op de gedeelde plek. Bovenaan staat `KP = 40`. Het programma tekent de kamer eerst met een aan/uit-regeling en daarna met jouw regelaar. Bij elk plaatje staan vier getallen.

**a.** Zet `KP` op 10, 100 en 400 en draai het programma telkens. Schrijf eerst op welke KP volgens jou de kleinste afwijking na 60 minuten geeft: ........ Draai dan en vul de tabel in met de getallen onder het tweede plaatje (na `--- proportioneel`).

| KP | hoogste temperatuur | laagste na minuut 20 | afwijking na 60 minuten |
| --- | --- | --- | --- |
| 10 | | | |
| 40 | 20,5 | 18,9 | 0,6 |
| 100 | | | |
| 400 | | | |

**b.** Welke KP geeft de kleinste afwijking na 60 minuten, en klopte je voorspelling? ........

**c.** Welke KP schiet het verst door het doel heen? ........

**d.** Bij aan/uit (het eerste plaatje) is de hoogste temperatuur 21,9. Welke KP uit de tabel komt daar het dichtst bij? ........

**e.** Maak de zin af: aan/uit werkt als een proportionele regelaar met een ........ KP.

**f.** De kamer mag hoogstens 21,0 graden worden. Welke KP uit de tabel is dan het nauwkeurigst? ........

**g.** Wat kost die keuze, vergeleken met KP 400? ........

## Opdracht 3: uitzoeken waarom hij niet op 20 komt

Dit doe je op papier. De kamer verliest warmte aan buiten (10 graden). Om op temperatuur te blijven heeft de verwarming **3 maal (temperatuur min 10)** procent vermogen nodig. De regelaar vraagt **40 maal (20 min temperatuur)** procent. KP is dus 40, en in deze opdracht begrens je niet.

**a.** Vul de tabel in. Schrijf in de laatste kolom of de kamer warmer wordt, koeler wordt of blijft.

| kamer | regelaar vraagt | nodig om te blijven | de kamer wordt ... |
| --- | --- | --- | --- |
| 19,0 | 40 | 27 | warmer |
| 19,2 | | | |
| 19,3 | | | |
| 19,4 | | | |
| 20,0 | | | |

**b.** Zoek in de tabel waar vraag en nodig ongeveer gelijk zijn. Hoe groot is de blijvende afwijking daar? ........

**c.** Leg in twee zinnen uit waarom de temperatuur nooit precies op 20 komt. ........

### De formule voor de afwijking (verdieping)

**d.** Noem de afwijking e. De regelaar vraagt KP maal e. Er is 3 maal (10 min e) nodig, want de temperatuur is 20 min e. Stel vraag en nodig gelijk en los e op. e = ........

**e.** Reken met je formule e uit voor KP 10. Vergelijk met je tabel van opdracht 2. ........

**f.** Bereken welke KP je minstens nodig hebt voor een afwijking van hoogstens 0,1. ........

**g.** Leg uit waarom je toch niet KP 1000 kiest. ........

## Opdracht 4: de afwijking wegwerken (extra)

Vervang in `regelaar.py` de functie `regel` door de code hieronder. Zet `geheugen` boven de functie. De regelaar telt nu elke minuut de afwijking op en onthoudt het totaal. Een `dict` (woordenboek) is een plek met een naam: hier `"som"`.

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

**a.** Zet `KP` weer op 40 en draai het programma. Schrijf de afwijking na 60 minuten en de hoogste temperatuur op. ........

**b.** Leg uit waarom de afwijking nu wel verdwijnt. ........

**c.** Wat is het nadeel in de grafiek? ........

## Opdracht 5: de kamer op de micro:bit (extra)

Je docent geeft je `microbit_kamer.py` (en `sim_microbit.py`). Zet het op de micro:bit, met Mu of de online editor. Zonder micro:bit kan het ook op de computer: zet `sim_microbit.py` in dezelfde map en haal in `microbit_kamer.py` de regel met `button_b.script` weg. Kies je KP met `keuze` (0 tot en met 5 is KP 5, 10, 20, 40, 100 en 400) en draai het programma per KP. In de uitvoer staat elke minuut de temperatuur, en na 60 minuten de afwijking bij `fout`. Je ziet dan het laatste beeld van de ledjes als tekst. De ledjes tonen de temperatuur; het zwakke rijtje in het midden is 20 graden. Met knop A en B verander je KP.

**a.** Welke KP houdt het ledje na 60 minuten het dichtst bij het midden? ........

**b.** Bij welke KP zie je doorschieten? ........

**c.** (extra) Bestaat er een KP waarbij de kamer nooit boven 20 graden komt en na 60 minuten toch boven 19,5 staat? Zoek het uit met `regelaar.py` en leg uit. ........

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Reken per rij eerst de afwijking uit. Het kader zegt hoe.
- **Opdracht 1, hint 2.** Kan een verwarming dat vermogen leveren? Lees de laatste zin van het kader.
- **Opdracht 2, hint 1.** Bij a: verander alleen de regel met `KP` en lees de getallen onder `--- proportioneel`.
- **Opdracht 2, hint 2.** Bij f: kijk eerst naar de kolom met de hoogste temperatuur.
- **Opdracht 3, hint 1.** Bij a: reken per rij de twee sommen boven de tabel uit en vergelijk ze.
- **Opdracht 3, hint 2.** Bij c: kijk naar je rij met 20,0. Wat vraagt de regelaar daar?
- **Opdracht 3, hint 3.** Bij d: schrijf vraag en nodig op met de letter e erin. Zet er `=` tussen.
- **Opdracht 4, hint 1.** Bij b: wat gebeurt er met `geheugen["som"]` zolang de kamer onder 20 zit?
- **Opdracht 5, hint 1.** Kies `keuze` één voor één en schrijf per KP op welk rijtje na 60 minuten brandt.
- **Opdracht 5, hint 2.** Bij c: zoek eerst de KP's die onder 20 blijven. Waar staan die na 60 minuten?

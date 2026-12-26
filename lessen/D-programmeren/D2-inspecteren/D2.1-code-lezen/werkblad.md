# Werkblad D2.1: Code lezen en de uitvoer voorspellen

Naam: ............................................  Klas: ..............

**Dit leer je.** Je voorspelt regel voor regel wat het programma van een ander doet.

Bij dit werkblad heb je geen computer nodig.

## Opdracht 1: wat print dit?

```python
getallen = [4, 7, 2, 9, 5]
t = 0
for g in getallen:
    if g > t:
        t = g
    else:
        t = t + 1
print(t)
```

**a.** Je krijgt twintig seconden. Wat print het programma, denk je? ........

**b.** Speel nu de computer. Vul de tabel in, regel voor regel.

| ronde | `g` | `g > t`? | `t` na deze ronde |
| --- | --- | --- | --- |
| start | | | 0 |
| 1 | | | |
| 2 | | | |
| 3 | | | |
| 4 | | | |
| 5 | | | |

**c.** Wat print het programma? ........

**d.** Had je bij a iets anders? Schrijf op wat je de tweede keer anders deed.

............................................................

> **Zo lees je code.**
>
> 1. **Eerst kijken.** Waar begint het programma? Welke functies zijn er, wat gaat erin en wat komt eruit?
> 2. **Dan sporen.** Speel de computer met een spoortabel: elke ronde van de lus een regel. Komt de computer bij `return`, dan stopt de functie meteen. De regels eronder draaien niet meer.
> 3. **Dan benoemen.** Zeg in één zin wat de code doet. Wat, niet hoe.

## Opdracht 2: spoor de functie g

```python
def g(rij):
    p = rij[0]
    k = 0
    for x in rij:
        if x < p:
            k = k + 1
        p = x
    return k

print(g([3, 5, 4, 8, 6, 7]))
```

**a.** Eerst kijken. Op welke regel begint het programma? En wat gaat er in de functie `g`?

............................................................

**b.** Dan sporen. Ronde 1 is al ingevuld.

| ronde | `x` | `x < p`? | `k` | `p` na deze ronde |
| --- | --- | --- | --- | --- |
| start | | | 0 | 3 |
| 1 | 3 | nee | 0 | 3 |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |
| 6 | | | | |

**c.** Wat print het programma? ........

**d.** Dan benoemen. Kijk naar de kolommen `p` en `k`. Wat doet de functie `g`? Schrijf één zin.

............................................................

**e.** Bedenk een betere naam voor `g`, voor `p` en voor `k`.

| oude naam | betere naam |
| --- | --- |
| `g` | |
| `p` | |
| `k` | |

## Opdracht 3: hoe lang spaar je? (havo)

Weet je nog? `weken % 2` is de rest als je door 2 deelt. Bij 0, 2 en 4 is die rest 0.

```python
saldo = 40
weken = 0
while saldo < 100:
    if weken % 2 == 0:
        saldo = saldo + 25
    else:
        saldo = saldo + 10
    weken = weken + 1
print(weken, saldo)
```

**a.** Vul de spoortabel in. Maak elke ronde helemaal af. Stop pas als het antwoord op de vraag bij `while` nee is.

| ronde | `saldo < 100`? | `weken % 2 == 0`? | `saldo` na deze ronde | `weken` na deze ronde |
| --- | --- | --- | --- | --- |
| start | | | 40 | 0 |
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |

**b.** Wat print het programma? ........

**c.** Wat doet dit programma? Schrijf één zin.

............................................................

**d.** Daan zegt: "Elke week komt er 25 euro bij." Welke regel heeft Daan niet gelezen?

............................................................

## Opdracht 4: wie is er geslaagd?

```python
def is_geslaagd(cijfers):
    onvoldoendes = 0
    for cijfer in cijfers:
        if cijfer < 5.5:
            onvoldoendes = onvoldoendes + 1
    return onvoldoendes <= 1

def toon(naam, geslaagd):
    if geslaagd:
        print(naam, "is geslaagd")
    else:
        print(naam, "is gezakt")

klas = [
    {"naam": "Sam", "cijfers": [6.1, 5.2, 7.0]},
    {"naam": "Noor", "cijfers": [5.0, 4.8, 8.3]},
]
for leerling in klas:
    toon(leerling["naam"], is_geslaagd(leerling["cijfers"]))
```

`leerling["cijfers"]` is de lijst cijfers van die leerling. Bij Sam is dat `[6.1, 5.2, 7.0]`.

**a.** Op welke regel begint het programma? Tel vanaf 1; de lege regels tellen mee. ........

**b.** Vul voor elke functie de functiekaart in. Daarop staan de naam, wat erin gaat en wat eruit komt.

| naam | wat gaat erin? | wat komt eruit? |
| --- | --- | --- |
| `is_geslaagd` | | |
| `toon` | | |

**c.** Op de laatste regel staan twee aanroepen. Welke functie draait het eerst? ........

**d.** Wat print het programma? Spoor `is_geslaagd` voor elke leerling in het klad.

............................................................

............................................................

**e.** Er komt een leerling bij: Yara, met de cijfers 5.4, 5.5 en 9.0. Is Yara geslaagd volgens dit programma? Leg uit.

............................................................

**f.** Schrijf in één zin op wanneer je volgens dit programma geslaagd bent.

............................................................

## Opdracht 5: ontrafel een raadselfunctie

```python
def m(tekst):
    r = ""
    v = ""
    for t in tekst:
        if t != v:
            r = r + t
        v = t
    return r
```

**a.** Spoor de aanroep `m("aabba")`.

| ronde | `t` | `t != v`? | `r` | `v` na deze ronde |
| --- | --- | --- | --- | --- |
| start | | | `""` | `""` |
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |

**b.** Wat geeft `m("koffiezeep")` terug? Als je het patroon ziet, hoef je geen hele tabel te maken. Controleer je antwoord: spoor alleen het begin, `"koff"`. ........

**c.** Wat doet de functie `m`? Schrijf één zin.

............................................................

**d.** Alleen vwo. Sam zegt: "De functie haalt alle dubbele letters uit een woord." Schrijf een aanroep waarbij die zin klopt en een waarbij hij niet klopt. Gebruik niet `"aabba"`. Wanneer klopt de zin?

............................................................

............................................................

**e.** Alleen vwo. Geef `m`, `r` en `v` een naam die past bij wat ze doen.

| oude naam | betere naam |
| --- | --- |
| `m` | |
| `r` | |
| `v` | |

## Opdracht 6: doen ze hetzelfde? (vwo)

```python
def a(rij):
    n = 0
    for x in rij:
        if x % 2 == 0:
            n = n + 1
    return n

def b(rij):
    n = len(rij)
    for x in rij:
        if x % 2 == 1:
            n = n - 1
    return n
```

**a.** Spoor `a([3, 8, 6, 5])` en `b([3, 8, 6, 5])`.

| ronde | `x` | `n` in `a` | `n` in `b` |
| --- | --- | --- | --- |
| start | | | |
| 1 | | | |
| 2 | | | |
| 3 | | | |
| 4 | | | |

**b.** Wat doet functie `a`, in één zin? En functie `b`?

............................................................

............................................................

**c.** Geven `a` en `b` voor elke lijst met hele getallen dezelfde uitkomst? Leg uit waarom wel of niet.

............................................................

**d.** En voor de lijst `[2.5]`? Reken na: `2.5 % 2` is `0.5`.

............................................................

**e.** Welke van de twee functies vind je het makkelijkst te lezen? Geef één reden.

............................................................

## Opdracht 7: maak zelf een raadselfunctie (extra)

Schrijf zelf een raadselfunctie van hoogstens acht regels, met een lus en een `if`. Gebruik expres namen die niets zeggen. Schrijf op een apart blaadje wat de functie doet en wat de uitvoer is bij jouw aanroep.

Geef de functie aan je buur. Die spoort hem, voorspelt de uitvoer en geeft de functie een naam. Komt de naam overeen met wat jij bedoelde?

Lukt het om een functie te maken waarbij je buur eerst verkeerd gokt, net als bij opdracht 1?

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Kijk bij elke ronde eerst of de vraag bij `if` waar is.
- **Opdracht 1, hint 2.** Is het antwoord `nee`, dan draait de regel onder `else`. Wat doet die met `t`?
- **Opdracht 2, hint 1.** Kijk naar het inspringen. Staat `p = x` in de `if` of eronder?
- **Opdracht 2, hint 2.** In ronde 2 is `x` 5 en `p` nog 3. Is 5 < 3?
- **Opdracht 3, hint 1.** `weken % 2` is de rest als je `weken` door 2 deelt. Wat is die bij 0 en bij 1?
- **Opdracht 3, hint 2.** In ronde 1 is `0 % 2 == 0` waar. Tel dus 25 bij 40 op.
- **Opdracht 4, hint 1.** Een `def` wordt alleen onthouden. Welke regel voert de computer als eerste echt uit?
- **Opdracht 4, hint 2.** Bij d: tel per leerling hoeveel cijfers lager zijn dan 5.5.
- **Opdracht 5, hint 1.** `v` is steeds de letter van de vorige ronde. Vergelijk `t` daarmee.
- **Opdracht 5, hint 2.** In ronde 1 is `v` leeg. Dus `"a" != ""` is waar en `r` krijgt de a.
- **Opdracht 6, hint 1.** Bij welke getallen verandert `n` in `a`, en bij welke in `b`?
- **Opdracht 6, hint 2.** Bij c: kan de rest van een heel getal bij delen door 2 iets anders zijn dan 0 of 1?
- **Opdracht 7, hint 1.** Begin met een lus die je kent, zoals optellen of tellen.
- **Opdracht 7, hint 2.** Verander daarna één ding dat je buur makkelijk over het hoofd ziet.

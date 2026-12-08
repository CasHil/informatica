# Werkblad D2.1: Code lezen

Naam: ............................................  Klas: ..............

Code lezen doe je in drie stappen:

1. **Eerst kijken.** Waar begint het programma? Welke functies zijn er, wat gaat erin en wat komt eruit?
2. **Dan sporen.** Speel de computer met een spoortabel: elke ronde van de lus een regel.
3. **Dan benoemen.** Zeg in één zin wat de code doet. Wat, niet hoe.

Bij dit werkblad heb je geen computer nodig.

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Tussen haakjes staat wat je doet: traceren (de code uitvoeren in een tabel), uitleggen (in woorden zeggen wat de code doet) of schrijven (zelf iets opschrijven of bedenken).

## Ontdekken: wat print dit?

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

**b.** (traceren) Speel nu de computer. Vul de tabel in, regel voor regel.

| ronde | `g` | `g > t`? | `t` na deze ronde |
| --- | --- | --- | --- |
| start | | | 0 |
| 1 | | | |
| 2 | | | |
| 3 | | | |
| 4 | | | |
| 5 | | | |

**c.** (traceren) Wat print het programma? ........

**d.** (uitleggen) Had je bij a iets anders? Schrijf op wat je de tweede keer anders deed.

## Opdracht 1: samen sporen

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

**a.** (uitleggen) Eerst kijken. Op welke regel begint het programma? Wat gaat er in de functie `g`?

**b.** (traceren) Dan sporen. Ronde 1 doen we samen.

| ronde | `x` | `x < p`? | `k` | `p` na deze ronde |
| --- | --- | --- | --- | --- |
| start | | | 0 | 3 |
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |
| 6 | | | | |

**c.** (traceren) Wat print het programma? ........

**d.** (uitleggen) Dan benoemen. Kijk naar de kolommen `p` en `k`. Wat doet de functie `g`? Schrijf één zin.

**e.** (schrijven) Bedenk een betere naam voor `g`, voor `p` en voor `k`.

## Opdracht 2: sparen (havo)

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

**a.** (traceren) Vul de spoortabel in. Stop als de voorwaarde van de `while` niet meer waar is.

| ronde | `saldo < 100`? | `weken % 2 == 0`? | `saldo` na deze ronde | `weken` na deze ronde |
| --- | --- | --- | --- | --- |
| start | | | 40 | 0 |
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |

**b.** (traceren) Wat print het programma?

**c.** (uitleggen) Wat doet dit programma? Schrijf één zin.

**d.** (uitleggen) Daan zegt: "Elke week komt er 25 euro bij." Welke regel heeft Daan niet gelezen?

## Opdracht 3: eerst kijken (havo en vwo)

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

**a.** (traceren) Op welke regel begint het programma? (De regels zijn genummerd vanaf 1; de lege regels tellen mee.)

**b.** (uitleggen) Vul voor elke functie de functiekaart in.

| naam | wat gaat erin? | wat komt eruit? |
| --- | --- | --- |
| `is_geslaagd` | | |
| `toon` | | |

**c.** (traceren) Op de laatste regel staan twee aanroepen. Welke functie draait het eerst?

**d.** (traceren) Wat print het programma? Spoor `is_geslaagd` voor elke leerling in het klad.

**e.** (traceren) Er komt een leerling bij: Yara, met de cijfers 5.4, 5.5 en 9.0. Is Yara geslaagd volgens dit programma? Leg uit.

**f.** (uitleggen) Schrijf in één zin op wanneer je volgens dit programma geslaagd bent.

## Opdracht 4: een raadselfunctie (vwo; havo a tot en met c als huiswerk)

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

**a.** (traceren) Spoor de aanroep `m("aabba")`.

| ronde | `t` | `t != v`? | `r` | `v` na deze ronde |
| --- | --- | --- | --- | --- |
| start | | | `""` | `""` |
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |

**b.** (traceren) Wat geeft `m("koffiezeep")` terug? Je hoeft geen hele tabel te maken als je het patroon ziet. Controleer je antwoord wel bij twee letters.

**c.** (uitleggen) Wat doet de functie `m`? Schrijf één zin.

**d.** (uitleggen) Sam zegt: "De functie haalt alle dubbele letters uit een woord." Laat met één aanroep zien dat die zin niet precies klopt. Schrijf de aanroep en de uitkomst op.

**e.** (schrijven) Geef `m`, `r` en `v` een naam die past bij wat ze doen.

## Opdracht 5: doen ze hetzelfde? (vwo huiswerk, havo extra)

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

**a.** (traceren) Spoor `a([3, 8, 6, 5])` en `b([3, 8, 6, 5])`. Maak voor elke functie een eigen tabel.

**b.** (uitleggen) Wat doet functie `a`, in één zin? En functie `b`?

**c.** (uitleggen) Geven `a` en `b` voor elke lijst met hele getallen dezelfde uitkomst? Leg uit waarom wel of niet.

**d.** (traceren) En voor de lijst `[2.5]`? Reken na: `2.5 % 2` is `0.5`.

**e.** (uitleggen) Welke van de twee functies vind je het makkelijkst te lezen? Geef één reden.

## Opdracht 6: extra

Schrijf zelf een raadselfunctie van hoogstens acht regels, met een lus en een `if`. Gebruik expres namen die niets zeggen. Schrijf op een apart blaadje wat de functie doet en wat de uitvoer is bij jouw aanroep.

Geef de functie aan je buur. Die spoort hem, voorspelt de uitvoer en geeft de functie een naam. Komt de naam overeen met wat jij bedoelde?

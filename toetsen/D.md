# Toetsvragen D: Programmeren

## D1.1-1 (T1, havo en vwo)

Schrijf precies op wat er op het scherm komt.

```python
print("Vertrek")
# print("Spoor 4")
print("om 9 uur")
print()
print("Goede reis!")
```

### Antwoord

- (1) `Vertrek` en `om 9 uur` op twee regels, zonder aanhalingstekens. `Spoor 4` staat er niet, want dat is commentaar.
- (1) Daarna een lege regel en `Goede reis!`.

## D1.1-2 (T1, havo en vwo)

Python geeft deze melding en print niets:

```text
  File "menu.py", line 2
    print("Soep van de dag)
          ^
SyntaxError: unterminated string literal (detected at line 2)
```

Regel 1 van het programma is `print("Menu")`. Schrijf op wat er mis is, hoe regel 2 moet worden, en waarom `Menu` ook niet op het scherm kwam.

### Antwoord

- (1) Het tweede aanhalingsteken ontbreekt.
- (1) `print("Soep van de dag")`
- (1) Python leest eerst het hele programma. Bij een syntaxfout begint het niet, dus ook regel 1 draait niet.

## D1.2-1 (T1, havo en vwo)

Schrijf na elke regel op wat er in `a` en in `b` zit. Schrijf ook de uitvoer op.

```python
a = 6
b = a
a = a + 4
b = b * 2
print(a, b)
```

### Antwoord

| regel | a | b |
| --- | --- | --- |
| 1 | 6 | |
| 2 | 6 | 6 |
| 3 | 10 | 6 |
| 4 | 10 | 12 |

- (1) Na regel 3 is `a` 10 en `b` nog 6.
- (1) De uitvoer is `10 12`.

**Veelgemaakte fout.** `b` ook 10 maken op regel 3, omdat er `b = a` staat.

## D1.2-2 (R, havo en vwo)

Wat doet Python bij de regel `score = score + 5`? Schrijf de twee stappen in de goede volgorde op.

### Antwoord

- (1) Eerst rekent Python de rechterkant uit: de oude waarde van `score` plus 5.
- (1) Daarna komt die uitkomst in `score`, en de oude waarde is weg.

## D1.2-3 (T2, havo en vwo)

Twee spelers wisselen van plek. In `links` zit `"Isa"` en in `rechts` zit `"Tom"`. Iemand schrijft:

```python
links = rechts
rechts = links
```

Schrijf op wat er na deze regels in `links` en `rechts` zit. Schrijf daarna drie regels die de spelers wel wisselen.

### Antwoord

- (1) In allebei zit `"Tom"`.
- (1) Een derde variabele bewaart de eerste naam: `bewaar = links`.
- (1) Daarna `links = rechts` en `rechts = bewaar`.

## D1.3-1 (T1, havo en vwo)

Schrijf precies op wat er op het scherm komt.

```python
a = "7"
b = "2"
print(a + b)
print(int(a) + int(b))
print(float(b))
```

### Antwoord

- (1) `72`, want `a` en `b` zijn teksten.
- (1) `9`
- (1) `2.0`

## D1.3-2 (T2, havo en vwo)

Een programma telt broodjes voor een schoolreis:

```python
klas = input("Hoeveel leerlingen? ")
extra = 5
print(klas + extra)
```

Je typt 28. Wat gebeurt er, en waardoor? Verbeter het programma op één plek.

### Antwoord

- (1) Het programma stopt op regel 3 met een foutmelding (TypeError).
- (1) `input()` geeft altijd tekst, en tekst en een getal kun je niet optellen.
- (1) `klas = int(input("Hoeveel leerlingen? "))`. Ook goed: `int(klas)` op regel 3.

## D1.3-3 (R, havo en vwo)

Welk type heeft de waarde van `antwoord` na deze regel, als je 12 typt?

`antwoord = input("Aantal: ")`

- A. `int`
- B. `float`
- C. `str`

### Antwoord

- (1) C

**Veelgemaakte fout.** A kiezen, omdat je cijfers typt.

## D1.4-1 (T1, havo en vwo)

Reken uit zoals Python het doet. Schrijf ook op of de uitkomst een heel getal of een kommagetal is.

1. `4 + 3 * 2 ** 2`
2. `(4 + 8) / 4`
3. `23 // 5 + 23 % 5`

### Antwoord

- (1) 1: 16, een heel getal.
- (1) 2: 3.0, een kommagetal.
- (1) 3: 4 + 3 = 7, een heel getal.

**Veelgemaakte fout.** Bij 2 het hele getal 3 opschrijven. `/` geeft altijd een kommagetal.

## D1.4-2 (T2, havo en vwo)

Een bakker heeft `broodjes` broodjes. In een doos gaan er 12. Schrijf twee regels die in `dozen` en `rest` zetten hoeveel volle dozen en hoeveel losse broodjes dat zijn. Schrijf op wat erin zit bij 150 broodjes.

### Antwoord

- (1) `dozen = broodjes // 12`
- (1) `rest = broodjes % 12`
- (1) Bij 150: 12 en 6.

## D1.4-3 (I, havo en vwo)

Mila wil het gemiddelde van de cijfers 6 en 9 uitrekenen en schrijft `print(6 + 9 / 2)`. Er komt `10.5` op het scherm. Leg uit dat 10.5 niet kan kloppen zonder het gemiddelde uit te rekenen, en leg uit hoe Python aan 10.5 komt.

### Antwoord

- (1) Een gemiddelde ligt altijd tussen het laagste en het hoogste cijfer, dus tussen 6 en 9.
- (1) Python deelt eerst: 9 / 2 is 4.5, en telt daar 6 bij op. De verbetering met haakjes hoeft er niet bij.

## D1.5-1 (T1, havo en vwo)

```python
graden = int(input("Temperatuur: "))
if graden < 4:
    print("Dek de planten af")
else:
    print("Alles goed")
print("Tot morgen")
```

Schrijf de uitvoer op als je 4 typt, en als je 1 typt.

### Antwoord

- (1) Bij 4: `Alles goed` en `Tot morgen`, want 4 < 4 is False.
- (1) Bij 1: `Dek de planten af` en `Tot morgen`.

## D1.5-2 (T2, havo en vwo)

Een zwembad laat hoogstens 80 mensen binnen. In `binnen` zit het aantal mensen dat al binnen is. Schrijf een programma van vier regels dat `kom binnen` print als er nog iemand bij kan, en anders `vol`.

### Antwoord

- (1) De voorwaarde klopt bij de grens: `if binnen < 80:`. Ook goed: `binnen <= 79` of `binnen + 1 <= 80`.
- (1) `print("kom binnen")` springt in onder de `if`.
- (1) `else:` zonder voorwaarde, met `print("vol")` ingesprongen eronder.

**Veelgemaakte fout.** `binnen <= 80`: dan komt nummer 81 er nog in.

## D1.5-3 (R, havo en vwo)

Wat is het verschil tussen `=` en `==`?

### Antwoord

- (1) `=` bewaart een waarde in een variabele.
- (1) `==` vergelijkt twee waarden, met True of False als uitkomst.

## D1.6-1 (T1, havo en vwo)

```python
wind = int(input("Windkracht: "))
if wind >= 9:
    print("storm")
elif wind >= 6:
    print("harde wind")
elif wind >= 3:
    print("wind")
else:
    print("rustig")
```

Schrijf de uitvoer op bij 7, bij 3 en bij 2.

### Antwoord

- (1) Bij 7: alleen `harde wind`. Na de eerste True slaat Python de rest over.
- (1) Bij 3: `wind`. Bij 2: `rustig`.

## D1.6-2 (T2, havo en vwo)

Een pretpark geeft korting aan bezoekers die jonger zijn dan 4 of minstens 65 zijn. Schrijf de voorwaarde met de variabele `leeftijd`. Leg uit wat er misgaat als je `and` gebruikt.

### Antwoord

- (1) `leeftijd < 4 or leeftijd >= 65`, met `leeftijd` aan allebei de kanten.
- (1) De twee grenzen kloppen: `<` bij 4 en `>=` bij 65.
- (1) Met `and` moet het allebei waar zijn. Niemand is jonger dan 4 en ook 65 of ouder, dus niemand krijgt korting.

## D1.6-3 (I, havo en vwo)

Een programma geeft een label aan een pakket:

```python
if gewicht > 0:
    print("licht")
elif gewicht > 5:
    print("middel")
elif gewicht > 20:
    print("zwaar")
```

De maker zegt: "Ik heb het getest met 3 kilo en het klopt." Beoordeel het programma. Leg uit welke labels nooit op het scherm komen en waarom. Leg ook uit wat er mis is met de test en hoe je het programma verbetert.

### Antwoord

- (1) `middel` en `zwaar` komen nooit op het scherm.
- (1) Elk gewicht boven 5 of 20 is ook groter dan 0. De eerste vraag is dan al True, en de rest wordt overgeslagen.
- (1) De test met 3 kilo laat dat niet zien. Je moet ook boven 5 en boven 20 testen, en de vragen moeten andersom staan: eerst 20, dan 5, dan 0.

## D1.7-1 (T1, havo en vwo)

Maak een spoortabel met `n` en `som` en schrijf de uitvoer op.

```python
n = 5
som = 0
while n > 1:
    som = som + n
    n = n - 2
print(som)
```

### Antwoord

| vraag | n | som | n > 1 |
| --- | --- | --- | --- |
| 1 | 5 | 0 | True |
| 2 | 3 | 5 | True |
| 3 | 1 | 8 | False |

- (1) Na ronde 1 is `som` 5 en `n` 3.
- (1) Na ronde 2 is `som` 8 en `n` 1, en dan stopt de lus.
- (1) De uitvoer is `8`.

## D1.7-2 (T2, havo en vwo)

Je hebt 200 euro en legt elke maand 35 euro opzij. Je wilt een fiets van 480 euro. Schrijf een programma met `while` dat print na hoeveel maanden je genoeg hebt.

### Antwoord

- (1) Een startwaarde voor het geld en voor de teller: `geld = 200` en `maanden = 0`.
- (1) De voorwaarde: `while geld < 480:`.
- (1) In de lus veranderen allebei: `geld = geld + 35` en `maanden = maanden + 1`.
- (1) `print(maanden)` staat na de lus, zonder inspringen. De uitkomst is 8.

## D1.7-3 (I, havo en vwo)

```python
n = 14
while n != 0:
    print(n)
    n = n - 4
```

Finn zegt: "`n` wordt steeds kleiner, dus de lus stopt vanzelf bij 0." Beoordeel wat Finn zegt en verander de voorwaarde zo dat de lus wel stopt.

### Antwoord

- (1) Finn heeft ongelijk: `n` wordt 14, 10, 6, 2, −2 en zo verder.
- (1) `n` is nooit precies 0, dus `n != 0` blijft True.
- (1) `while n > 0:`. Ook goed: `n >= 1` of `n >= 0`.

## D1.8-1 (T1, havo en vwo)

Schrijf op welke getallen deze drie opleveren.

1. `range(5)`
2. `range(4, 9)`
3. `range(12, 0, -4)`

### Antwoord

- (1) 1: 0, 1, 2, 3, 4.
- (1) 2: 4, 5, 6, 7, 8.
- (1) 3: 12, 8, 4.

**Veelgemaakte fout.** De stop meetellen. De 0 bij 3 doet niet mee.

## D1.8-2 (T1, havo en vwo)

Schrijf precies op wat er op het scherm komt.

```python
totaal = 1
for i in range(1, 4):
    totaal = totaal * 2
    print(i, totaal)
print("eind", totaal)
```

### Antwoord

- (1) `1 2`, `2 4` en `3 8`.
- (1) Daarna één keer `eind 8`.

## D1.8-3 (T2, havo en vwo)

Kies bij elk programma `for` of `while` en geef een reden.

1. Een kok roert precies 40 keer.
2. Een speler pakt kaarten tot hij een aas heeft.
3. Een programma print de getallen 5, 10, 15 en zo verder tot en met 200. Schrijf hier ook de `range` op.

### Antwoord

- (1) 1: `for`, want het aantal keren staat vooraf vast.
- (1) 2: `while`, want je weet vooraf niet hoe vaak het nodig is.
- (1) 3: `for`, met `range(5, 201, 5)`. Ook goed: een andere stop boven 200 en hoogstens 205.

## D1.9-1 (T2, havo en vwo)

Een spel heeft de eis: "De speler heeft hoogstens 5 pogingen." De lus begint zo, en `pogingen` telt elke gok:

```python
pogingen = 0
gok = 0
while gok != geheim and pogingen <= 5:
```

Hoeveel gokken kan een speler doen die steeds fout zit? Verbeter de regel en schrijf een test op die de eis controleert.

### Antwoord

- (1) 6 gokken: de lus draait nog bij 0, 1, 2, 3, 4 en 5.
- (1) `pogingen < 5`
- (1) Een test met invoer en verwachting, bijvoorbeeld: typ vijf keer een fout getal, dan vraagt het spel niet om een zesde.

## D1.10-1 (T1, havo en vwo)

```python
def bel():
    print("Ding dong")

def licht():
    print("Licht aan")

print("Bezoek")
bel()
print("Even wachten")
bel()
```

Schrijf de uitvoer op en leg uit waarom `Licht aan` er wel of niet bij staat.

### Antwoord

- (1) `Bezoek`, `Ding dong`, `Even wachten`, `Ding dong`.
- (1) `Licht aan` staat er niet bij, want `licht()` wordt nergens aangeroepen. `def` bewaart de functie alleen.

## D1.10-2 (R, havo en vwo)

Dezelfde drie regels staan op vier plekken in een programma. Noem twee voordelen als je er een functie van maakt.

### Antwoord

- (1) Een verandering hoef je maar op één plek te doen.
- (1) Het programma is beter te lezen, want de naam zegt wat de regels doen. Ook goed: het programma wordt korter.

## D1.11-1 (T1, havo en vwo)

```python
def dubbel(x):
    return x * 2

def min_drie(x):
    return x - 3

print(dubbel(4) + 1)
print(min_drie(dubbel(5)))
```

Schrijf de uitvoer op.

### Antwoord

- (1) `9`
- (1) `7`: eerst geeft `dubbel(5)` 10 terug, en daarna geeft `min_drie(10)` 7 terug.

## D1.11-2 (T2, havo en vwo)

Een klusser rekent 25 euro voor de rit en 40 euro per uur. Schrijf een functie `klusprijs` die het aantal uren krijgt en de prijs teruggeeft. Schrijf ook de regel die de prijs van een klus van 3 uur print.

### Antwoord

- (1) `def klusprijs(uren):` met één parameter.
- (1) `return 25 + uren * 40`, ingesprongen.
- (1) `print(klusprijs(3))`. Er komt `145`.

**Veelgemaakte fout.** `print` in de functie in plaats van `return`: dan print de laatste regel ook nog `None`.

## D1.11-3 (I, havo en vwo)

```python
def fooi(bedrag):
    print(bedrag * 0.1)

totaal = 60 + fooi(60)
```

Lotte zegt: "Er komt 6.0 op het scherm, dus de functie werkt en `totaal` is 66." Beoordeel wat Lotte zegt en verbeter de functie.

### Antwoord

- (1) `6.0` komt inderdaad op het scherm, maar de functie geeft niets terug.
- (1) De aanroep levert `None` op, en 60 + `None` geeft een foutmelding. `totaal` krijgt dus geen waarde.
- (1) Met `return bedrag * 0.1` in plaats van `print` klopt het wel.

## D1.12-1 (T1, havo en vwo)

```python
stand = 3

def goal(stand):
    stand = stand + 1
    return stand

nieuw = goal(10)
print(stand)
print(nieuw)
```

Schrijf de uitvoer op en leg de eerste regel van de uitvoer uit.

### Antwoord

- (1) `3` en `11`.
- (1) De `stand` in de functie is een eigen vakje van de functie. De `stand` van het hoofdprogramma verandert niet.

## D1.12-2 (T2, havo en vwo)

```python
def oppervlakte(lengte, breedte):
    m2 = lengte * breedte
    return m2

oppervlakte(6, 4)
print(m2)
```

Dit programma stopt met een `NameError`, terwijl er wel een `return` staat. Leg uit hoe dat komt en verbeter de laatste twee regels.

### Antwoord

- (1) `m2` bestaat alleen in de functie. Buiten de functie kent Python die naam niet.
- (1) De teruggegeven waarde wordt niet bewaard.
- (1) `m2 = oppervlakte(6, 4)` en daarna `print(m2)`. Ook goed: `print(oppervlakte(6, 4))`.

## D1.12-3 (I, vwo)

Bas laat een functie de globale variabele `saldo` veranderen, omdat er dan geen parameters nodig zijn. Geef twee redenen waarom een functie met een parameter en een `return` beter is.

### Antwoord

- (1) Aan de aanroep zie je wat erin gaat en wat eruit komt. Bij een globale variabele verandert er iets zonder dat je het ziet.
- (1) Je kunt de functie los testen of op een ander saldo gebruiken. Ook goed: een fout in `saldo` is sneller te vinden, want er is maar één plek waar het verandert.

## D1.13-1 (T1, havo en vwo)

```python
etages = ["kelder", "hal", "kantine", "dak"]
```

1. Wat geeft `etages[2]`?
2. Wat geeft `etages[len(etages) - 1]`?
3. Schrijf de regel die `"hal"` verandert in `"receptie"`.

### Antwoord

- (1) 1: `"kantine"`.
- (1) 2: `"dak"`.
- (1) 3: `etages[1] = "receptie"`

## D1.13-2 (T1, havo en vwo)

Schrijf na elke regel op hoe de lijst eruitziet.

```python
punten = [8, 5]
punten.append(2)
punten[1] = 9
punten[0] = punten[2]
```

### Antwoord

- (1) Na regel 2: `[8, 5, 2]`. Na regel 3: `[8, 9, 2]`.
- (1) Na regel 4: `[2, 9, 2]`.

## D1.13-3 (R, havo en vwo)

Een lijst heeft 6 elementen. Wat is de index van het laatste element?

- A. 5
- B. 6
- C. 7

### Antwoord

- (1) A

**Veelgemaakte fout.** B kiezen: de index begint bij 0, dus de laatste index is de lengte min 1.

## D1.13-4 (I, vwo)

```python
maandag = ["gym", "wiskunde"]
dinsdag = maandag
dinsdag.append("kunst")
print(len(maandag))
```

Kai verwacht `2`, want alleen `dinsdag` is veranderd. Leg uit wat er geprint wordt en waarom. Schrijf op hoe Kai een echte tweede lijst maakt.

### Antwoord

- (1) Er komt `3` op het scherm.
- (1) `dinsdag = maandag` maakt geen nieuwe lijst: allebei de namen wijzen naar dezelfde lijst.
- (1) Een tweede lijst: `dinsdag = ["gym", "wiskunde"]`, een lege lijst vullen met een lus, of `maandag.copy()`.

## D1.14-1 (T1, havo en vwo)

Maak een spoortabel met `k` en `beste` en schrijf de uitvoer op.

```python
worpen = [12, 9, 15, 14]
beste = worpen[0]
for k in worpen:
    if k > beste:
        beste = k
print(beste)
```

### Antwoord

| ronde | k | beste |
| --- | --- | --- |
| 1 | 12 | 12 |
| 2 | 9 | 12 |
| 3 | 15 | 15 |
| 4 | 14 | 15 |

- (1) `k` is steeds het element zelf: 12, 9, 15, 14.
- (1) `beste` verandert alleen in ronde 3.
- (1) De uitvoer is `15`.

## D1.14-2 (T1, havo en vwo)

In `slaap` staan de uren slaap van een week, bijvoorbeeld `[8, 6, 7, 9, 5, 8, 10]`. Schrijf een lus die telt hoeveel nachten korter waren dan 7 uur, en print dat aantal één keer.

### Antwoord

- (1) Een teller die vóór de lus op 0 begint.
- (1) `for uren in slaap:`. Ook goed: een lus over de indexen, met `slaap[i]`.
- (1) `if uren < 7:` met de teller plus 1 ingesprongen eronder.
- (1) De `print` staat na de lus, zonder inspringen. Bij het voorbeeld komt er 2.

## D1.14-3 (I, havo en vwo)

Twee leerlingen willen alle prijzen in de lijst `prijzen` verdubbelen.

```python
# Sofie
for p in prijzen:
    p = p * 2

# Daan
for i in range(len(prijzen)):
    prijzen[i] = prijzen[i] * 2
```

Wie heeft gelijk? Leg uit wat er bij de ander gebeurt.

### Antwoord

- (1) Daan heeft gelijk: `prijzen[i] = …` zet een nieuwe waarde in de lijst.
- (1) Bij Sofie blijft de lijst hetzelfde. `p` is een eigen variabele, en alleen die krijgt een nieuwe waarde.

## D1.15-1 (T1, havo en vwo)

```python
woord = "kameel"
uit = ""
for teken in woord:
    if teken != "e":
        uit = uit + teken
print(uit)
print(len(woord))
print(woord[2])
```

Schrijf de uitvoer op.

### Antwoord

- (1) `kaml`
- (1) `6`
- (1) `m`

## D1.15-2 (T2, havo en vwo)

Een speler typt `JA`, `ja` of `Ja`. Dit programma keurt alleen `ja` goed:

```python
antwoord = input("Doorgaan? ")
antwoord.lower()
if antwoord == "ja":
    print("We gaan door")
```

Leg uit waarom `.lower()` hier niets oplevert en verbeter regel 2.

### Antwoord

- (1) `.lower()` maakt een nieuwe tekst. De tekst in `antwoord` verandert niet, en de nieuwe tekst wordt niet bewaard.
- (1) `antwoord = antwoord.lower()`

## D1.16-1 (T1, havo en vwo)

```python
stemmen = {"rood": 4, "blauw": 7}
stemmen["groen"] = 2
stemmen["rood"] = stemmen["rood"] + 1
```

Schrijf op hoe de dictionary er na deze regels uitziet. Wat print `print(stemmen["blauw"])`?

### Antwoord

- (1) `{"rood": 5, "blauw": 7, "groen": 2}`
- (1) `7`

## D1.16-2 (T2, havo en vwo)

Een programma telt hoe vaak elke vogel gezien is. In `geteld` staat `{"merel": 3}` en in `vogel` staat `"specht"`. De regel `geteld[vogel] = geteld[vogel] + 1` geeft een foutmelding. Leg uit waarom en schrijf code die voor elke vogel werkt.

### Antwoord

- (1) De sleutel `"specht"` bestaat nog niet, dus Python kan de oude waarde niet opzoeken (KeyError).
- (1) `if vogel in geteld:` met daaronder de regel die er 1 bij telt.
- (1) `else:` met `geteld[vogel] = 1`. Ook goed voor deze twee punten: eerst `if vogel not in geteld:` met `geteld[vogel] = 0` en daarna 1 erbij, of `geteld[vogel] = geteld.get(vogel, 0) + 1`.

## D1.16-3 (R, havo en vwo)

Je vraagt in een dictionary een sleutel op die er niet in staat. Wat gebeurt er?

- A. Je krijgt 0.
- B. Je krijgt een lege tekst.
- C. Het programma stopt met een `KeyError`.

### Antwoord

- (1) C

## D1.17-1 (T1, havo en vwo)

```python
films = [
    {"titel": "Storm", "duur": 95},
    {"titel": "Oker", "duur": 130},
    {"titel": "Nul", "duur": 110},
]
print(films[2]["titel"])
for film in films:
    if film["duur"] > 100:
        print(film["titel"])
```

Schrijf de uitvoer op.

### Antwoord

- (1) Eerst `Nul`.
- (1) Daarna `Oker` en `Nul`.

## D1.17-2 (T2, havo en vwo)

Een asiel bewaart dieren in een lijst: `dieren = [{"naam": "Pip", "kilo": 4}, {"naam": "Bor", "kilo": 31}]`.

1. Schrijf de regel die het gewicht van Pip op 5 zet.
2. Schrijf de regel die de kat Mus van 3 kilo toevoegt.
3. Schrijf een lus die het totale gewicht van alle dieren uitrekent.

### Antwoord

- (1) 1: `dieren[0]["kilo"] = 5`
- (1) 2: `dieren.append({"naam": "Mus", "kilo": 3})`
- (1) 3: een totaal dat vóór de lus op 0 begint, en `for dier in dieren:`.
- (1) In de lus: `totaal = totaal + dier["kilo"]`.

## D1.18-1 (T1, havo en vwo)

Het bestand `log.txt` is leeg. Dit programma draait twee keer.

```python
with open("log.txt", "a") as bestand:
    bestand.write("open\n")
    bestand.write("dicht\n")
```

Wat staat er daarna in het bestand? En wat staat er als de modus `"w"` is?

### Antwoord

- (1) Met `"a"`: vier regels, `open`, `dicht`, `open`, `dicht`.
- (1) Met `"w"`: twee regels, `open` en `dicht`, want bij elke start wordt het bestand eerst leeggemaakt.

## D1.18-2 (R, havo en vwo)

Een spel bewaart de topscore in een variabele. De volgende dag is de topscore weg. Leg uit waarom, en waarom een bestand helpt.

### Antwoord

- (1) Een variabele staat in het geheugen. Als het programma stopt, is die waarde weg.
- (1) Een bestand staat op de schijf en blijft bestaan. Bij de volgende start leest het programma de score weer in.

## D1.18-3 (T2, havo en vwo)

In `gasten.txt` staan de namen `Eva` en `Ali`, elk op een eigen regel.

```python
gasten = []
with open("gasten.txt") as bestand:
    for regel in bestand:
        gasten.append(regel)
if "Eva" in gasten:
    print("welkom")
```

Er komt niets op het scherm. Leg uit waarom en verbeter één regel.

### Antwoord

- (1) Aan het eind van de regel staat een regeleinde. In de lijst zit `"Eva\n"`, en dat is een andere tekst dan `"Eva"`.
- (1) `gasten.append(regel.strip())`

## D1.19-1 (T1, havo en vwo)

Een programma maakt een rooster voor corvee. Het leest de namen uit een bestand, verdeelt ze over vijf dagen en print het rooster. Verdeel dit in drie deeltaken met een werkwoord. Maak bij de middelste een functiekaart: naam, wat erin gaat en wat eruit komt.

### Antwoord

- (1) Drie deeltaken met een werkwoord, bijvoorbeeld: lees de namen, verdeel de namen, print het rooster.
- (1) De functiekaart heeft een duidelijke naam en de lijst met namen gaat erin, bijvoorbeeld `verdeel(namen)`.
- (1) Eruit komt het rooster, als waarde die de functie teruggeeft en niet print.

## D1.19-2 (R, havo en vwo)

Waarom begin je bij een groot programma met een voorlopige versie van elke functie?

### Antwoord

- (1) Dan kun je het hoofdprogramma meteen uitvoeren en zien of de delen op elkaar passen.
- (1) Daarna maak je één functie tegelijk af. Gaat er iets mis, dan weet je waar je moet zoeken.

## D1.20-1 (T1, havo en vwo)

```python
a = 12
if a * 0.35 > 3:
    print("te duur")
```

Een kopie kost 35 cent en je hebt 3 euro. In `a` zit het aantal kopieën. Herschrijf het programma met duidelijke namen en met constanten.

### Antwoord

- (1) `a` krijgt een naam die zegt wat erin zit, bijvoorbeeld `kopieen`.
- (1) 0.35 en 3 worden constanten met een naam in hoofdletters, bovenaan, bijvoorbeeld `PRIJS_PER_KOPIE` en `BUDGET`.
- (1) De voorwaarde gebruikt de nieuwe namen en de uitvoer blijft `te duur`.

## D1.20-2 (I, havo en vwo)

Kies bij elk commentaar: nuttig, overbodig of fout. Geef steeds een reden.

1. `teller = 0  # zet teller op 0`
2. `if maand > 6:  # vanaf juni geldt het zomertarief`
3. `prijs = prijs + 2  # toeslag voor statiegeld, verplicht sinds 2023`

### Antwoord

- (1) 1: overbodig, want de code zegt al precies hetzelfde.
- (1) 2: fout, want `> 6` begint pas bij juli.
- (1) 3: nuttig, want het zegt waarom die 2 euro erbij komt.

## D1.21-1 (T1, havo en vwo)

```python
beurt = random.randint(1, 3)
print(beurt)
```

Dit programma geeft een `NameError`. Wat ontbreekt er? Welke getallen kan het programma daarna printen?

### Antwoord

- (1) `import random` bovenaan.
- (1) 1, 2 of 3. De bovengrens doet mee, anders dan bij `range`.

## D1.21-2 (I, havo en vwo)

In de documentatie staat dat `random.shuffle(x)` de lijst zelf verandert en niets teruggeeft. Jip schrijft:

```python
import random
teams = ["A", "B", "C"]
teams = random.shuffle(teams)
print(teams)
```

Beoordeel het programma: wat komt er op het scherm, waardoor, en hoe verbeter je het?

### Antwoord

- (1) Er komt `None` op het scherm.
- (1) `random.shuffle` geeft niets terug. Door `teams = …` komt `None` in `teams` en is de lijst kwijt.
- (1) Laat `teams =` weg: `random.shuffle(teams)`.

## D1.22-1 (T2, havo en vwo)

Een groepje maakt een app voor boodschappen. De eis is: "De app moet fijn werken." Leg uit wat er mis is met deze eis en schrijf een betere, met een test erbij.

### Antwoord

- (1) Je kunt de eis niet testen: wat "fijn" is, verschilt per persoon.
- (1) Een eis die je kunt controleren, bijvoorbeeld: "Een product dat je toevoegt, staat daarna in de lijst."
- (1) Een test met een invoer en een verwachte uitkomst, bijvoorbeeld: voeg `melk` toe aan een lege lijst, dan toont de app precies `melk`.

## D1.23-1 (I, havo en vwo)

Een programma werkte gisteren. Vandaag veranderde Noa de functie `lees_scores`. Nu stopt het programma met een fout in de functie `hoogste`. Noa wil `hoogste` herschrijven. Wat raad jij aan? Leg uit.

### Antwoord

- (1) Eerst in `lees_scores` kijken, want alleen die functie is veranderd sinds het programma werkte.
- (1) `hoogste` krijgt de uitkomst van `lees_scores`. Klopt die niet, dan gaat het pas in `hoogste` mis. De plek van de melding is dus niet altijd de plek van de oorzaak.

## D1.24-1 (R, havo en vwo)

Je hebt een uitbreiding gemaakt en getest. Waarom doe je daarna ook alle oude tests opnieuw?

### Antwoord

- (1) De uitbreiding kan iets kapotmaken dat eerst wel werkte, en dat zie je alleen met de oude tests.

## D1.25-1 (I, havo en vwo)

Een groepje schrijft bij de eis "de app rekent de korting goed uit": "We hebben een paar bedragen geprobeerd en het zag er goed uit." Is de eis bewezen? Leg uit en schrijf een test die beter is.

### Antwoord

- (1) Nee: ze hebben vooraf niet opgeschreven wat eruit moest komen, dus een fout valt niet op.
- (1) Een test met een bedrag en een uitkomst die je vooraf uitrekent, bijvoorbeeld: bij 80 euro en 10% korting moet er 72 komen.

## D1.26-1 (T1, vwo)

```python
class Lamp:
    def __init__(self, kamer):
        self.kamer = kamer
        self.uren = 0

    def brand(self, uren):
        self.uren = self.uren + uren

gang = Lamp("gang")
zolder = Lamp("zolder")
gang.brand(5)
zolder.brand(1)
gang.brand(2)
print(gang.uren, zolder.uren)
```

Schrijf de uitvoer op. Welk object is `self` tijdens `zolder.brand(1)`?

### Antwoord

- (1) `7 1`
- (1) Het object van `zolder`: het object vóór de punt.

## D1.26-2 (T2, vwo)

Schrijf een klasse `Beker` met een attribuut `inhoud` dat op 0 begint, en een methode `schenk(ml)` die er milliliters bij doet. In een beker past hoogstens 250 ml. Wat te veel is, loopt eroverheen.

### Antwoord

- (1) `class Beker:` met `def __init__(self):` en daarin `self.inhoud = 0`.
- (1) `def schenk(self, ml):` met `self.inhoud = self.inhoud + ml`.
- (1) De grens klopt: `if self.inhoud > 250:` met `self.inhoud = 250`.

**Veelgemaakte fout.** `inhoud` zonder `self.`: dat is een gewone variabele, die na de methode weg is.

## D1.26-3 (R, vwo)

Wat is het verschil tussen een klasse en een object?

### Antwoord

- (1) Een klasse is de beschrijving: welke attributen en methoden er zijn.
- (1) Een object maak je met de klasse, en het heeft eigen waarden in de attributen.

## D1.27-1 (I, vwo)

```python
class Fiets:
    def __init__(self):
        self.lek = False

class Stalling:
    def __init__(self):
        self.fietsen = []

f = Fiets()
noord = Stalling()
zuid = Stalling()
noord.fietsen.append(f)
zuid.fietsen.append(f)
noord.fietsen[0].lek = True
print(zuid.fietsen[0].lek)
```

Roos zegt: "Er komt `False`, want alleen de fiets in noord is lek." Beoordeel wat Roos zegt.

### Antwoord

- (1) Er komt `True`, dus Roos heeft ongelijk.
- (1) Er is maar één object van `Fiets` gemaakt.
- (1) `append` maakt geen kopie: de twee lijsten houden hetzelfde object vast.

## D1.27-2 (T2, vwo)

Een klasse `Orkest` heeft een attribuut `spelers`: een lijst met objecten. Elk object heeft een attribuut `aanwezig` (True of False). Schrijf een methode `aantal_aanwezig` van `Orkest` die teruggeeft hoeveel spelers aanwezig zijn.

### Antwoord

- (1) `def aantal_aanwezig(self):` met een teller op 0 en aan het eind `return` van die teller.
- (1) `for speler in self.spelers:`
- (1) `if speler.aanwezig:` met de teller plus 1.

## D1.28-1 (T1, vwo)

```python
def som(n):
    if n == 0:
        return 0
    return n + som(n - 1)

print(som(4))
```

Schrijf op welke aanroepen er achter elkaar komen, wat elke aanroep teruggeeft en wat er geprint wordt.

### Antwoord

- (1) De aanroepen: `som(4)`, `som(3)`, `som(2)`, `som(1)`, `som(0)`.
- (1) Terug, van achter naar voren: 0, 1, 3, 6, 10.
- (1) De uitvoer is `10`.

## D1.28-2 (I, vwo)

```python
def tel_af(n):
    if n == 0:
        print("klaar")
    else:
        print(n)
        tel_af(n - 2)
```

Sam zegt: "Er is een basisgeval, dus de functie stopt altijd." Beoordeel wat Sam zegt met twee voorbeelden, en verbeter de voorwaarde.

### Antwoord

- (1) Een voorbeeld dat stopt: een even getal, bijvoorbeeld 4 (4, 2, klaar).
- (1) Een voorbeeld dat niet stopt: een oneven getal, bijvoorbeeld 5 (5, 3, 1, −1 en zo verder). De stap slaat 0 over, dus Sam heeft ongelijk.
- (1) `if n <= 0:`

## D1.28-3 (I, vwo)

In een stamboom heeft elke persoon een lijst met kinderen, en die kinderen hebben zelf ook weer zo'n lijst. Je wilt tellen hoeveel nakomelingen één persoon heeft. Kies een lus of recursie en geef een reden. Noem ook een probleem waarbij je juist het andere kiest.

### Antwoord

- (1) Recursie: de nakomelingen van een kind tellen is hetzelfde probleem, maar kleiner, en je weet vooraf niet hoe diep het gaat.
- (1) Een lus past bij iets dat op een rij staat, bijvoorbeeld de getallen in een lijst optellen.

## D2.1-1 (T1, havo en vwo)

```python
1  def straf(minuten):
2      if minuten > 10:
3          return 2
4      return 0
5
6  totaal = 0
7  for m in [4, 15, 11]:
8      totaal = totaal + straf(m)
9  print(totaal)
```

De nummers links horen niet bij het programma. Op welke regel begint het hoofdprogramma? Wat komt er op het scherm?

### Antwoord

- (1) Regel 6. Bij regel 1 bewaart Python alleen de functie.
- (1) `4`: 0 bij 4 minuten, 2 bij 15 en 2 bij 11.

## D2.1-2 (T2, havo en vwo)

```python
def f(a):
    b = a[0]
    for c in a:
        if c < b:
            b = c
    return b
```

Leg in één zin uit wat deze functie doet, zonder de regels na te vertellen. Geef `f` en `b` een betere naam.

### Antwoord

- (1) De functie geeft het kleinste getal van een lijst terug.
- (1) Namen die dat zeggen, bijvoorbeeld `kleinste` voor `f` en `laagste` voor `b`.

## D2.1-3 (T1, havo en vwo)

Maak een spoortabel met `x` en `t` en schrijf de uitvoer op.

```python
t = 10
for x in [3, 8, 2]:
    if x < t:
        t = t - x
    else:
        t = t + 1
print(t)
```

### Antwoord

| ronde | x | t |
| --- | --- | --- |
| begin | | 10 |
| 1 | 3 | 7 |
| 2 | 8 | 8 |
| 3 | 2 | 6 |

- (1) Na ronde 1 is `t` 7.
- (1) Ronde 2 vergelijkt 8 met 7: False, dus `t` wordt 8.
- (1) Na ronde 3 is `t` 6, en dat is de uitvoer.

**Veelgemaakte fout.** In ronde 2 vergelijken met 10, de waarde van het begin.

## D2.2-1 (R, havo en vwo)

Er zijn drie soorten fouten: syntaxfout, uitvoeringsfout en denkfout. Wanneer merk je elke soort?

### Antwoord

- (1) Een syntaxfout merk je vóór de start: het programma begint niet.
- (1) Een uitvoeringsfout merk je onderweg: het programma stopt met een melding. Een denkfout merk je pas aan een verkeerde uitkomst.

## D2.2-2 (T1, havo en vwo)

```text
Traceback (most recent call last):
  File "sport.py", line 8, in <module>
    print(gemiddelde(tijden))
  File "sport.py", line 2, in gemiddelde
    return sum(lijst) / len(lijst)
ZeroDivisionError: division by zero
```

Wat ging er mis, op welke regel stopte het programma en welke regel riep de functie aan? Wat zit er waarschijnlijk in `tijden`?

### Antwoord

- (1) Er is gedeeld door nul, op regel 2.
- (1) Regel 8 riep de functie aan.
- (1) `tijden` is een lege lijst, want `len(lijst)` is 0.

## D2.2-3 (T2, havo en vwo)

Een taxi kost 3 euro bij het instappen en 2 euro per kilometer. Bij 5 kilometer geeft deze functie 25 terug:

```python
def ritprijs(km):
    return (3 + 2) * km
```

Wat moet er bij 5 kilometer uitkomen? Welke soort fout is dit? Verbeter de functie en noem een tweede test waarmee je controleert of het nu klopt.

### Antwoord

- (1) 13 euro.
- (1) Een denkfout: er komt geen melding, maar de uitkomst klopt niet.
- (1) `return 3 + 2 * km`
- (1) Een andere afstand met een verwachting, bijvoorbeeld 0 km geeft 3, of 10 km geeft 23. Niet goed: 1 km, want daar geeft de foute functie ook 5.

## D2.2-4 (I, havo en vwo)

Een programma geeft een fout op regel 12. Pim verandert steeds iets op regel 12 en kijkt of de melding weg is. Leg uit wat er mis is met deze aanpak en beschrijf een betere eerste stap.

### Antwoord

- (1) De oorzaak kan eerder in het programma zitten: regel 12 is de plek waar het stukging. Als de melding weg is, hoeft de uitkomst nog niet te kloppen.
- (1) Een betere eerste stap: lees de melding helemaal, en speel het programma na of print de waarden vóór regel 12. Pas als je een vermoeden hebt, verander je iets.

## D2.3-1 (T1, havo en vwo)

Een lift mag hoogstens 8 personen vervoeren. De functie `mag_omhoog(personen)` geeft True of False. Een negatief aantal kan niet: dan geeft de functie False. Noem vier testgevallen met de verwachte uitkomst: een gewoon geval, twee randgevallen en een ongeldig geval.

### Antwoord

- (1) Gewoon: bijvoorbeeld 4 geeft True.
- (1) De rand: 8 geeft True en 9 geeft False. Ook goed: 0 geeft True als een van de twee randgevallen.
- (1) Ongeldig: bijvoorbeeld −3 geeft False.

## D2.3-2 (T2, havo en vwo)

De eis is: "Vanaf 18 jaar mag je mee." De functie bevat een fout:

```python
def mag_mee(leeftijd):
    return leeftijd > 18
```

Schrijf een `assert` die de fout laat zien en een `assert` die de fout mist. Wat gebeurt er bij elk als je ze uitvoert?

### Antwoord

- (1) `assert mag_mee(18) == True`
- (1) Een andere leeftijd, bijvoorbeeld `assert mag_mee(30) == True`.
- (1) De eerste stopt het programma met een `AssertionError`. Bij de tweede gebeurt er niets.

## D2.3-3 (I, havo en vwo)

Een functie heeft 20 tests en ze slagen allemaal. De maker zegt: "Dan zit er geen fout meer in." Alle tests gebruiken getallen tussen 10 en 50. Beoordeel wat de maker zegt.

### Antwoord

- (1) Niet eens: tests kunnen een fout laten zien, maar niet bewijzen dat er geen fout is.
- (1) Deze tests lijken te veel op elkaar: er is geen randgeval, zoals 0, en geen ongeldige invoer, zoals een negatief getal.

## D2.4-1 (T2, havo en vwo)

```python
1  def prijs(uren):
2      bedrag = uren * 3
3      if bedrag > 15:
4          bedrag = 15
5      return bedrag
6
7  def bon(naam, uren):
8      return naam + ": " + str(prijs(uren)) + " euro"
```

De nummers links horen niet bij het programma. De wens is: "Het eerste uur is gratis." In welke functie en op welke regel verander je iets? Schrijf de nieuwe regel op, en een test die bij de wens hoort. `uren` is altijd 1 of meer.

### Antwoord

- (1) In `prijs`, op regel 2. `bon` gebruikt de uitkomst en hoeft niet te veranderen.
- (1) `bedrag = (uren - 1) * 3`
- (1) Een test uit de wens, bijvoorbeeld `assert prijs(1) == 0` of `assert prijs(3) == 6`.

## D2.4-2 (R, havo en vwo)

Je past een programma van iemand anders aan. Zet deze stappen in de goede volgorde: één verandering doen, alle tests opnieuw uitvoeren, een test schrijven voor de wens, de bestaande tests uitvoeren.

### Antwoord

- (1) Eerst de bestaande tests uitvoeren, dan een test schrijven voor de wens.
- (1) Daarna één verandering doen, dan alle tests opnieuw uitvoeren.

## D2.5-1 (T2, havo en vwo)

Is dit herschrijven of een verandering van het gedrag? Geef bij elke een reden.

1. Je geeft de functie `x1` overal de naam `reiskosten`.
2. Je verandert `if km > 10` in `if km >= 10`.
3. Twee gelijke stukken code vervang je door één functie.

### Antwoord

- (1) 1: herschrijven, want bij elke invoer blijft de uitkomst gelijk.
- (1) 2: een verandering van het gedrag, want bij precies 10 kan er iets anders uitkomen.
- (1) 3: herschrijven, als de functie precies hetzelfde doet als de twee stukken.

## D2.5-2 (T2, havo en vwo)

```python
volwassen = 3 * 12
if volwassen > 30:
    volwassen = volwassen - 5
kind = 5 * 7
if kind > 30:
    kind = kind - 5
print(volwassen + kind)
```

Herschrijf dit met één functie `bedrag`. De uitvoer moet hetzelfde blijven.

### Antwoord

- (1) `def bedrag(aantal, prijs):` met twee parameters, want alleen die twee getallen verschillen.
- (1) In de functie het bedrag uitrekenen, 5 eraf boven 30, en `return` van het bedrag.
- (1) Twee aanroepen: `bedrag(3, 12)` en `bedrag(5, 7)`.
- (1) De som wordt geprint en is nog steeds `61`.

## D2.6-1 (T1, havo en vwo)

Kies bij elke opmerking het criterium: werkt, leesbaar of getest.

1. "Regel 3: bij 0 personen stopt het programma met een fout."
2. "Regel 7: ik weet niet wat `q` is."
3. "Er is geen test bij precies 100."

### Antwoord

- (1) Twee goed.
- (1) Alle drie goed: 1 werkt, 2 leesbaar, 3 getest.

## D2.6-2 (T2, havo en vwo)

Op een programma krijgt Vera de opmerking: "Dit is slordig." In regel 5 staat `if t == True and t != False:`, terwijl `if t:` hetzelfde doet. Schrijf een opmerking waar Vera wel iets mee kan, en noem de drie delen.

### Antwoord

- (1) Waar: regel 5.
- (1) Wat je merkte: de voorwaarde vraagt twee keer hetzelfde, en dat leest lastig.
- (1) Een voorstel: schrijf `if t:`. De opmerking gaat over de code en niet over Vera.

## D2.6-3 (I, havo en vwo)

Een tip luidt: "Haal de tests weg, dan is het bestand korter." Zou jij deze tip overnemen? Geef een reden en leg uit hoe je een tip die je wel overneemt veilig doorvoert.

### Antwoord

- (1) Niet overnemen: zonder tests merk je niet of een latere verandering iets kapotmaakt.
- (1) Veilig doorvoeren: eerst alle tests uitvoeren, dan één verandering doen, dan alle tests opnieuw.

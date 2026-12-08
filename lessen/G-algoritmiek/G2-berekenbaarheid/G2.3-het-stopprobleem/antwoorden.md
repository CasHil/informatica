# Antwoorden G2.3: Het stopprobleem

Alle getallen en code zijn met Python nagerekend.

## Opdracht 0

**0a.** (T1) n gaat achter elkaar: 6, 3, 10, 5, 16, 8, 4, 2, 1. Dat zijn **8 stappen**.

**0b.** (T1) Vrij. Wie meer dan 10 stappen heeft, heeft een getal als 7 (16 stappen), 9 (19), 14 (17), 15 (17), 18 of 19 (allebei 20). Veelgemaakte fout: 3 * (n + 1) in plaats van 3 * n + 1. De meeste stappen onder 20 zijn 20 stappen, bij 18 en 19.

**0c.** (T2) Je weet niets. Misschien stopt het nog, misschien nooit. Je kunt het niet uit de tijd afleiden.

## Opdracht 1

**1a tot en met 1c (de drie rijen).** (T1)

| Vraag | M, T of O? |
| --- | --- |
| Staat er `while True` in dit programma? | M: de tekst doorzoeken |
| Wat is de kortste route langs 40 steden? | T: er bestaat een programma (alles proberen), maar het duurt veel te lang (G1) |
| Gaat dit programma ooit eeuwig door? (voor elk programma) | O: stopprobleem, geen enkel programma kan dit voor alle programma's |

## Opdracht 2

**2a tot en met 2f.** (T1: a, b, c en e; T2: d en f)

| | Programma | Stopt het? |
| --- | --- | --- |
| a | for i in range(10) | Stopt: na tien keer |
| b | while True: print("hoi") | Stopt nooit |
| c | n = 12, n - 3 tot 0 | Stopt: 12, 9, 6, 3, 0: vier stappen |
| d | n = 10, n - 3 tot 0 | Stopt nooit: n wordt 7, 4, 1, -2, ... en komt nooit op 0 |
| e | 3n+1 met n = 7 | Stopt: 16 stappen |
| f | 3n+1 voor elk getal | Niemand weet het |

**2g.** (I) Nee. Bij a tot en met e kunnen we het zeggen door te kijken of door uit te rekenen, voor dat ene programma. Een programma `stopt` moet het voor alle programma's en alle invoer kunnen, en dat kan niet (opdracht 3).

Veelgemaakte fout bij d: zeggen dat het stopt "omdat n kleiner wordt". Het gaat niet naar 0 maar erlangs.

## Opdracht 3

**3.** (R)

We nemen aan dat het programma **stopt** bestaat. Dan kunnen we `dwars` schrijven: als `stopt(p, p)` True zegt, gaat `dwars(p)` **eeuwig door**. Zegt het False, dan stopt `dwars(p)` meteen.

We geven `dwars` zichzelf als invoer: **dwars(dwars)**. Stel dat `stopt` True zegt. Dan gaat dwars(dwars) eeuwig door. Maar `stopt` zei dat hij stopt: een **tegenspraak**. Stel dat `stopt` False zegt. Dan stopt dwars(dwars) meteen. Maar `stopt` zei dat hij eeuwig doorgaat: weer een **tegenspraak**.

Beide antwoorden kunnen niet. De enige **aanname** was dat `stopt` bestaat. Dus `stopt` **bestaat niet**.

## Opdracht 4

**4a.** (T2) Zo'n tool zou voor elk programma moeten zeggen of het een eeuwige lus heeft. Dat is precies het stopprobleem (of het programma ooit stopt). Het stopprobleem is onberekenbaar, dus zo'n tool bestaat niet voor alle programma's. Goed is ook: "de tool moet een programma zijn dat `stopt` is, en dat kan niet".

**4b.** (T2) Eén van: (1) het programma een bepaalde tijd laten draaien en bij te lang melden "misschien een lus"; (2) zoeken naar een `while True` zonder `break`; (3) alleen programma's controleren die op een beperkte manier zijn geschreven (bijvoorbeeld zonder `while`, alleen `for` over een lijst); (4) in een deel van de gevallen een bewijs vinden dat een lus stopt en in de rest "weet ik niet" zeggen.

**4c (huiswerk).** (I) Nee. Een tool die soms "misschien" zegt is niet precies wat `stopt` moet doen: `stopt` mag niet "misschien" zeggen. Het stopprobleem zegt dat een tool die altijd goed antwoordt niet bestaat. Een tool die soms "weet ik niet" zegt, bestaat wel (zie 5b).

## Opdracht 5 (vwo)

**5a.** (I) Nee. Als `stopt(dwars2, dwars2)` True zegt, stopt dwars2(dwars2) en dat klopt. Zegt het False, dan gaat dwars2(dwars2) eeuwig door en dat klopt ook. Het programma bevestigt wat `stopt` zegt, en dat geeft geen tegenspraak. `dwars` moet het tegenovergestelde doen van wat `stopt` voorspelt.

**5b.** (I) Ja, zo'n `stopt2` bestaat. Het eenvoudigste voorbeeld zegt altijd "weet ik niet". Dat is nutteloos. Een nuttige `stopt2` zegt bij veel programma's True of False en anders "weet ik niet" (denk aan de tool uit opdracht 4b). Het bewijs gaat dan niet meer op: bij `dwars(dwars)` mag `stopt2` "weet ik niet" zeggen, en dat is nooit fout. Het bewijs zegt dus: een `stopt` die altijd True of False zegt en altijd goed is, bestaat niet.

**5c (huiswerk).** (I) Een Turingmachine bestaat uit regels, en die regels kun je als tekst opschrijven. Die tekst kun je op een band zetten. Een machine kan dus een andere machine (of zichzelf) als invoer krijgen, net zoals `dwars` zichzelf. Turing bouwde een machine die een machine op de band leest en nadoet; dat is de gedachte van een computer die programma's uitvoert.

## Opdracht 6

```python
def stappen(n):
    aantal = 0
    while n != 1:
        if n % 2 == 0:
            n = n // 2
        else:
            n = 3 * n + 1
        aantal = aantal + 1
    return aantal
```

**6a.** (T1) `stappen(6)` is 8 en `stappen(27)` is 111.

**6b.** (T1) Het getal 97 met 118 stappen. (Voor getallen onder 10000: 6171 met 261 stappen.) Voorbeeld:

```python
beste = 1
for n in range(1, 100):
    if stappen(n) > stappen(beste):
        beste = n
print(beste, stappen(beste))
```

**6c (extra).** (T2)

```python
def stopt_misschien(n, maximum):
    aantal = 0
    while n != 1:
        if aantal >= maximum:
            return None
        if n % 2 == 0:
            n = n // 2
        else:
            n = 3 * n + 1
        aantal = aantal + 1
    return True
```

`stopt_misschien(27, 50)` geeft `None`: "weet ik niet", terwijl 27 wel stopt (111 stappen). `stopt_misschien(27, 200)` geeft `True`. Een hogere limiet helpt voor dit getal, maar je kunt niet voor elk programma een limiet kiezen waarmee je zeker bent: een uur wachten is geen antwoord.

## Exit-ticket

1. (T1) Na een uur "nee" zeggen kan fout zijn: het programma kan later nog stoppen. Wachten bewijst alleen dat het programma nog niet is gestopt. Veelgemaakte antwoorden: "het kost te veel tijd of stroom" en "de computer is te traag" (een kwestie van snelheid, niet van "nee" zeggen).
2. (T1) `dwars(dwars)` gaat dan eeuwig door, terwijl `stopt` zei dat hij stopt: een tegenspraak. De fout zit in de aanname dat `stopt` bestaat. Veelgemaakte antwoorden: alleen "hij gaat eeuwig door" zonder tegenspraak, "hij stopt meteen" (de takken omgedraaid) en "de fout zit in dwars".
3. (R) Onmogelijk: het stopprobleem (voor alle programma's). Alleen te traag: de kortste route langs veel steden (alles proberen, G1). Veelgemaakte antwoorden: een te traag probleem als onmogelijk noemen ("de kortste route kan niet") en twee keer hetzelfde soort voorbeeld.

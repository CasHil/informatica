# Antwoorden G2.3: Het stopprobleem: wat geen computer kan

Alle getallen en code zijn met Python nagerekend.

## Opdracht 1

**a.** 6, 3, 10, 5, 16, 8, 4, 2, 1.

**b.** 8 stappen.

**c.** Eigen antwoord. Ter controle: 7 kost 16 stappen, 9 kost 19, 14 en 15 kosten 17, 18 en 19 kosten 20 (de meeste tot en met 20). Veelgemaakte fout: 3 · (n + 1) in plaats van 3 · n + 1.

**d.** Niets. Misschien stopt het nog, misschien nooit. Uit de tijd kun je het niet afleiden.

## Opdracht 2

**a.**

| Vraag | M, T of O? |
| --- | --- |
| Staat er `while True` in dit programma? | M: je zoekt in de tekst |
| Wat is de beste rugzak uit 100 voorwerpen? | T: alles proberen kan, maar duurt veel te lang (G1) |
| Is dit programma ooit klaar, welk programma je ook geeft? | O: het stopprobleem; geen programma kan dit voor alle programma's |

## Opdracht 3

**a.**

| | Programma | Stopt het? |
| --- | --- | --- |
| 1 | `for i in range(10)` | stopt, na tien keer |
| 2 | `while True: print("hoi")` | stopt nooit |
| 3 | n = 12, steeds min 3 | stopt: 12, 9, 6, 3, 0, na vier stappen |
| 4 | n = 10, steeds min 3 | stopt nooit: 7, 4, 1, −2, … n slaat 0 over |
| 5 | 3n+1 met n = 7 | stopt, na 16 stappen |
| 6 | 3n+1 voor elk getal | niemand weet het |

Veelgemaakte fout bij 4: "het stopt, want n wordt kleiner". n gaat niet naar 0, maar erlangs.

**b.** Nee. Bij 1 tot en met 5 lukt het voor dat ene programma, door te kijken of te rekenen. Een programma `stopt` moet het voor alle programma's en alle invoer kunnen, en dat kan niet (opdracht 4).

## Opdracht 4

**a.** We nemen aan dat het programma **stopt** bestaat. Dan kunnen we `dwars` schrijven: als `stopt(p, p)` True zegt, gaat `dwars(p)` **eeuwig door**. Zegt het False, dan stopt `dwars(p)` meteen.

We geven `dwars` zichzelf als invoer: **dwars(dwars)**. Stel dat `stopt` True zegt. Dan gaat dwars(dwars) eeuwig door. Maar `stopt` zei dat hij stopt: een **tegenspraak**. Stel dat `stopt` False zegt. Dan stopt dwars(dwars) meteen. Maar `stopt` zei dat hij eeuwig doorgaat: weer een **tegenspraak**.

Beide antwoorden kunnen niet. De enige **aanname** was dat `stopt` bestaat. Dus `stopt` **bestaat niet**.

## Opdracht 5

**a.** De tool moet voor elk programma zeggen of het ooit stopt. Dat is het stopprobleem, en daarvoor bestaat geen programma. Goed is ook: "de tool zou `stopt` zijn, en die bestaat niet".

**b.** Eén van:

- het programma een tijd laten draaien en bij te lang melden "misschien een lus";
- zoeken naar `while True` zonder `break`;
- alleen programma's controleren die op een beperkte manier zijn geschreven, bijvoorbeeld alleen met `for` over een lijst;
- soms bewijzen dat een lus stopt, en anders "weet ik niet" zeggen.

**c.** Nee. Het stopprobleem zegt alleen dat een tool die altijd goed antwoordt, niet bestaat. Een tool die soms "misschien" zegt, kan wel bestaan (zie opdracht 6b).

## Opdracht 6 (vwo)

**a.** Nee. Zegt `stopt` True, dan stopt dwars2(dwars2), en dat klopt. Zegt `stopt` False, dan gaat dwars2(dwars2) eeuwig door, en ook dat klopt. Alleen een programma dat het tegenovergestelde doet van wat `stopt` voorspelt, geeft een tegenspraak.

**b.** Ja. Het eenvoudigste voorbeeld zegt altijd "weet ik niet". Het bewijs werkt dan niet meer: bij `dwars(dwars)` mag `stopt2` "weet ik niet" zeggen, en dat is nooit fout. Het bewijs zegt dus alleen dat een `stopt` die altijd True of False zegt en altijd gelijk heeft, niet bestaat.

**c.** Als hij bij veel programma's True of False zegt, en alleen bij de rest "weet ik niet". Een `stopt2` die altijd "weet ik niet" zegt, heeft geen nut. Denk aan de tool uit opdracht 5b.

**d.** De regels van een Turingmachine kun je als tekst opschrijven, en die tekst kun je op een band zetten. Een machine kan dus een andere machine, of zichzelf, als invoer krijgen. Turing bedacht op papier zo een machine die elke andere machine kan nadoen: het idee achter een computer die programma's uitvoert.

## Opdracht 7

**a.**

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

print(stappen(6), stappen(27))
```

Uitvoer: `8 111`.

**b.** 97, met 118 stappen. Bijvoorbeeld:

```python
beste = 1
for n in range(1, 100):
    if stappen(n) > stappen(beste):
        beste = n
print(beste, stappen(beste))
```

Uitvoer: `97 118`.

**c.**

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

print(stopt_misschien(27, 50), stopt_misschien(27, 200))
```

Uitvoer: `None True`.

**d.** Met een limiet van 50 zegt de functie "weet ik niet", terwijl 27 wel stopt (na 111 stappen). Een hogere limiet helpt bij dit getal, maar er is geen limiet die voor elk programma werkt. Een uur wachten geeft dus geen antwoord.

**e. (extra)** Komt `n` terug op een eerder getal, dan volgt daarna steeds dezelfde reeks: de lus stopt nooit, dus `False`.

```python
def stopt_misschien(n, maximum):
    gezien = []
    while n != 1:
        if n in gezien:
            return False
        if len(gezien) >= maximum:
            return None
        gezien.append(n)
        if n % 2 == 0:
            n = n // 2
        else:
            n = 3 * n + 1
    return True
```

Bij een lus waarin `n` alleen maar groter wordt, komt geen getal terug. De functie zegt dan bij elke limiet `None`. Met `stopt_misschien(0, 100)` zie je wel `False`: 0 blijft 0.

## Exit-ticket

1. Na een uur "nee" zeggen kan fout zijn: het programma kan later nog stoppen (doel 1). Veelgemaakt: "het kost te veel tijd" of "de computer is te traag".
2. `dwars(dwars)` gaat dan eeuwig door, terwijl `stopt` zei dat hij stopt: een tegenspraak. De fout zit in de aanname dat `stopt` bestaat (doel 2). Veelgemaakt: geen tegenspraak noemen, of "de fout zit in dwars".
3. Onmogelijk: het stopprobleem. Alleen te traag: de kortste route langs veel steden (doel 3). Veelgemaakt: een te traag probleem onmogelijk noemen.

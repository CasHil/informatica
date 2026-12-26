# Antwoorden D1.9: Practicum: een raadspel programmeren

Per fase staat hier een werkende oplossing, de uitvoer van een testspel, de vraag bij het aftekenen en de fouten die veel voorkomen. Onderaan staat het beoordelingsmodel.

Alle oplossingen zijn uitgevoerd met Python 3.15. Voor de testspellen is het toevalsgetal vastgezet (`random.seed(1)`, dan is het geheime getal 18) en is de invoer aangeleverd in plaats van getypt. In de uitvoer hieronder staat de invoer achter de vraag, zoals een leerling het op het scherm ziet.

Een oplossing die er anders uitziet maar aan de eisen voldoet en de tests doorstaat, is goed.

## Fase 1: één gok

Opdracht (T1): de leerling bouwt na wat is voorgedaan.

```python
import random

geheim = random.randint(1, 100)
gok = int(input("Raad het getal (1 tot en met 100): "))
if gok > geheim:
    print("Lager")
elif gok < geheim:
    print("Hoger")
else:
    print("Goed geraden!")
```

**Plan (op het bord).** Kies een geheim getal. Vraag één gok en maak er een getal van. Vergelijk: is de gok te hoog, zeg dan Lager; is hij te laag, zeg dan Hoger; anders is hij goed.

**Tests** met geheim 18: gok 50 geeft `Lager`, gok 10 geeft `Hoger`, gok 18 geeft `Goed geraden!`.

**Aftekenvraag.** "Wat gebeurt er als je `int()` weghaalt?" Dan is `gok` tekst. Python kan tekst niet met een getal vergelijken en stopt met een TypeError bij `gok > geheim`.

**Veelgemaakte fouten**

- `Lager` en `Hoger` omgedraaid. De afspraak: de melding zegt waar het geheime getal zit.
- Drie losse `if`'s in plaats van `if`, `elif`, `else`. Dat werkt hier ook, maar de computer stelt dan altijd drie vragen. Geen fout, wel bespreken.
- `=` in plaats van `==` in een voorwaarde (SyntaxError).

## Fase 2: raden tot het goed is

Opdracht (T2): bekende onderdelen in een nieuwe combinatie.

```python
import random

geheim = random.randint(1, 100)
gok = 0
while gok != geheim:
    gok = int(input("Raad het getal (1 tot en met 100): "))
    if gok > geheim:
        print("Lager")
    elif gok < geheim:
        print("Hoger")
    else:
        print("Goed geraden!")
```

**Plan**

- **a.** (T1) Het vragen en het vergelijken worden herhaald (regel 4 tot en met 10 van fase 1). De regel met `randint` niet: het geheime getal wordt één keer gekozen.
- **b.** (T1) "Herhaal zolang de gok niet gelijk is aan het geheime getal": `while gok != geheim:`.
- **c.** (I) Bijvoorbeeld 0. Het geheime getal is minstens 1, dus 0 is nooit goed. De vraag `gok != geheim` is de eerste keer dan zeker waar, en de speler mag raden. Elke waarde buiten 1 tot en met 100 is goed.

**Testspel** met geheim 18:

```text
Raad het getal (1 tot en met 100): 50
Lager
Raad het getal (1 tot en met 100): 25
Lager
Raad het getal (1 tot en met 100): 12
Hoger
Raad het getal (1 tot en met 100): 18
Goed geraden!
```

**Ook goed:** de eerste gok vóór de lus vragen en de volgende gok onderaan in het blok, zoals het wachtwoordprogramma van D1.7 (opdracht 5). Dan staat de regel met `input` er twee keer.

**Aftekenvraag.** "Waarom staat de regel met `randint` niet in de lus?" Dan kiest de computer elke ronde een nieuw getal. `Hoger` en `Lager` zeggen dan niets meer over het getal van de volgende ronde.

**Veelgemaakte fouten**

- NameError bij `while gok != geheim:`: het vakje `gok` bestaat nog niet. De vraag wordt al vóór de eerste gok gesteld (planvraag c).
- De regel met `input` staat boven de lus en niet in het blok. De gok verandert nooit: een oneindige lus die `Lager` of `Hoger` blijft printen. Stoppen met de stopknop of Ctrl + C.
- `gok = 50` als startwaarde. Dat gaat mis als het geheime getal toevallig 50 is: het spel is dan voorbij voor het begint. Laat de leerling het testen met `geheim = 50`.
- `while gok == geheim:`: de leerling schrijft op wanneer de lus stopt. De lus maakt nul rondes.
- De `if` springt niet ver genoeg in en staat buiten de lus.

## Fase 3: de pogingen tellen

Opdracht (T2): een teller toevoegen aan een bestaande lus.

```python
import random

geheim = random.randint(1, 100)
gok = 0
pogingen = 0
while gok != geheim:
    gok = int(input("Raad het getal (1 tot en met 100): "))
    pogingen = pogingen + 1
    if gok > geheim:
        print("Lager")
    elif gok < geheim:
        print("Hoger")
    else:
        print("Goed geraden in", pogingen, "pogingen!")
```

**Plan**

- **a.** (T1) Boven de lus: `pogingen = 0`.
- **b.** (T1) In de lus, één keer per gok: `pogingen = pogingen + 1`. Niet in een van de takken van de `if`.
- **c.** (T1) In de tak `else`, of onder de lus. Allebei goed: als de lus klaar is, is het getal geraden.

**Testspel** met geheim 18 en de gokken 50, 25, 12, 18: de laatste regel is `Goed geraden in 4 pogingen!`. Met alleen de gok 18: `Goed geraden in 1 pogingen!`.

**Aftekenvraag.** "Wat zegt je programma als je `pogingen = 0` bovenaan in de lus zet?" Altijd `Goed geraden in 1 pogingen!`: de teller wordt elke ronde eerst weer 0. (Staat de regel onderaan in de lus, dan stopt het programma in de eerste ronde met een NameError: er moet 1 bij een vakje dat nog niet bestaat.)

**Veelgemaakte fouten**

- De teller staat in de `else`: alleen de goede gok wordt geteld, het programma zegt altijd 1.
- De teller staat in de takken `if` en `elif` maar niet in `else`: de goede gok telt niet mee, de uitkomst is één te laag (eis 3).
- `pogingen = 1` als startwaarde met de teller in de lus: de uitkomst is één te hoog.
- Plakken met `+`: `"Goed geraden in " + pogingen` geeft een TypeError (D1.3). Met komma's gaat het goed.

## Fase 4: hoogstens zeven pogingen

Opdracht (I): eisen, plan en tests zelf bedenken.

```python
import random

geheim = random.randint(1, 100)
gok = 0
pogingen = 0
while gok != geheim and pogingen < 7:
    gok = int(input("Raad het getal (1 tot en met 100): "))
    pogingen = pogingen + 1
    if gok > geheim:
        print("Lager")
    elif gok < geheim:
        print("Hoger")
    else:
        print("Goed geraden in", pogingen, "pogingen!")
if gok != geheim:
    print("Helaas, je pogingen zijn op. Het getal was", geheim)
```

**Eisen** (voorbeeld)

1. De speler mag hoogstens zeven keer raden.
2. Is de zevende gok ook fout, dan zegt het programma dat de pogingen op zijn en wat het geheime getal was.
3. Raadt de speler het getal bij de zevende poging, dan heeft hij gewonnen en komt de melding over verliezen niet.
4. Na het winnen of verliezen vraagt het programma geen gok meer.

Een eis als "het spel is moeilijker" is niet te testen en telt niet.

**Plan**

- **a.** (T2) De gok is nog niet goed **en** er zijn nog pogingen over: `gok != geheim and pogingen < 7`.
- **b.** (T2) Na de lus opnieuw vragen: is de gok gelijk aan het geheim? Zo niet, dan zijn de pogingen op.

**Tests** met geheim 18:

| test | invoer | laatste regel van de uitvoer |
| --- | --- | --- |
| winnen | 50, 25, 12, 18 | `Goed geraden in 4 pogingen!` |
| winnen bij de zevende poging | 1, 2, 3, 4, 5, 6, 18 | `Goed geraden in 7 pogingen!` |
| verliezen | 1, 2, 3, 4, 5, 6, 7 | `Helaas, je pogingen zijn op. Het getal was 18` |

Bij de laatste test staat na de zevende gok eerst nog `Hoger`. Dat mag. Wie dat storend vindt en oplost, test verder dan de eisen vragen.

**Ook goed:** een `for`-lus met `range(1, 8)` en in het blok een `if gok != geheim:` om het vragen over te slaan als het getal al geraden is. Dat werkt, maar de lus loopt dan door zonder iets te doen. `while` zegt hier beter wat er bedoeld wordt: doorgaan tot er iets gebeurt.

**Aftekenvraag.** "Wat gebeurt er als de speler precies bij de zevende poging goed raadt?" Hij wint. De leerling laat de test zien.

**Veelgemaakte fouten**

- `or` in plaats van `and`: de lus gaat door zolang één van de twee waar is. Wie het getal raadt bij poging 3, moet toch doorraden tot en met poging 7, en daarna nog net zo lang tot de laatste gok weer goed is.
- `pogingen <= 7`: de speler krijgt acht pogingen.
- Na de lus `if pogingen == 7:` als test voor verliezen. Dan krijgt de speler die bij de zevende poging wint ook de melding dat hij verloren heeft. Dit is de reden voor de test met de zevende poging.

**Denkvraag.** Veel leerlingen merken dat het handig is om in het midden te beginnen en dan steeds het midden te kiezen van wat overblijft. Met die tactiek zijn zeven pogingen altijd genoeg voor 1 tot en met 100. Laat dit staan als waarneming en leg het niet uit: in B1.3 (binair zoeken) komt het terug, en dan raadt de computer.

## Fase 5: nog een keer spelen

Opdracht (I): het hele spel in een nieuwe lus zetten.

```python
import random

opnieuw = "j"
while opnieuw == "j":
    geheim = random.randint(1, 100)
    gok = 0
    pogingen = 0
    while gok != geheim and pogingen < 7:
        gok = int(input("Raad het getal (1 tot en met 100): "))
        pogingen = pogingen + 1
        if gok > geheim:
            print("Lager")
        elif gok < geheim:
            print("Hoger")
        else:
            print("Goed geraden in", pogingen, "pogingen!")
    if gok != geheim:
        print("Helaas, je pogingen zijn op. Het getal was", geheim)
    opnieuw = input("Nog een keer? (j/n) ")
print("Tot ziens!")
```

**Eisen** (voorbeeld)

1. Na elk spel vraagt het programma `Nog een keer? (j/n)`.
2. Bij `j` begint een nieuw spel met een nieuw geheim getal en nul pogingen.
3. Bij `n` zegt het programma `Tot ziens!` en stopt het.

**Plan**

- **a.** (T2) Alles behalve `import random`: het kiezen van het geheim en de startwaarden `gok = 0` en `pogingen = 0` horen in de buitenste lus.
- **b.** (T1) "Herhaal het spel zolang het antwoord j is": `while opnieuw == "j":`, met `opnieuw = "j"` als startwaarde.

**Testspel.** Met `random.seed(1)` zijn de geheime getallen 18 en 73. Invoer: 50, 25, 12, 18, j, 50, 75, 73, n.

```text
Raad het getal (1 tot en met 100): 50
Lager
Raad het getal (1 tot en met 100): 25
Lager
Raad het getal (1 tot en met 100): 12
Hoger
Raad het getal (1 tot en met 100): 18
Goed geraden in 4 pogingen!
Nog een keer? (j/n) j
Raad het getal (1 tot en met 100): 50
Hoger
Raad het getal (1 tot en met 100): 75
Lager
Raad het getal (1 tot en met 100): 73
Goed geraden in 3 pogingen!
Nog een keer? (j/n) n
Tot ziens!
```

**Aftekenvraag.** "Welke regels moesten mee de buitenste lus in, en wat gebeurt er als je `gok = 0` erbuiten laat?" Het kiezen van het geheim en de twee startwaarden. Zonder `gok = 0` in de buitenste lus zit in `gok` bij het tweede spel nog de laatste gok van het vorige spel. Meestal merk je daar niets van. Kiest de computer toevallig dat getal opnieuw, dan is het spel voorbij voordat de speler heeft geraden. Een fout die maar soms optreedt, is de lastigste soort.

**Veelgemaakte fouten**

- `pogingen = 0` staat buiten de buitenste lus: in het tweede spel tellen de pogingen door, en na zeven pogingen in totaal mag de speler niet meer raden.
- De regel met `randint` staat buiten de buitenste lus: elk spel heeft hetzelfde geheime getal.
- Het inspringen klopt niet: de vraag `Nog een keer?` staat in de binnenste lus en komt na elke gok.

## Breid je spel uit

**a.** (T2), **b.** (T2) en **c.** (T2). Eén programma met alle drie de uitbreidingen:

```python
import random

niveau = input("Niveau? (makkelijk/gewoon/moeilijk) ")
if niveau == "makkelijk":
    hoogste = 20
elif niveau == "moeilijk":
    hoogste = 1000
else:
    hoogste = 100
geheim = random.randint(1, hoogste)
gok = 0
pogingen = 0
while gok != geheim:
    gok = int(input("Raad het getal: "))
    if gok < 1 or gok > hoogste:
        print("Kies een getal van 1 tot en met", hoogste)
    else:
        pogingen = pogingen + 1
        if gok > geheim:
            print("Lager")
        elif gok < geheim:
            print("Hoger")
        elif pogingen == 1:
            print("Goed geraden in 1 poging!")
        else:
            print("Goed geraden in", pogingen, "pogingen!")
```

Getest met `random.seed(1)`: op niveau makkelijk is het geheim 5. De gokken 50, 10, 5 geven `Kies een getal van 1 tot en met 20`, `Lager` en `Goed geraden in 2 pogingen!`. Alleen de gok 5 geeft `Goed geraden in 1 poging!`.

## De verstopte fout

**a.** (I) Bijvoorbeeld `geheim = random.randint(1, 10)`. De drie tests van fase 1 slagen dan nog steeds, maar eis 1 vraagt een getal van 1 tot en met 100. Ook goed: elke andere verandering die de drie tests doorstaat en een eis breekt.

**b.** (I) Bij dit voorbeeld: start het programma tien keer en schrijf de spiekgetallen op. Zijn ze allemaal 10 of kleiner, dan klopt er iets niet. Goed is elke test waarbij de eigen fout een andere uitkomst geeft dan verwacht.

## Slides

- Slide 2: B, `while gok != geheim:`.
- Slide 9: B, `Lager`.
- Slide 10: C, regel 4 tot en met 10.
- Slide 12: A, boven de lus.

## Exit-ticket

1. (T2) Bijvoorbeeld. Eis: "Zit de gok minder dan 5 naast het geheime getal en is hij niet goed, dan zegt het programma ook `Warm`." Test: geheim 37, gok 40, verwacht `Warm` (met of zonder `Lager` ervoor, als de eis dat maar zegt). Goed is elke eis die je kunt testen, met een test waarin invoer en verwachte uitvoer allebei genoemd zijn. Veelgemaakte fouten: een eis die je niet kunt testen ("bij een bijna goede gok zegt het programma iets leuks"), een eis die code is (`if gok - geheim < 5`) en een test zonder verwachte uitkomst.
2. (T1) Dan kiest de computer elke ronde een nieuw getal. De aanwijzing van de vorige ronde zegt dan niets meer, en gericht raden kan niet. Veelgemaakte fout: "dan wordt het spel te moeilijk" of "dan werkt randint niet" (de leerling weet niet wat er in de lus gebeurt).
3. Havo: fase 3 is het doel. Vwo: fase 4.
4. Eigen antwoord.

## Terugblik

**a.** Eigen antwoord. Let erop of de leerling een echte fout noemt, en de test die de fout liet zien.

**b.** (I) Dan zitten er meerdere fouten tegelijk in en weet je niet in welk deel je moet zoeken. Bij bouwen in fasen zit een nieuwe fout bijna altijd in het stukje dat je net hebt toegevoegd.

## Beoordelingsmodel

Het practicum telt als handelingsdeel of als klein cijfer. Per onderdeel 0, 1 of 2 punten. Het eindprogramma en het werkblad worden samen ingeleverd.

| Onderdeel | 0 punten | 1 punt | 2 punten |
| --- | --- | --- | --- |
| **Plan vóór de code** (A1) | Planvragen leeg of achteraf ingevuld | Plan ingevuld voor de meeste fasen, deels in code in plaats van woorden | Bij elke gemaakte fase een plan in eigen woorden dat past bij de code |
| **Eisen** (A1, vwo, vanaf fase 4) | Geen eisen, of eisen die je niet kunt testen | Eisen te testen, maar het randgeval ontbreekt | Eisen te testen en volledig, met het randgeval |
| **Werking** (D1) | Havo: fase 2 werkt niet. Vwo: fase 3 werkt niet | Havo: fase 2 werkt. Vwo: fase 3 werkt | Havo: fase 3 voldoet aan alle eisen. Vwo: fase 4 voldoet aan alle eisen |
| **Testen** | Geen tests ingevuld | Tests ingevuld, maar niet elke tak of het randgeval | Elke tak getest; vanaf fase 4 eigen tests met het randgeval |
| **Leesbaarheid** | Namen als `a` en `x`, spiekregel en proefregels staan er nog in | Duidelijke namen, hier en daar resten | Duidelijke namen, geen resten, inspringen klopt overal |
| **Uitleg bij het aftekenen** | Kan de aftekenvraag niet beantwoorden | Antwoord klopt met hulp | Legt in eigen woorden uit wat er gebeurt en waarom |

Havo scoort **Eisen** op exit-ticket vraag 1. 0: geen eis, of een eis die je niet kunt testen. 1: de eis is te testen, maar de test mist de invoer of de verwachte uitkomst. 2: de eis is te testen en de test noemt allebei. Een randgeval is daar niet nodig.

Maximaal 12 punten. Voldoende vanaf 7 punten, mits "Werking" minstens 1 punt is. Fase 5 of een extra uitbreiding die werkt en getest is, levert één bonuspunt op (tot het maximum van 12).

Bij twijfel of een leerling het programma zelf heeft gemaakt, is de aftekenvraag doorslaggevend: wie zijn eigen lus niet kan uitleggen, krijgt de fase niet afgetekend.

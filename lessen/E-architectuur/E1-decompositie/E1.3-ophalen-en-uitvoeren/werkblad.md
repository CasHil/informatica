# Werkblad E1.3: Hoe een processor je programma uitvoert

Naam: ............................................  Klas: ..............

**Dit leer je.** Je ontdekt hoe een computer zelf een programma uitvoert, stap voor stap.

Vandaag speel je de processor van een kleine machine. De machine heeft één rekenvakje, **A**, dat begint op 0. Het geheugen bestaat uit cellen; het celnummer is het adres.

**De zes opdrachten van de machine** (n is een celnummer):

| opdracht | wat er gebeurt |
| --- | --- |
| LAAD n | A wordt de inhoud van cel n |
| TEL n | A wordt A plus de inhoud van cel n |
| AFTREK n | A wordt A min de inhoud van cel n |
| BEWAAR n | cel n krijgt de inhoud van A |
| SPRING n | de machine gaat verder bij cel n |
| STOP | de machine houdt op |

## Opdracht 1: speel de processor

Werk samen met je buur. Een van jullie is de processor en schrijft op kladpapier. De ander is het geheugen en houdt een geheugenblad (achteraan dit werkblad) zo vast dat de processor het niet ziet. Het programma begint in cel 0. De processor mag het geheugen maar twee dingen vragen: "Wat staat er in cel n?" en "Zet dit getal in cel n."

**a.** Speel ronde 1 met geheugenblad 1. Wat komt er in cel 11? ..........

**b.** Wissel van rol en speel ronde 2 met geheugenblad 2. Wat komt er in cel 11? ..........

**c.** Wat schreef je op je kladpapier om bij te houden? Noem twee dingen in een paar woorden.

.................................................................................................

**d.** Hoe vaak vroeg je in ronde 1 "Wat staat er in cel n?"? En hoe vaak was dat om een opdracht te krijgen?

.................................................................................................

## Opdracht 2: een programma met een sprong

> **Zo werkt het.** De **teller** is het nummer van de cel met de volgende opdracht; hij begint op 0. Elke opdracht gaat in drie stappen. **Ophalen**: lees de cel die de teller aanwijst en tel 1 bij de teller op. **Decoderen**: begrijp wat er staat. **Uitvoeren**: doe het.

| cel | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **inhoud** | LAAD 7 | TEL 7 | SPRING 4 | LAAD 8 | BEWAAR 9 | STOP | | 6 | 50 | 0 |

**a.** Voer het programma uit. De teller begint op 0.

| stap | opdracht (uit cel) | teller na ophalen | teller na uitvoeren | A | wat verandert er in het geheugen? |
| --- | --- | --- | --- | --- | --- |
| 1 | LAAD 7 (cel 0) | 1 | 1 | 6 | niets |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

**b.** Wat staat er aan het eind in cel 9? ..........

**c.** Welke opdracht wordt nooit uitgevoerd? ..........

## Opdracht 3: drie keer optellen (havo)

| cel | 0 | 1 | 2 | 3 | 4 | 5 tot en met 7 | 8 | 9 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **inhoud** | LAAD 8 | TEL 8 | TEL 8 | BEWAAR 9 | STOP | | 5 | 0 |

**a.** Voer het programma uit.

| stap | opdracht | teller na ophalen | A |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |
| 3 | | | |
| 4 | | | |
| 5 | | | |

**b.** Wat staat er aan het eind in cel 9? ..........

**c.** Hoeveel opdrachten haalt de machine op, STOP meegeteld? ..........

**d.** Welk getal moet er in cel 8 staan, zodat er aan het eind 21 in cel 9 staat? ..........

## Opdracht 4: verbeter een programma en schrijf er een

In cel 8 staat 12 en in cel 9 staat 5.

**a.** Kim wil cel 8 en cel 9 optellen en de uitkomst in cel 10 bewaren. Ze schrijft: cel 0 BEWAAR 10, cel 1 LAAD 8, cel 2 TEL 9, cel 3 STOP. Wat staat er aan het eind in cel 10? En wat moet Kim veranderen? Schrijf twee zinnen.

.................................................................................................

**b.** Schrijf een programma in cel 0 tot en met 3 dat cel 8 min cel 9 uitrekent en de uitkomst in cel 10 bewaart. Het programma eindigt met STOP.

cel 0: ..............  cel 1: ..............  cel 2: ..............  cel 3: ..............

## Opdracht 5: een lus (vwo)

| cel | 0 | 1 | 2 | 3 | 4 | 5 tot en met 7 | 8 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **inhoud** | LAAD 8 | TEL 8 | BEWAAR 8 | SPRING 0 | STOP | | 1 |

**a.** De machine voert cel 0 tot en met 3 drie keer uit. Wat staat er dan in cel 8? ..........

**b.** Komt de machine ooit bij STOP? Leg uit in één zin.

.................................................................................................

**c.** STOP staat in cel 4, maar de machine komt daar nooit. Wat voor opdracht heb je nodig om er soms wel te komen? Welk woord uit Python lijkt daarop?

.................................................................................................

**d.** Opdrachten en getallen staan in hetzelfde geheugen. Een programma schrijft per ongeluk een getal in cel 3, waar een opdracht stond. Later komt de teller bij cel 3. Waarom is dat gevaarlijk?

.................................................................................................

## Opdracht 6: de machine in Python

Dit programma doet wat jij in opdracht 1 deed. Een opdracht is een lijst met een naam en een adres: `geheugen[0]` is `["LAAD", 8]`, dus `geheugen[0][1]` is 8.

```python
geheugen = [["LAAD", 8], ["TEL", 9], ["AFTREK", 10], ["BEWAAR", 11], ["STOP", 0], 0, 0, 0, 7, 5, 3, 0]
teller = 0
a = 0
draait = True
while draait:
    opdracht = geheugen[teller]    # ophalen
    teller = teller + 1            # ophalen
    naam = opdracht[0]             # decoderen
    adres = opdracht[1]            # decoderen
    if naam == "LAAD":             # uitvoeren
        a = geheugen[adres]
    elif naam == "TEL":
        a = a + geheugen[adres]
    elif naam == "AFTREK":
        a = a - geheugen[adres]
    elif naam == "BEWAAR":
        geheugen[adres] = a
    elif naam == "SPRING":
        teller = adres
    else:
        draait = False
print("A:", a, "teller:", teller)
print(geheugen[11])
```

**a.** Wat print dit programma? Schrijf eerst je voorspelling op.

..............................................

**b.** Typ het programma over en voer het uit (thuis geen Python? Doe a en c op papier, en b en d op school). Klopt de uitvoer met ronde 1 van opdracht 1?

**c.** Verander de 7 in cel 8 in 10. Wat print het programma nu? Reken het eerst zelf uit.

**d.** Wat gebeurt er als je de regel `teller = teller + 1` weglaat? Bedenk het eerst en probeer het dan. Stop het programma met de rode knop in Thonny.

## Opdracht 7: hoe een computer is gebouwd (extra)

Een computer heeft een processor, een werkgeheugen, invoer en uitvoer. Een **bus** verbindt ze: de verbinding waar de getallen overheen gaan. De processor bestaat uit een **besturing** en een **rekeneenheid**.

Schrijf de antwoorden op je eigen papier.

**a.** Wat doet de besturing, en wat doet de rekeneenheid?

**b.** Waar staan het programma en de getallen waarmee het rekent? Waarom is dat handig?

**c.** Er is maar één bus voor opdrachten en getallen. Waarom moet de processor daardoor soms wachten?

**d.** Stel: opdrachten en getallen krijgen elk een eigen geheugen met een eigen bus. Wat win je dan? En wat wordt moeilijker?

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Raak je de draad kwijt? Bedenk wat je had moeten opschrijven om verder te kunnen.
- **Opdracht 1, hint 2.** Vraag eerst wat er in cel 0 staat. Doe precies wat daar staat.
- **Opdracht 2, hint 1.** Welke cel moet je ophalen? Kijk naar de teller.
- **Opdracht 2, hint 2.** Stap 2: de teller staat op 1. In cel 1 staat TEL 7, en cel 7 bevat 6.
- **Opdracht 3, hint 1.** Kijk bij TEL 8 wat er in cel 8 staat, niet naar het getal 8.
- **Opdracht 3, hint 2.** Bij d: kijk in je tabel hoe A groeit, stap voor stap.
- **Opdracht 4, hint 1.** Wat staat er in A op het moment dat BEWAAR 10 wordt uitgevoerd?
- **Opdracht 4, hint 2.** Bij b: begin met LAAD 8. Daarna komt de opdracht die iets van A aftrekt.
- **Opdracht 5, hint 1.** Schrijf A en cel 8 op na elke ronde.
- **Opdracht 5, hint 2.** Na de eerste ronde staat er 2 in cel 8. Waar gaat SPRING 0 dan heen?
- **Opdracht 6, hint 1.** Vergelijk het programma in de lijst met geheugenblad 1.
- **Opdracht 7, hint 1.** Denk aan de vier onderdelen op de dia met de bus.
- **Opdracht 7, hint 2.** Bij d: hoe komt een nieuw programma nu in het geheugen? Over welke weg gaat dat?

## Geheugenbladen (alleen voor het geheugen)

**Geheugenblad 1**

| cel | inhoud |
| --- | --- |
| 0 | LAAD 8 |
| 1 | TEL 9 |
| 2 | AFTREK 10 |
| 3 | BEWAAR 11 |
| 4 | STOP |
| 5, 6, 7 | leeg |
| 8 | 7 |
| 9 | 5 |
| 10 | 3 |
| 11 | 0 |

**Geheugenblad 2**

| cel | inhoud |
| --- | --- |
| 0 | LAAD 8 |
| 1 | TEL 9 |
| 2 | AFTREK 10 |
| 3 | BEWAAR 11 |
| 4 | STOP |
| 5, 6, 7 | leeg |
| 8 | 9 |
| 9 | 4 |
| 10 | 6 |
| 11 | 0 |

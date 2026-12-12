# Werkblad E1.3: Ophalen en uitvoeren

Naam: ............................................  Klas: ..............

Je kent de fysieke laag, adres en inhoud, werkgeheugen en opslag. Een cel is een vakje van het geheugen en het celnummer is het adres. Vandaag speel je zelf de processor van een kleine machine met één rekenvakje, A. A begint op 0.

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

**De zes opdrachten van de machine** (n is een celnummer):

| opdracht | wat gebeurt er |
| --- | --- |
| LAAD n | A wordt de inhoud van cel n |
| TEL n | A wordt A plus de inhoud van cel n |
| AFTREK n | A wordt A min de inhoud van cel n |
| BEWAAR n | cel n krijgt de inhoud van A |
| SPRING n | de teller wordt n |
| STOP | de machine houdt op |

## Opdracht 1: speel de processor (met je buurman of buurvrouw)

Een van jullie is de processor en schrijft alleen op kladpapier. De ander is het geheugen en houdt de bijlage zo vast dat de processor hem niet ziet. Het programma staat vanaf cel 0. De processor mag alleen twee dingen aan het geheugen vragen: "wat staat in cel n?" en "zet dit getal in cel n". De processor voert het programma uit tot STOP.

**Ronde 1** (geheugenblad 1). Wat komt er in cel 11? ..........

**Ronde 2** (wissel van rol, geheugenblad 2). Wat komt er in cel 11? ..........

**a.** (uitleggen) Wat schreef je op je kladpapier om bij te houden? Noem twee dingen.

.................................................................................................

**b.** (uitleggen) Hoe vaak vroeg je aan het geheugen "wat staat in cel n?" in ronde 1? Hoeveel keer daarvan was het om een opdracht te krijgen?

.................................................................................................

## Opdracht 2: een programma met een sprong (traceren, samen)

Het geheugen bevat: cel 0 LAAD 7, cel 1 TEL 7, cel 2 SPRING 4, cel 3 LAAD 8, cel 4 BEWAAR 9, cel 5 STOP, cel 7 bevat 6, cel 8 bevat 50, cel 9 bevat 0. De teller begint op 0.

| stap | opdracht (uit welke cel) | teller na ophalen | teller na uitvoeren | A | wat verandert er in het geheugen? |
| --- | --- | --- | --- | --- | --- |
| 1 | LAAD 7 (cel 0) | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

**a.** Wat staat er aan het eind in cel 9? ..........

**b.** Welke opdracht wordt nooit uitgevoerd? ..........

## Opdracht 3: tel drie keer op (traceren, havo)

Het geheugen bevat: cel 0 LAAD 8, cel 1 TEL 8, cel 2 TEL 8, cel 3 BEWAAR 9, cel 4 STOP, cel 8 bevat 5, cel 9 bevat 0.

| stap | opdracht | teller na ophalen | A |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |
| 3 | | | |
| 4 | | | |
| 5 | | | |

**a.** Wat staat er aan het eind in cel 9? ..........

**b.** Hoeveel opdrachten haalt de machine op, STOP meegerekend? ..........

**c.** (uitleggen) Welk getal moet er in cel 8 staan om in cel 9 het getal 21 te krijgen?

## Opdracht 4: schrijf zelf een programma (havo en vwo)

Cel 8 bevat 12 en cel 9 bevat 5.

**a.** (schrijven) Schrijf een programma in cel 0 tot en met 3 dat cel 8 min cel 9 uitrekent en het antwoord in cel 10 bewaart. Het programma eindigt met STOP.

cel 0: ..............  cel 1: ..............  cel 2: ..............  cel 3: ..............

**b.** (uitleggen) Kim schreef dit programma voor "tel cel 8 en cel 9 op en bewaar het in cel 10": cel 0 BEWAAR 10, cel 1 LAAD 8, cel 2 TEL 9, cel 3 STOP. Wat staat er in cel 10 aan het eind? Wat moet Kim veranderen?

.................................................................................................

## Opdracht 5: een lus en een risico (vwo)

**a.** (traceren en uitleggen) Het geheugen bevat: cel 0 LAAD 8, cel 1 TEL 8, cel 2 BEWAAR 8, cel 3 SPRING 0, cel 4 STOP, cel 8 bevat 1. Wat staat er in cel 8 nadat de machine de opdrachten van cel 0 tot en met 3 drie keer heeft uitgevoerd? Komt de machine ooit bij STOP? Welk soort opdracht ontbreekt om de machine toch te laten stoppen? Welk begrip uit Python komt daar overeen?

.................................................................................................

.................................................................................................

**b.** (uitleggen) De opdrachten en de getallen staan in hetzelfde geheugen. Stel dat een programma per ongeluk een getal in cel 3 schrijft, terwijl daar een opdracht stond. De teller komt later bij cel 3. Wat gebeurt er? Waarom is het een risico dat opdrachten en gegevens samen in het geheugen staan?

.................................................................................................

.................................................................................................

## Opdracht 6: de machine in Python (huiswerk, beide routes)

Een opdracht is een lijst met een naam en een adres, een getal is een gewoon getal. Een lijst mag andere lijsten bevatten: `geheugen[0]` is hier zelf de lijst `["LAAD", 8]`, dus `geheugen[0][1]` is 8. Je hoeft dit niet zelf te schrijven, alleen te lezen. Voer dit uit met Thonny of een andere tool die je op school gebruikt.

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

**a.** (traceren) Voorspel eerst wat er wordt afgedrukt: ..............................................

**b.** (uitleggen) Voer het uit. Klopt het met het programma uit opdracht 1, ronde 1?

**c.** (traceren) Verander cel 8 in 10. Wat wordt er afgedrukt? Reken eerst na.

**d.** (uitleggen) Wat gebeurt er als je de regel `teller = teller + 1` weglaat? Reken eerst na wat de machine doet. Probeer het daarna uit (stop met de rode knop in Thonny).

## Opdracht 7: de onderdelen van de computer (extra, huiswerk)

De computer van de les heeft een processor, een werkgeheugen, invoer en uitvoer, verbonden door een bus.

**a.** (onthouden) Welke twee delen heeft de processor? Wat doet elk deel?

.................................................................................................

**b.** (uitleggen) Waar staan het programma en de getallen waarmee het rekent? Waarom is het handig dat ze in hetzelfde geheugen staan?

.................................................................................................

**c.** (uitleggen) Er is maar één bus voor opdrachten én getallen. Waarom kan de processor daardoor soms moeten wachten?

.................................................................................................

## Bijlage: geheugenbladen (voor het geheugen, niet laten zien)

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

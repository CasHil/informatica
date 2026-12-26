# Werkblad O1.5: Mentale modellen: wat verwacht de gebruiker?

Naam: ............................................  Klas: ..............

**Dit leer je.** Je zoekt uit waarom iemand een apparaat verkeerd begrijpt en wat het scherm kan doen.

> **Drie modellen.** Een **mentaal model** is het plaatje in je hoofd van hoe iets werkt. Het **ontwerpmodel** is hoe het echt werkt. **De interface** is wat je ziet en kunt doen. Een fout ontstaat vaak waar het mentale model en het ontwerpmodel botsen.

## Opdracht 1: de drie dozen invullen

Bij elk voorbeeld staat hoe het echt werkt. Vul de drie regels eronder in.

**a.** Op het systeem Schilfer sleep je bestanden naar de prullenbak. Daar staan ze nog, en je kunt ze terughalen. Dan kies je Leegmaken. Het icoon van de prullenbak wordt leeg en er komt geen melding.

- Ontwerpmodel: Leegmaken wist de bestanden voorgoed; je kunt ze niet terughalen.
- Mentaal model (wat denkt de gebruiker?): ......................................................................
- Waar botst het? ......................................................................
- Wat moet de interface anders laten zien? ......................................................................

**b.** In de app ParkeerPlus tik je op Start en zie je een groen vinkje met "Parkeren gestart". Je rijdt weg. De app stopt niet vanzelf: je betaalt tot je zelf op Stop tikt.

- Ontwerpmodel: je betaalt tot je op Stop tikt, ook als je al weg bent.
- Mentaal model (wat denkt de gebruiker?): ......................................................................
- Waar botst het? ......................................................................
- Wat moet de interface anders laten zien? ......................................................................

**c.** (verdieping) In de app Fotobrij veeg je een foto weg uit het overzicht. De foto verdwijnt uit het overzicht. De app heeft een kopie op een server (een computer op internet) gezet, en die kopie blijft staan.

- Ontwerpmodel: wegvegen haalt de foto alleen uit het overzicht van de app.
- Mentaal model (wat denkt de gebruiker?): ......................................................................
- Waar botst het? ......................................................................
- Wat moet de interface anders laten zien? ......................................................................

## Opdracht 2: een eigen voorbeeld

Kies iets uit je eigen leven (een app, een apparaat of een knop) waarover je ooit iets verkeerds dacht. Vul de regels in.

- Wat het is: ......................................................................
- Mijn mentale model (wat ik dacht): ......................................................................
- Het ontwerpmodel (hoe het echt werkt): ......................................................................
- Wat het scherm of apparaat had moeten laten zien: ......................................................................

## Opdracht 3: waarom lijkt het kraanmodel logisch? (verdieping)

Volgens het kraanmodel warmt de kamer sneller op als je de thermostaat hoger zet. Bij een gewone thermostaat klopt dat niet: de ketel staat aan of uit.

**a.** Noem twee apparaten waarbij "meer is sneller of sterker" wel klopt.

...............................................................................................

**b.** Waarom lijkt het kraanmodel voor de thermostaat dan logisch? Schrijf het op in één zin.

...............................................................................................

**c.** Noem twee dingen die een ontwerper op of bij een thermostaat kan zetten, zodat niemand het kraanmodel krijgt.

...............................................................................................

## Opdracht 4: de thermostaat in Python (verdieping)

Dit programma rekent per kwartier uit hoe lang het duurt voordat de kamer 19 graden is. Het doet dat voor allebei de modellen, bij de instellingen 20, 25 en 30.

```python
# Hoe lang duurt het voor de kamer 19 graden of warmer is?
# We rekenen per kwartier. De ketel zet bij vol vermogen 1 graad per kwartier erbij.
START = 12      # temperatuur van de kamer in graden
DOEL = 19       # zo warm moet de kamer zijn


def kwartieren_aan_uit(instelling):
    """Aan-uit-model: de ketel loopt op vol vermogen tot de kamer de instelling haalt."""
    kamer = START
    kwartieren = 0
    while kamer < DOEL:
        kamer = kamer + 1
        kwartieren = kwartieren + 1
    return kwartieren


def kwartieren_kraan(instelling):
    """Kraanmodel: hoe meer je de instelling boven de kamer zet, hoe meer warmte."""
    kamer = START
    kwartieren = 0
    while kamer < DOEL:
        erbij = (instelling - kamer) / 10
        if erbij > 1:
            erbij = 1
        kamer = kamer + erbij
        kwartieren = kwartieren + 1
    return kwartieren


for instelling in (20, 25, 30):
    print(instelling, kwartieren_aan_uit(instelling), kwartieren_kraan(instelling))
```

**a.** Voorspel eerst voor instelling 20 en 30 of beide functies hetzelfde aantal kwartieren geven. Draai daarna het programma en vul de tabel in.

| instelling | aan-uit-model | kraanmodel |
| --- | --- | --- |
| 20 | | |
| 25 | | |
| 30 | | |

**b.** In `kwartieren_aan_uit` wordt `instelling` nergens gebruikt. Wat zegt dat over het aan-uit-model?

...............................................................................................

**c.** In de les zag je een grafiek waarin de kamer bij instelling 20 en bij instelling 30 even snel warm wordt. Bij welk model past die grafiek? Leg het uit met je tabel.

...............................................................................................

**d.** In `kwartieren_kraan` staat `/ 10`. Je verandert dat in `/ 5`. Voorspel wat er gebeurt met de kolom van het kraanmodel.

...............................................................................................

**e.** Verander `/ 10` in `/ 5` en draai het programma. Klopt je voorspelling?

...............................................................................................

## Opdracht 5: vraag het iemand thuis

Vraag een huisgenoot of vriend: "De kamer is koud. Je wilt hem zo snel mogelijk warm. Zet je de thermostaat op de temperatuur die je wilt, of hoger?" Vraag daarna: "Waarom?"

**a.** Wat zei die persoon? Welk mentaal model past daarbij?

...............................................................................................

**b.** Klopt dat model voor de thermostaat bij jou thuis? Weet je het niet, hoe kun je het uitzoeken?

...............................................................................................

## Opdracht 6: fout en toch handig? (extra)

**a.** Kan een mentaal model fout zijn en toch bijna altijd werken? Bedenk een voorbeeld dat niet in de les zat.

...............................................................................................

**b.** Wanneer gaat het bij jouw voorbeeld toch mis?

...............................................................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Stel je de gebruiker voor vlak na de laatste tik. Wat denkt hij dat er nu gebeurd is?
- **Opdracht 1, hint 2.** Vergelijk jouw zin met het ontwerpmodel hierboven. Wat moet de gebruiker dus op het scherm zien?
- **Opdracht 2, hint 1.** Denk aan een knop of app waarbij je dacht: hè, waarom doet hij dat niet?
- **Opdracht 3, hint 1.** Denk aan dingen in huis of in een auto die je meer of minder kunt zetten.
- **Opdracht 3, hint 2.** Bij c: wat zou je willen zien op het moment dat je aan de knop draait?
- **Opdracht 4, hint 1.** Zoek in elke functie de regel die de kamer warmer maakt.
- **Opdracht 4, hint 2.** Bij d: reken voor instelling 20 de eerste stap van `erbij` uit, eerst met 10 en dan met 5.
- **Opdracht 5, hint 1.** Schrijf de reden van die persoon letterlijk op. Waar lijkt die vergelijking op?
- **Opdracht 6, hint 1.** Denk aan iets wat je elke dag gebruikt zonder te weten hoe het van binnen werkt.

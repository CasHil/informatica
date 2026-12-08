# Werkblad O1.5: Mentale modellen

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Een **mentaal model** is het plaatje in je hoofd van hoe iets werkt. Het **ontwerpmodel** is hoe het echt werkt. **De interface** is wat je ziet en kunt doen. Een fout ontstaat vaak waar het mentale model en het ontwerpmodel van elkaar verschillen.

## Opdracht 1: de drie dozen invullen

Bij elk voorbeeld staat hoe het echt werkt. Vul in: wat denkt de gebruiker (mentaal model), waar botst het, en wat zou je op het scherm veranderen zodat het model klopt.

**a. Prullenbak (basis)**
Op het verzonnen systeem Schilfer sleep je bestanden naar de prullenbak. Ze staan daar nog en je kunt ze terughalen. Dan kies je Leegmaken. Het prullenbak-icoon wordt een leeg icoon en er komt geen melding.
- Ontwerpmodel: Leegmaken wist de bestanden definitief; ze zijn niet terug te halen.
- Mentaal model van de gebruiker: ......................................................................
- Waar botst het? ......................................................................
- Verbetering van wat de interface laat zien: ......................................................................

**b. Parkeer-app (basis)**
In de verzonnen app ParkeerPlus tik je op Start en ziet een groen vinkje met "Parkeren gestart". Je rijdt weg. De app stopt niet vanzelf: je betaalt tot je zelf op Stop tikt.
- Ontwerpmodel: je betaalt tot je op Stop tikt, ook als je al weg bent.
- Mentaal model van de gebruiker: ......................................................................
- Waar botst het? ......................................................................
- Verbetering van wat de interface laat zien: ......................................................................

**c. Foto weghalen (verdieping)**
In de verzonnen app Fotobrij veeg je een foto weg uit het overzicht. De foto verdwijnt uit het overzicht. De app maakt een kopie op een server; die kopie blijft staan.
- Ontwerpmodel: wegvegen haalt de foto alleen uit het overzicht van de app.
- Mentaal model van de gebruiker: ......................................................................
- Waar botst het? ......................................................................
- Verbetering van wat de interface laat zien: ......................................................................

## Opdracht 2: een eigen voorbeeld

Noem iets uit je eigen leven (een app, een apparaat, een knop) waarvan jij ooit iets verkeerd dacht. Vul de drie dozen in.

- Wat het is: ......................................................................
- Mijn mentale model (wat ik dacht): ......................................................................
- Het ontwerpmodel (hoe het echt werkt): ......................................................................
- Wat het scherm of apparaat had kunnen laten zien: ......................................................................

## Opdracht 3: waarom lijkt het model logisch? (verdieping)

**a.** Noem twee apparaten waarbij "meer is sneller of sterker" wel klopt.

**b.** Waarom lijkt het kraanmodel van de thermostaat dan logisch? Schrijf het in één zin.

**c.** Noem twee dingen die een ontwerper op of aan een thermostaat kan zetten zodat niemand het kraanmodel krijgt.

## Opdracht 4: de thermostaat in Python (verdieping, huiswerk)

Je gebruikt het bestand `thermostaat.py`. Het rekent per kwartier hoe lang het duurt voor de kamer 19 graden is (start 12 graden). Er zijn twee functies: `kwartieren_aan_uit` en `kwartieren_kraan`. De laatste regels laten de drie instellingen 20, 25 en 30 zien.

**a.** (traceren) Draai het programma. Schrijf de drie regels uitvoer op. Eerste getal: de instelling. Tweede getal: aantal kwartieren in het aan-uit-model. Derde getal: aantal kwartieren in het kraanmodel.

| instelling | aan-uit-model | kraanmodel |
| --- | --- | --- |
| 20 | | |
| 25 | | |
| 30 | | |

**b.** (uitleggen) In `kwartieren_aan_uit` wordt de parameter `instelling` nergens gebruikt. Wat zegt dat over het aan-uit-model?

**c.** (uitleggen) Welk model hoort bij de grafiek van slide 6 van de les (de lijnen bij 20 en 30 zijn gelijk)? Leg uit met je tabel.

**d.** (traceren) In `kwartieren_kraan` staat `/ 10`. Verander dat in `/ 5`. Voorspel eerst wat er met de rij van het kraanmodel gebeurt, en draai dan. Wat klopt er van je voorspelling?

## Opdracht 5: vraag het aan iemand (sneller klaar, huiswerk basis)

Vraag een huisgenoot of vriend: "De kamer is koud. Je wilt hem zo snel mogelijk warm. Zet je de thermostaat op de temperatuur die je wilt, of hoger?" Vraag door: "Waarom?"

**a.** Wat zei de persoon, en welk mentaal model past erbij?

**b.** Klopt dat model voor de thermostaat bij jou thuis? Als je het niet weet: hoe zou je het kunnen uitzoeken?

## Zelfcheck

- Ik kan uitleggen wat een mentaal model is en een voorbeeld geven.
- Ik kan in een voorbeeld aanwijzen waar het mentale model en het ontwerpmodel botsen.
- Ik kan één verandering op het scherm noemen die het model van de gebruiker bijstuurt.

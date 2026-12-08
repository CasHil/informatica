# Antwoorden E1.1: Een computer in lagen

## Opdracht 1

(T1) Drie rijen is het doel, twee rijen (onderdelen en programma's) of vier rijen zijn ook goed als de leerling het kan uitleggen. Een goede stapel:

| rij | kaartjes |
| --- | --- |
| bovenaan | WhatsApp, Minecraft, Camera-app, Thonny |
| midden | Windows, Android, iOS, Stuurprogramma printer |
| onderaan | Processor, Scherm, Accu, Werkgeheugen |

Waarom: WhatsApp heeft Windows (of Android of iOS) nodig, andersom niet. Windows is zelf een programma en heeft een processor en geheugen nodig om te draaien. De onderdelen hebben geen programma nodig om te bestaan. Het stuurprogramma van de printer ligt bij het besturingssysteem: het regelt hoe een onderdeel bediend wordt.

Als een leerling Windows en de apps in één rij legt: dat is het veelgemaakte begin. Het verschil is dat Windows de onderdelen aanstuurt en andere programma's laat draaien, en dat WhatsApp iets voor de gebruiker doet.

## Opdracht 2

(T1) | nr | onderdeel | laag |
| --- | --- | --- |
| 1 | Toetsenpaneel | F |
| 2 | Het menu "Kies je bedrag" | T |
| 3 | Stuurprogramma van de kaartlezer | L |
| 4 | Kaartlezer | F |
| 5 | Besturingssysteem van de automaat | L |
| 6 | Scherm | F |

Veelgemaakte fout: nummer 3 als F, omdat "kaartlezer" erin staat. Het stuurprogramma is software.

## Opdracht 3

**a.** (T1) d, b, c, a, f, e.

**b.** (T1)

| stap in volgorde | laag |
| --- | --- |
| 1 (d, je tikt) | T |
| 2 (b, de app vraagt) | T |
| 3 (c, het besturingssysteem vraagt de sensor) | L |
| 4 (a, de sensor legt licht vast) | F |
| 5 (f, het besturingssysteem geeft de foto door) | L |
| 6 (e, de app laat de foto zien) | T |

Stap 1 en 2 allebei T: je tikt op de app, en de app vraagt iets aan de laag eronder. Een leerling die stap 2 als L zet, ziet "vraagt het besturingssysteem" als iets wat het besturingssysteem doet. Wijs op wie de vraag stelt.

**c.** (T2) De logische laag, via het stuurprogramma van de camera. De camera-app kent niet elke camera. Het besturingssysteem en het stuurprogramma zorgen dat de app altijd op dezelfde manier om een foto kan vragen.

## Opdracht 4

| situatie | laag |
| --- | --- |
| a. Spotify installeren | toepassing |
| b. Nieuwe Android-versie | logisch |
| c. Extra geheugenkaart | fysiek |
| d. Nieuw scherm | fysiek |
| e. Nieuwe versie van Word | toepassing |
| f. Nieuw stuurprogramma voor je muis | logisch |

**g.** (T2) Voorbeeld bij a: de logische en fysieke laag veranderen niet. Handig, want je hoeft je telefoon niet te vervangen om een app te installeren.

Opmerking bij d: een scherm van een ander type kan een nieuw stuurprogramma vragen; dan verandert ook de logische laag. Bij een gelijk scherm niet. Dit is een prima extra punt van een sterke leerling, het hoort niet bij de verwachte basisantwoorden.

Opmerking bij c: een geheugenkaart is opslag, de fysieke laag verandert. Het besturingssysteem ziet er daarna een extra plek bij, maar dat is een gevolg, geen verandering van de laag zelf.

## Opdracht 5 (vwo)

**a.** (I) De logische laag verbergt de verschillen. Android heeft voor elke camera, elk scherm en elke processor een stuurprogramma. WhatsApp vraagt aan het besturingssysteem "maak een foto" of "laat dit zien", en hoeft niet te weten welke camera dat doet. De toepassingslaag praat alleen met de logische laag.

**b.** (I) De logische laag verschilt: Android en iOS vragen om een andere manier van vragen. De makers moeten de toepassingslaag voor elk besturingssysteem apart schrijven, of een hulpmiddel gebruiken dat dit voor hen doet. (Hoe de vertaling werkt, is stof van een latere les.)

**c.** (I) Voorbeeld: elke extra laag kost tijd, omdat een vraag langs meer stappen gaat. Ook: een fout in een laag werkt door in alles erboven, en een fout is moeilijker te vinden als je niet weet in welke laag hij zit. Beide antwoorden goed; één is genoeg.

## Opdracht 6

**a.** (T2) Voorbeeld voor een slimme speaker:

| laag | drie voorbeelden |
| --- | --- |
| toepassingslaag | de muziekapp, de spraakassistent, de timer |
| logische laag | het besturingssysteem, het stuurprogramma van de microfoon, het wifi-stuurprogramma |
| fysieke laag | microfoon, luidspreker, processor, wifi-chip |

**b.** (T2) Voorbeeld: "Ik zeg: speel muziek. De microfoon legt het geluid vast (fysiek). Het stuurprogramma geeft het geluid door aan het besturingssysteem (logisch). De spraakassistent begrijpt het commando (toepassing). Het besturingssysteem vraagt de luidspreker om muziek te spelen (logisch, daarna fysiek)." Let op dat de leerling de lagen in de goede volgorde noemt en dat de vraag omlaag gaat.

## Exit-ticket

1. (R) Doel 1. Bijvoorbeeld: processor (fysiek), Android (logisch), WhatsApp (toepassing). Veelgemaakte fout: Windows of een stuurprogramma in de toepassingslaag, of de camera-app in de fysieke laag.
2. (T1) Doel 2. De logische laag (het besturingssysteem). Veelgemaakte fout: "geen" of "de fysieke laag". Dan ziet de leerling de reis van slide 9 nog niet.
3. (T1) Doel 3. De fysieke laag. Veelgemaakte fout: "alle drie", omdat de leerling denkt dat alles meeverandert.
4. Vrij.

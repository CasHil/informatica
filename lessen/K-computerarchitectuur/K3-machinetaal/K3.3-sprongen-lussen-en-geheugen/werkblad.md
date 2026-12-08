# Werkblad K3.3: Sprongen, lussen en het geheugen

Naam: ............................................  Klas: ..............

Je werkt met dezelfde machine als in K3.1 en K3.2: twintig cellen (0 tot en met 19), een rekenvakje A (begint op 0) en een teller (begint op 0). Elke instructie is een getal: de opcode en daarachter de operand van twee cijfers. Gebruik de instructiekaart van K3.1 (achterkant). Vandaag komt er één instructie bij:

| getal | instructie | wat gebeurt er |
| --- | --- | --- |
| 10nn | SPRING0 n | als A nul is: de teller wordt n. Anders gaat de machine gewoon naar de volgende cel. A verandert niet |

Dus 1008 is `SPRING0 8` (opcode 10, operand 08).

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Het productprogramma (4 keer 2 in opdracht 1, andere getallen in opdracht 3 en 4):

| cel | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **getal** | 113 | 700 | 314 | 413 | 112 | 215 | 412 | 500 | 0 | 0 | 0 | 0 | 0 | 2 | 1 | 4 |
| **woorden** | LAAD 13 | TEL #0 | AFTREK 14 | BEWAAR 13 | LAAD 12 | TEL 15 | BEWAAR 12 | SPRING 0 | STOP | | | | | | | |
| **naam** | | | | | | | | | | | | | uitkomst | aantal | een | getal |

In opdracht 1 doet cel 1 nog niets: `TEL #0` telt 0 bij A op, dus A blijft zoals hij was. Cel 16 tot en met 19 zijn leeg (0).

## Opdracht 1: de lus uitvoeren (samen met je buurman of buurvrouw)

**a.** (traceren) Voer het programma uit van cel 0 tot en met cel 7, en dan weer van voren. Schrijf na elke ronde op wat er in cel 13 (aantal) en cel 12 (uitkomst) staat. Doe vier rondes.

| na ronde | aantal (cel 13) | uitkomst (cel 12) |
| --- | --- | --- |
| 0 (begin) | 2 | 0 |
| 1 | | |
| 2 | | |
| 3 | | |
| 4 | | |

**b.** (uitleggen) Na welke ronde had de machine moeten stoppen? Hoe zag je dat?

.................................................................................................

**c.** (uitleggen) Wat moet cel 1 doen? Schrijf het in gewone woorden.

.................................................................................................

## Opdracht 2: tel 3 + 2 + 1 op (samen)

Cel 12 is de som (begint op 0), cel 13 is n (begint op 3), cel 14 is een (1). De lus heeft weer vier delen: test, werk, aftellen en terug. (schrijven) Vul de lege cellen in: eerst de instructie in woorden, dan het getal.

| cel | woorden | getal | deel |
| --- | --- | --- | --- |
| 0 | LAAD 13 | 113 | test |
| 1 | | | test |
| 2 | | | werk |
| 3 | | | werk |
| 4 | | | aftellen |
| 5 | | | aftellen |
| 6 | | | aftellen |
| 7 | | | terug |
| 8 | STOP | 0 | |

**a.** (traceren) Wat staat er na afloop in cel 12? ........

**b.** (uitleggen) Waarom staat er in cel 2 geen LAAD? Denk aan wat SPRING0 met A doet.

.................................................................................................

## Opdracht 3: 7 keer 3 (basis)

Gebruik het productprogramma, maar nu met cel 1 gevuld: `SPRING0 8` (1008). Cel 13 (aantal) is 3, cel 15 (getal) is 7.

**a.** (traceren) Vul de tabel in.

| na ronde | aantal | uitkomst |
| --- | --- | --- |
| 0 (begin) | 3 | 0 |
| 1 | | |
| 2 | | |
| 3 | | |

**b.** (traceren) Hoeveel instructies voert de machine in totaal uit, tot en met STOP? Een ronde is 8 instructies. De laatste keer door het programma gaat sneller.

.................................................................................................

**c.** (traceren) Wat gebeurt er als cel 13 (aantal) aan het begin 0 is? Wat is de uitkomst, en hoeveel instructies voert de machine uit?

.................................................................................................

## Opdracht 4: twee fouten opsporen (basis en verdieping)

Beide programma's zijn het productprogramma met cel 1 gevuld (`SPRING0 8`), aantal 2 en getal 4, met één fout.

**a.** (uitleggen) In cel 3 staat 411 in plaats van 413. Welke instructie is dat? Wat gebeurt er met het aantal? Wat is de uitkomst na vier rondes? Stopt de machine?

.................................................................................................

**b.** (uitleggen) In cel 6 staat 407 in plaats van 412. Welke instructie is dat? Wat staat er na de eerste ronde in cel 7? Wat gebeurt er als de teller daar aankomt?

.................................................................................................

## Opdracht 5: delen door herhaald aftrekken (verdieping, voor basis huiswerk)

(schrijven) Idee: 12 gedeeld door 4. Trek 4 af tot er nul over is en tel hoe vaak dat ging. De cellen: 12 is de uitkomst (0), 13 is wat er nog over is (12), 14 is de deler (4), 15 is een (1).

| cel | woorden | getal |
| --- | --- | --- |
| 0 | LAAD 13 | 113 |
| 1 | SPRING0 8 | 1008 |
| 2 | | |
| 3 | | |
| 4 | | |
| 5 | | |
| 6 | | |
| 7 | SPRING 0 | 500 |
| 8 | STOP | 0 |

**a.** (uitleggen) Vul de cellen 2 tot en met 6 in. Leg het naast het productprogramma. Wat valt je op?

.................................................................................................

**b.** (traceren) Wat staat er in cel 12 na afloop? Hoeveel instructies voert de machine uit?

.................................................................................................

**c.** (traceren) Nu is cel 13 niet 12 maar 13. Schrijf op wat er in cel 13 komt te staan na ronde 1, 2, 3, 4 en 5. Stopt de machine?

.................................................................................................

**d.** (schrijven) SPRING0 springt alleen bij nul. Welke andere sprong zou het programma bij 13 gedeeld door 4 redden? Beschrijf hem in een zin en geef hem een getal dat nog vrij is.

.................................................................................................

## Opdracht 6: de machine in Python (huiswerk, ongeveer 15 minuten)

Je docent geeft je het bestand `machine.py` (de machine van K3.2, met `SPRING0` erbij). Onderaan staan het productprogramma `PRODUCT` en de beginwaarden `GEGEVENS`. Start het met `python3 machine.py` (of in Thonny met Uitvoeren). Je ziet per instructie wat A en de geheugencellen worden. In een eigen bestand schrijf je `from machine import draai, PRODUCT` en dan `draai(PRODUCT, {12: 0, 13: 2, 14: 1, 15: 4}, spoor=True)`.

**a.** (traceren) Voorspel eerst: wat is de uitkomst als je het aantal (cel 13) op 6 zet en het getal (cel 15) op 7, en hoeveel instructies voert de machine uit? Pas dan de beginwaarden aan en controleer. De machine telt het aantal stappen in `machine.stappen`.

.................................................................................................

**b.** (schrijven) Schrijf zelf het programma van opdracht 5 als tekst, in een nieuwe variabele `DEEL`, en voer het uit met `{12: 0, 13: 12, 14: 4, 15: 1}`. Controleer je antwoord op 5b.

.................................................................................................

**c.** (uitleggen) Zet cel 13 op 13 en voer opnieuw uit (met `spoor=False`, anders krijg je een lange lijst). Welke melding geeft de machine? Wat zegt dat over je programma?

.................................................................................................

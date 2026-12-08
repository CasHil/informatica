# Werkblad K3.1: De instructieset

Naam: ............................................  Klas: ..............

Je kent de kleine machine uit E1.3: een accumulator A, een teller en cellen, met de instructies `LAAD`, `TEL`, `AFTREK`, `BEWAAR`, `SPRING` en `STOP` (en uit E1.5 `LAAD #` en `TOON`). Vandaag heeft de machine twintig cellen (0 tot en met 19).

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## Opdracht 1: wat ziet de processor? (met je buurman of buurvrouw)

In het geheugen staan geen woorden, alleen getallen. Hier is het programma van het spel uit E1.3 (7 + 5 − 3, het antwoord in cel 11 en op het scherm). Links in woorden, rechts zoals de processor het ziet. De cellen 8, 9 en 10 bevatten 7, 5 en 3.

| cel | in woorden | als getal |
| --- | --- | --- |
| 0 | `LAAD 8` | 108 |
| 1 | `TEL 9` | 209 |
| 2 | `AFTREK 10` | 310 |
| 3 | `BEWAAR 11` | 411 |
| 4 | `TOON 11` | 911 |
| 5 | `STOP` | 0 |

**a.** (uitleggen) Kijk naar de getallen. Welk deel van een getal zegt volgens jou welke instructie het is? Welk deel zegt in welke cel?

.................................................................................................

**b.** (schrijven) Wat is het getal bij `TEL 14`? En bij `LAAD 5`? Gok met wat je ziet.

`TEL 14`: ..........   `LAAD 5`: ..........

**c.** (traceren) In het geheugen staat: cel 0 is 108, cel 1 is 209, cel 2 is 411, cel 3 is 0, cel 8 bevat 7 en cel 9 bevat 5. Voer het uit zoals de processor. Wat staat er in cel 11 als de machine stopt?

.................................................................................................

**d.** (uitleggen; als je klaar bent) Een nieuw getal: 605. Welke instructie zou dat kunnen zijn? Waar baseer je dat op?

.................................................................................................

## Opdracht 2: omzetten (met de instructiekaart op de achterkant)

Een instructie heeft twee delen: de **opcode** (het eerste cijfer: welke instructie) en de **operand** (de rest, altijd twee cijfers: een celnummer, of bij `#` een getal).

| woorden | getal |
| --- | --- |
| a. (schrijven) `LAAD #12` | |
| b. (traceren) | 905 |
| c. (schrijven) `AFTREK 3` | |
| d. (traceren) | 412 |
| e. (schrijven) `TEL #6` | |
| f. (traceren) | 707 |

## Opdracht 3: een programma van getallen uitvoeren

Het geheugen bevat: cel 0 is 110, cel 1 is 211, cel 2 is 707, cel 3 is 412, cel 4 is 912, cel 5 is 0, cel 10 bevat 9 en cel 11 bevat 4. De teller begint op 0 en A op 0.

| stap | cel van de instructie | getal | in woorden | A daarna | wat verandert er in het geheugen? |
| --- | --- | --- | --- | --- | --- |
| 1 | 0 | 110 | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |
| 6 | | | | | |

**a.** (traceren) Wat komt er op het scherm? ..........

**b.** (traceren) Wat komt er op het scherm als cel 11 de waarde 6 bevat in plaats van 4? Reken eerst na, zonder de tabel opnieuw te maken. ..........

## Opdracht 4: bouw 5 × x (er is geen `MAAL`)

Cel 12 bevat een getal x. Schrijf een programma dat 5 × x uitrekent, het antwoord in cel 13 bewaart, het toont en stopt. Het programma begint in cel 0.

**a.** (schrijven) In woorden:

| cel | instructie |
| --- | --- |
| 0 | |
| 1 | |
| 2 | |
| 3 | |
| 4 | |
| 5 | |
| 6 | |
| 7 | |

Nu in getallen: ......................................................................

Controle: als cel 12 bevat 3, wat komt er dan op het scherm? ..........

**b.** (uitleggen; huiswerk) Hoeveel instructies heeft hetzelfde programma voor 10 × x, STOP meegeteld? ..........

## Opdracht 5: een instructie erbij (vwo)

Een andere chip heeft een extra instructie `MAAL n`: A wordt A × de inhoud van cel n. Hij krijgt opcode 10. Dan is het getal van `MAAL 12` 1012: opcode 10, operand 12. (Deze chip heeft getallen tot 9999 in een cel.)

**a.** (schrijven) Schrijf 5 × x met `MAAL` (x in cel 12, de 5 in cel 14, antwoord in cel 13, tonen en stoppen). Hoeveel instructies zijn het nu?

.................................................................................................

**b.** (uitleggen) Hoeveel instructies bespaar je ten opzichte van opdracht 4a? Hoeveel bespaar je bij 10 × x?

.................................................................................................

**c.** (uitleggen) Noem een reden waarom een chipontwerper `MAAL` toch niet altijd wil toevoegen. Denk aan wat de chip daarvoor moet kunnen.

.................................................................................................

## Opdracht 6: korter (als je klaar bent)

(schrijven) Bij opdracht 4b heb je een lang programma voor 10 × x. Het kan korter door tussenresultaten te bewaren: 2x, 4x en 8x. Schrijf een programma van hoogstens 10 instructies voor 10 × x (x in cel 12, antwoord in cel 13, tonen en stoppen). Gebruik cel 14 en 15 als tussenopslag.

.................................................................................................

## De instructiekaart (achterkant)

| getal | instructie | wat gebeurt er |
| --- | --- | --- |
| 0 | `STOP` | de machine houdt op |
| 1nn | `LAAD n` | A wordt de inhoud van cel n |
| 2nn | `TEL n` | A wordt A plus de inhoud van cel n |
| 3nn | `AFTREK n` | A wordt A min de inhoud van cel n |
| 4nn | `BEWAAR n` | cel n krijgt de inhoud van A |
| 5nn | `SPRING n` | de teller wordt n |
| 6ww | `LAAD #w` | A wordt het getal w |
| 7ww | `TEL #w` | A wordt A plus het getal w |
| 8ww | `AFTREK #w` | A wordt A min het getal w |
| 9nn | `TOON n` | de inhoud van cel n komt op het scherm |

nn is een celnummer en ww een getal, beide met twee cijfers (03, 12). Een cel die niets bevat, bevat 0: dat is `STOP`.

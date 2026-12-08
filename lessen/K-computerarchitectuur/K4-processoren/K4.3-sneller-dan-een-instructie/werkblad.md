# Werkblad K4.3: Sneller dan één instructie tegelijk

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## Opdracht 1: de wasserette (samen met je buurman of buurvrouw)

Vier ladingen was (lading 1 tot en met 4). Elke lading moet eerst **wassen** (W), dan **drogen** (D), dan **opvouwen** (O). Elke stap duurt een uur. Er is één wasmachine, één droger en één persoon die opvouwt. Elk apparaat doet één lading tegelijk.

**a.** Plan het zo dat alles zo snel mogelijk klaar is. Schrijf in elk uur de letter van de stap in het vak. Laat vakken leeg als er niets gebeurt.

| | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| lading 1 | | | | | | | | | | | | |
| lading 2 | | | | | | | | | | | | |
| lading 3 | | | | | | | | | | | | |
| lading 4 | | | | | | | | | | | | |

**b.** Hoeveel uur duurt jouw planning? ........ Hoeveel uur duurt het als je elke lading helemaal afmaakt voor je aan de volgende begint? ........

**c.** Wat doet de wasmachine in uur 5 in jouw planning?

.................................................................................................

**d.** Je hebt 10 ladingen. Hoeveel uur duurt het met jouw planning? ........

## Opdracht 2: klokslagen in een lus (samen)

De processor haalt een instructie op, decodeert hem en voert hem uit (elke stap een klokslag), en laat de stappen van opeenvolgende instructies overlappen, zoals in de wasserette. Een genomen sprong kost 2 klokslagen extra. Dan geldt:

**klokslagen = instructies + 2 + 2 × genomen sprongen**

**a.** (traceren) Het programma voor 4 keer 2 uit K3.3 voert 19 instructies uit. Welke sprongen worden genomen? Schrijf ze op.

.................................................................................................

Aantal genomen sprongen: ........  Aantal klokslagen: ........  Zonder pijplijn (3 stappen per instructie): ........

**b.** Het programma voor 7 keer 3 (aantal 3, getal 7) voert 27 instructies uit. Hoeveel sprongen worden genomen? ........ Hoeveel klokslagen? ........

## Opdracht 3: het tijdschema van een sprong (basis en verdieping)

Het fragment staat in cel 0 tot en met 6:

| cel | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **instructie** | LAAD 13 | SPRING 4 | AFTREK 14 | BEWAAR 13 | TEL 15 | BEWAAR 12 | STOP |
| **getal** | 113 | 504 | 314 | 413 | 215 | 412 | 0 |

De machine voert uit: cel 0, cel 1 (de sprong, naar cel 4), cel 4, cel 5, cel 6. Teken het tijdschema. Schrijf in elk vak O (ophalen), D (decoderen) of U (uitvoeren). Zet een kruis (X) in elk vak van een opdracht die de machine nog ophaalt of decodeert maar daarna weggooit.

| | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cel 0 LAAD 13 | | | | | | | | | |
| cel 1 SPRING 4 | | | | | | | | | |
| cel 2 AFTREK 14 | | | | | | | | | |
| cel 3 BEWAAR 13 | | | | | | | | | |
| cel 4 TEL 15 | | | | | | | | | |
| cel 5 BEWAAR 12 | | | | | | | | | |
| cel 6 STOP | | | | | | | | | |

**a.** Hoeveel klokslagen duurt het fragment? ........ Controleer met de formule.

**b.** Hoeveel klokslagen zou het duren zonder pijplijn? ........ En met een pijplijn maar zonder de sprong (dezelfde 5 instructies achter elkaar)? ........

## Opdracht 4: wat kan tegelijk? (basis en verdieping)

Vijf rekentaken: P = 8 min 3, Q = 2 × 6, R = 7 + 1, S = P + Q, T = S + R. Elke taak kost één tijdvak. Een taak mag pas beginnen als de taken waar hij op wacht klaar zijn.

**a.** Welke taken wachten op welke? ..........................................................

**b.** Hoeveel tijdvakken kost het met één kern? ........

**c.** Hoeveel tijdvakken met twee kernen? Schrijf per tijdvak op welke taken je doet. ..........................................................

**d.** Hoeveel tijdvakken met 100 kernen? Leg uit waarom het niet minder kan dan dit.

.................................................................................................

## Opdracht 5: gokken (verdieping, voor basis extra)

Een processor kan gokken wat een sprong gaat doen. Stel: de machine gokt bij elke SPRING dat hij wordt genomen, en bij elke SPRING0 dat hij niet wordt genomen. Klopt de gok, dan kost de sprong niets. Klopt de gok niet, dan kost hij 2 klokslagen.

**a.** (traceren) In het programma voor 4 keer 2 (19 instructies): welke sprong gokt de machine fout? Hoeveel keer?

.................................................................................................

**b.** Hoeveel klokslagen kost dit programma nu? ........ (Voorheen 27.)

**c.** Zelfde vraag voor 7 keer 3 (27 instructies). Klokslagen: ........ (Voorheen 37.)

**d.** Een lus draait 100 keer. Hoeveel keer gokt de machine fout? Waarom is deze gok slim voor lussen?

.................................................................................................

## Opdracht 6: klokslagen uitrekenen in Python (huiswerk, ongeveer 15 minuten)

Een lijst `spoor` bevat de celnummers die de machine achter elkaar uitvoert. Voor 4 keer 2 uit K3.3 is dat `[0, 1, 2, 3, 4, 5, 6, 7, 0, 1, 2, 3, 4, 5, 6, 7, 0, 1, 8]`. Een sprong is genomen als de volgende cel niet de cel erna is (dus niet `spoor[i] + 1`).

```python
def klokslagen(spoor):
    sprongen = 0
    for i in range(len(spoor) - 1):
        if spoor[i + 1] != ....:
            sprongen = ....
    return len(spoor) + 2 + 2 * ....
```

**a.** (traceren en schrijven) Maak de functie af. Voorspel eerst wat `klokslagen([0, 1, 4, 5, 6])` geeft en controleer het dan met Python.

**b.** (traceren) Het spoor voor 7 keer 3 is `list(range(8)) * 3 + [0, 1, 8]`. Wat geeft `klokslagen` ervoor? Controleer met je antwoord op opdracht 2b.

**c.** (traceren) Hoeveel klokslagen kost een lus die 10 keer rondgaat (`list(range(8)) * 10 + [0, 1, 8]`)? En zonder pijplijn (3 stappen per instructie)? Hoeveel keer sneller is de pijplijn?

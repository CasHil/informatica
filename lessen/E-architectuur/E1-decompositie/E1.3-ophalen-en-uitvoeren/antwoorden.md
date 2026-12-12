# Antwoorden E1.3: Ophalen en uitvoeren

## Opdracht 1

(T1) Ronde 1 (geheugenblad 1): LAAD 8 geeft A = 7; TEL 9 geeft 7 + 5 = 12; AFTREK 10 geeft 12 - 3 = 9; BEWAAR 11 zet 9 in cel 11. Antwoord: **9**.

Ronde 2 (geheugenblad 2): A = 9; 9 + 4 = 13; 13 - 6 = 7; cel 11 wordt 7. Antwoord: **7**.

**a.** (T1) Het getal waarmee je rekende (A), en het nummer van de cel waar je volgende opdracht staat (de teller). Sommige leerlingen schrijven ook de opdracht zelf op (het opdrachtenregister, dat we niet apart noemen) of de tussenstand van het geheugen. Dat is goed.

**b.** (T2) Acht keer "wat staat in cel n": vijf keer om een opdracht te krijgen (cel 0 tot en met 4, STOP meegerekend) en drie keer voor een getal (cel 8, 9 en 10). Daarnaast één schrijfvraag: "zet 9 in cel 11". Het punt: meer dan de helft van het verkeer met het geheugen is het ophalen van opdrachten.

## Opdracht 2

(T1) | stap | opdracht (uit welke cel) | teller na ophalen | teller na uitvoeren | A | wat verandert er in het geheugen? |
| --- | --- | --- | --- | --- | --- |
| 1 | LAAD 7 (cel 0) | 1 | 1 | 6 | |
| 2 | TEL 7 (cel 1) | 2 | 2 | 12 | |
| 3 | SPRING 4 (cel 2) | 3 | 4 | 12 | |
| 4 | BEWAAR 9 (cel 4) | 5 | 5 | 12 | cel 9 wordt 12 |
| 5 | STOP (cel 5) | 6 | 6 | 12 | |

**a.** (T1) 12.

**b.** (T2) LAAD 8 in cel 3. De sprong zet de teller op 4, dus cel 3 wordt nooit opgehaald. Cel 8 (50) wordt daarom ook nooit gelezen.

Veelgemaakte fouten: bij stap 3 teller 3 invullen onder "na uitvoeren" (de sprong vergeten); bij stap 4 de teller 4 invullen onder "na ophalen" (het +1 vergeten); LAAD 8 wel uitvoeren, dan staat er 50 in cel 9.

## Opdracht 3

(T1) | stap | opdracht | teller na ophalen | A |
| --- | --- | --- | --- |
| 1 | LAAD 8 | 1 | 5 |
| 2 | TEL 8 | 2 | 10 |
| 3 | TEL 8 | 3 | 15 |
| 4 | BEWAAR 9 | 4 | 15 |
| 5 | STOP | 5 | 15 |

**a.** (T1) 15.

**b.** (T1) 5 opdrachten (cel 0 tot en met 4). De teller staat dan op 5.

**c.** (T2) 7, want 3 keer 7 is 21.

## Opdracht 4

**a.** (T2) cel 0: LAAD 8, cel 1: AFTREK 9, cel 2: BEWAAR 10, cel 3: STOP. Cel 10 wordt 7 (12 min 5).

**b.** (I) BEWAAR 10 staat vooraan: dan is A nog leeg (0) en wordt dat in cel 10 gezet. Daarna rekent de machine 12 + 5 = 17 uit maar die uitkomst gaat nergens heen. Cel 10 krijgt dus 0 (of blijft leeg). Kim moet BEWAAR 10 na TEL 9 zetten, vlak voor STOP: LAAD 8, TEL 9, BEWAAR 10, STOP. Dan komt er 17 in cel 10.

## Opdracht 5 (vwo)

**a.** (I) Ronde 1: A = 1, daarna 2, cel 8 wordt 2. Ronde 2: A = 2, daarna 4, cel 8 wordt 4. Ronde 3: A = 4, daarna 8, cel 8 wordt 8. Na drie keer staat in cel 8 het getal **8**. De machine komt nooit bij STOP: SPRING 0 gaat altijd terug naar het begin, en cel 8 wordt steeds verdubbeld (16, 32, ...). Er ontbreekt een opdracht die alleen springt als iets waar is, bijvoorbeeld "spring alleen als A nul is". Dat komt overeen met `if` en `while` in Python: een keuze of een herhaling bepaalt of de teller springt of gewoon doorloopt (D1.5, D1.7).

**b.** (I) De teller komt bij cel 3 en haalt een getal op alsof het een opdracht is. In onze machine is dat niet gedefinieerd: de machine begrijpt het niet en stopt, of doet iets raars. Een echte processor leest de bits als opdracht en voert uit wat ze toevallig betekenen. Risico: wie een getal in het geheugen kan schrijven op een plek waar later een opdracht wordt opgehaald, bepaalt wat de processor doet. Dat is hoe sommige aanvallen werken; over beveiliging gaat een latere les. Een goed antwoord noemt dat opdrachten en gegevens in hetzelfde geheugen staan en dat de processor het verschil alleen kent via de teller.

## Opdracht 6

**a en b.** (T1 en T2) `A: 9 teller: 5` en daaronder `9`. Dit klopt met ronde 1: dezelfde opdrachten en dezelfde getallen (7, 5, 3). De teller staat op 5 omdat STOP in cel 4 stond en de teller na het ophalen één verder ging.

**c.** (T1) 10 + 5 - 3 = 12. Dus `A: 12 teller: 5` en daaronder `12`.

**d.** (I) Zonder `teller = teller + 1` blijft de teller op 0 staan. De machine haalt steeds cel 0 op (LAAD 8) en komt nooit bij STOP. Het programma stopt niet en drukt niets af (stop het met de rode knop). Dit is hetzelfde als een leerling die in het spel vergeet de teller één verder te zetten.

Python 3.11 of nieuwer is voor dit programma niet nodig; elke Python 3 werkt.

## Opdracht 7

**a.** (R) De besturing (haalt de opdracht op en bepaalt wat er gebeurt) en de rekeneenheid (rekent, bijvoorbeeld tellen en aftrekken).

**b.** (R) Allebei in het werkgeheugen, in dezelfde rij cellen. Handig: een ander programma laden is alleen andere inhoud in het geheugen zetten, de machine zelf blijft hetzelfde. Dit is de Von Neumann-architectuur.

**c.** (I) Opdrachten en gegevens reizen over dezelfde weg. De processor kan niet tegelijk een opdracht ophalen en een getal lezen, dus hij wacht soms op het geheugen. Dat knelpunt heet de Von Neumann-bottleneck.

## Exit-ticket

1. (R) Doel 1. Ophalen, decoderen, uitvoeren. De teller wijst naar de cel met de volgende opdracht en gaat bij het ophalen één verder. Veelgemaakte fouten: de stappen in een andere volgorde, of "de teller telt de uitkomst".
2. (T1) Doel 2. LAAD 5: A wordt 4; TEL 5: A wordt 8; BEWAAR 6: cel 6 wordt 8. Antwoord: 8. Veelgemaakte fouten: 4 (de TEL vergeten), 9 (4 + 5, het adres als getal).
3. (T1) Doel 3. De teller wordt 7: de volgende opdracht wordt opgehaald uit cel 7, niet uit de volgende cel. Veelgemaakte fout: "de machine gaat naar de volgende cel" (de sprong vergeten).
4. Vrij.

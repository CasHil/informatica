# Antwoorden N2.2: Geheimschrift met twee sleutels

Alle getallen zijn nagerekend met Python 3 (`n * (n - 1) // 2`, het halveren en doorlopen op de kluislijst, de dictionary van opdracht 6).

## Opdracht 1: Kies een sleutel voor twee situaties

**a.** (T1) Gedeelde sleutel. Reden: het zijn twee mensen (één sleutel), ze zien elkaar elke dag (afspreken kan, bijvoorbeeld in de pauze) en foto's zijn veel gegevens (een gedeelde sleutel is snel). Grens: de sleutel moet geheim blijven, niet op een briefje op de map.

**b.** (T1) 660 × 659 : 2 = **217 470** gedeelde sleutels. Sleutelparen: **660**.

Fouten: wie 660 × 660 doet (435 600), vergeet dat je niet met jezelf praat en dat elk tweetal twee keer telt. Wie 1320 noemt, telt twee sleutels per paar.

**c.** (T2) Keuze: sleutelparen (bij grote bestanden hybride). Reden: 217 470 sleutels afspreken kan niemand, en niet iedereen kent elkaar. Grens: je moet zeker weten dat een open slot echt van die persoon is (volgende les).

## Opdracht 2: Tel de sleutels

**a.** (T1)

| mensen | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| gedeelde sleutels | 1 | 3 | 6 | 10 | 15 | 21 | 28 |
| sleutelparen | 2 | 3 | 4 | 5 | 6 | 7 | 8 |

**b.** (T2) Er komen 7 sleutels bij (28 − 21). De achtste persoon heeft een sleutel nodig met elk van de 7 mensen die er al zijn.

**c.** (T1) 12 mensen: 12 × 11 : 2 = **66**. 25 mensen: 25 × 24 : 2 = **300**. 60 mensen: 60 × 59 : 2 = **1770**.

**d.** (vwo, T2) 30 mensen: 30 × 29 : 2 = 435. 300 mensen: 300 × 299 : 2 = 44 850. Dat is 44 850 : 435 = ongeveer 103 keer zoveel. Controle: 300 × 299 = 89 700, gedeeld door 2 is 44 850.

**e.** (vwo, I) elke persoon moet met alle anderen een sleutel hebben. Tien keer zoveel mensen is tien keer zoveel gesprekspartners per persoon. Dus 10 × 10 = ongeveer 100 keer zoveel sleutels (het aantal groeit met het kwadraat van n). Bij sleutelparen heeft elke persoon één paar, dus 10 keer zoveel mensen is 10 keer zoveel paren.

## Opdracht 3: Zoek in de kluislijst

**a.** (T1) Ronde 1: het kluisnummer van Mees is **318**; bij nummer 258 hoort **Yara**. Ronde 2: bij nummer 393 hoort **Wout**; het kluisnummer van Pien is **304**.

**b.** (T1) "Naam naar nummer" gaat snel: je halveert en bent na ongeveer 5 stappen klaar (Mees en Pien kosten 5 stappen, zie hieronder). "Nummer naar naam" gaat langzaam: je moet de lijst doorlopen. Yara staat op plek 39, Wout op plek 38 (van boven af gelezen, van A tot Z). Leerlingen zijn minder precies dan dit; "ongeveer 5 tegen ongeveer 30 of meer" is goed. De wedstrijd klopt als bijna iedereen "naam naar nummer" het eerst klaar had.

**c.** (T1) Hoogstens **6** stappen halveren (40 → 20 → 10 → 5 → 2 → 1 is 6 vergelijkingen, B1.3: ⌊log₂ 40⌋ + 1 = 6). Hoogstens **40** stappen doorlopen.

**d.** (T2) Een miljoen namen: halveren hoogstens **20** stappen (2^20 = 1 048 576, dat is meer dan een miljoen; B1.3: ⌊log₂ 1 000 000⌋ + 1 = 20). Doorlopen: hoogstens **1 000 000** stappen. Met de tweede lijst op nummer: weer hoogstens **20** stappen.

**e.** (R) makkelijk; heel veel werk (moeilijk); valdeur.

Controle met Python: halveren op de lijst geeft voor Mees 5 stappen, Pien 5, Sam 5, Zoë 6; doorlopen geeft Yara 39, Wout 38 en Sam 33.

## Opdracht 4: Kies en verantwoord

| situatie | keuze | reden | grens |
| --- | --- | --- | --- |
| i. (4a, T1) Twee neven | gedeelde sleutel | twee mensen, één sleutel; ze zien elkaar, dus afspreken kan | de sleutel moet geheim blijven; wie de sleutel krijgt, leest alles |
| ii. (4b, T2) Webwinkel die je niet kent | sleutelpaar, in de praktijk hybride | je kunt niets afspreken met een vreemde; het adres is kort, dus traag is geen probleem | is het open slot echt van de winkel? (N2.3) |
| iii. (4a, T2) Ziekenhuis, 2000 mensen | sleutelparen | 2000 × 1999 : 2 = 1 999 000 gedeelde sleutels tegen 2000 sleutelparen; niet iedereen kent elkaar | het open slot van elke medewerker moet echt van hem zijn; een verloren private sleutel is een probleem |
| iv. (4b, T2) Film van 2 GB | hybride | onbekende server (afspreken kan niet) en veel gegevens (een sleutelpaar is traag) | geldt alleen voor de verbinding: een slechte site blijft slecht |

Elke keuze met een reden die een aantal, afspreken of hoeveelheid noemt, en een grens, is goed. "Het is veiliger" is geen reden.

## Opdracht 5: Tel de sleutels in Python

**a.** (T1) `10`. (5 × 4 : 2.)

**b.** (T1) `5 * 4` is 20, en `// 2` deelt dat door twee zonder rest: 10. Veelgemaakt: 20 (het delen vergeten).

**c.** (T1) `print(aantal_sleutels(12))` geeft `66` en `print(aantal_sleutels(660))` geeft `217470`. Dat klopt met opdracht 2c en 1b.

**d.** (T1)

```python
for n in range(2, 11):
    print(n, "mensen:", aantal_sleutels(n), "sleutels")
```

Uitvoer: `2 mensen: 1 sleutels`, `3 mensen: 3 sleutels`, `4 mensen: 6`, `5 mensen: 10`, `6 mensen: 15`, `7 mensen: 21`, `8 mensen: 28`, `9 mensen: 36`, `10 mensen: 45`. Elke vorm van de regel is goed.

**e.** (T2)

```python
n = 2
while aantal_sleutels(n) <= 1000:
    n = n + 1
print(n)
```

Uitvoer: `46` (46 mensen: 1035 sleutels; 45 mensen: 990).

**f.** (vwo, T2) Met `<= 1000000`: `1415` (1415 mensen: 1 000 405 sleutels; 1414: 998 991). Het aantal mensen is dus klein: een school is al een miljoen sleutels.

Veelgemaakte fouten: `/` in plaats van `//` (dan komt er een kommagetal, `10.0`); de lus begint bij 0 of 1 (dan klopt `n - 1` niet meer als aantal gesprekspartners); `>` in plaats van `<=` in de voorwaarde van de `while` (dan draait de lus niet).

## Opdracht 6: Bouw de valdeur in Python (extra)

**a.** (T1) `169` en `('Wout', 5)`.

**b.** (T2) Naam naar nummer (`kluizen["Sam"]`) is één opzoeking en dus makkelijk. Nummer naar naam loopt de namen langs tot het nummer klopt: voor 393 zijn dat 5 stappen (Bas, Mees, Pien, Sam, Wout). Met een lijst van een miljoen kost dat tot een miljoen stappen.

**c.** (T2)

```python
omgekeerd = {}
for naam in kluizen:
    omgekeerd[kluizen[naam]] = naam

print(omgekeerd[393])
```

Uitvoer: `Wout`. De dictionary `omgekeerd` is de valdeur: de lijst op nummer.

**d.** (T1) Eén opzoeking, dus 1 stap.

**e.** (I) Hier is de lijst klein: één keer alles doorlopen kost 6 stappen. Bij een echt slot zou het "boek" zo groot zijn dat het niet te maken is: het heeft veel meer regels dan er atomen in het heelal zijn. Daarom gebruikt een echt slot een som met een geheim in plaats van een boek (N2.6). Hier is het eerlijke antwoord op "waarom lukt dat niet" dus: te veel regels om één keer door te lopen.

## Het exit-ticket en de controlemomenten

**Controle 1 (slide 2).** B (het open slot geeft hij aan iedereen, de sleutel houdt hij). **Controle 2 (slide 8).** C (4950). **Controle 3 (slide 11).** A (heen makkelijk, terug heel moeilijk, behalve met een geheim). **Controle 4 (slide 13).** D (eerst een sleutelpaar, dan een gedeelde sleutel). **Controle 5 (slide 16).** Sleutelparen (hybride mag), met 660 tegenover 217 470, of "niet iedereen kent elkaar".

**Exit-ticket.** Goede antwoorden:

1. (T1) 190 gedeelde sleutels (20 × 19 : 2), 20 sleutelparen. Veelgemaakte fouten: 380 (20 × 19 zonder te delen door twee) en 400 (20 × 20).
2. (R) Het slot is een bewerking die heen makkelijk is en terug heel moeilijk, behalve met het geheim (de valdeur). Iedereen mag het slot gebruiken en zien, maar zonder het geheim komt niemand terug. Een leerling mag het met de lijst uitleggen: de lijst op naam is het slot, de lijst op nummer het geheim. Veelgemaakte fout: "Omdat het slot zo ingewikkeld is dat niemand het snapt."
3. (T2) Hybride: eerst een sleutelpaar om een sleutel af te spreken (je kent de winkel niet), daarna een gedeelde sleutel voor het grote bestand (snel). Wie "sleutelpaar" zegt zonder rekening te houden met de grootte, krijgt de vraag "hoe lang duurt dat voor 2 GB?". Veelgemaakte fouten: "alleen een sleutelpaar" (let niet op de hoeveelheid) en "alleen een gedeelde sleutel" (met een vreemde kun je niets afspreken).
4. Geen label. Eigen vraag. Als veel leerlingen hier "hoe weet ik dat het slot echt van de winkel is" opschrijven, dan is dat de opening van N2.3.

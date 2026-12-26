# Antwoorden B3.2: Een automaat tekenen en lezen

Alle rijen en tellingen zijn nagerekend met een kort Python-script waarin de tabellen een dictionary zijn.

## Slide 2

Het hek begint dicht: duw, munt, munt, duw geeft dicht, open, open, dicht. Antwoord: dicht (A).

## Opdracht 1

**a.** (T1) De tekening heeft drie cirkels (uit, zacht, fel), een beginpijl naar uit en deze pijlen:

- uit naar zacht met kort;
- uit naar uit (lus) met lang;
- zacht naar fel met kort;
- zacht naar uit met lang;
- fel naar uit met kort en lang (één pijl met "kort, lang", of twee pijlen).

![De lamp](figuren/lamp.svg)

**b.** (T1) 3 keer 2 is 6 overgangen.

**c.** (T1) 1 + 1 + 1 + 1 + 2 = 6 labels: dat klopt. Wie bij fel twee aparte pijlen tekent, komt ook op 6.

**d.** (T1) Kort, kort, lang, kort: zacht, fel, uit, zacht. Antwoord: **zacht**.

Veelgemaakte fouten: de beginpijl vergeten; bij een lus de pijl niet in dezelfde cirkel laten terugkeren; bij fel maar één van de twee symbolen tekenen (dan is de tekening niet compleet).

## Opdracht 2

**a.** (T2)

| Toestand | raak | genees |
| --- | --- | --- |
| gezond | gewond | gezond |
| gewond | dood | gezond |
| dood | dood | dood |

**b.** (T1) Raak, genees, raak, raak: gewond, gezond, gewond, dood. Antwoord: **dood**.

**c.** (T1) Raak, genees, genees, raak: gewond, gezond, gezond, gewond. Antwoord: **gewond**.

**d.** (T2) Raak, raak (twee invoeren): gewond, dood.

## Opdracht 3

**a.** (T2) Gezond: raak en genees. Gewond: raak en genees. Dood: alleen raak.

**b.** (T2) Een pijl voor **genees** bij dood (een lus bij dood met genees).

**c.** (T2) Tekening B: gezond heeft twee pijlen voor raak (een naar gewond en een naar dood) en één voor genees. De tekening is niet eenduidig: bij raak in gezond weet je niet naar welke toestand je gaat. De pijl van gezond naar dood met raak moet weg.

**d.** (T1) 3 keer 2 is 6 overgangen. In A zie je er 5 (gezond 2, gewond 2, dood 1). In B zie je er 7 (gezond 3, gewond 2, dood 2).

## Opdracht 4 (vwo)

**a.** (T1) 4 toestanden keer 2 symbolen: 8 overgangen.

**b.** (T2)

| Toestand | 10 | 20 |
| --- | --- | --- |
| 0 | 10 | 20 |
| 10 | 20 | klaar |
| 20 | klaar | klaar |
| klaar | klaar | klaar |

**c.** (I)

![De koffieautomaat](figuren/koffie.svg)

Andere indelingen zijn goed zolang de overgangen kloppen: de tekening heeft een beginpijl bij 0, per cirkel twee symbolen op de pijlen, en klaar heeft een lus met "10, 20".

**d.** (T2) 20, 10, 10: 20, klaar, klaar. Antwoord: **klaar**.

**e.** (I) Twee munten: 10 en 10 geeft 20 (niet klaar). 10 en 20 geeft 10, klaar. 20 en 10 geeft 20, klaar. 20 en 20 geeft 20, klaar. Antwoord: **10 20, 20 10 en 20 20**; alleen 10 10 niet.

Veelgemaakte fout: 20 en 20 als "te veel" zien. Hier blijft de automaat gewoon klaar; wisselgeld zit niet in het model.

**f.** (I) Een toestand "klaar, 10 terug". Alleen de pijl uit 20 met munt 20 gaat nu daarheen. De nieuwe toestand heeft een lus met 10, 20.

## Opdracht 5

**a.** (T1) 5 keer 3 is 15 overgangen.

**b.** (T1) Twee: een voor a en een voor c.

**c.** (I) Voorbeeld: dan weet je altijd wat het apparaat doet, ook bij een invoer die je niet bedoeld had. Het komt nooit in een situatie waarin het niet weet wat het moet doen of tussen twee dingen moet kiezen.

## Opdracht 6

**a.** (T2) Eigen antwoord. Controleer dat elke toestand per symbool precies één uitkomst heeft.

**b.** (I) Eigen antwoord. Controleer de beginpijl en per cirkel per symbool precies één overgang.

**c.** (I) Als tabel en tekening kloppen, eindigen beide lezers in dezelfde toestand.

**d.** (I) Nee. Met twee soorten invoer zijn er 2 keer 2 keer 2 keer 2 is 16 rijen van vier, en er zijn maar drie toestanden. Verschillende rijen eindigen dus in dezelfde toestand. De machine onthoudt alleen zijn toestand, niet hoe hij daar kwam.

## Exit-ticket

1. (T2) Doel 1. Twee cirkels, uit (met beginpijl) en aan. Pijl uit naar aan met knop, pijl aan naar uit met knop, lus bij uit met tik, lus bij aan met tik.

![Exit-ticket 1](figuren/exit.svg)

   Veelgemaakte fouten: de beginpijl vergeten; geen lussen tekenen omdat "een tik niets doet"; knop en tik op één pijl zetten.
2. (T1) Doel 3. 4 keer 3 is **12**. Veelgemaakte fouten: 4 (alleen de toestanden) en 7 (optellen in plaats van vermenigvuldigen).
3. (R) Doel 1. Door de pijl van nergens: die wijst de begintoestand aan. Veelgemaakte fout: "de cirkel links" of "de eerste cirkel".

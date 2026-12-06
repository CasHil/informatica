# Antwoorden B3.2: Eindige automaten tekenen en lezen

Alle rijen en tellingen zijn nagerekend met een kort Python-script dat de tabellen als dictionary gebruikt.

## Slide 2

Hek begint dicht: duw, munt, munt, duw geeft dicht, open, open, dicht. Antwoord: dicht (A).

## Opdracht 1

**a.** De tekening heeft drie cirkels (uit, zacht, fel), een beginpijl naar uit en deze pijlen:

- uit naar zacht met kort;
- uit naar uit (lus) met lang;
- zacht naar fel met kort;
- zacht naar uit met lang;
- fel naar uit met kort en lang (één pijl met "kort, lang", of twee pijlen).

![De lamp](figuren/lamp.svg)

**b.** 3 keer 2 is 6 overgangen. In de tekening: 1 + 1 + 1 + 1 + 2 = 6 labels. Wie twee aparte pijlen bij fel tekent, telt ook 6.

**c.** Kort, kort, lang, kort: zacht, fel, uit, zacht. Antwoord: **zacht**.

Veelgemaakte fouten: de beginpijl vergeten; bij een lus de pijl niet terug laten keren in dezelfde cirkel; bij fel maar één van de twee symbolen tekenen (dan is de tekening niet compleet).

## Opdracht 2

**a.**

| Toestand | raak | genees |
| --- | --- | --- |
| gezond | gewond | gezond |
| gewond | dood | gezond |
| dood | dood | dood |

**b.** Raak, genees, raak, raak: gewond, gezond, gewond, dood. Antwoord: **dood**.

**c.** Raak, genees, genees, raak: gewond, gezond, gezond, gewond. Antwoord: **gewond**.

**d.** Raak, raak (twee invoeren): gewond, dood.

## Opdracht 3

**a.** Tekening A: gezond heeft raak en genees; gewond heeft raak en genees; dood heeft alleen raak. Er ontbreekt een pijl voor **genees** bij dood (een lus bij dood met genees).

**b.** Tekening B: gezond heeft twee pijlen voor raak (een naar gewond en een naar dood) en één voor genees. Het diagram is niet eenduidig: bij raak in gezond weet je niet naar welke toestand. De pijl van gezond naar dood met raak moet weg.

**c.** 3 keer 2 is 6 overgangen. In A zie je er 5 (gezond 2, gewond 2, dood 1). In B zie je er 7 (gezond 3, gewond 2, dood 2).

## Opdracht 4 (vwo)

**a.** 4 toestanden keer 2 symbolen: 8 overgangen.

**b.**

| Toestand | 10 | 20 |
| --- | --- | --- |
| 0 | 10 | 20 |
| 10 | 20 | klaar |
| 20 | klaar | klaar |
| klaar | klaar | klaar |

**c.**

![De koffieautomaat](figuren/koffie.svg)

Andere indelingen zijn goed zolang de overgangen kloppen: de tekening heeft een beginpijl bij 0, per cirkel twee symbolen op de pijlen, en klaar heeft een lus met "10, 20".

**d.** 20, 10, 10: 20, klaar, klaar. Antwoord: **klaar**.

**e.** Twee munten: 10 en 10 geeft 20 (niet klaar). 10 en 20 geeft 10, klaar. 20 en 10 geeft 20, klaar. 20 en 20 geeft 20, klaar. Antwoord: **10 20, 20 10 en 20 20**; alleen 10 10 niet.

Veelgemaakte fout: 20 en 20 als "te veel" zien. Hier blijft de automaat gewoon klaar, wisselgeld is niet gemodelleerd.

## Opdracht 5

**a.** 5 keer 3 is 15 overgangen.

**b.** Twee: een voor a en een voor c.

**c.** Voorbeeld: dan weet je altijd wat het apparaat doet, ook bij een invoer die je niet bedoeld had; er is geen situatie waarin het niet weet wat het moet doen of tussen twee dingen moet kiezen.

## Opdracht 6

Eigen antwoord. Controleer: een beginpijl, per cirkel per symbool precies één overgang, en de gevolgde rij leidt bij beide lezers tot dezelfde toestand.

## Exit-ticket

1. Twee cirkels, uit (met beginpijl) en aan. Pijl uit naar aan met knop, pijl aan naar uit met knop, lus bij uit met tik, lus bij aan met tik.

![Exit-ticket 1](figuren/exit.svg)

2. 4 keer 3 is **12**.
3. Door de pijl van nergens: die wijst de begintoestand aan.

# Antwoorden B3.1: Toestanden: wat een machine onthoudt

Alle rijen zijn nagerekend met een kort Python-script waarin de tabellen een dictionary zijn.

## Slide 2 en de ontdekking

- Slide 2: x is 2, daarna 5, daarna 10. Antwoord 10.
- Ronde 1 (munt, duw, duw, munt, munt, duw, munt, munt, munt): dicht, open, dicht, dicht, open, open, dicht, open, open, open. Antwoord: open.
- Ronde 2 (munt, munt, duw, munt, duw, duw, munt, duw, munt, munt, munt, duw): open, open, dicht, open, dicht, dicht, open, dicht, open, open, open, dicht. Antwoord: dicht.

## Opdracht 1

**a.** (T1) Zie het werkblad: half, half, open.

**b.** (T1) B A A: leeg, half, half. Na de B blijft de kluis leeg, na de eerste A staat hij op half en de tweede A houdt hem op half.

**c.** (T1) B A A B A: leeg, half, half, open, open. Antwoord: **open**. Veelgemaakte fout: half, omdat de leerling denkt dat de laatste A de kluis terugzet. In `open` doet elke invoer niets meer.

**d.** (T2) A B (twee invoeren). Een korter woord bestaat niet: één invoer brengt hem hoogstens naar half.

## Opdracht 2

**a.** (T1) Kort, kort, kort, kort: zacht, fel, uit, zacht. Antwoord: **zacht**.

**b.** (T1) Lang, kort, kort, lang: uit, zacht, fel, uit. Antwoord: **uit**.

**c.** (I) De uitkomst hangt af van de toestand waarin je zit, niet alleen van de invoer. Kort in uit geeft zacht, kort in zacht geeft fel, kort in fel geeft uit.

**d.** (I) Nee. Fel kun je bereiken met twee keer kort, maar ook met vijf keer kort of na een lange druk en twee keer kort. De lamp onthoudt alleen zijn stand.

## Opdracht 3

**a.** (T2)

| Toestand | op | neer |
| --- | --- | --- |
| boven | boven | midden |
| midden | boven | onder |
| onder | midden | onder |

**b.** (T2) Midden, boven, boven, midden, onder, onder. Antwoord: **onder**.

**c.** (T1) Drie: boven, midden en onder.

## Opdracht 4 (vwo)

**a.** (T2)

| Toestand | A | B |
| --- | --- | --- |
| leeg | A | leeg |
| A | AA | leeg |
| AA | AA | open |
| open | open | open |

**b.** (T2) A B A A B: A, leeg, A, AA, open. Antwoord: **open**.

**c.** (T2) A A A B: A, AA, AA, open. Ja, hij gaat open: de laatste twee A's en de B vormen samen de code.

**d.** (I) In AA zijn de laatste twee invoeren al A. Een derde A verandert niets aan wat er nog nodig is (één B), dus AAA hoort bij dezelfde toestand: volgens de tabel gaat AA bij een A weer naar AA. Dat is het geheugen: de toestand onthoudt alleen "de laatste twee zijn A, A".

Veelgemaakte fout: bij een B in `A` terugkeren naar `A` in plaats van naar `leeg`. Na A B is de laatste invoer een B en die helpt niet bij de code.

**e.** (I) `leeg`, `A`, `AB` en `open`. In `leeg`: A naar `A`, B blijft `leeg`. In `A`: A blijft `A`, B naar `AB`. In `AB`: A naar `open`, B naar `leeg`.

## Opdracht 5

(I) Voorbeeld: "Nee, het hek hoeft alleen te weten of het open of dicht is. Wat er eerder gebeurd is, maakt niet uit voor wat er nu gebeurt." Goed is ook: de toestand is al het geheugen dat het hek nodig heeft. Fout: "het hek onthoudt alle munten" (dat zou veel meer toestanden vragen en dat is niet nodig).

## Opdracht 6

**a.** (T1) Eigen antwoord: minstens drie toestanden en minstens één soort invoer.

**b.** (I) Eigen antwoord. Controleer dat elke toestand voor elke invoer precies één uitkomst in de tabel heeft.

**c.** (T2) Controleer dat de rij van vier invoeren goed is uitgerekend met de eigen tabel.

**d.** (I) Ja. Bijvoorbeeld een teller die elke druk telt, zonder maximum. Elk getal is een andere toestand, dus er komt geen einde aan. Een goed antwoord noemt iets dat onbeperkt veel moet onthouden.

## Exit-ticket

1. (T1) Doel 1. Toestanden: open en dicht. Invoer: drukken op de knop (één soort). Veelgemaakte fout: de knop als toestand noemen, of alleen "de deur" zeggen.
2. (T1) Doel 2. Midden, boven, boven, midden, onder, onder: **onder**. Veelgemaakte fouten: midden (stopt na de vierde invoer) en boven (let alleen op de twee keer op).
3. (I) Doel 3. Nee. De toestand (boven, midden of onder) is genoeg; hoe vaak je op "op" hebt gedrukt, maakt niet uit. Veelgemaakte fout: "ja, anders weet het rolluik niet waar het staat". Dat is juist de stand zelf, niet het aantal drukken.

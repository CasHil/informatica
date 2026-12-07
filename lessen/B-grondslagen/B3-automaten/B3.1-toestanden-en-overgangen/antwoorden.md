# Antwoorden B3.1: Toestanden en overgangen

Alle rijen zijn nagerekend met een kort Python-script waarin de tabellen een dictionary zijn.

## Slide 2 en de ontdekking

- Slide 2: x is 2, daarna 5, daarna 10. Antwoord 10.
- Ronde 1 (munt, duw, duw, munt, munt, duw, munt, munt, munt): dicht, open, dicht, dicht, open, open, dicht, open, open, open. Antwoord: open.
- Ronde 2 (munt, munt, duw, munt, duw, duw, munt, duw, munt, munt, munt, duw): open, open, dicht, open, dicht, dicht, open, dicht, open, open, open, dicht. Antwoord: dicht.

## Opdracht 1

**a.** Zie het werkblad: half, half, open.

**b.** B A A: leeg, half, half. Na de B blijft de kluis leeg, na de eerste A staat hij op half en de tweede A houdt hem op half.

**c.** B A A B A: leeg, half, half, open, open. Antwoord: **open**. Veelgemaakte fout: half, omdat de leerling denkt dat de laatste A de kluis terugzet. In `open` doet elke invoer niets meer.

**d.** A B (twee invoeren). Een korter woord bestaat niet: één invoer brengt hem hoogstens naar half.

## Opdracht 2

**a.** Kort, kort, kort, kort: zacht, fel, uit, zacht. Antwoord: **zacht**.

**b.** Lang, kort, kort, lang: uit, zacht, fel, uit. Antwoord: **uit**.

**c.** De uitkomst hangt af van de toestand waarin je zit, niet alleen van de invoer. Kort in uit geeft zacht, kort in zacht geeft fel, kort in fel geeft uit.

**d.** Nee. Fel kun je bereiken met twee keer kort, maar ook met vijf keer kort of na een lange druk en twee keer kort. De lamp onthoudt alleen zijn stand.

## Opdracht 3

**a.**

| Toestand | op | neer |
| --- | --- | --- |
| boven | boven | midden |
| midden | boven | onder |
| onder | midden | onder |

**b.** Midden, boven, boven, midden, onder, onder. Antwoord: **onder**.

**c.** Drie: boven, midden en onder.

## Opdracht 4 (vwo)

**a.**

| Toestand | A | B |
| --- | --- | --- |
| leeg | A | leeg |
| A | AA | leeg |
| AA | AA | open |
| open | open | open |

**b.** A B A A B: A, leeg, A, AA, open. Antwoord: **open**.

**c.** A A A B: A, AA, AA, open. Ja, hij gaat open: de laatste twee A's en de B vormen samen de code.

**d.** In AA zijn de laatste twee invoeren al A. Een derde A verandert niets aan wat er nog nodig is (één B), dus AAA hoort bij dezelfde toestand: volgens de tabel gaat AA bij een A weer naar AA. Dat is het geheugen: de toestand onthoudt alleen "de laatste twee zijn A, A".

Veelgemaakte fout: bij een B in `A` terugkeren naar `A` in plaats van naar `leeg`. Na A B is de laatste invoer een B en die helpt niet bij de code.

## Opdracht 5

Voorbeeld: "Nee, het hek hoeft alleen te weten of het open of dicht is. Wat er eerder gebeurd is, maakt niet uit voor wat er nu gebeurt." Goed is ook: de toestand is al het geheugen dat het hek nodig heeft. Fout: "het hek onthoudt alle munten" (dat zou veel meer toestanden vragen en dat is niet nodig).

## Opdracht 6

Eigen antwoord. Controleer: elke toestand heeft voor elke invoer precies één uitkomst in de tabel, en de rij van vier invoeren is goed uitgerekend.

## Exit-ticket

1. Toestanden: open en dicht. Invoer: drukken op de knop (één soort).
2. Midden, boven, boven, midden, onder, onder: **onder**.
3. Nee. De toestand (boven, midden of onder) is genoeg; hoe vaak je op "op" hebt gedrukt, maakt niet uit.

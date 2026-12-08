# Antwoorden C4.8: Fouten ontdekken en herstellen

## Opdracht 1

**a.** (T1) `1011001` heeft vier enen, even, dus het pariteitsbit is 0: `10110010`.

**b.** (T1) `0110100` heeft drie enen, oneven, dus het pariteitsbit is 1: `01101001`.

**c.** (T1) `1111110` heeft zes enen, even, dus het pariteitsbit is 0: `11111100`.

**d.** (T1)

| ontvangen | aantal enen | klopt het? |
| --- | --- | --- |
| `11001101` | 5 | nee, oneven |
| `01100110` | 4 | ja |
| `10110111` | 6 | ja |

**e.** (I) In `11001101` is een bit omgevallen (of een oneven aantal). Welk bit weet je niet: het aantal enen zegt alleen dat het fout is, niet waar. Opnieuw laten sturen is de oplossing.

## Opdracht 2

**a.** (T1) Rij 2 heeft 1 een (oneven), de andere rijen zijn even: 4, 2, 2, 2. Kolom 3 heeft 3 enen (oneven): de kolommen zijn 2, 2, 3, 2, 2. De fout zit in rij 2, kolom 3. Daar staat 0, dat moet 1 zijn. Rij 2 wordt `0 1 1 0 0`.

**b.** (T1) Rij 4 heeft 1 een (de rijen zijn 2, 4, 2, 1, 0). Kolom 1 heeft 1 een (de kolommen zijn 1, 2, 2, 2, 2). De fout zit in rij 4, kolom 1. Daar staat 0, dat moet 1 zijn. Rij 4 wordt `1 0 0 0 1`.

**c.** (I) Alle rijen zijn even (4, 2, 2, 2, 2). Kolom 1 en kolom 4 zijn oneven (de kolommen zijn 1, 2, 4, 3, 2). Je ziet dus dat er iets mis is, en dat er in kolom 1 en kolom 4 een fout zit, maar niet in welke rij: er is geen oneven rij die het kruispunt aanwijst. Herstellen kan niet, ontdekken wel. De twee fouten zaten in rij 3, kolom 1 en kolom 4, maar dat zie je niet aan de tellingen.

## Opdracht 3

**a.** (T1)

1. `200319758264`: producten 2, 0, 0, 9, 1, 27, 7, 15, 8, 6, 6, 12, som 93, dus controlegetal 7.
2. `200651730482`: producten 2, 0, 0, 18, 5, 3, 7, 9, 0, 12, 8, 6, som 70, dus controlegetal 0.
3. `200906417352`: producten 2, 0, 0, 27, 0, 18, 4, 3, 7, 9, 5, 6, som 81, dus controlegetal 9.

Veelgemaakte fout bij 2: 10 opschrijven in plaats van 0. Bij 3: 1 opschrijven (81 naar 80 in plaats van naar 90).

**b.** (T1)

1. `2004136829571`: producten 2, 0, 0, 12, 1, 9, 6, 24, 2, 27, 5, 21, som 109, controlegetal 1, er staat 1: klopt.
2. `2004136892571`: producten 2, 0, 0, 12, 1, 9, 6, 24, 9, 6, 5, 21, som 95, controlegetal 5, er staat 1: klopt niet. (Vergelijk met nummer 1: de 2 en de 9 zijn verwisseld.)
3. `2007352801949`: producten 2, 0, 0, 21, 3, 15, 2, 24, 0, 3, 9, 12, som 91, controlegetal 9, er staat 9: klopt.

**c.** (T2) De eerste twaalf cijfers `200319758284` hebben de producten 2, 0, 0, 9, 1, 27, 7, 15, 8, 6, 8, 12, som 95, dus controlegetal 5. Er staat 7. Dat klopt niet, de kassa meldt een fout. Het verschil: het elfde cijfer is 8 in plaats van 6, en met gewicht 1 maakt dat de som 2 groter.

## Opdracht 4

**a.** (I) De som verandert met het verschil d tussen het oude en het nieuwe cijfer, vermenigvuldigd met het gewicht. Bij 6 naar 8 is d = 2: de som verandert met 2 bij gewicht 1 en met 6 bij gewicht 3. Het verschil d ligt tussen 1 en 9 (in absolute waarde), en 3d is een veelvoud van 10 alleen als d een veelvoud van 10 is, omdat 3 en 10 geen gemeenschappelijke deler hebben. Dus de som verandert met een getal dat geen veelvoud van 10 is, en het controlegetal klopt niet meer: elke fout in één cijfer wordt gezien.

**b.** (I) Naast elkaar staan de gewichten 1 en 3. Voor de verwisseling is de bijdrage a·1 + b·3, erna b·1 + a·3. Het verschil is 2(b − a) of 2(a − b). Dat is een veelvoud van 10 als a − b een veelvoud van 5 is, dus a gelijk aan b of het verschil is 5. Voorbeeld: in `200472015836` staan op plaats 10 en 11 de cijfers 8 en 3 (verschil 5). Verwissel je ze: `200472015386`, dan blijft het controlegetal 0. Dit is niet gevangen.

**c.** (T2) De producten zijn 9, 21, 8, 0, 3, 0, 6, 12, 0, 18, 1, 15 en de som is 93. Naar 100 is 7. Het laatste cijfer is dus 7: ISBN 978-0-306-40615-7.

## Opdracht 5

**a.** (T2) n = 4: 9 extra bits van 25 in totaal, 36%. n = 8: 17 van 81, ongeveer 21%. n = 16: 33 van 289, ongeveer 11%.

**b.** (T1) 1 op 9 is ongeveer 11%. Het ontdekt één fout, het herstelt niets.

**c.** (I) Hoe groter het rooster, hoe groter de kans dat er twee fouten in zitten, en twee fouten kun je niet herstellen. Ook raak je een groot stuk kwijt als er toch iets mis is. Bij n = 39 is de overhead pas onder de 5%.

## Opdracht 6

**a.** (T1) `pariteit("1000101")` geeft `"1"` (drie enen). `controlegetal("200472015836")` geeft 0.

**b.** (T2) Een mogelijke oplossing (getest):

```python
def klopt(nummer):
    return controlegetal(nummer[:12]) == int(nummer[12])

print(klopt("2003197582647"))   # True
print(klopt("2009064173521"))   # False
```

## Exit-ticket

1. (T1, doel 1) 1000101 heeft drie enen. Het pariteitsbit is 1: `10001011`. Veelgemaakte fout: 0 (gedacht dat het pariteitsbit bij even pariteit altijd 0 is).
2. (T1, doel 2) De kaart in rij 1, kolom 3. Veelgemaakte fout: rij 3, kolom 1 (rij en kolom verwisseld).
3. (T1, doel 3) Producten 2, 0, 0, 24, 4, 18, 1, 27, 5, 9, 7, 6, som 103, naar 110 is 7. Veelgemaakte fouten: 3 (alleen het laatste cijfer van de som genomen) en 0 (de som voor een tiental aangezien).
4. Open vraag, geen label. Noteer per vraag het percentage goed en fout.

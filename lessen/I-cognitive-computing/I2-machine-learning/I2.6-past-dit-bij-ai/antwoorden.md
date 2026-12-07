# Antwoorden I2.6: Past dit probleem bij AI?

Alle getallen zijn nagerekend (Python 3.13). De 24 besluiten zijn verzonnen.

## Opdracht 1

**a.** Boeken op genre sorteren.

| vraag | antwoord |
| --- | --- |
| 1 Regel op te schrijven? | Nee, een samenvatting heeft geen vaste woorden voor een genre |
| 2 Veel goede voorbeelden? | Ja, de bibliotheek heeft al veel boeken met een genre |
| 3 Wat kost een verkeerde uitkomst? | Weinig: een boek staat op de verkeerde plank |
| Keuze | **B**, een model. Een medewerker kijkt steekproefsgewijs na. |

**b.** Lidmaatschapsgeld berekenen.

| vraag | antwoord |
| --- | --- |
| 1 Regel op te schrijven? | Ja, bijvoorbeeld een tarief per leeftijd en per training |
| 2 Veel goede voorbeelden? | Niet nodig |
| 3 Wat kost een verkeerde uitkomst? | Een lid betaalt te veel of te weinig: vervelend en duidelijk |
| Keuze | **A**, regels. Een regel is exact en uit te leggen. |

**c.** Controle op fraude.

1. Regel: geen duidelijke regel voor wie fraude pleegt. Voorbeelden: er zijn oude controles, maar die kozen mensen of een eerder model. Fout: groot; een onschuldig iemand wordt verdacht, of fraude blijft ongemerkt.
2. **C**: een mens beslist, het model mag hooguit een lijst maken om aandacht te richten. Het model mag niet zelf een uitkering stoppen of iemand beschuldigen.
3. De controles van vroeger waren al niet willekeurig: werd er eerder meer gecontroleerd in een bepaalde groep, dan vindt het model daar ook meer fraude en controleert het die groep weer vaker. Het model neemt het verleden over.

Veelgemaakte fouten: alleen "AI" of "geen AI" zonder de drie vragen; bij 1b kiezen voor een model omdat "AI slim is"; bij 1c de fout alleen zien als "de computer rekent fout".

## Opdracht 2

**a.** Wijk A: 9 van 12. Wijk B: 3 van 12.

**b.** Cijfer 7 of hoger: 7 van 12. Cijfer lager dan 7: 5 van 12.

**c.** Club ja: 9 van 12. Club nee: 3 van 12.

**d.** De wijk (en de club): 9 tegen 3. Het cijfer doet er nauwelijks toe: 7 tegen 5. De kolommen "wijk" en "club" geven vrijwel hetzelfde beeld.

**e.** Wijk A, cijfer 5, club: groep "A, cijfer lager dan 7": 4 van 6 toegelaten. Wijk B, cijfer 9, geen club: groep "B, cijfer 7 of hoger": 2 van 6. De leerling uit wijk A heeft de grootste kans, ook al is het cijfer lager. Dat is niet eerlijk: het cijfer zegt wat de leerling kan, de wijk niet. Het model leert dat uit de besluiten van vroeger.

**f.** De kolom "club" verraadt de wijk: bij 20 van de 24 leerlingen hoort de club bij de wijk (A: bijna altijd ja, B: bijna altijd nee). Zo kan het model dezelfde regel leren zonder de wijk te zien. Zo'n kolom heet een proxy.

## Opdracht 3

Programma-uitvoer:

```text
(9, 12)
(3, 12)
(9, 12)
(3, 12)
```

**a.** `(3, 12)`.

**b.** `kans(besluiten, "club", "ja")` geeft `(9, 12)`, `"nee"` geeft `(3, 12)`: dezelfde uitkomst als bij de wijk. De kolommen verraden elkaar.

**c.**

```python
def percentage(besluiten, kolom, waarde):
    toegelaten, totaal = kans(besluiten, kolom, waarde)
    return round(100 * toegelaten / totaal)
```

`percentage(besluiten, "wijk", "B")` geeft 25 en `percentage(besluiten, "club", "ja")` geeft 75.

**d.** Je telt alleen de leerlingen die aan twee voorwaarden voldoen:

```python
n = [b for b in besluiten if b["wijk"] == "B" and b["cijfer"] > 6]
print(sum(b["toegelaten"] for b in n), len(n))
```

Dit geeft `2 6`. (Een lus met `if` en `and` is ook goed; een lijstexpressie is niet nodig.)

## Opdracht 4

1. **Klopt niet.** Een computer rekent exact, maar een model leert van data die mensen maakten. Is de data oneerlijk, dan is het model dat ook.
2. **Half.** Soms is 95% goed genoeg (spam). Bij grote gevolgen telt wie de overige 5% zijn.
3. **Half.** Alleen als de mens de uitkomst kan nakijken, kan herstellen en tijd heeft. Een mens die elke uitkomst blind goedkeurt, lost niets op.
4. **Klopt niet.** Een bekende formule schrijf je als regel: exact, snel en uit te leggen.

## Opdracht 5

Dit is een vereenvoudigde indeling van de Europese AI-verordening (Verordening (EU) 2024/1689). Nakijken: de voorbeelden en de datums, zie het lesplan.

1. Spamfilter: **minimaal risico**.
2. Chatbot van een webwinkel: **beperkt risico**; de klant moet weten dat hij met een machine praat.
3. Model dat sollicitanten rangschikt: **hoog risico** (werk).
4. Sociale score voor inwoners: **onaanvaardbaar**; zulke systemen zijn verboden.

## Wisbordvragen en exit-ticket

- Voorkennis: C. Controle 1: A. Controle 2: B. Controle 3: D. Controle 4: opdracht 1b is A, regels (of de reden die de leerling geeft op de drie vragen).
- Exit-ticket 1: regel opschrijven; veel goede voorbeelden; wat een verkeerde uitkomst kost. 2: de besluiten van vroeger waren al oneerlijk, en een andere kolom (zoals club) verraadt de groep. 3: bij grote gevolgen moet je een fout kunnen zien en herstellen; anders raken mensen de dupe zonder dat iemand verantwoordelijk is.

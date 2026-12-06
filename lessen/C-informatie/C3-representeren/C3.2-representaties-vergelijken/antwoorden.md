# Antwoorden C3.2: Representaties vergelijken

## Opdracht 1

**a.** 2.

**b.** `{'Daan': 6.5, 'Yara': 8.5}`

**c.** Die is overschreven door 6.5. Daan heeft maar één laatje, dus er staat één waarde.

Veelgemaakte fout: 3 schrijven bij a. Dan telt de leerling de toekenningen in plaats van de laatjes.

## Opdracht 2

| situatie | vorm | reden (voorbeeld) |
| --- | --- | --- |
| a | lijst | een gegeven per ding (de titel) en de volgorde telt; een dictionary overschrijft twee dezelfde titels |
| b | dictionary | zoeken op een sleutel (de naam), één gegeven per ding (het nummer) |
| c | lijst van dictionaries | drie gegevens per ding, en je gaat alle kaarten langs |

Bij b: een naam kan dubbel zijn. Een telefoonboek met twee Sams heeft een andere sleutel nodig, of het nummer moet in een lijst komen. Een leerling die dat zegt, maakt een goede opmerking. Andere vormen zijn goed als de reden klopt met de drie vragen.

## Opdracht 3

**a.**

| aantal leerlingen | lus | dictionary |
| --- | --- | --- |
| 8 | 8 | 1 |
| 500 | 500 | 1 |
| 1 000 | 1 000 | 1 |

**b.** Lus: 1 000 erbij (2 000 in totaal). Dictionary: 0 erbij, het blijft 1.

**c.** 1 200 kaarten per zoekvraag, 2 000 zoekvragen: 1 200 × 2 000 = 2 400 000 kaarten per dag. Met een dictionary zijn het er 2 000.

**d.** De lus vindt altijd de eerste. De tweede leerling met die naam wordt nooit gevonden. Met een dictionary zou de tweede de eerste overschrijven. Dat is een reden om op iets anders dan de naam te zoeken, zoals een leerlingnummer.

## Opdracht 4

| situatie | vorm | reden (voorbeeld) |
| --- | --- | --- |
| a | lijst van dictionaries | drie gegevens per vraag, volgorde telt, alle vragen langs |
| b | dictionary | zoeken op een sleutel (het woord), snel |
| c | dictionary | elke spelernaam is voor elke speler anders, één waarde (de score) per sleutel, zoeken op naam |
| d | lijst van dictionaries | vier gegevens per les, alle lessen langs |

Bij b: "bank" heeft twee betekenissen, maar een dictionary heeft één waarde per sleutel. Als je `"bank": "bench"` en daarna `"bank": "bank"` zet, overschrijft de tweede de eerste. Oplossingen: één waarde die een lijst is (`["bench", "bank"]`; dat is nieuw maar mag) of een lijst van dictionaries met een sleutel `"nl"` en een sleutel `"en"`. Een leerling die de dubbele sleutel opmerkt en een oplossing noemt, heeft het begrepen. Een dictionary kiezen zonder deze opmerking is niet fout, maar mist het punt.

Bij c: een dictionary kan; een lijst van dictionaries met `"speler"` en `"score"` kan ook. De dictionary wint op zoeken. Kies de vorm en geef de reden.

## Opdracht 5

**a.** 15.

**b.** Elke kaart krijgt alleen `"klas"`: `{"naam": "Sam", "klas": "4B"}`. De mentor staat in een tweede dictionary: `mentoren = {"4A": "mevrouw Bos", "4B": "meneer Smit"}`. Wisselt de mentor van 4B, dan pas je één laatje aan.

**c.** Bij de nieuwe opzet twee opzoekingen: eerst de kaart van Sam (met een lus, of via een leerlingnummer), dan `mentoren[kaart["klas"]]`. Bij de oorspronkelijke vorm één opzoeking: de kaart van Sam zegt het al. De nieuwe opzet kost dus een extra stap, maar de kans op een verkeerde of vergeten aanpassing is weg.

**d.** Lus: 2 000 × 50 ms = 100 000 ms = 100 seconden (ongeveer 1,7 minuut). Dictionary: een paar microseconden per zoekvraag, samen een paar duizendste seconde. Het getal 50 ms hangt af van de computer, dus "ongeveer" is goed.

## Opdracht 6

Eigen antwoord. Controleer dat bij elk ding een vorm staat, dat de reden een van de drie vragen gebruikt, en dat de sleutel voor elk ding anders is.

## Exit-ticket

1. Het leerlingnummer is voor elke leerling anders. Een voornaam kan dubbel zijn: dan overschrijft de tweede de eerste.
2. 5000.
3. Een lijst van dictionaries: drie gegevens per afspraak en meer afspraken op één dag. Een dictionary met de datum als sleutel mag als de leerling zegt dat er maar één afspraak per dag is.

Veelgemaakte fouten: bij vraag 1 "omdat het korter is"; bij vraag 2 de helft of 2500; bij vraag 3 een dictionary kiezen zonder naar dubbele datums te kijken.

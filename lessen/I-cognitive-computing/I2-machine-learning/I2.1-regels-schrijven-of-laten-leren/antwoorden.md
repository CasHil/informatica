# Antwoorden I2.1: Zelf regels schrijven of een computer laten leren

## Opdracht 1

**a.** (T1)

| woord | win | gratis | kom | morgen | koffie |
| --- | --- | --- | --- | --- | --- |
| score | 1 | 1 | -1 | -1 | -1 |

"gratis" staat in twee spamvoorbeelden (+1, +1) en in één gewoon voorbeeld (-1): 1 + 1 - 1 = 1.

**b.** (T1) klik 1, hier 1, voor 0 (staat in geen enkel voorbeeld), prijs 1. Som: **3**, dus spam.

**c.** (T1) gratis 1, koffie -1. Som: **0**. Geen spam, want de som moet groter zijn dan 0.

## Opdracht 2

**a.** (T1)

| woord | gratis | pizza | nu | klik | hier | win | kom | je | halen | is | er | les |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| score | 2 | 1 | 1 | 1 | 1 | 1 | -1 | -1 | -1 | -1 | -1 | -1 |

Controle: gratis staat in voorbeeld 1 en 3 (+2). Pizza in 1, 3 (+2) en 4 (-1): 1. Nu in 1, 2 (+2) en 5 (-1): 1.

**b.** (T1)
1. klik 1, hier 1, voor 0, pizza 1: som **3**, spam.
2. is -1, er -1, pizza 1: som **-1**, geen spam.
3. gratis 2, les -1, nu 1: som **2**, spam.

**c.** (T2) "gratis" zakt van 2 naar 1 en "les" van -1 naar -2. De som van bericht 3 wordt 1 - 2 + 1 = **0**, dus geen spam meer.

**d.** (I) Het programma is zo goed als zijn voorbeelden. Met vijf voorbeelden kan het "gratis les" niet goed beoordelen; één voorbeeld erbij verandert het besluit.

## Opdracht 3 (havo)

1. (R) Klopt. Zonder het goede antwoord erbij weet het programma niet wat het moet optellen of aftrekken.
2. (T2) Klopt niet. Bij leren komen er nieuwe voorbeelden bij; niemand schrijft de regel zelf. Wel moet iemand die nieuwe voorbeelden labelen.
3. (T2) Klopt niet. Het programma maakt fouten als de voorbeelden te weinig zijn of misleiden, zoals bij "ik ben nu thuis" in de les.

## Opdracht 4 (vwo)

**a.** (T2) De score van "nu" gaat met 4 omhoog, want een woord telt elke keer dat het voorkomt. Eén bericht bepaalt dan bijna alleen de score van dat woord.

**b.** (I) Tel een woord maar één keer per bericht, bijvoorbeeld met `for woord in set(voorbeeld["tekst"].split()):`. Een `set` bevat elk woord maar één keer.

**c.** (I) De regel ziet "gratis" niet in "gr4tis", dus het bericht komt erdoor. Het lerende programma kent "gr4tis" ook niet: score 0.

**d.** (I) Er moeten voorbeelden met "gr4tis" bij komen, met het goede antwoord erbij. Iemand moet die voorbeelden dus maken.

**e.** (I) De grens is gekozen nadat je de antwoorden van deze zes berichten zag. Hij past dus bij precies deze zes, en kan bij andere berichten slechter zijn. Eerlijk vergelijken doe je met nieuwe berichten (testdata, zie I2.4).

## Opdracht 5 (extra)

**a.** (T1) `3` (de score van "nu") en `6` (klik 3 + hier 3 + voor -1 + gratis 1 + muziek 0).

**b.** (T2) "nu" wordt 1. `beoordeel("ik ben nu thuis", scores)` geeft **-1**: ik -1, ben -1, nu 1, thuis 0. Geen spam, en dat klopt nu.

**c.** (T2) Eigen antwoord. Controleer of de som klopt met de scores uit `print(scores)`.

**d.** (I) Vaak vergist het programma zich bij een gewoon bericht met een woord dat vooral in spam stond. Voeg dan gewone berichten met dat woord toe.

**e.** (I) Ja. Het programma telt alleen scores op, dus de volgorde maakt niet uit. "de koffie is gratis" (reclame) en "is de koffie gratis" (een vraag) krijgen allebei −5: dezelfde woorden, dezelfde som. Schrijf ze zonder vraagteken: split() laat een vraagteken aan het woord vastzitten. Een goed antwoord noemt twee berichten met dezelfde woorden en zegt dat de volgorde niet meetelt.

## Exit-ticket

1. (R) Een regel schrijft een mens; bij leren haalt het programma de scores uit voorbeelden met het goede antwoord erbij. Doel 1. Veelgemaakt: "bij leren is het slimmer" of "bij leren maakt het geen fouten": het antwoord noemt dan niet wie de regel schrijft en waar de scores vandaan komen.
2. (T1) 3 - 1 = **2**. Doel 2. Veelgemaakte antwoorden: 4 (3 + 1, de gewone berichten niet afgetrokken), 3 (alleen de spamberichten geteld) en 1 (alleen het gewone bericht).
3. (I) De scores worden uit de voorbeelden uitgerekend, dus andere voorbeelden geven andere scores en dus ander gedrag. Doel 1 en 3. Veelgemaakt: "iemand past de regel aan": bij leren schrijft niemand een regel, alleen de voorbeelden veranderen.

## Veelgemaakte fouten

- "Het programma begrijpt wat spam is": het telt woorden, het begrijpt niets.
- Een woord dat niet in de voorbeelden staat als -1 of 1 tellen: het telt 0.
- Het aantal berichten tellen in plaats van de punten optellen: gewone berichten halen de score omlaag.
- Denken dat leren fouten uitsluit: de uitkomst is zo goed als de voorbeelden (opdracht 2c en 2d).
- Een som van 0 als spam tellen: de grens is "groter dan 0".

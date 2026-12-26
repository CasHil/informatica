# Antwoorden I1.1: Wanneer noem je een computer intelligent?

## Opdracht 1

Systeem 1 en 2 (T1), systeem 3 en 4 (T2).

| Systeem | Wat is nieuw? | Doet het daar iets goeds mee? | Vaste regels (V) of AI (A)? |
| --- | --- | --- | --- |
| 1. Verkeerslicht | Niets: het wisselt altijd op dezelfde tijd | Streep: er is niets nieuws om mee om te gaan | V |
| 2. Stemassistent | Een zin die nog nooit is gezegd | Ja, hij begrijpt hem meestal toch | A |
| 3. Webwinkel met lijstje van een medewerker | Een klant die iets anders koopt | Alleen als de medewerker het had opgeschreven | V |
| 4. Vertaal-app | Een zin die nog nooit is vertaald | Ja, de vertaling is meestal bruikbaar | A |

Let op bij systeem 3: een lijstje dat een mens schreef, zijn vaste regels. Een klant die iets koopt wat niet op het lijstje staat, krijgt niets. Zoekt het systeem zelf patronen in wat klanten kochten, dan past het ook bij een nieuwe klant. Dan is het wel AI.

## Opdracht 2

**a.** (T1) Bijvoorbeeld: "Kijk wat het systeem doet bij iets wat niemand vooraf had uitgeschreven. Gaat het daar goed mee om, dan is het gedrag intelligent. Een navigatie-app die een nieuwe afsluiting omzeilt, is zo'n voorbeeld." Goed met "nieuwe situatie", "goed mee omgaan" en een eigen voorbeeld dat klopt.

**b.** (T1)

1. Kassa: nee. Elk artikel staat in de lijst, dus er is niets nieuws.
2. Spamfilter: ja. Het herkent een nieuwe mail die niemand had voorzien.
3. Rolluik: nee. Eén regel (om 22:00 uur dicht) dekt alles.

**c.** (I) P doet alleen wat de vier regels voorzien. Bij de olifantvraag en de rekensom was er geen regel, en kwam er een nietszeggend antwoord. P kan dus niet omgaan met iets nieuws. Het leek eerst slim, omdat de eerste zinnen toevallig onder een regel vielen.

## Opdracht 3 (havo)

1. (T2) Klopt niet. Snelheid zegt niets over omgaan met iets nieuws: een rekenmachine is snel en heeft alleen vaste regels.
2. (T2) Klopt niet. Meer regels dekken meer gevallen, maar bij een nieuw geval gaat het nog steeds mis. Het blijft een programma met vaste regels.
3. (T2) Klopt niet altijd. Een systeem dat van te weinig voorbeelden leert, kan bij iets nieuws toch mislukken. En intelligent gedrag kan ook zonder leren (het schaakprogramma).

## Opdracht 4 (vwo)

**a.** (T2) Ja. In een stand die nog nooit is gespeeld, kiest het toch een goede zet. Het gaat dus goed om met iets nieuws.

**b.** (I) Nee. Mensen schreven de regels; het programma leerde niet zelf. Of iets AI is, hangt af van het gedrag, niet van hoe dat gedrag ontstaat. Wel leren de meeste AI-systemen van nu van voorbeelden; dat komt in I2 terug.

**c.** (I) Zodra we begrijpen hoe iets werkt, lijkt het niet meer "echt" intelligent. Dat heet het AI-effect.

**d.** (I) Bijvoorbeeld tekstherkenning (tekst op een foto omzetten in letters), een route kiezen in een navigatie-app of een spamfilter.

## Opdracht 5 (extra)

**a.** (T1) `Hoe lang heb je al honger?`

**b.** (T2) Bijvoorbeeld vóór de laatste regel:

```python
    if "school" in zin:
        return "Hoe gaat het op school?"
```

Test met `antwoord("Ik vind school moeilijk")`; dat geeft `Hoe gaat het op school?`. Een testzin die begint met "ik ben" of "ik heb" bereikt de nieuwe regel niet.

**c.** (I) Bijvoorbeeld:

- `antwoord("Ik ben bang voor mijn vader")` geeft `Waarom ben je bang voor mijn vader?` (het woord "mijn" klopt niet).
- `antwoord("Hallo")` geeft `Wat denk jij zelf?`.
- `antwoord("Wat is 2 + 2?")` geeft ook `Wat denk jij zelf?`.

Een programma met vaste regels doet alleen goed wat de maker bedacht. Elke nieuwe situatie vraagt een nieuwe regel.

**d.** (I) Nee. Je kunt eindeloos veel zinnen bedenken, ook na een miljoen regels. Een goed antwoord zegt dat er altijd een zin is die de maker niet voorzag. Ook goed: een regel die op een woord let, past soms bij een zin die iets anders bedoelt.

## Exit-ticket

1. (R) Doel 1. Wat doet het systeem bij een situatie die niemand vooraf uitschreef? Gaat het daar goed mee om, dan is het gedrag intelligent. Veelgemaakte fouten: "het is snel" of "het geeft antwoord".
2. (T1) Doel 2. Bijvoorbeeld een lift of verkeerslicht (vaste regels) en een stemassistent of foto-app (AI). Veelgemaakte fouten: een robot als voorbeeld van AI, of een rekenmachine als AI omdat hij snel is.
3. (R) Doel 3. Een AI-systeem dat waarneemt, leert van data en redeneert, en anders werkt dan een programma met vaste regels. Veelgemaakte fouten: "een snellere computer" of "een programma met veel regels".

## Veelgemaakte fouten

- "Intelligent is wat snel is": zie opdracht 3.1.
- "P was toch slim, want hij gaf antwoord": P antwoordde op wat hij herkende, niet op wat er gevraagd werd.
- "AI is hetzelfde als een robot": AI is gedrag, een robot is een lichaam. Veel AI zit alleen in software.
- "Cognitive computing is een snellere computer": het gaat om denkprocessen nabootsen, niet om snelheid.

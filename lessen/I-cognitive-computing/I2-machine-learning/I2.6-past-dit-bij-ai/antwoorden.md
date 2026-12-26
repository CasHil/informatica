# Antwoorden I2.6: Wanneer gebruik je AI, en wanneer niet?

Alle getallen zijn nagerekend met Python.

## Opdracht 1

**a.** (T1) Boeken op genre sorteren.

| vraag | antwoord |
| --- | --- |
| 1 Regel op te schrijven? | Nee, een samenvatting heeft geen vaste woorden voor een genre |
| 2 Veel goede voorbeelden? | Ja, de bibliotheek heeft al veel boeken met een genre |
| 3 Wat kost een verkeerde uitkomst? | Weinig: een boek staat op de verkeerde plank |
| Keuze | **B**, een model. Een medewerker kijkt steekproefsgewijs na. |

**b.** (T1) Lidmaatschapsgeld berekenen.

| vraag | antwoord |
| --- | --- |
| 1 Regel op te schrijven? | Ja, bijvoorbeeld een tarief per leeftijd en per training |
| 2 Veel goede voorbeelden? | Niet nodig |
| 3 Wat kost een verkeerde uitkomst? | Een lid betaalt te veel of te weinig: vervelend en duidelijk |
| Keuze | **A**, regels. Een regel is exact en uit te leggen. |

**c.** (I) Controle op fraude.

| vraag | antwoord |
| --- | --- |
| 1 Regel op te schrijven? | Nee, er is geen duidelijke regel voor wie fraude pleegt |
| 2 Veel goede voorbeelden? | Er zijn oude controles, maar mensen of een eerder model kozen wie gecontroleerd werd |
| 3 Wat kost een verkeerde uitkomst? | Veel: een onschuldig iemand wordt verdacht, of fraude blijft onopgemerkt |
| Keuze | **C**, een mens beslist. |

**d.** (I) Het model mag hooguit een lijst maken die helpt kiezen waar een mens naar kijkt. Het mag niet zelf een uitkering stoppen of iemand beschuldigen.

**e.** (I) De controles van vroeger waren niet willekeurig. Werd een groep vroeger vaker gecontroleerd, dan vond men daar ook meer fraude, en het model kiest die groep weer vaker. Het model neemt het verleden over.

Veelgemaakte fouten: alleen "AI" of "geen AI" zonder de drie vragen; bij b een model kiezen omdat "AI slim is"; bij c de fout alleen zien als "de computer rekent fout".

## Opdracht 2

**a.** (T1) Wijk A: 9 van 12. Wijk B: 3 van 12.

**b.** (T1) Cijfer 7 of hoger: 7 van 12. Cijfer lager dan 7: 5 van 12.

**c.** (T1) Club ja: 9 van 12. Club nee: 3 van 12.

**d.** (T2) Wijk en club: allebei 9 van 12 tegen 3 van 12. Het cijfer maakt weinig uit: 7 tegen 5.

**e.** (I) De tweede. In wijk A met een cijfer lager dan 7 werden 4 van de 6 toegelaten, in wijk B met 7 of hoger maar 2 van de 6. Dat is niet eerlijk: het cijfer zegt iets over wat een leerling kan, de wijk niet. Een model neemt dit over uit de besluiten van vroeger.

**f.** (I) De kolom "club" verraadt de wijk: bij 20 van de 24 leerlingen past de club bij de wijk (A bijna altijd ja, B bijna altijd nee). Zo leert het model dezelfde regel zonder de wijk te zien. Zo'n kolom heet een proxy.

## Opdracht 3

**a.** (T1) `(3, 12)`.

**b.** (T1) `(9, 12)` en `(3, 12)`: precies hetzelfde als bij de wijk. De kolom club verraadt de wijk.

**c.** (T2) Eén mogelijke aanpassing van de lus:

```python
totaal = 0
toegelaten = 0
for b in besluiten:
    if b["wijk"] == "B" and b["cijfer"] >= 7:
        totaal = totaal + 1
        if b["toegelaten"]:
            toegelaten = toegelaten + 1
print(toegelaten, totaal)
```

Uitvoer: `2 6`. Een eigen functie met twee kolommen en twee waarden is ook goed.

**d.** (I)

```python
def percentage(besluiten, kolom, waarde):
    toegelaten, totaal = kans(besluiten, kolom, waarde)
    return round(100 * toegelaten / totaal)
```

`percentage(besluiten, "wijk", "B")` geeft 25 en `percentage(besluiten, "club", "ja")` geeft 75.

## Opdracht 4

(I)

| stelling | klopt? | waarom |
| --- | --- | --- |
| Computer is neutraal, dus eerlijk | klopt niet | Een model leert van data die mensen maakten. Is de data oneerlijk, dan het model ook. |
| 95% goed is goed genoeg | klopt half | Soms wel (spam). Bij grote gevolgen telt wie de andere 5% zijn. |
| Een mens die kijkt, lost alles op | klopt half | Alleen als die mens kan nakijken, kan herstellen en er tijd voor heeft. |
| Bekende formule: liever een model | klopt niet | Een bekende formule schrijf je als regel: exact, snel en uit te leggen. |

## Opdracht 5

Dit is een vereenvoudigde indeling van de Europese AI-verordening (Verordening (EU) 2024/1689). De verordening gaat in stappen in: controleer de voorbeelden en de datums vóór de les met de bronnen in het lesplan.

1. (T1) Spamfilter: **minimaal risico**.
2. (T1) Chatbot van een webwinkel: **beperkt risico**; de klant moet weten dat hij met een machine praat.
3. (T1) Model dat sollicitanten rangschikt: **hoog risico** (werk).
4. (T1) Sociale score voor inwoners: **onaanvaardbaar**; zulke systemen zijn verboden.

## Opdracht 6

Eigen antwoord. Let erop dat de leerling alle drie de vragen beantwoordt en bij c een echte groep noemt.

**d.** (I) Niet per se. Een model kan uit beide wijken er evenveel toelaten en binnen wijk B toch een 5 kiezen en een 9 afwijzen. Gelijke aantallen per groep zeggen nog niet dat elke leerling eerlijk is beoordeeld.

## Wisbordvragen en exit-ticket

- Voorkennis: C. Controle 1: A. Controle 2: nee (een rekenfout is een programmeerfout, geen vooroordeel in de data). Controle 3: B. Controle 4: D. Controle 5: opdracht 1b is A, regels (of de reden die de leerling geeft op de drie vragen).
- Exit-ticket 1 (R, doel 1): regel opschrijven; veel goede voorbeelden; wat een verkeerde uitkomst kost. Veelgemaakte fouten: "is het slim, is het snel, is het goedkoop" (de leerling noemt eigenschappen van AI in plaats van de drie vragen) en de derde vraag vergeten.
- Exit-ticket 2 (I, doel 2): de besluiten van vroeger waren al oneerlijk, en een andere kolom (zoals club) verraadt de groep. Veelgemaakte fouten: "het model is racistisch", "de computer discrimineert zelf" en "haal de kolom weg, dan is het opgelost".
- Exit-ticket 3 (I, doel 3): bij grote gevolgen moet je een fout kunnen zien en herstellen; anders raken mensen de dupe zonder dat iemand verantwoordelijk is.
  Veelgemaakte fouten: "95% is goed genoeg" en "een mens kijkt altijd goed na".
- Exit-ticket 4: eigen antwoord, geen label.

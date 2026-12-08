# Antwoorden Q3.2: Onderzoek: werkt deze maatregel?

Bronnen: AVG (Verordening (EU) 2016/679) art. 25 en 33, autoriteitpersoonsgegevens.nl, Johnson en Goldstein (2003). Geraadpleegd 2026-12-07: eur-lex.europa.eu/eli/reg/2016/679/oj, Johnson en Goldstein, Science 302(5649), pp. 1338–1339, en de Rapportages datalekken van de Autoriteit Persoonsgegevens.

Alle getallen in deze antwoorden zijn met python3 berekend (schudtest met een vaste reeks).

## Opdracht 1

(T1) De uitslag hangt van de klas af. Bij echte klassen met tien tot dertig kaartjes per groep is de verwachting dat A (standaard AAN) vaker D heeft dan B, omdat mensen een standaard vaak laten staan. Maar het verschil is bij kleine groepen vaak toeval. Een goed antwoord van de leerling noemt het verschil én zegt dat het met zo weinig kaartjes ook toeval kan zijn, of zegt wat de schudtest liet zien. Valt het verschil tegen of keert het om, dan is dat net zo goed een resultaat: het is een steekproef van een klas, geen wet.

Controleer samen met de klas dat het percentage = aantal D : aantal kaartjes, en dat het verschil in procentpunten is (niet in procent).

## Opdracht 2

(T2) Voorbeeldantwoorden (elk antwoord met een doel, een meting over dat doel en een vergelijking is goed):

| Maatregel | Doel | Meting | Vergelijking | Wat kan er anders zijn geweest? |
| --- | --- | --- | --- | --- |
| a. Automatisch uitloggen | Minder onbeheerde ingelogde computers | Aantal keer per week dat een leerling ingelogd achterblijft (gemeld of gemeten door de beheerder) | Dezelfde lokalen in de weken ervoor; of de helft van de lokalen met en de helft zonder | Een andere periode (toetsweek, vakantie); de beheerder let ineens meer op |
| b. Camera bij fietsenstalling | Minder gestolen fietsen | Aantal gemelde diefstallen per maand | Het jaar ervoor; of een andere school zonder camera | Een koude winter (minder fietsen), een nieuwe buurt, mensen die de camera gezien hebben en de stalling nu mijden |
| c. Les over phishing | Minder leerlingen die op een nepmail klikken | Percentage leerlingen dat klikt in een nep-phishingtest | Klassen zonder de les, of dezelfde klas voor en na | Dezelfde test twee keer: leerlingen herkennen hem; de mail was makkelijker |

Veelgemaakte fout: de meting meet iets naast het doel, bijvoorbeeld "hoe tevreden leerlingen zijn over de les" bij c. Vraag: "Gaat dit getal over het doel?" Tevredenheid kan een extra meting zijn, maar niet de meting.

## Opdracht 3

**a. (T1) Doel:** minder gehackte leerlingaccounts.

**b. (T1) Meting:** het aantal gehackte accounts per 100 (of 1000) leerlingen per kwartaal.

**c. (T1) Vergelijking:** één van: dezelfde school in het kwartaal ervoor; een andere school zonder tweede stap; de helft van de klassen met en de helft zonder, willekeurig verdeeld (het sterkste, want dan verschillen de groepen niet al van elkaar). Niet goed: "kijken of het lukt" of "het aantal nu" (er is niets om het mee te vergelijken).

**d.** (T2) Voorbeelden: de toetsweek (leerlingen delen dan wachtwoorden), een lek bij een andere dienst waardoor wachtwoorden bekend zijn, een nieuwe lichting die wachtwoorden anders kiest, een mailing van de school over veilig wachtwoord. Elke andere oorzaak die in het ene kwartaal anders kan zijn dan in het andere, is goed.

## Opdracht 4

**Uitkomst (T1):** 30 gehackte accounts per 1000 leerlingen voor de maatregel, 12 per 1000 erna (een daling van 18 per 1000).

**Bewijst wel (T1):** na het invoeren van de tweede stap werden er minder accounts gehackt dan in het kwartaal ervoor.

**Bewijst niet (T2):** dat de tweede stap de oorzaak is. In het kwartaal ervoor zat de toetsweek, waarin leerlingen vaak wachtwoorden delen, dus dat kwartaal was misschien al slechter. Ook: het is één school en twee kwartalen, en we weten niet of het verschil toeval is.

Een conclusie als "de tweede stap werkt" is te sterk. Goed is een formulering als "er waren erna minder gehackte accounts; dat past bij het effect van de tweede stap, maar bewijst het niet". Een conclusie die alleen "weet ik niet" zegt, is te zwak: de uitkomst en wat het wel bewijst moeten er staan.

## Opdracht 5 (vwo)

**a.** (I) Bij 12 tegen 12 komt een verschil van 25 procentpunten bij willekeurig verdelen in ongeveer 40% van de beurten voor (2000 van 5000 keer; python3: 0,402 bij 5000 keer). Bij 120 tegen 120 komt het in 0 of 1 van 5000 keer voor (python3: ongeveer 1 op 10.000). Het verschil is hetzelfde, maar met meer kaartjes is toeval veel minder waarschijnlijk. Meer kaartjes betekent sterker bewijs. (Voor mijzelf: het verschil tussen de verdeling van een klein en een groot aantal wordt smaller.)

**b.** (I) Het aantal meldingen meet hoeveel lekken er worden gemeld, niet hoeveel er zijn. De meldplicht maakt dat organisaties lekken die ze vroeger verzwegen nu melden. Een stijging van het aantal meldingen kan dus komen doordat de wet werkt (meer lekken zichtbaar), niet doordat er meer lekken zijn. De politicus meet iets naast het doel van de wet. Om te weten of Nederland onveiliger werd, heb je een meting nodig die niet van de meldplicht afhangt, bijvoorbeeld hoeveel mensen schade hebben door een lek. De meldplicht datalekken geldt in Nederland sinds 1 januari 2016; het aantal meldingen steeg daarna sterk (autoriteitpersoonsgegevens.nl). Bron: Autoriteit Persoonsgegevens, Rapportages datalekken (2016–2019).

## Opdracht 6 (huiswerk)

**a en b.** (T1) Uitkomsten (python3):

| Aanroep | Uitkomst |
| --- | --- |
| `kleinste_groep(leden, ["geslacht"])` | 5 (v is 7, m is 5) |
| `kleinste_groep(leden, ["bijzonderheid"])` | 2 (geen 7, diabetes 3, astma 2) |
| `kleinste_groep(leden, ["jaar"])` | 1 (2013 komt één keer voor) |
| `kleinste_groep(leden, ["geslacht", "bijzonderheid"])` | 1 |

Eén kolom alleen geeft de grootste k bij geslacht (5): twee soorten waarden, goed gespreid. Meer kolommen geven altijd een gelijke of kleinere k, nooit een grotere.

**c. (vwo)** (T2)

```python
def aantal_alleen(leden, velden):
    groepen = {}
    for lid in leden:
        sleutel = ""
        for veld in velden:
            sleutel = sleutel + str(lid[veld]) + " "
        groepen[sleutel] = groepen.get(sleutel, 0) + 1
    alleen = 0
    for aantal in groepen.values():
        if aantal == 1:
            alleen = alleen + 1
    return alleen
```

Uitkomsten (python3): `["jaar", "geslacht"]` geeft 3; `["jaar", "postcode"]` geeft 8; `["jaar", "postcode", "geslacht"]` geeft 12 (iedereen alleen). Wat opvalt: met alleen jaar en postcode staan al acht van de twaalf leden alleen, zonder dat het geslacht erbij komt. Twee kolommen die ieder voor zich weinig zeggen, wijzen samen bijna iedereen aan.

## Het exit-ticket

1. (T2) Doel 1. Doel: minder wachtwoorden gedeeld; meting: hoeveel leerlingen zeggen dat ze een wachtwoord deelden (of het aantal gemelde gevallen); vergelijking: klassen zonder de les, of dezelfde klas ervoor. Elke meting die over het doel gaat en een vergelijking met iets is goed. Veelgemaakte fouten: een meting over tevredenheid met de les; geen vergelijking ("kijken of het lukt").
2. (I) Doel 2. Het verschil is 25 procentpunten. Bij 12 tegen 12 komt zo'n verschil bij toeval in ongeveer 40% van de beurten voor. Dit bewijst niets, je hebt meer kaartjes nodig. Veelgemaakte fouten: "A deelt meer, dus de standaard werkt"; het verschil in procent in plaats van procentpunten.
3. (T1) Doel 3. Elke zin met een echte grens: toeval, te weinig leerlingen, een andere oorzaak, het meet iets naast het doel. Veelgemaakte fouten: "het bewijst niet dat het werkt" zonder reden; "het is niet zeker".
4. Geen label: wat de leerling nog niet snapt; noteer en neem mee.

## Controle van de getallen (python3)

```python
import random
def schud(na, ja_a, nb, ja_b, keer=20000):
    rnd = random.Random(1)
    pot = [1] * (ja_a + ja_b) + [0] * (na + nb - ja_a - ja_b)
    verschil = abs(ja_a / na - ja_b / nb)
    even = 0
    for _ in range(keer):
        rnd.shuffle(pot)
        a, b = sum(pot[:na]), sum(pot[na:])
        if abs(a / na - b / nb) >= verschil - 1e-9:
            even += 1
    return even / keer
print(schud(12, 9, 12, 6))      # 0.40 (ongeveer 4 van 10)
print(schud(12, 11, 12, 3))     # 0.002
print(schud(14, 12, 14, 5))     # 0.02
print(schud(120, 90, 120, 60))  # 0.0001
```

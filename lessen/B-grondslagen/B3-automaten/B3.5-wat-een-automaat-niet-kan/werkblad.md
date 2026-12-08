# Werkblad B3.5: Wat een eindige automaat niet kan

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Woorden: een **voorvoegsel** is het begin van een woord (het lege woord, a, aa, aaa, ...). Een **staart** is wat je erachter zet. De taal a<sup>n</sup>b<sup>n</sup> bestaat uit n keer a gevolgd door n keer b: het lege woord, ab, aabb, aaabbb, ...

## Opdracht 1: samen (het duivenhokargument)

**a. Ik doe: a<sup>n</sup>b<sup>n</sup>.** Stel dat een eindige automaat met 3 toestanden alle woorden a<sup>n</sup>b<sup>n</sup> accepteert en niets anders.

1. Neem de vier voorvoegsels: het lege woord, a, aa, aaa.
2. Er zijn maar 3 toestanden, dus twee voorvoegsels eindigen in dezelfde toestand. Stel: a en aaa.
3. Zet er de staart b achter. ab hoort bij de taal, aaab niet.
4. Maar na a en na aaa zit de automaat in dezelfde toestand en leest dezelfde b. Hij geeft hetzelfde antwoord voor ab en aaab. Dat kan niet kloppen.

**b. Wij doen: haakjes die kloppen.** Goede woorden: `()`, `(())`, `()()`. Foute woorden: `)(`, `(()`, `())`.

Stel dat een eindige automaat met 3 toestanden alle goede haakjeswoorden accepteert en niets anders.

1. Schrijf vier voorvoegsels op die alleen uit `(` bestaan: ............., ............., ............., .............
2. Er zijn maar 3 toestanden, dus twee van de vier eindigen in dezelfde toestand. Stel: `((` en `(((`. Welke staart maakt `((` goed en `(((` fout? Staart: ..........
3. Waarom is dat een tegenspraak?

**c. Jij doet.** Stel nu dat het een ander paar is: `(` en `(((` eindigen in dezelfde toestand.

Welke staart maakt `(` goed en `(((` fout? Staart: ..........  Schrijf de twee woorden op: ......................... en .........................

**d.** Waarom werkt dit argument ook voor een automaat met 100 toestanden? Schrijf het op in twee zinnen.

## Opdracht 2: kan een eindige automaat dit?

Alle talen gaan over woorden van a's en b's. Kruis aan en geef een reden van één zin. Een goede reden zegt iets over een **grens** (of het ontbreken ervan).

| | taal | kan een eindige automaat dit? | reden |
| --- | --- | --- | --- |
| a | woorden met hoogstens 3 a's | ja / nee | |
| b | woorden met evenveel a's als b's, in elke volgorde | ja / nee | |
| c | woorden die beginnen met aa en eindigen op bb (minstens 4 symbolen) | ja / nee | |
| d | woorden van precies 1000 symbolen | ja / nee | |
| e | woorden die gelijk blijven als je ze omdraait (abba, aba, a, bab) | ja / nee | |

## Opdracht 3: de telmachine

Deze automaat herkent a<sup>n</sup>b<sup>n</sup> voor n tot en met 3.

![Automaat met bovenin q0 tot q3 en onderin r0 tot r2](afb/telmachine-3.svg)

**a.** Hoeveel toestanden heeft hij? Wat onthoudt q2? Wat onthoudt r1?

**b.** Hoeveel toestanden heeft zo'n machine voor n tot en met 10? Voor n tot en met k?

**c. (huiswerk)** Je wilt n tot en met 1 000 000. Kan dat met een eindige automaat? Hoeveel toestanden? En voor elke n?

## Opdracht 4: het argument zelf opschrijven (verdieping)

**a.** Vul in. Stel dat een eindige automaat met k toestanden alle woorden a<sup>n</sup>b<sup>n</sup> accepteert en niets anders.

0. Kan de automaat vastzitten (geen pijl hebben) terwijl hij een voorvoegsel a<sup>i</sup> leest? Leg uit waarom niet.

1. Neem de ........ voorvoegsels a<sup>0</sup>, a<sup>1</sup>, ..., a<sup>k</sup>.
2. Er zijn k ........, dus twee voorvoegsels a<sup>i</sup> en a<sup>j</sup> (met i < j) eindigen in dezelfde ........
3. Zet de staart b<sup>i</sup> erachter. Het woord a<sup>i</sup>b<sup>i</sup> hoort ........ de taal en het woord a<sup>j</sup>b<sup>i</sup> hoort ........ de taal.
4. De automaat is na a<sup>i</sup> en na a<sup>j</sup> in dezelfde ........ en leest dezelfde ......... Dus geeft hij ........ antwoord.
5. Dat is een ........, dus de automaat bestaat niet.

**b.** Doe hetzelfde voor "evenveel a's als b's, in elke volgorde". Welke voorvoegsels, welke staart? Schrijf het in je eigen woorden.

**c.** Probeer hetzelfde argument voor "even aantal a's". Welke voorvoegsels en welke staart? Waar loopt het vast? Wat zegt dat over de automaat voor een even aantal a's?

## Opdracht 5: een programma met een teller (computer, thuis)

Deze functie controleert of haakjes kloppen. Typ hem over.

```python
def klopt(haakjes):
    aantal = 0
    for teken in haakjes:
        if teken == "(":
            aantal = aantal + 1
        else:
            aantal = aantal - 1
        if aantal < 0:
            return False
    return aantal == 0
```

**a.** (traceren) Voorspel eerst, draai dan: `klopt("(())")`, `klopt("()()")`, `klopt("())(")`, `klopt("(()")`, `klopt("")`.

**b.** (traceren) `"(" * 1000` is een tekst van duizend keer `(`. Draai `klopt("(" * 1000 + ")" * 1000)`. Wat komt eruit? Wat is de grootste waarde die `aantal` onderweg krijgt?

**c.** (uitleggen) Welk onderdeel van dit programma kan een eindige automaat niet? Schrijf het in één zin op.

## Opdracht 6: extra (deelbaar door 3)

Een automaat leest een binair getal, van links naar rechts (bijvoorbeeld 110 voor 6). Hij accepteert als het getal deelbaar is door 3. De toestand is de rest na delen door 3: r0, r1 of r2 (let op: hier staat de r voor rest, anders dan bij de telmachine van opdracht 3). Begintoestand en eindtoestand: r0.

Als je een cijfer d leest in rest r, wordt de nieuwe rest (2 × r + d) mod 3.

**a.** Vul de tabel in.

| rest voor | cijfer 0 | cijfer 1 |
| --- | --- | --- |
| r0 | | |
| r1 | | |
| r2 | | |

**b.** Volg 110 (6) en 101 (5) door de tabel: schrijf de rest na elk cijfer op. Welke van de twee accepteert hij?

**c.** Dit lijkt op tellen, maar het kan met drie toestanden. Leg uit waarom je niet hoeft te onthouden hoe groot het getal is.

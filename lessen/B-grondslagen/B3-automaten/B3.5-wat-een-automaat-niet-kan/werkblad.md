# Werkblad B3.5: Wat een eindige automaat niet kan

Naam: ............................................  Klas: ..............

**Dit leer je.** Je bepaalt of een automaat een regel aankan, en legt uit waarom.

> **Woorden.** Een **voorvoegsel** is het begin van een woord: het lege woord, a, aa, aaa, … Een **staart** is wat je erachter zet. De taal a<sup>n</sup>b<sup>n</sup> bestaat uit n keer a gevolgd door n keer b: het lege woord, ab, aabb, aaabbb, …

> **Zo werkt het duivenhokargument.** Stel dat een eindige automaat met 3 toestanden alle woorden a<sup>n</sup>b<sup>n</sup> accepteert, en niets anders.
>
> 1. Neem de vier voorvoegsels het lege woord, a, aa en aaa.
> 2. Er zijn maar 3 toestanden, dus twee voorvoegsels eindigen in dezelfde toestand. Stel: a en aaa.
> 3. Zet de staart b erachter. ab hoort bij de taal, aaab niet.
> 4. Na a en na aaa staat de automaat in dezelfde toestand en leest hij dezelfde b. Hij geeft dus hetzelfde antwoord voor ab en aaab. Dat kan niet kloppen.

## Opdracht 1: haakjes die kloppen

Goede woorden: `()`, `(())`, `()()`. Foute woorden: `)(`, `(()`, `())`.

Stel dat een eindige automaat met 3 toestanden alle goede haakjeswoorden accepteert, en niets anders.

**a.** Schrijf vier voorvoegsels op die alleen uit `(` bestaan.

.............  .............  .............  .............

**b.** Stel dat `((` en `(((` in dezelfde toestand eindigen. Welke staart maakt `((` goed en `(((` fout? ..........

**c.** Waarom kan zo'n automaat dus niet bestaan?

..................................................................................

**d.** Stel nu dat `(` en `(((` in dezelfde toestand eindigen. Welke staart maakt `(` goed en `(((` fout? ..........

**e.** Schrijf de twee woorden op die je met die staart krijgt. ......................... en .........................

**f.** Waarom werkt dit argument ook voor een automaat met 100 toestanden? Schrijf het op in twee zinnen.

..................................................................................

..................................................................................

## Opdracht 2: kan een eindige automaat dit?

Alle woorden bestaan uit a's en b's. Omcirkel ja of nee en schrijf er een reden van één zin bij. Vraag jezelf af: heeft wat de automaat moet onthouden een grens?

| | taal | kan een eindige automaat dit? | reden |
| --- | --- | --- | --- |
| a | woorden met hoogstens 3 a's | ja / nee | |
| b | woorden met evenveel a's als b's, in elke volgorde | ja / nee | |
| c | woorden die beginnen met aa en eindigen op bb (minstens 4 symbolen) | ja / nee | |
| d | woorden van precies 1000 symbolen | ja / nee | |
| e | woorden die gelijk blijven als je ze omdraait (abba, aba, a, bab) | ja / nee | |

## Opdracht 3: de telmachine (basis)

Deze automaat herkent a<sup>n</sup>b<sup>n</sup> voor n tot en met 3. De toestand q1 onthoudt bijvoorbeeld: één a gezien.

![Automaat met bovenin q0 tot q3 en onderin r0 tot r2](afb/telmachine-3.svg)

**a.** Hoeveel toestanden heeft hij? ........

**b.** Wat onthoudt de toestand q2? ..................................................

**c.** Wat onthoudt de toestand r1? ..................................................

**d.** Hoeveel toestanden heeft zo'n machine voor n tot en met 10? ........

**e.** Hoeveel toestanden heeft zo'n machine voor n tot en met k? ........

**f.** Je wilt n tot en met 1 000 000. Kan dat met een eindige automaat? Hoeveel toestanden heb je dan nodig?

..................................................................................

**g.** Kan een eindige automaat a<sup>n</sup>b<sup>n</sup> herkennen voor elke n? Leg uit.

..................................................................................

## Opdracht 4: schrijf het argument zelf op (verdieping)

**a.** Schrijf het argument eerst zelf op de achterkant, voor k toestanden. Kom je er niet uit, vul dan de zinnen hieronder in.

Stel dat een eindige automaat met k toestanden alle woorden a<sup>n</sup>b<sup>n</sup> accepteert, en niets anders.

1. Neem de ........ voorvoegsels a<sup>0</sup>, a<sup>1</sup>, …, a<sup>k</sup>.
2. Er zijn k ........, dus twee voorvoegsels a<sup>i</sup> en a<sup>j</sup> (met i < j) eindigen in dezelfde ........
3. Zet de staart b<sup>i</sup> erachter. Het woord a<sup>i</sup>b<sup>i</sup> hoort ........ de taal, en het woord a<sup>j</sup>b<sup>i</sup> hoort ........ de taal.
4. Na a<sup>i</sup> en na a<sup>j</sup> staat de automaat in dezelfde ........ en leest hij dezelfde ........ Dus geeft hij ........ antwoord.
5. Dat is een ........, dus de automaat bestaat niet.

**b.** Kan de automaat vastzitten (geen pijl hebben) terwijl hij een voorvoegsel a<sup>i</sup> leest? Leg uit waarom niet. Tip: welk goed woord begint met a<sup>i</sup>?

..................................................................................

**c.** Gebruik hetzelfde argument voor "evenveel a's als b's, in elke volgorde". Welke voorvoegsels en welke staart neem je?

..................................................................................

**d.** Probeer hetzelfde argument voor "een even aantal a's". Bij welke stap loopt het vast? Wat zegt dat over de automaat voor een even aantal a's?

..................................................................................

## Opdracht 5: haakjes tellen in Python

Deze functie controleert of haakjes kloppen. Typ hem over. Geen computer thuis? Doe a tot en met d op papier. Maak voor a een spoortabel.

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

**a.** Voorspel eerst wat `klopt` geeft. Draai daarna.

| aanroep | mijn voorspelling | uitkomst |
| --- | --- | --- |
| `klopt("(())")` | | |
| `klopt("()()")` | | |
| `klopt("())(")` | | |
| `klopt("(()")` | | |
| `klopt("")` | | |

**b.** `"(" * 1000` is een tekst van duizend keer `(`. Wat geeft `klopt("(" * 1000 + ")" * 1000)`? ........

**c.** Wat is de grootste waarde die `aantal` onderweg krijgt? ........

**d.** Welk onderdeel van dit programma heeft een eindige automaat niet? Schrijf het op in één zin.

..................................................................................

## Opdracht 6: deelbaar door 3 (extra)

Een automaat leest een binair getal van links naar rechts, bijvoorbeeld 110 voor 6. Hij accepteert het getal als het deelbaar is door 3. De toestand is de rest na delen door 3: r0, r1 of r2 (hier staat r dus voor rest). Begintoestand en eindtoestand zijn r0. Binair telt elk cijfer dubbel zo zwaar als het cijfer rechts ervan: 110 is 4 + 2 + 0 = 6. Lees je het cijfer d in rest r, dan wordt de nieuwe rest (2 × r + d) mod 3. Hier is mod 3 de rest na delen door 3: 7 mod 3 = 1.

**a.** Vul de tabel in.

| rest voor | cijfer 0 | cijfer 1 |
| --- | --- | --- |
| r0 | | |
| r1 | | |
| r2 | | |

**b.** Volg 110 (6) en 101 (5). Schrijf de rest na elk cijfer op.

110: r0, ..............................  101: r0, ..............................

**c.** Welk van de twee getallen accepteert de automaat? ........

**d.** Dit lijkt op tellen, maar het kan met drie toestanden. Leg uit waarom je niet hoeft te onthouden hoe groot het getal is.

..................................................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Een voorvoegsel is een begin. Begin met het lege woord.
- **Opdracht 1, hint 2.** Bij b: hoeveel `)` heeft `((` nodig om te kloppen?
- **Opdracht 2, hint 1.** Wat moet de automaat onthouden? Kan dat getal steeds groter worden?
- **Opdracht 2, hint 2.** Bij a: stel dat je al heel veel tekens hebt gelezen. Wat moet je dan nog weten?
- **Opdracht 3, hint 1.** Volg aabb met je vinger. Wat weet je in elke toestand?
- **Opdracht 3, hint 2.** Tel apart de q-toestanden en de r-toestanden. Doe dat voor n tot en met 3.
- **Opdracht 4, hint 1.** Leg het kader bovenaan ernaast. Daar was k gelijk aan 3.
- **Opdracht 4, hint 2.** Bij 1: tel a⁰ tot en met a³. Zijn dat er drie of vier?
- **Opdracht 5, hint 1.** Houd `aantal` bij naast elk teken van de tekst.
- **Opdracht 5, hint 2.** Bij `"())("`: aantal wordt 1, 0 en dan -1. Wat doet de functie dan?
- **Opdracht 6, hint 1.** Neem r1 en cijfer 0. Reken uit: 2 × 1 + 0.
- **Opdracht 6, hint 2.** Rij r0: cijfer 0 geeft r0, cijfer 1 geeft r1.

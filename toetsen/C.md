# Toetsvragen C: Informatie

## C1.1-1 (R, havo en vwo)

Wat is het verschil tussen gegevens en informatie?

### Antwoord

- (1) Gegevens zijn losse feiten.
- (1) Informatie is wat je krijgt als gegevens een vraag van iemand beantwoorden.

## C1.1-2 (T1, havo en vwo)

Kies bij elke handeling het doel: bewaren, terugvinden, samenvatten of besturen.

1. Een lift gaat naar de etage waarvan de knop is ingedrukt.
2. Een school rekent het gemiddelde aantal lesuren per klas uit.
3. Een museum zoekt op waar schilderij 88 hangt.

### Antwoord

- (1) Twee goed.
- (1) Alle drie goed: 1 besturen, 2 samenvatten, 3 terugvinden.

## C1.1-3 (I, havo en vwo)

Een sporthorloge bewaart elke minuut je hartslag. Een klasgenoot zegt: "Dat is al informatie, want het zijn cijfers over mij." Beoordeel dat, en noem een vraag waarvoor deze cijfers wel informatie opleveren.

### Antwoord

- (1) Niet waar: losse metingen zijn gegevens. Ze zeggen pas iets als ze een vraag beantwoorden.
- (1) Een vraag die je met de metingen kunt beantwoorden, bijvoorbeeld: "Was mijn training zwaarder dan vorige week?"

## C2.1-1 (T1, havo en vwo)

Een kapper bewaart: `Joost`, `14 mei, 10.30 uur`, `wassen en knippen`, `06-12345678`, `28 euro`. Joost is een klant. Bij welke twee dingen horen deze gegevens? Zet elk gegeven bij het goede ding.

### Antwoord

- (1) De klant: `Joost` en `06-12345678`.
- (1) De afspraak: `14 mei, 10.30 uur`, `wassen en knippen` en `28 euro`.

**Veelgemaakte fout.** Alles bij de klant zetten. Bij een volgende afspraak zijn de datum en de prijs anders.

## C2.1-2 (T2, havo en vwo)

Een gemeente wil weten welke straatlampen aan vervanging toe zijn. Een lamp gaat 12 jaar mee. Ze heeft van elke lamp: het nummer, de straat, de kleur van de paal en de naam van de monteur. Welke gegevens zijn nodig voor dit doel, en welk gegeven ontbreekt?

### Antwoord

- (1) Nodig: het nummer en de straat, om de lamp terug te vinden.
- (1) Niet nodig: de kleur van de paal en de naam van de monteur.
- (1) Er ontbreekt: het jaar waarin de lamp is geplaatst.

## C2.1-3 (I, havo en vwo)

Een bibliotheek bewaart de datum van uitlenen bij het boek. Elk boek wordt vaak uitgeleend. Leg uit wat er misgaat en bij welk ding de datum wel hoort.

### Antwoord

- (1) Bij een nieuwe uitlening verdwijnt de oude datum, of er staan een heleboel datums bij één boek en je weet niet meer wie erbij hoort.
- (1) De datum hoort bij de gebeurtenis: de uitlening. Elke uitlening krijgt een eigen kaart.

## C3.1-1 (T1, havo en vwo)

```python
planten = [
    {"naam": "varen", "water": 3},
    {"naam": "cactus", "water": 1},
]
schema = {}
for plant in planten:
    schema[plant["naam"]] = plant["water"]
print(schema)
print(schema["cactus"])
```

Schrijf de uitvoer op.

### Antwoord

- (1) `{'varen': 3, 'cactus': 1}`. Dubbele aanhalingstekens zijn ook goed.
- (1) `1`

## C3.1-2 (T2, havo en vwo)

Van drie eilanden weet je de naam, het aantal inwoners en de oppervlakte. Iemand bewaart ze zo: `{"Texel": 13600, "Vlieland": 1200, "Ameland": 3800}`. Welk gegeven ontbreekt? Leg uit of je dat met een lus kunt terugkrijgen. Schrijf op hoe de eerste kaart eruitziet in een vorm waarin alles past. De oppervlakte van Texel is 170.

### Antwoord

- (1) De oppervlakte ontbreekt.
- (1) Nee: een lus kan alleen gegevens gebruiken die er nog zijn.
- (1) Bijvoorbeeld `{"naam": "Texel", "inwoners": 13600, "oppervlakte": 170}`.

## C3.2-1 (T1, havo en vwo)

Een lijst heeft 800 kaarten. Een lus zoekt van voor naar achter en stopt als de goede kaart gevonden is. Hoeveel kaarten bekijkt de lus als de kaart achteraan staat? En hoeveel als de gegevens in een dictionary staan, met de sleutel waarop je zoekt?

### Antwoord

- (1) 800 kaarten.
- (1) 1: met de sleutel ga je meteen naar het goede laatje.

## C3.2-2 (T2, havo en vwo)

```python
kluisjes = {}
kluisjes["Sam"] = 14
kluisjes["Lina"] = 20
kluisjes["Sam"] = 31
```

Er zitten twee leerlingen met de naam Sam op school. Wat zit er na deze regels in `kluisjes`? Leg uit wat er misgaat en kies een betere sleutel.

### Antwoord

- (1) `{"Sam": 31, "Lina": 20}`
- (1) Bij dezelfde sleutel overschrijft de nieuwe waarde de oude, zonder foutmelding. Het kluisje van de eerste Sam is weg.
- (1) Een sleutel die voor iedereen anders is, bijvoorbeeld het leerlingnummer.

## C3.2-3 (I, havo en vwo)

Een app voor een camping bewaart van elke gast de naam, het plaatsnummer en de datum van vertrek. De receptie zoekt de hele dag op plaatsnummer. Op elke plaats staat één gast. Kies een lijst van dictionaries of een dictionary met het plaatsnummer als sleutel. Geef twee redenen.

### Antwoord

- (1) Een dictionary met het plaatsnummer als sleutel, want je zoekt steeds op dat nummer en dat gaat in één keer.
- (1) Een plaatsnummer komt maar één keer voor, dus er wordt niets overschreven. Ook goed: als waarde past een kaart met alle gegevens van de gast.

## C4.1-1 (T1, havo en vwo)

Reken `01011010` om naar decimaal. Schrijf ook 41 als byte. Laat zien hoe je eraan komt.

### Antwoord

- (1) 64 + 16 + 8 + 2
- (1) 90
- (1) 41 = 32 + 8 + 1, dus `00101001`.

## C4.1-2 (T2, havo en vwo)

Een slot heeft een rij schakelaars die elk aan of uit staan. Er moeten minstens 1000 verschillende codes zijn. Hoeveel schakelaars zijn er minstens nodig? Laat je berekening zien.

### Antwoord

- (1) Met n schakelaars zijn er 2 tot de macht n codes.
- (1) 9 schakelaars geven er 512, en dat is te weinig.
- (1) 10 schakelaars geven er 1024, dus 10 is genoeg.

## C4.1-3 (I, havo en vwo)

Niels zegt: "Zet je een 0 achter een binair getal, dan wordt het tien keer zo groot." Beoordeel dat met een berekening voor `110` en leg uit wat er met de waarde van elke 1 gebeurt.

### Antwoord

- (1) Niet waar: `110` is 4 + 2 = 6 en `1100` is 8 + 4 = 12. Het wordt twee keer zo groot.
- (1) Elke 1 schuift één plek naar links, en die plek telt twee keer zoveel.

## C4.1-4 (R, havo en vwo)

Hoeveel verschillende getallen kun je met één byte maken?

- A. 128
- B. 255
- C. 256

### Antwoord

- (1) C

**Veelgemaakte fout.** B kiezen: 255 is het grootste getal, maar 0 telt ook mee.

## C4.2-1 (T1, havo en vwo)

Schrijf `11010011` hexadecimaal. Reken daarna `3E` om naar decimaal.

### Antwoord

- (1) `1101` is D en `0011` is 3, dus `D3`.
- (1) 3 × 16 + 14 = 62.

## C4.2-2 (T2, havo en vwo)

Een pagina heeft de kleur `#FFA000`. Hoe sterk zijn rood, groen en blauw, van 0 tot en met 255? Je wilt groen half zo sterk maken. Wat wordt de kleurcode?

### Antwoord

- (1) Rood is 255 en blauw is 0.
- (1) Groen is 10 × 16 = 160.
- (1) De helft is 80, en dat is `50`. De code wordt `#FF5000`.

## C4.2-3 (R, havo en vwo)

Waarom past één hexadecimaal teken precies bij vier bits?

### Antwoord

- (1) Met vier bits kun je 16 verschillende groepjes maken.
- (1) Er zijn ook 16 hexadecimale tekens: 0 tot en met 9 en A tot en met F.

## C4.3-1 (T1, havo en vwo)

Een byte is geschreven in twee-complement.

1. Welk getal is `11110101`?
2. Schrijf −13 als byte. Laat je stappen zien.

### Antwoord

- (1) 1: −128 + 64 + 32 + 16 + 4 + 1 = −11.
- (1) 2: 13 is `00001101`, en omgedraaid is dat `11110010`.
- (1) 2: plus 1 geeft `11110011`.

**Veelgemaakte fout.** De 1 vergeten op te tellen, of alleen de eerste bit van 13 op 1 zetten.

## C4.3-2 (I, havo en vwo)

```python
bedrag = 0.7 + 0.1
if bedrag == 0.8:
    print("gepast")
else:
    print("niet gepast")
```

Er komt `niet gepast` op het scherm. Een klasgenoot zegt: "De computer kan niet rekenen." Leg uit wat er echt aan de hand is en verbeter de voorwaarde.

### Antwoord

- (1) De computer bewaart een kommagetal in een vast aantal bits. 0,7 en 0,1 passen daar niet precies in.
- (1) De som wijkt daardoor een heel klein beetje af van 0.8, en `==` kijkt of het precies gelijk is.
- (1) `if round(bedrag, 2) == round(0.8, 2):`. Ook goed: vergelijken met een kleine marge.

## C4.3-3 (T2, vwo)

Een spel bewaart de score in één byte met twee-complement. Een speler heeft 120 punten en haalt er 10 bij. Welke score staat er dan? Leg uit waarom, met het bereik van zo'n byte.

### Antwoord

- (1) Het bereik is −128 tot en met 127, dus 130 past niet.
- (1) De bits van 130 zijn `10000010`. Ook goed: na 127 telt de byte verder vanaf −128, of 130 − 256.
- (1) Er staat −126, want −128 + 2 = −126. Dit heet overloop.

## C4.4-1 (T1, havo en vwo)

Een foto is 200 pixels breed en 150 pixels hoog. Elke pixel heeft drie bytes, zonder compressie. Hoeveel bytes is de foto? Wat betekenen de drie bytes?

### Antwoord

- (1) 200 × 150 × 3 = 90 000 bytes.
- (1) De hoeveelheid rood, groen en blauw licht.

## C4.4-2 (T1, havo en vwo)

Een plaatje is 5 pixels breed: 1 is zwart en 0 is wit. De bits zijn `0111010001011101000001110`. Hoe hoog is het plaatje? Schrijf de rijen onder elkaar.

### Antwoord

- (1) 25 bits gedeeld door 5 is 5 pixels hoog.
- (1) `01110`, `10001`, `01110`, `10000`, `01110`.

## C4.4-3 (T2, havo en vwo)

Een e-reader laat grijze beelden zien van 600 bij 800 pixels. De maker gaat van 4 naar 8 bits per pixel. Hoeveel tinten waren er en hoeveel worden het er? Hoeveel keer zo groot wordt een beeld? Reken ook de oude en de nieuwe grootte in bytes uit.

### Antwoord

- (1) Van 2⁴ = 16 naar 2⁸ = 256 tinten.
- (1) Het aantal bits per pixel verdubbelt, dus een beeld wordt twee keer zo groot.
- (1) Van 240 000 naar 480 000 bytes.

**Veelgemaakte fout.** Denken dat het beeld 16 keer zo groot wordt, omdat er 16 keer zoveel tinten zijn.

## C4.5-1 (T1, havo en vwo)

Een opname duurt 20 seconden, met 8000 samples per seconde, 2 bytes per sample en 1 kanaal. Hoeveel bytes is de opname zonder compressie?

### Antwoord

- (1) 20 × 8000 = 160 000 samples.
- (1) 160 000 × 2 = 320 000 bytes.

## C4.5-2 (T2, havo en vwo)

Een meetapparaat neemt een hondenfluitje op. De toon is 22 000 Hz. Het apparaat meet 40 000 keer per seconde. Is dat genoeg? Leg uit met de regel, en noem een samplefrequentie die wel genoeg is.

### Antwoord

- (1) De regel: meet meer dan twee keer de hoogste toon.
- (1) 2 × 22 000 = 44 000, en 40 000 is minder. Het is dus niet genoeg.
- (1) Een waarde boven 44 000, bijvoorbeeld 48 000.

## C4.5-3 (R, havo en vwo)

Wat is de samplefrequentie, en wat is de bitdiepte van een geluidsopname?

### Antwoord

- (1) De samplefrequentie is het aantal metingen per seconde.
- (1) De bitdiepte is het aantal bits per meting. Dat bepaalt hoeveel niveaus er zijn.

## C4.6-1 (T1, havo en vwo)

Een rij pixels wordt opgeslagen als stukken: om en om wit en zwart, altijd beginnend met wit. Wat staat er bij `3 5 1 3`? En hoe schrijf je `ZZZZWWWWWWZZ` als stukken?

### Antwoord

- (1) `WWWZZZZZWZZZ`
- (1) `0 4 6 2`: de rij begint met zwart, dus het eerste witte stuk is 0 lang.

## C4.6-2 (T1, havo en vwo)

Een app verstuurt berichten met deze code: `ja` is 0, `nee` is 10, `later` is 110 en `bel mij` is 111. Lees `0101100`. Hoeveel bits kost het bericht `ja ja later ja`?

### Antwoord

- (1) `ja nee later ja`
- (1) 1 + 1 + 3 + 1 = 6 bits.

## C4.6-3 (I, havo en vwo)

Een notaris wil contracten kleiner bewaren en kiest compressie met verlies, "want dat wordt het kleinst". Beoordeel die keuze en zeg welke compressie wel past. Noem ook een bestand waarbij verlies wel kan, met een reden.

### Antwoord

- (1) Een slechte keuze: bij verlies krijg je het origineel niet precies terug, en in een contract telt elk teken.
- (1) Zonder verlies past hier: het bestand wordt kleiner en komt precies terug.
- (1) Een foto, muziek of video: daar mis je de weggelaten details nauwelijks.

## C4.6-4 (I, havo en vwo)

Waarom wordt een foto van gras met run-length nauwelijks kleiner, en een zwart-witte tekening wel?

### Antwoord

- (1) In een foto van gras zijn pixels naast elkaar bijna nooit precies gelijk. Er zijn dan heel veel korte stukken om op te slaan.
- (1) In een tekening staan lange stukken met dezelfde kleur, en elk stuk kost maar één getal.

## C5.1-1 (T1, havo en vwo)

**honden**

| hond_id | naam | baas_id |
| --- | --- | --- |
| 1 | Bas | 12 |
| 2 | Luna | 10 |
| 3 | Bas | 10 |

**bazen**

| baas_id | naam | plaats |
| --- | --- | --- |
| 10 | Eva | Assen |
| 12 | Jan | Emmen |

Wat is de primaire sleutel van `honden`? In welke plaats woont hond 3?

### Antwoord

- (1) `hond_id`. De naam kan niet, want Bas komt twee keer voor.
- (1) Hond 3 heeft `baas_id` 10. Dat is Eva, dus Assen.

## C5.1-2 (I, havo en vwo)

Een zangschool bewaart alles in één tabel: per les de datum, de naam van de leerling en het telefoonnummer van de leerling. Een leerling krijgt een nieuw nummer. Leg uit wat er mis kan gaan en hoe twee tabellen dat oplossen.

### Antwoord

- (1) Het nummer staat bij elke les van die leerling. Vergeet je er één, dan staan er twee verschillende nummers.
- (1) Zet leerlingen in een eigen tabel met een primaire sleutel: het nummer staat dan op één plek.
- (1) In de tabel met lessen staat alleen een verwijzing naar de leerling.

## C5.1-3 (R, havo en vwo)

Wat is een primaire sleutel?

### Antwoord

- (1) De kolom waarvan elke waarde maar één keer voorkomt, zodat je elke rij precies kunt aanwijzen.

## C5.2-1 (T1, havo en vwo)

**bergen**

| naam | land | hoogte |
| --- | --- | --- |
| Zugspitze | Duitsland | 2962 |
| Eiger | Zwitserland | 3967 |
| Matterhorn | Zwitserland | 4478 |
| Watzmann | Duitsland | 2713 |

```sql
SELECT naam
FROM bergen
WHERE land = 'Duitsland' AND hoogte > 2800;
```

Schrijf het resultaat op. Wat komt eruit als je `AND hoogte > 2800` weghaalt?

### Antwoord

- (1) Eén rij: Zugspitze.
- (1) Twee rijen: Zugspitze en Watzmann. Zonder `AND` hoeft een rij aan minder te voldoen.

## C5.2-2 (T1, havo en vwo)

De tabel `fietsen` heeft de kolommen `fiets_id`, `merk`, `kleur` en `prijs`. Schrijf een zoekopdracht die het merk en de prijs geeft van alle rode fietsen van hoogstens 300 euro.

### Antwoord

- (1) `SELECT merk, prijs`
- (1) `FROM fietsen`
- (1) `WHERE kleur = 'rood' AND prijs <= 300;`

**Veelgemaakte fout.** `rood` zonder aanhalingstekens, of `==` zoals in Python.

## C5.2-3 (R, havo en vwo)

Welk deel van een zoekopdracht kiest de rijen?

- A. `SELECT`
- B. `FROM`
- C. `WHERE`

### Antwoord

- (1) C

## C5.3-1 (T1, havo en vwo)

**ritten**

| rit_id | lijn | reizigers |
| --- | --- | --- |
| 1 | 5 | 40 |
| 2 | 8 | 12 |
| 3 | 5 | 25 |
| 4 | 5 | 31 |
| 5 | 8 | 50 |

Schrijf het resultaat op van elke zoekopdracht.

1. `SELECT rit_id FROM ritten WHERE lijn = 5 ORDER BY reizigers DESC;`
2. `SELECT lijn, COUNT(*) FROM ritten GROUP BY lijn;`

### Antwoord

- (1) 1: de ritten 1, 4 en 3, in die volgorde.
- (1) 2: twee rijen: lijn 5 met 3, en lijn 8 met 2.

## C5.3-2 (T2, havo en vwo)

Een festival heeft een tabel `kaarten` met de kolommen `kaart_id`, `dag` en `soort`. Schrijf een zoekopdracht die per dag telt hoeveel kaarten van de soort `vip` er zijn verkocht.

### Antwoord

- (1) `SELECT dag, COUNT(*) FROM kaarten`
- (1) `WHERE soort = 'vip'`
- (1) `GROUP BY dag;`, na de `WHERE`.

## C5.4-1 (T2, havo en vwo)

De tabel `boeken` heeft de kolommen `boek_id`, `titel` en `schrijver_id`. De tabel `schrijvers` heeft `schrijver_id`, `naam` en `land`. Schrijf een zoekopdracht die de titels geeft van alle boeken van schrijvers uit België.

### Antwoord

- (1) `SELECT boeken.titel FROM boeken`
- (1) `JOIN schrijvers ON boeken.schrijver_id = schrijvers.schrijver_id`
- (1) `WHERE schrijvers.land = 'België';`

## C5.4-2 (I, havo en vwo)

**kamers**

| kamer_id | naam |
| --- | --- |
| 1 | Zee |
| 2 | Duin |
| 3 | Bos |

**boekingen**

| boeking_id | kamer_id | gast |
| --- | --- | --- |
| 7 | 1 | Ali |
| 8 | 3 | Mies |
| 9 | 1 | Tom |

```sql
SELECT kamers.naam, boekingen.gast
FROM kamers
JOIN boekingen ON kamers.kamer_id = boekingen.kamer_id;
```

De eigenaar zegt: "Hiermee zie ik al mijn kamers." Beoordeel dat. Hoeveel rijen komen eruit?

### Antwoord

- (1) Er komen drie rijen uit: Zee twee keer en Bos één keer.
- (1) Niet waar: Duin ontbreekt.
- (1) Duin heeft geen boeking, en een `JOIN` geeft alleen rijen die een partner hebben in de andere tabel.

## C5.4-3 (T1, havo en vwo)

Bij een zoekopdracht staat `JOIN klassen ON leerlingen.klas_id = klassen.klas_id`. Leg uit wat het deel na `ON` doet. Wat gebeurt er als je dat deel vergeet?

### Antwoord

- (1) Het zegt welke rijen bij elkaar horen: een leerling hoort bij de klas met hetzelfde `klas_id`.
- (1) Zonder `ON` wordt elke leerling aan elke klas gekoppeld, zonder foutmelding. Je krijgt dan veel te veel rijen.

## C5.5-1 (T2, havo en vwo)

De directeur van een zwembad vraagt: "Is het druk op zaterdag?" De tabel `bezoeken` heeft de kolommen `bezoek_id`, `dag` en `uur`. Maak de vraag precies en schrijf er een zoekopdracht bij.

### Antwoord

- (1) Een precieze vraag, bijvoorbeeld: "Hoeveel bezoeken zijn er op zaterdag?" of "Hoeveel bezoeken zijn er per dag?"
- (1) Een zoekopdracht met `COUNT(*)` en `FROM bezoeken`.
- (1) De voorwaarde of de groep past bij de vraag: `WHERE dag = 'zaterdag'` of `GROUP BY dag`.

## C5.5-2 (I, havo en vwo)

Een query geeft een antwoord zonder foutmelding. Sara zegt: "Dan klopt het antwoord." Leg uit waarom dat niet zo hoeft te zijn en noem een manier om het antwoord te controleren.

### Antwoord

- (1) De database voert uit wat er staat, niet wat je bedoelt. Een verkeerde voorwaarde geeft ook gewoon een antwoord.
- (1) Een tweede weg naar hetzelfde antwoord, bijvoorbeeld een paar rijen met de hand natellen, of kijken of de groepen samen het totaal geven.

## C5.6-1 (T1, havo en vwo)

In `prijzen.csv` staat onder de kolomnamen `product` en `prijs` de rij `melk` en `2`. In `prijzen.json` staat `[{"product": "melk", "prijs": 2}]`. Een programma leest het eerste met `csv.DictReader` in `a` en het tweede met `json.load` in `b`, allebei als lijst. Wat geeft `a[0]["prijs"] * 3`? En `b[0]["prijs"] * 3`?

### Antwoord

- (1) `"222"`: uit een CSV komt altijd tekst.
- (1) `6`: in JSON is 2 zonder aanhalingstekens een getal.

## C5.6-2 (T2, havo en vwo)

Kies bij elke situatie CSV of JSON en geef een reden.

1. Een lijst van 2000 leden, elk met een naam, een plaats en een geboortejaar. De penningmeester opent het bestand in een rekenblad.
2. Bestellingen, elk met een klant en een eigen aantal producten. Een webwinkel leest ze in.

### Antwoord

- (1) 1: CSV, want de gegevens zijn plat: elke cel heeft één waarde. Een rekenblad kan het openen.
- (1) 2: JSON, want in elke bestelling zit weer een lijst met producten.

## C5.6-3 (R, havo en vwo)

In welke vorm staat elke waarde tussen een openingstag en een sluittag?

- A. CSV
- B. JSON
- C. XML

### Antwoord

- (1) C

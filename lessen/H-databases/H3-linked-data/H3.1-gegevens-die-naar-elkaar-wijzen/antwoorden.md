# Antwoorden H3.1: Gegevens die naar elkaar wijzen

## Opdracht 0

(T2) Vijf knopen: Sam, Utrecht, Noor, Houten, Rijnoord. Pijlen: Sam woont in Utrecht, Noor woont in Houten, Sam is trainer van Rijnoord, Rijnoord ligt in Utrecht. De meeste tweetallen tekenen één Sam en één Utrecht. Dan lijkt het of de trainer in Utrecht woont.

(I) Antwoord op de vraag: je weet misschien dat de trainer in Utrecht woont, maar je weet het niet zeker. De twee Sams kunnen twee mensen zijn. Bij Utrecht is de koppeling wel veilig (dezelfde stad). Dat verschil is de ontdekking van de les.

## Opdracht 1

(T1) Vijf knopen: leerling7, "Daan", klas4b, leerling9, "Yara". klas4b staat één keer, met twee pijlen die erop uitkomen. Wie klas4b twee keer tekent, krijgt zes knopen: dat is fout, want hetzelfde adres is hetzelfde ding.

## Opdracht 2

**a.** (T1) leerling5 en leerling31.
**b.** (T1) Hun woonplaats: leerling5 woont in zwolle, leerling31 in houten.
**c.** (T1) Zes: leerling5, "Mees", zwolle, klas4a, leerling31, houten.
**d.** (T1) "Mees".

Veelgemaakte fout bij c: de waarde "Mees" vergeten (dan vijf), of klas4a twee keer tellen (dan zeven).

## Opdracht 3

**a.** (T1) `ex:leerling9 ex:woontIn ex:zeist .`
**b.** (T1) `ex:klas4b ex:naam "4B" .`
**c.** (T1) `ex:leerling31 ex:naam "Noor" .`

Veelgemaakte fouten: de punt vergeten, aanhalingstekens om een ding zetten (`"ex:zeist"`), of geen aanhalingstekens om een waarde.

## Opdracht 4

**a.** (I) Dat weet je niet. De adressen zijn verschillend (`leerling12` en `trainer3`), dus de computer gaat uit van twee dingen. Alleen als iemand zegt dat ze hetzelfde zijn (opdracht 5b), of als beide bronnen hetzelfde adres gebruiken, kent de computer ze als één.
**b.** (I) De computer ziet twee steden: `ex:utrecht` en `ex:utrecht_stad`. De gegevens van de derde bron hangen dus niet aan de gegevens van de school. Oplossing: allebei hetzelfde adres gebruiken (`ex:utrecht`), of een extra feit dat zegt dat ze hetzelfde zijn.

## Opdracht 5

**a.** (T2)
```turtle
ex:leerling5 ex:naam "Mees" ;
    ex:woontIn ex:zwolle ;
    ex:zitInKlas ex:klas4a .
```
De puntkomma betekent: zelfde onderwerp, nieuw predicaat en object. Alleen de laatste regel eindigt met een punt.

**b.** (T2) `ex:utrecht_stad owl:sameAs ex:utrecht .` (met `@prefix owl: <http://www.w3.org/2002/07/owl#> .` erbij; bron: W3C, OWL 2 Web Ontology Language, 2012.)

**c.** (I) Bijvoorbeeld: spelling en hoofdletters ("Utrecht", "utrecht", "Utr."), en twee plaatsen met dezelfde naam (er zijn meer plaatsen met een naam die elders ook voorkomt). Tekst vergelijken is gokken; een adres is afgesproken.

## Opdracht 6

**a.** (T1) Uitvoer: `leerling12` en `leerling7`, elk op een eigen regel.

**b.** (T2)
```python
for feit in triples:
    if feit[1] == "woontIn" and feit[2] == "utrecht":
        for ander in triples:
            if ander[0] == feit[0] and ander[1] == "naam":
                print(ander[2])
```
Uitvoer: `Sam` en `Daan`. De binnenste lus zoekt bij hetzelfde onderwerp de triple met predicaat `naam`.

**c.** (T2)
```python
dingen = []
for feit in triples:
    for stuk in [feit[0], feit[2]]:
        if stuk not in dingen:
            dingen.append(stuk)
print(len(dingen))
```
Uitkomst: 9 (leerling12, Sam, utrecht, leerling31, Noor, houten, leerling7, Daan, rijnoord).

## Controlemomenten en exit-ticket

- Controle 1 (slide 9): (T1) C, woontIn.
- Controle 2 (slide 11): (R) A, "Sam".
- Controle 3 (slide 12): (R) B, hetzelfde adres gebruiken.
- Controle 4 (slide 14): (T1) D, leerling31 woont in houten.
- Controle 5 (slide 16): (T1) C, 5 knopen.

## Exit-ticket

1. (T1) Doel 1 en 3. `ex:leerling5 ex:zitInKlas ex:klas4a .` Veelgemaakte fouten: de punt vergeten, onderwerp en object omdraaien (`ex:klas4a ex:zitInKlas ex:leerling5 .`), of aanhalingstekens om `ex:klas4a` zetten.
2. (T2) Doel 2. Ze gebruiken allebei hetzelfde adres, bijvoorbeeld `ex:zwolle`. Een naam alleen is niet genoeg. Veelgemaakte fouten: "de computer ziet dat de namen gelijk zijn" (een naam is geen adres) en "de computer gokt".
3. Eigen antwoord, geen label. Gebruik deze antwoorden voor de start van H3.2.

# Antwoorden D1.16: Dictionaries: opzoeken op naam

Alle code is uitgevoerd met Python 3.13. Foutmeldingen zijn die van Python 3.11 en nieuwer.

## Ontdekken (slide 3 en 4)

- Het cijfer van Daan is 5.5. Opzoeken kost twee stappen: eerst de index van Daan zoeken in `namen` (index 2), dan met die index kijken in `cijfers`.
- Nadat Noor uit `namen` is gehaald, heeft Daan index 1. Op index 1 van `cijfers` staat 8.0. Het programma geeft dus het cijfer van Noor, zonder foutmelding.
- Op het wisbordje: elke schrijfwijze waarin de naam en het cijfer bij elkaar staan is goed, bijvoorbeeld `Daan: 5.5` of `Daan → 5.5`.

## Opdracht 1

**a.** (T1) Uitvoer: `7`. De dictionary is nu `{"appel": 12, "banaan": 7, "koek": 18}`. De sleutel `koek` bestond al, dus de waarde is veranderd.

**b.** (T1) `{"appel": 11, "banaan": 7, "koek": 18, "wrap": 5}`. De sleutel `wrap` bestond nog niet en komt erbij. Bij `appel`: eerst rechts uitrekenen (12 - 1 = 11), dan bewaren bij dezelfde sleutel.

**c.** (T1) Uitvoer: `10 11`. De sleutel `peer` zit er niet in, dus de voorwaarde is False en het blok onder `else` maakt het paar `"peer": 10`. De laatste regel staat buiten de `if` en wordt altijd uitgevoerd.

Veelgemaakte fouten:

- "KeyError": de leerling leest `voorraad["peer"] = 10` als opzoeken. Het is een toekenning, en die mag ook bij een sleutel die nog niet bestaat.
- `10 12`: de leerling begint weer bij de dictionary van regel 1 en vergeet de verandering uit 1b.
- Alleen `10`, of niets: de leerling denkt dat de laatste regel bij het `else`-blok hoort. Hij springt niet in.

## Opdracht 2

**a.** (T1) `Brussel`

**b.** (T1) `Madrid`. De dictionary heeft daarna 4 paren. De eerste toekenning voegt Spanje toe, de tweede verandert de waarde. Er komt geen tweede paar met Spanje.

**c.** (T2) Een foutmelding. De laatste regel is:

```text
KeyError: 'belgië'
```

**d.** (T2) `nee`. `in` kijkt of iets een sleutel is. Parijs is een waarde.

**e.** (T2) Een foutmelding. De laatste regel is:

```text
KeyError: 0
```

**f.** (I) Bij c: de sleutel moet teken voor teken gelijk zijn, en `belgië` met een kleine letter is een andere tekst dan `België`. Bij e: een dictionary heeft geen indexen. Python zoekt een sleutel die 0 heet, en die is er niet.

Veelgemaakte fout bij e: `Amsterdam`. De leerling behandelt de dictionary als een lijst.

## Opdracht 3

**a.** (T1) Eén mogelijke oplossing:

```python
prijzen = {"cola": 2.5, "thee": 2.0, "tosti": 3.5}
keuze = input("Wat wil je bestellen? ")
if keuze in prijzen:
    print("Dat kost", prijzen[keuze], "euro")
else:
    print("Dat hebben we niet")
```

Met `tosti`: `Dat kost 3.5 euro`. Met `pizza`: `Dat hebben we niet`.

Let op: tussen de haken staat hier de variabele `keuze`, zonder aanhalingstekens. Python zoekt de sleutel die in dat vakje zit. Wie `prijzen["keuze"]` schrijft, zoekt de sleutel die letterlijk "keuze" heet.

Veelgemaakte fout: de prijs opzoeken vóór de `if`. Dan komt de `KeyError` toch, bij `pizza`.

**b.** (T1) Direct onder regel 1:

```python
prijzen["soep"] = 3.0
prijzen["tosti"] = 4.0
```

Met `soep`: `Dat kost 3.0 euro`. Met `tosti`: `Dat kost 4.0 euro`.

**c.** (T2)

1. Eén mogelijke oplossing, al met de verbetering van vraag 3 erin:

   ```python
   prijzen = {"cola": 2.5, "thee": 2.0, "tosti": 3.5}
   prijzen["soep"] = 3.0
   prijzen["tosti"] = 4.0
   keuze = input("Wat wil je bestellen? ")
   keuze = keuze.lower()
   if keuze in prijzen:
       aantal = int(input("Hoeveel? "))
       totaal = aantal * prijzen[keuze]
       print("Dat kost", totaal, "euro")
   else:
       print("Dat hebben we niet")
   ```

   Met `tosti` en `3`: `Dat kost 12.0 euro`.

2. Zonder de regel met `.lower()` print het programma `Dat hebben we niet`. De sleutel is `cola`, en `Cola` is een andere tekst. Er komt geen foutmelding, omdat de `if` met `in` dat opvangt.
3. De regel `keuze = keuze.lower()` maakt van de invoer kleine letters voordat je zoekt. `.lower()` verandert de tekst in het vakje niet (een tekst kun je niet veranderen), maar geeft een nieuwe tekst terug; daarom staat er `keuze =` voor. Dat is stap 5 van D1.15. Veelgemaakte fout, ook daar: `keuze.lower()` op een eigen regel, zonder de uitkomst te bewaren.

## Opdracht 4

**a.** (T1) Lijst: de volgorde is belangrijk en je zoekt op dag 1, dag 2, enzovoort.

**b.** (T1) Dictionary: je zoekt op naam.

**c.** (T1) Lijst: het gaat om de volgorde.

**d.** (T1) Dictionary: bij elke naam hoort een aantal, en je zoekt op naam.

**e.** (T1) Lijst: de volgorde is de zin.

**f.** (T1) Dictionary: je zoekt op de naam van het product.

**g.** (I) Voorbeeld van een goed antwoord: gaat het om de volgorde, of zoek je op een nummer, dan kies je een lijst. Hoort bij elke naam een waarde en zoek je op die naam, dan kies je een dictionary.

Punten om op te letten: de leerling noemt hoe je opzoekt (met een index of met een naam), en niet alleen wat erin zit.

**h.** (T2) Bijvoorbeeld:

```python
doelpunten = {"Sam": 3, "Noor": 5, "Daan": 0}
doelpunten["Noor"] = doelpunten["Noor"] + 1
```

## Opdracht 5

**a.** (T2)

| ronde | `stem` | sleutel bestaat al? | `telling` na deze ronde |
| --- | --- | --- | --- |
| 1 | "pizza" | nee | `{"pizza": 1}` |
| 2 | "friet" | nee | `{"pizza": 1, "friet": 1}` |
| 3 | "pizza" | ja | `{"pizza": 2, "friet": 1}` |
| 4 | "sushi" | nee | `{"pizza": 2, "friet": 1, "sushi": 1}` |
| 5 | "pizza" | ja | `{"pizza": 3, "friet": 1, "sushi": 1}` |
| 6 | "friet" | ja | `{"pizza": 3, "friet": 2, "sushi": 1}` |

**b.** (T2) Uitvoer: `{'pizza': 3, 'friet': 2, 'sushi': 1}`. De rest van het programma hoeft niet aangepast: een nieuwe keuze krijgt vanzelf een eigen paar, omdat het blok onder `else` die sleutel aanmaakt. Dat is de kracht van dit patroon: je hoeft vooraf niet te weten welke antwoorden er komen.

**c.** (I) Het programma stopt al in de eerste ronde, bij de stem "pizza":

```text
KeyError: 'pizza'
```

Eerst rechts uitrekenen: Python wil `telling["pizza"]` opzoeken om er 1 bij op te tellen. De dictionary is nog leeg, dus die sleutel bestaat niet. De toekenning links komt nooit aan de beurt. Daarom moet de eerste stem voor iets een eigen regel krijgen: `telling[stem] = 1`.

## Opdracht 6

**a.** (T1)

```text
Sam 6.5
Noor 8.0
Daan 5.5
Yara 7.0
```

De lusvariabele `naam` krijgt elke ronde een sleutel. De waarde zoek je daarna op met `cijfers[naam]`. De paren komen in de volgorde waarin ze in de dictionary zijn gezet.

**b.** (T2)

```python
totaal = 0
for naam in cijfers:
    totaal = totaal + cijfers[naam]
print(totaal / len(cijfers))
```

Uitvoer: `6.75` (27.0 gedeeld door 4).

**c.** (T2)

```python
hoogste = 0
beste = ""
for naam in cijfers:
    if cijfers[naam] > hoogste:
        hoogste = cijfers[naam]
        beste = naam
print(beste)
```

Uitvoer: `Noor`.

Veelgemaakte fout: alleen `hoogste` bijhouden. Dan weet je aan het eind wel dat het hoogste cijfer 8.0 is, maar niet meer van wie.

Over de startwaarde: D1.14 leert "begin met het eerste element", omdat 0 misgaat bij negatieve getallen. Een dictionary heeft geen eerste element dat je met een index pakt. Hier is 0 veilig, omdat een cijfer nooit lager is dan 0. Het werkblad zegt dat erbij; vraag een leerling die het overslaat wat er bij temperaturen onder nul zou gebeuren.

**d.** (I) `cijfers["Daan"]` geeft het cijfer in één stap. Een dictionary zoekt zelf de sleutel op. Een lus heb je alleen nodig als je alle paren langs wilt.

## Opdracht 7

(I) Eén mogelijke oplossing:

```python
woorden = {"hond": "dog", "kat": "cat", "vis": "fish"}
woord = input("Nederlands woord (of stop): ")
while woord != "stop":
    if woord == "vergeet":
        weg = input("Welk woord moet weg? ")
        if weg in woorden:
            del woorden[weg]
            print("Vergeten.")
        else:
            print("Dat woord kende ik al niet.")
    elif woord in woorden:
        print("Engels:", woorden[woord])
    else:
        vertaling = input("Dat ken ik niet. Wat is de vertaling? ")
        woorden[woord] = vertaling
    woord = input("Nederlands woord (of stop): ")
print("Ik ken nu", len(woorden), "woorden.")
```

Voor je `del` gebruikt, controleer je met `in` of de sleutel bestaat. `del` met een sleutel die er niet is, geeft ook een `KeyError`.

De regel met `input` staat er twee keer: één keer voor de start en één keer als stap in het blok, zoals bij de `while`-lussen uit D1.7.

## Exit-ticket

1. (T1) Doel 1 en 2. `{"Sam": 4, "Noor": 5, "Daan": 1}`. Sam bestond al en is veranderd, Daan is erbij gekomen. Veelgemaakte fouten: twee keer Sam opschrijven, want een sleutel komt maar één keer voor; of de oude waarde 3 laten staan.
2. (T1) Doel 3. Python stopt met `KeyError: 'Yara'`, want de sleutel Yara bestaat niet. Voorkomen: eerst vragen met `if "Yara" in punten:` en alleen in dat blok opzoeken. Veelgemaakte fouten: "0 of niets" (de leerling denkt dat een sleutel die er niet is een standaardwaarde heeft) en "een `IndexError`" (de fout van een lijst).
3. (T2) Eindtermen B2 en C3. Een dictionary. Je zoekt de prijs op met de naam van het product, niet met een index.
4. Eigen antwoord. Gebruik deze antwoorden voor de start van D1.17.

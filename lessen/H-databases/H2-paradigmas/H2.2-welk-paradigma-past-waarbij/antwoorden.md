# Antwoorden H2.2: Welk paradigma past bij welke toepassing?

Bij de keuzeopdrachten telt de reden. Er is niet één goed antwoord: een leerling die een andere vorm kiest en dat verdedigt met de drie vragen, heeft het goed. Een leerling die kiest "omdat het kan", heeft het niet goed.

## Opdracht 1

(T1) | vraag | antwoord |
| --- | --- |
| 1. Lijken alle profielen op elkaar? | Nee, een profiel heeft soms een lijst talen of een website, en soms niet |
| 2. Wat gebeurt het vaakst? | Eén profiel helemaal lezen |
| 3. Hoe erg is een tegenspraak? | Mild: een verkeerde bio is vervelend, niet ernstig |
| **Vorm** | **Document** |

## Opdracht 2

| onderdeel | vorm | reden 1 | reden 2 |
| --- | --- | --- | --- |
| Foto's met tags (T2) | document | elke foto heeft eigen vakjes (plaats, link, lijst tags) | je leest één foto met al zijn tags in één keer |
| Wie wie volgt, en via via (T2) | graaf | de verbindingen zijn het gegeven | het aantal stappen ligt niet vooraf vast |
| Abonnementen en betalingen (T2) | tabel | veel gelijke rijen die je telt en optelt | een betaling mag niet tegenspreken, regels als in H1.6 |

Veelgemaakte fouten:

- Alles document "omdat een app flexibel moet zijn": vraag naar vraag 3 bij de betalingen.
- Alles graaf "omdat alles met alles verbonden is": vraag naar vraag 2. Een betaling optellen heeft geen lijnen nodig.
- Bij de tags een tabel kiezen met "tags in een eigen tabel": dat kan en is goed te verdedigen. Vraag dan wat het kost om één foto met al zijn tags te tonen (koppelen) en of de vakjes per foto verschillen.

## Opdracht 3

**a.** (T1) **30 plekken**, in elk document een.

**b.** (T1) **1 plek**: de rij van 4H in `klassen`. De leerlingen wijzen naar hun klas, dus ze nemen de nieuwe mentor vanzelf mee.

**c.** (T1) Er staan nu 28 leerlingen met mentor Bakker en 2 met mentor Jansen, allebei in 4H. De klas heeft twee mentoren, en niemand merkt het: een document is alleen tekst. Dit is de redundantie uit H1.4.

**d.** (I) Maak een apart document per klas: `{"klas": "4H", "mentor": "Bakker"}`, en zet in elke leerling alleen `{"naam": "Sam", "klas": "4H"}`. Bij een nieuwe mentor pas je **1 plek** aan. De prijs: om een leerling met zijn mentor te tonen heb je **2 opzoekingen** nodig, eerst de leerling, dan het klasdocument. Je hebt de koppeling teruggekregen. Een leerling die dit ziet, ziet dat een document met verwijzingen op een tabel gaat lijken. Dat is een goed inzicht en geen fout.

## Opdracht 4 (havo)

**a.** (T2) **Tabel.** Veel gelijke rijen (lokaal, uur, les) die je telt en optelt, en een dubbele boeking mag niet voorkomen: dat bewaak je met regels, zoals in H1.6.

**b.** (T2) **Graaf.** De reis is een weg langs lijnen (stations en verbindingen), en je weet niet vooraf hoeveel stappen het zijn.

**c.** (T2) **Document.** Elk recept heeft eigen vakjes en je leest steeds één recept helemaal.

**d.** (T2) **Tabel.** Alle cijfers hebben dezelfde vakjes, je telt en vergelijkt veel rijen, en de regel "tussen 1 en 10" bewaakt de database (`CHECK`, H1.6).

## Opdracht 5 (vwo)

**a.** (T2)

| onderdeel | vorm | reden |
| --- | --- | --- |
| Films | document | een speelfilm en een documentaire hebben andere vakjes, en je leest één film helemaal |
| Kaartverkoop | tabel | stoelen en betalingen hebben vaste vakjes; een stoel mag niet twee keer verkocht zijn, en een betaling mag niet tegenspreken |
| Tips van vrienden | graaf | de verbindingen zijn het gegeven, en "vriend van een vriend" heeft een onbekend aantal stappen |

**b.** (I) Een goed advies noemt: (1) één vorm voor alles is eenvoudiger te beheren, (2) maar dan werkt een deel slecht: bijvoorbeeld de vriendentips in tabellen (een koppeling per stap) of de kaartverkoop in documenten (een kopie van de stoel kan tegenspreken), (3) twee of drie vormen kosten extra werk: gegevens moeten tussen de vormen kloppen (de film in het document en in de kaartverkoop), en het team moet alle vormen kennen. Streng nakijken op: een nadeel van elke keuze, niet alleen een voordeel.

## Opdracht 6

Alle code is uitgevoerd met Python 3.11 of nieuwer.

**a.** (T1)

```
Wijzigen
  Eva Lind wordt Eva Dekker, plekken in de documenten: 3
  Eva Lind wordt Eva Dekker, plekken in de tabel:      1
```

**b.** (T2) Eva Lind is ook auteur van *Nachtvlucht* (samen met Joris Kok). Dat zijn drie boeken: *Het stille meer*, *Sterrenkijken* en *Nachtvlucht*. In de tabel `auteurs` staat Eva Lind nog steeds één keer.

**c.** (T1) Met `OUD = "Joris Kok"` en `NIEUW = "Joris Smit"`: 

```
  Joris Kok wordt Joris Smit, plekken in de documenten: 2
  Joris Kok wordt Joris Smit, plekken in de tabel:      1
```

Joris Kok staat in *Nachtvlucht* en *De Stille Stad*.

**d.** (T2) De tabellen geven elke combinatie van auteur en review: 2 auteurs keer 2 reviews is 4 rijen. Dat is een bekend gevolg van koppelen (JOIN uit C5.4): wat op één plek hoort, komt in meer rijen terug, en het programma moet ze weer samenvoegen. In het document ligt het al samen: één opzoeking.

**e.** (T2)

```python
auteurs = {1: "Eva Lind", 2: "Tim Aarts", 3: "Lisa Mol", 4: "Joris Kok"}
boeken = [
    {"titel": "Het stille meer", "auteurs": [1], "reviews": [("Sam", 4), ("Daan", 5)]},
    {"titel": "Code en koffie", "auteurs": [2, 3], "reviews": [("Noor", 5), ("Yara", 3)]},
    {"titel": "Sterrenkijken", "auteurs": [1], "reviews": [("Milan", 4)]},
    {"titel": "Nachtvlucht", "auteurs": [1, 4], "reviews": [("Sam", 3)]},
    {"titel": "De Stille Stad", "auteurs": [4], "reviews": []},
]
auteurs[1] = "Eva Dekker"
```

Eva trouwt: **1 plek** (`auteurs[1]`). De pagina van *Code en koffie* kost nu **3 opzoekingen**: het boek, en daarna de namen van auteur 2 en 3 in `auteurs` (twee opzoekingen). Je hebt de kopie weg, maar de koppeling terug: dit lijkt op de tabellen.

## Exit-ticket

1. (R) Doel 1. Sterk (één): alles over één ding ligt bij elkaar; elk ding mag eigen vakjes hebben. Zwak (één): een kopie moet je overal bijhouden (Eva Lind); tellen over alle documenten vraagt een lus. Een leerling die een sterk punt van de tabel opschrijft, heeft de vraag niet gelezen: vraag opnieuw. Veelgemaakte fouten: twee sterke punten opschrijven zonder zwak punt, of "het is flexibel" zonder uitleg.
2. (T2) Doel 3. Een app met één ding tegelijk lezen en eigen vakjes, met een reden: een productpagina, een bericht, een recept, een profiel. Veelgemaakte fout: een document kiezen "omdat het modern is" of "omdat het kan", zonder de drie vragen.
3. (T1) Doel 2. Documenten: **12 plekken**. Tabel: **1 plek**. Veelgemaakte fouten: 12 en 12 (de leerling denkt dat de naam in de tabel ook bij elk boek staat), of 2 en 1 (het getal uit de les zonder te schalen naar 12 boeken).
4. Eigen antwoord, geen label. Gebruik deze antwoorden voor de start van H2.4.

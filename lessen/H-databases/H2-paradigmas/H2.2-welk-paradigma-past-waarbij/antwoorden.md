# Antwoorden H2.2: Welke soort database past bij welke toepassing?

Bij de keuzeopdrachten telt de reden. Er is niet één goed antwoord: een leerling die een andere vorm kiest en dat verdedigt met de drie vragen, heeft het goed. Een leerling die kiest "omdat het kan", heeft het niet goed.

## Opdracht 1

| vraag | antwoord |
| --- | --- |
| 1. Hebben alle profielen dezelfde vakjes? | Nee, een profiel heeft soms een lijst talen of een website, en soms niet |
| 2. Wat gebeurt het vaakst? | Eén profiel helemaal lezen |
| 3. Hoe erg is een tegenspraak? | Mild: een verkeerde bio is vervelend, niet ernstig |
| **Vorm** | **Document** |

## Opdracht 2

| onderdeel | vorm | reden 1 | reden 2 |
| --- | --- | --- | --- |
| Foto's met tags | document | elke foto heeft eigen vakjes (plaats, link, lijst tags) | je leest één foto met al zijn tags in één keer |
| Wie wie volgt, en via vrienden van vrienden | graaf | de verbindingen zijn het gegeven | het aantal stappen ligt niet vooraf vast |
| Abonnementen en betalingen | tabel | veel gelijke rijen die je telt en optelt | een betaling mag niet tegenspreken, regels als in H1.6 |

Veelgemaakte fouten:

- Alles document "omdat een app flexibel moet zijn": vraag naar vraag 3 bij de betalingen.
- Alles graaf "omdat alles met alles verbonden is": vraag naar vraag 2. Een betaling optellen heeft geen lijnen nodig.
- Bij de tags een tabel kiezen met "tags in een eigen tabel": dat kan en is goed te verdedigen. Vraag dan wat het kost om één foto met al zijn tags te tonen (koppelen) en of de vakjes per foto verschillen.

## Opdracht 3

**a.** **30 plekken**, in elk document een.

**b.** **1 plek**: de rij van 4H in `klassen`. De leerlingen wijzen naar hun klas, dus ze nemen de nieuwe mentor vanzelf mee.

**c.** Er staan nu 28 leerlingen met mentor Bakker en 2 met mentor Jansen, allebei in 4H. De klas heeft twee mentoren, en niemand merkt het: een document is alleen tekst. Dit is de redundantie uit H1.4.

**d.** Maak een apart document per klas, `{"klas": "4H", "mentor": "Bakker"}`, en zet in elke leerling alleen `{"naam": "Sam", "klas": "4H"}`. Bij een nieuwe mentor pas je dan **1 plek** aan.

**e.** **2 opzoekingen**: eerst de leerling, dan het klasdocument. Je hebt de koppeling terug. Wie ziet dat een document met verwijzingen op een tabel gaat lijken, heeft een goed inzicht.

## Opdracht 4 (havo)

**a.** **Tabel.** Veel gelijke rijen (lokaal, uur, les) die je telt en optelt, en een dubbele boeking mag niet voorkomen: dat bewaak je met regels, zoals in H1.6.

**b.** **Graaf.** De vraag gaat over lijnen: van schilder naar leraar en van leraar weer naar een andere schilder.

**c.** **Document.** Elk recept heeft eigen vakjes en je leest steeds één recept helemaal.

**d.** **Tabel.** Alle cijfers hebben dezelfde vakjes, je telt en vergelijkt veel rijen, en de regel "tussen 1 en 10" bewaakt de database (`CHECK`, H1.6).

## Opdracht 5 (vwo)

**a.**

| onderdeel | vorm | reden |
| --- | --- | --- |
| Films | document | een speelfilm en een documentaire hebben andere vakjes, en je leest één film helemaal |
| Kaartverkoop | tabel | stoelen en betalingen hebben vaste vakjes; een stoel mag niet twee keer verkocht zijn, en een betaling mag niet tegenspreken |
| Tips van vrienden | graaf | de verbindingen zijn het gegeven: je volgt lijnen van vriend naar vriend van een vriend, en elke stap verder zou in een tabel een extra koppeling kosten |

**b.** Een goed advies noemt: (1) één vorm voor alles is eenvoudiger te beheren, (2) maar dan werkt een deel slecht: bijvoorbeeld de vriendentips in tabellen (een koppeling per stap) of de kaartverkoop in documenten (een kopie van de stoel kan tegenspreken), (3) twee of drie vormen kosten extra werk: gegevens moeten tussen de vormen kloppen (de film in het document en in de kaartverkoop), en het team moet alle vormen kennen. Streng nakijken op: een nadeel van elke keuze, niet alleen een voordeel.

## Opdracht 6

Uitgevoerd met Python 3.11.

**a.**

```
  Eva Lind wordt Eva Dekker, plekken in de documenten: 3
  Eva Lind wordt Eva Dekker, plekken in de tabel:      1
```

**b.** *Het stille meer*, *Sterrenkijken* en *Nachtvlucht* (met Joris Kok). *Nachtvlucht* staat niet in de les. In de tabel `auteurs` staat Eva Lind nog steeds één keer.

**c.**

```
  Joris Kok wordt Joris Smit, plekken in de documenten: 2
  Joris Kok wordt Joris Smit, plekken in de tabel:      1
```

Joris Kok staat in *Nachtvlucht* en *De Stille Stad*.

**d.** De vier rijen: (Tim Aarts, Noor, 5), (Tim Aarts, Yara, 3), (Lisa Mol, Noor, 5) en (Lisa Mol, Yara, 3). Bij twee auteurs en drie reviews zijn het er 6. De tabellen geven elke combinatie van auteur en review: 2 auteurs keer 2 reviews is 4 rijen, 2 keer 3 is 6. Zo werkt koppelen met JOIN (C5.4): wat bij elkaar hoort, komt over meer rijen verspreid terug, en het programma moet het weer samenvoegen. In het document ligt het al bij elkaar: één opzoeking.

**e.**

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

**1 plek**: `auteurs[1]`.

**f.** **3 opzoekingen**: het boek, en daarna de namen van auteur 2 en 3 in `auteurs`. De kopie is weg, maar de koppeling is terug: dit lijkt op de tabellen.

## Opdracht 7 (extra)

**a.** Eigen antwoord. Elke keuze heeft een reden met de drie vragen.

**b.** Ja, dat kan. Voorbeeld: producten in een winkel hebben eigen vakjes (document), je telt ze vaak per maand (tabel) en een verkeerde voorraad is ernstig (tabel). Een goed antwoord kiest een vraag die het zwaarst telt en zegt wat de keuze bij de andere vraag kost. Twee vormen naast elkaar is ook goed, met het nadeel erbij.

## Exit-ticket

1. Doel 1. Sterk (één): alles over één ding ligt bij elkaar; elk ding mag eigen vakjes hebben. Zwak (één): een kopie moet je overal bijhouden (Eva Lind); tellen over alle documenten vraagt een lus. Een leerling die een sterk punt van de tabel opschrijft, heeft de vraag niet gelezen: vraag opnieuw. Veelgemaakte fouten: twee sterke punten opschrijven zonder zwak punt, of "het is flexibel" zonder uitleg.
2. Doel 3. Een app met één ding tegelijk lezen en eigen vakjes, met een reden: een productpagina, een bericht, een recept, een profiel. Veelgemaakte fout: een document kiezen "omdat het modern is" of "omdat het kan", zonder de drie vragen.
3. Doel 2. Documenten: **8 plekken**. Tabel: **1 plek**. Veelgemaakte fouten: 8 en 8 (de leerling denkt dat de naam in de tabel ook bij elk optreden staat), of 2 en 1 (het getal uit de les).
4. Eigen antwoord. Gebruik de antwoorden voor de start van H2.4.

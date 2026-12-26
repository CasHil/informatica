# Antwoorden C3.2: De beste vorm voor je gegevens kiezen

## Opdracht 1

**a.** (T1) `2`

**b.** (T1) `{'Daan': 6.5, 'Yara': 8.5}`

**c.** (T2) Die is overschreven door 6.5. Daan heeft maar één laatje, dus er staat één waarde in.

Veelgemaakte fout bij a: 3. Dan telt de leerling de toekenningen in plaats van de laatjes.

## Opdracht 2

| situatie | vorm | reden (voorbeeld) |
| --- | --- | --- |
| a (T1) | lijst | één gegeven per ding (de titel) en de volgorde telt; in een dictionary overschrijven twee dezelfde titels elkaar |
| b (T1) | dictionary | je zoekt op een sleutel (de naam) en er is één gegeven per ding (het nummer) |
| c (T1) | lijst van dictionaries | drie gegevens per ding |

Bij b: een naam kan dubbel zijn. Een telefoonboek met twee Sams heeft dan een andere sleutel nodig. Een leerling die dat opmerkt, maakt een goed punt. Een andere vorm is ook goed als de reden klopt. Bij a is "de volgorde telt" genoeg als reden.

## Opdracht 3

**a.** (T1)

| aantal leerlingen | lus | dictionary |
| --- | --- | --- |
| 8 | 8 | 1 |
| 500 | 500 | 1 |
| 1 000 | 1 000 | 1 |

**b.** (T1) Lus: 1 000 erbij, dus 2 000. Dictionary: 0 erbij, het blijft 1.

**c.** (T2) 1 200 × 2 000 = 2 400 000 kaarten. Met een dictionary zijn het er 2 000.

**d.** (T2) De tweede leerling wordt nooit gevonden. In een dictionary met de naam als sleutel zou de tweede de eerste overschrijven. Daarom zoek je beter op iets wat voor elke leerling anders is, zoals een leerlingnummer.

## Opdracht 4

| situatie | vorm | reden (voorbeeld) |
| --- | --- | --- |
| a (T2) | lijst van dictionaries | drie gegevens per vraag, en de volgorde telt |
| b (T2) | dictionary | je zoekt op een sleutel (het woord) |
| c (T2) | dictionary | één waarde per speler, en je zoekt op spelernaam; die is voor elke speler anders |
| d (T2) | lijst van dictionaries | vier gegevens per les |

Bij c kan ook een lijst van dictionaries met `"speler"` en `"score"`. De dictionary is sneller bij zoeken. De reden telt.

**e.** (I) Een dictionary heeft één waarde per sleutel. Zet je eerst `"bank": "bench"` en daarna `"bank": "bank"`, dan overschrijft de tweede de eerste. Oplossingen: een lijst als waarde (`["bench", "bank"]`) of een lijst van dictionaries met de sleutels `"nl"` en `"en"`. Een leerling die het probleem ziet en een oplossing noemt, heeft het begrepen.

## Opdracht 5

**a.** (T1) 15.

**b.** (I) Elke kaart krijgt alleen de klas: `{"naam": "Sam", "klas": "4B"}`. De mentor staat in een tweede dictionary: `mentoren = {"4A": "mevrouw Bos", "4B": "meneer Smit"}`. Krijgt 4B een andere mentor, dan pas je één laatje aan.

**c.** (I) Nieuwe opzet: twee keer. Eerst de kaart van Sam, dan `mentoren[kaart["klas"]]`. Oude opzet: één keer, want de kaart van Sam noemt de mentor al. De nieuwe opzet kost een stap extra, maar je kunt niet meer een kaart vergeten aan te passen.

**d.** (T2) Met de lus: 2 000 × 50 ms = 100 000 ms = 100 seconden, ongeveer 1,7 minuut. Met een dictionary: hoogstens 2 000 × 1 microseconde = 2 milliseconde. De 50 ms hangt af van de computer, dus "ongeveer" is goed.

## Opdracht 6

**a.** (I) Eigen antwoord. Controleer dat bij elk ding een vorm staat, dat de reden een van de drie vragen of de volgorde is en dat de sleutel voor elk ding anders is.

**b.** (I) Bijvoorbeeld: spelers staan per nummer in een dictionary, maar je zoekt op naam. Dan moet een lus alle spelers langs. Een tweede dictionary van naam naar nummers maakt dat snel. Het kost extra geheugen, en je moet beide bijwerken. Een goed antwoord noemt de trage vraag, een oplossing en een nadeel.

## Exit-ticket

1. (R) Doel 1. Het leerlingnummer is voor elke leerling anders. Een voornaam kan dubbel zijn, en dan overschrijft de tweede de eerste. Veelgemaakte fout: "omdat het korter is".
2. (T1) Doel 2. 5000. Veelgemaakte fout: 2500.
3. (T2) Doel 3. Een lijst van dictionaries: drie gegevens per afspraak, en op één dag kunnen meer afspraken staan. Een dictionary met de datum als sleutel is goed als de leerling zegt dat er maar één afspraak per dag is.

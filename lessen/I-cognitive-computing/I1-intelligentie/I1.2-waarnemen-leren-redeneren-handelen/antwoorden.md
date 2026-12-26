# Antwoorden I1.2: Wat AI doet: waarnemen, leren, redeneren, handelen

## Opdracht 1

(T1)

| Proces | Wat doet het spamfilter? |
| --- | --- |
| Waarnemen | Leest het bericht en haalt de woorden eruit (tekst wordt een rij woorden) |
| Leren | Kijkt naar berichten die jij als spam hebt aangewezen en onthoudt welke woorden vaak in spam staan |
| Redeneren | Telt per bericht hoeveel "spamwoorden" erin staan en besluit: spam of geen spam |
| Handelen | Zet het bericht in de spammap (of laat het in je inbox) |

Andere formuleringen mogen. Let op: leren is hier niet "beslissen", maar wat het filter uit voorbeelden haalt.

## Opdracht 2

| | Proces | Toelichting |
| --- | --- | --- |
| a | (T1) waarnemen | Geluid wordt tekst: signaal wordt betekenis |
| b | (T1) leren | Het gedrag verandert door ervaring |
| c | (T2) redeneren | Een plan bedenken is een besluit afleiden uit wat het systeem weet |
| d | (T1) handelen | Het stuur is de uitkomst in de wereld |
| e | (T1) waarnemen | Pixels worden "persoon" |
| f | (T2) redeneren | Kiezen op basis van scores is een besluit afleiden |

Veelgemaakte fout bij c en f: handelen. Handelen is pas het uitvoeren; kiezen is redeneren.

## Opdracht 3 (havo)

**a.** (T1) (30 + 45 + 60 + 30 + 45) / 5 = 210 / 5 = **42.0**.

**b.** (T1) `waarnemen(1850)` is 18.5, kouder dan 20. De grens is 42 − 30 = 12. Om 10 minuten: 10 ≥ 12 is niet waar, dus **"uit"**. Om 15 minuten: 15 ≥ 12, dus **"aan"**.

**c.** (T1) (210 + 90) / 6 = 300 / 6 = **50.0**.

**d.** (T2) De grens wordt 50 − 30 = 20. Om 15 minuten: 15 ≥ 20 is niet waar, dus **"uit"**.

**e.** (T2) **Leren**: er is een dag ervaring bijgekomen. De code is niet veranderd.

## Opdracht 4 (vwo)

**a.** (T2) `waarnemen(3000)` is 30.0, en 30 < 20 is niet waar, dus **"uit"**.

**b.** (T2) Redeneren gebruikt ook de temperatuur, en die is fout. Een fout bij waarnemen werkt door in het besluit en de handeling, ook al zijn het leren (42) en de code in orde.

**c.** (I) Bijvoorbeeld: één uitschieter (de dag dat je tot 23:00 uur weg was) schuift het gemiddelde ver op, of in het weekend kom je op andere tijden thuis dan door de week. Verbeteren kan met aparte gemiddelden voor werkdagen en weekend, alleen de laatste paar dagen meetellen, of de middelste waarde nemen in plaats van het gemiddelde.

**d.** (I) Voordeel: het systeem past zich aan als het gedrag verandert, zoals bij een nieuwe soort spam. Risico: het kan iets verkeerds leren, bijvoorbeeld als iemand per ongeluk goede berichten als spam aanwijst, of als iemand het expres verkeerde voorbeelden geeft. Het gedrag verandert dan zonder dat iemand de code aanpast.

## Opdracht 5 (extra)

**a.** (T1) `ketel aan`.

**b.** (T2) Het gemiddelde wordt 50 en de grens 20, dus nu print het `ketel uit`. De code is niet veranderd: alleen de ervaring.

**c.** (T2) De grens wordt 42 − 45 = −3. De ketel gaat aan als `nu >= -3`, dus vanaf 16:57. Bij elke tijd vanaf 17:00 gaat hij aan, zolang het kouder is dan 20 graden.

**d.** (I) Hij zet de ketel toch aan: vanaf 17:12 blijft het antwoord "aan" zolang het kouder is dan 20 graden. Hij moet ook waarnemen of jij komt, bijvoorbeeld via je telefoon of je agenda. Bijvoorbeeld:

```python
def redeneren(temp, verwacht, nu, komt_thuis):
    if komt_thuis and temp < 20 and nu >= verwacht - 30:
        return "aan"
    return "uit"
```

## Exit-ticket

1. (R) Doel 1. Waarnemen (signalen bruikbaar maken), leren (beter worden met ervaring), redeneren (een besluit afleiden), handelen (iets doen in de wereld). Veelgemaakte fouten: "denken" of "beslissen" als een van de vier noemen, of leren en redeneren omdraaien.
2. (T1) Doel 2. Waarnemen. Veelgemaakte fouten: redeneren (omdat er een persoon "wordt herkend") en handelen.
3. (I) Doel 3. Alles wat erna komt, bouwt voort op de waarneming, dus redeneren en handelen worden ook fout. Veelgemaakte fouten: "alleen waarnemen gaat fout" en "de lus herstelt het vanzelf".

## Veelgemaakte fouten

- Leren en redeneren door elkaar halen: leren verandert wat het systeem weet, redeneren gebruikt wat het weet voor een besluit.
- Handelen noemen bij elke "uitkomst": een besluit is nog geen handeling.
- Denken dat de lus fouten vanzelf herstelt: alleen als de handeling iets verandert in wat er opnieuw wordt waargenomen (opdracht 4: de ketel blijft uit).
- Alle vier de processen verwachten in elk systeem: een thermostaat die niet leert, heeft er maar drie.

# Antwoorden P.11: Eindproject 11: presenteren en opleveren

Het eindproject beoordeel je met "Beoordeling eindproject" in [P.1](../P.1-een-kans-zien/antwoorden.md). Deze les is bewijs voor "Oplevering en presentatie" en voor het samenwerken. De presentatiecriteria hieronder werken dat ene onderdeel uit.

## Opdracht 1 (T1)

**Pitch 1** (over de techniek): "Wij maakten Kluslijst in Python. Het heeft een while-lus en een lijst met dictionaries. Het is 84 regels en heeft vijf functies."

**Pitch 2** (over Ria): "Ria vergat steeds wie de was ophing. Kijk: ze zet de klus op donderdag en vinkt hem af. Drie testers deden dit zonder hulp. De dag kies je nu met ma tot zo. Wat nog niet kan: het hele woord typen. Alleen de letter werkt."

**a.** Na pitch 1 weet Ria nog niet voor wie het is, wat ze ermee kan, of het werkt en wat het niet kan. Na pitch 2 weet ze alle vier. Wie "hoe lang het duurde om het te maken" schrijft, denkt nog als maker.

**b.** Pitch 2: hij noemt het probleem, laat het zien, bewijst dat het werkt en zegt eerlijk wat nog niet kan.

## Opdracht 2 (T2): voorbeeld voor Kluslijst

**a.**

| Deel | Voorbeeld |
| --- | --- |
| 1 Voor wie, welk probleem | "Ria vergat steeds wie de was ophing en wanneer. In haar gezin loopt dat steeds mis op donderdag." |
| 2 Laat zien wat het kan | "Kijk: ik typ `t`, de klus was ophangen, dag donderdag. Dan `l`: hij staat erop. Dan `a` en nummer 1: afgevinkt." |
| 3 Bewijs uit de test | "Drie testers deden dit zonder hulp. Na de test kies je de dag met ma tot zo in plaats van met een getal." |
| 4 Wat het nog niet kan | "Wat nog niet kan: het hele woord typen. Alleen de letter werkt; het menu laat zien welke." |

**b.** De proef: `t`, `was ophangen`, `do`, `l`, `a`, `1`, `l`. Dat is de invoer van de verbeterde versie, waarin de dag een afkorting is; in de versie die Ria testte, was het `4` in plaats van `do`.

**c.** Eigen antwoord: elk deel heeft een naam bij elke ronde.

Veelgemaakte fouten:

- Deel 1 begint met "Wij hebben". Herschrijf met de gebruiker als eerste woord.
- Deel 2 is een uitleg van de code in plaats van een taak die je laat zien.
- Deel 3 zonder getal: "testers vonden het fijn". Een bewijs heeft een aantal en wat ze deden.
- Deel 4 ontbreekt of is "alles werkt". Vraag: "Wat gebeurt er als ik hier een letter typ?" Bijna elk product heeft een gebrek.

## Opdracht 3 (T1)

De lijst op het werkblad is de norm: zijn alle punten gedaan, dan is de oplevering compleet. Wat vaak ontbreekt: de startregel in één regel, wat het niet kan, het testrapport, en de verklaring over eigen werk en hulp. Controleer vooral dat de tests nog slagen na de laatste verandering uit P.10: een product waarvan de tests falen, is niet opgeleverd.

**Voorbeeld README voor Kluslijst**

```
# Kluslijst

Een lijst met klussen voor een gezin, per dag, met afvinken. Voor Ria en gezinnen zoals zij.

## Starten
python3 kluslijst.py

## Wat kan het?
1. Een klus toevoegen: typ t, de naam van de klus en de dag (ma, di, wo, do, vr, za of zo).
2. De lijst bekijken: typ l.
3. Een klus afvinken: typ a en het nummer uit de lijst.

## Wat kan het niet?
- Je typt de letter (t, a, l), niet het hele woord.
- Het menu staat in één lange regel.

## Voor de volgende maker
De code staat in kluslijst.py. De tests staan in test_kluslijst.py en draai je met: python3 test_kluslijst.py.
```

(Dit is de README van P.9, bijgewerkt na de test van P.10: de dag is een afkorting, de lijst wordt bewaard, een letter bij Nummer geeft een melding. De twee bekende gebreken zijn de twee problemen die in P.10 niet in de tijd pasten.)

## Opdracht 4 (T2): de presentatiecriteria

Per criterium een cijfer van 0 tot 3, per bezoeker. Je gebruikt dezelfde vier voor je eigen notities op de markt.

| Criterium | 0 niet te zien | 1 een beetje | 2 goed | 3 heel goed |
| --- | --- | --- | --- | --- |
| 1 Gebruiker en probleem | Geen gebruiker genoemd, alleen techniek | Gebruiker of probleem, niet allebei | Na twee minuten kan een bezoeker in één zin zeggen voor wie en welk probleem | Het probleem in de woorden van de gebruiker, met een citaat of reactie van de gebruiker |
| 2 De proef en de demo | De demo mislukt of is niet voorbereid | De demo werkt maar toont niet de taak | De voorbereide proef werkt en laat de taak van de gebruiker zien | De proef werkt en laat ook zien wat de test veranderde |
| 3 Bewijs en eerlijkheid | Geen bewijs, geen gebreken | Alleen bewijs of alleen gebreken | Bewijs met een aantal testers en wat ze deden, plus bekende gebreken | Bewijs, gebreken en wat de test niet liet zien (hoe weinig testers, wie het waren) |
| 4 Beide vertellers | Eén leerling doet alles | Beide vertellers spreken, maar alleen het opgeschreven stuk | Beide vertellers spreken en beantwoorden een vraag | Ze vullen elkaar aan; het antwoord noemt de gebruiker |

Dit sluit aan op onderdeel 7 in P.1: niveau 2 vraagt probleem, gebruiker, een demo met een voorbereide proef, een terugblik (in deel 3: wat de test veranderde) en dat iedereen spreekt; niveau 3 voegt de gebruiker aan het woord en antwoorden zonder af te lezen toe.

Het cijfer van de groep is geen som van deze kaarten. De kaarten geven de groep feedback en jou een tweede blik; het raamwerk van P.1 bepaalt hoe het onderdeel telt. De kaart voor de echte gebruiker telt niet als cijfer, maar de reactie komt terug in P.12.

Goede top en tip (voorbeelden voor de les):

- Top: "Ik zag dat jullie proef de taak van Ria precies liet zien (criterium 2)."
- Top: "Jullie noemden dat drie testers het zonder hulp deden, met een getal (criterium 3)."
- Tip: "Zeg de bekende gebreken eerder, dan weet Ria meteen waar ze aan toe is."
- Geen top: "Leuk gedaan." Geen tip: "Het kan beter."

## Opdracht 5 (I, vwo)

Voorbeeld voor Kluslijst. Een goed antwoord noemt een concrete verandering en een realistisch aantal minuten.

| Gebrek | Wat zou je veranderen? | Minuten |
| --- | --- | --- |
| Het hele woord typen geeft Onbekende keuze | Ook `toevoegen`, `afvinken` en `lijst` accepteren (de eerste letter van het antwoord nemen, of beide vergelijken) | 5 |
| Het menu staat in één lange regel | Het menu over vier regels tonen | 5 |

## Opdracht 6 (extra)

(I) Eigen antwoord. Voorbeeld: "Drie testers deden de taak zonder hulp." Dat kan waar zijn, terwijl het drie klasgenoten waren en alleen de makkelijkste taak. Beter: "Drie klasgenoten zetten zonder hulp een klus op de lijst. Met ouders hebben we niet getest." Goed is een zin die klopt, met erbij wat de gebruiker nodig heeft: wie, welke taak, of wat niet is geprobeerd.

## Exit-ticket

1. (T2, doel 1) Een eerste zin die de gebruiker noemt en het probleem: "Ria vergat steeds wie de was ophing." Niet: "Wij hebben een programma gemaakt." Veelgemaakt: beginnen bij de techniek ("Wij maakten ... in Python").
2. (R, doel 2) Bijvoorbeeld: hoe je het start (de ene regel), wat het kan in drie taken, wat het niet kan, hoe je de tests draait. Elke twee van deze. Veelgemaakt: de code of de tests noemen voor de gebruiker, of een telefoonnummer.
3. (T2, doel 3) Een top en een tip over één criterium, met wat de leerling zag. "Goed gedaan" is geen top. Veelgemaakt: een compliment zonder criterium, of een tip over de mensen.

## De markt bijhouden

Per groep een regel. Kijk ongeveer een minuut per groep, in ronde 1 of 2:

| Groep | 1 Gebruiker | 2 Proef | 3 Bewijs | 4 Spreken (wie niet?) | Opleverdossier |
| --- | --- | --- | --- | --- | --- |

Vandaag zie je de pitch. Het dossier bekijk je na de inleverdatum in de repository. Teken dan mijlpaal 11 af als het compleet is en je de pitch (deels) hebt gezien. Heb je een groep niet gezien, gebruik dan de feedbackkaarten die daar liggen. De inleverdatum is de volgende schooldag. Een ontbrekende README is geen reden om de pitch over te slaan.

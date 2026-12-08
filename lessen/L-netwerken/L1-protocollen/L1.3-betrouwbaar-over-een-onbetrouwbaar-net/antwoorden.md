# Antwoorden L1.3: Betrouwbaar over een onbetrouwbaar net

## Ontdekken

Verwacht in ronde 1 (alleen de zender praat): de ontvanger mist bij kaart A strookje 2 en 3 (K _ _ A A L), bij kaart B strookje 1 en 3 (_ A _ K E T) en bij kaart C strookje 3 en 4 (S E _ _ E R). Niemand heeft dan het hele woord. In ronde 2 bedenken leerlingen vaak een van deze terugmeldingen: een letter terug, een lijstje met wat er is, alleen "ontvangen" per nummer. Alles wat de ontvanger terugstuurt gaat ook door het kanaal en kan kwijtraken. Geen vast goed antwoord; zie slide 6 voor de woorden.

## Opdracht 1

**a.** (T1) Stuk 2. De ontvanger gooit het tweede weg (hij heeft het al, het stuknummer laat dat zien) en bevestigt het toch weer.

**b.** (T1) 4 + 2 = **6** stukken.

**c.** (T1) De ontvanger bevestigt eerst stuk 1, 2 en 4 (3 bevestigingen) en later stuk 2 en 3 (2 bevestigingen): **5** bevestigingen. Daarvan raakte **1** zoek (de bevestiging van stuk 2).

**d.** (T2) De zender zag alleen dat er geen bevestiging voor stuk 2 kwam. Hij kon niet zien of het stuk of de bevestiging kwijt was, dus hij stuurde het opnieuw.

Veelgemaakte fouten: bij b 5 antwoorden (stuk 2 niet meegeteld omdat het was aangekomen); bij c 3 antwoorden (de latere bevestigingen vergeten); bij d zeggen dat de zender "stom" is in plaats van dat hij het niet kan zien.

## Opdracht 2

| ronde | zender stuurt | worpen | kwijt | ontvanger bevestigt | worpen | kwijt |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | stuk 1, 2, 3, 4, 5 | 3, 1, 6, 5, 2 | stuk 2 en stuk 5 | stuk 1, 3, 4 | 4, 6, 4 | geen |
| 2 | stuk 2, 5 | 5, 1 | stuk 5 | stuk 2 | 6 | geen |
| 3 | stuk 5 | 4 | geen | stuk 5 | 2 | de bevestiging van stuk 5 |
| 4 | stuk 5 | 5 | geen | stuk 5 | 3 | geen |

**a.** (T1) 4 rondes.

**b.** (T1) 5 + 2 + 1 + 1 = **9** stukken. Stuk 5 kwam twee keer aan (in ronde 3 en 4); de ontvanger gooit het tweede weg en bevestigt het weer.

Veelgemaakte fouten: de worpen in een andere volgorde gebruiken (de reeks van 15 loopt van links naar rechts, ronde voor ronde); niet zien dat in ronde 3 het stuk wel aankomt maar de bevestiging niet; bij a 3 antwoorden omdat de laatste ronde alleen een dubbel stuk bevat.

## Opdracht 3

**a.** (T1)

| toepassing | TCP of UDP | reden |
| --- | --- | --- |
| een bestand downloaden | TCP | één byte die mist maakt het bestand stuk |
| videobellen | UDP | een stukje beeld dat te laat komt, is niets meer waard; wachten is erger dan een gat |
| een e-mail versturen | TCP | er mag geen woord kwijt |
| een online spel | UDP | de positie van een halve seconde geleden hoeft niet meer opnieuw |

**b.** (T2) Bevestigen en opnieuw sturen kosten tijd. Een stukje informatie dat na een halve seconde alsnog aankomt, is voor een spel waardeloos: het volgende stukje is al onderweg.

Veelgemaakte fouten: "UDP is sneller" als enige reden (dat is waar, maar het gaat om waarom je het gat accepteert); alles TCP kiezen omdat het "veiliger" is (betrouwbaar is niet hetzelfde als beveiligd, dat komt in L4).

## Opdracht 4

**a.** (T2) De zender stuurt stukken opnieuw terwijl de bevestiging nog onderweg is. Er komen onnodig dubbele stukken, dus meer verkeer.

**b.** (T2) De zender wacht te lang. Een kwijt stuk wordt laat hersteld, dus alles loopt vertraging op.

**c.** (I) In beide gevallen ziet de zender alleen stilte: er komt geen bevestiging.

**d.** (I) De zender blijft het stuk opnieuw sturen, want hij ziet nooit een bevestiging. Het net loopt vol met dubbele stukken en de zender komt nooit verder.

**e.** De bevestiging zegt wat is aangekomen, het stuknummer laat de ontvanger zien welk stuk het is. Zonder nummers kan hij een dubbel stuk niet van een nieuw onderscheiden en de volgorde niet herstellen.

## Opdracht 5

**a.** (T1) `stuur_stuk(0)` geeft **1** terug: bij kans 0 raakt niets kwijt (`random.random() > 0` is bijna altijd `True`), dus het stuk komt de eerste keer aan en wordt bevestigd. `stuur_woord(0, 6)` geeft **6**.

**b.** (T2)

```python
def gemiddeld(kans, stukken, herhalingen):
    totaal = 0
    for _ in range(herhalingen):
        totaal += stuur_woord(kans, stukken)
    return totaal / herhalingen
```

De uitkomst van `gemiddeld(0.25, 6, 1000)` ligt telkens ongeveer tussen 10,4 en 11,0 (het gemiddelde over veel herhalingen is 10,67). Het verschilt per run omdat `random` elke keer anders is; met `random.seed(1)` vooraf is het wel steeds hetzelfde.

**c. (vwo)** (I) Per stuk is het verwachte aantal pogingen 1 / (1 − 0,25)² = 1 / 0,5625 = 1,78. Voor zes stukken: 6 × 1,78 = **10,67**. Dat komt overeen met b. Bij kans 0,5: 1 / 0,25 = 4 per stuk, dus 6 × 4 = **24** voor zes stukken. De reden voor het kwadraat: een poging slaagt alleen als het stuk én de bevestiging aankomen, dat is kans 0,75 × 0,75 = 0,5625.

Veelgemaakte fouten: `random.random() < kans` gebruiken (dan wordt de kans op aankomst omgedraaid); de `return` binnen de `while` vergeten; bij c het kwadraat vergeten (6 / 0,75 = 8).

## Exit-ticket

1. (R) Doel 1. De zender wacht een tijd (de time-out) en stuurt het stuk opnieuw. Veelgemaakte antwoorden: "hij stopt" of "hij stuurt het hele woord opnieuw".
2. (T1) Doel 2. 6 + stuk 2 opnieuw + stuk 4 opnieuw = **8**. Hij weet niet dat stuk 4 wel was aangekomen. Veelgemaakte antwoorden: 7 (het stuk bij de verloren bevestiging niet meegeteld) en 6 (alleen de eerste keer).
3. (T2) Doel 3. Bijvoorbeeld videobellen of een online spel: een stukje dat te laat komt, is niets meer waard, dus wachten is erger dan een gat. Veelgemaakte antwoorden: "TCP, want betrouwbaar is altijd beter" of "UDP, want sneller" zonder reden.
4. Open vraag, geen label. Noteer wat leerlingen zeggen en gebruik het aan het begin van L1.4.

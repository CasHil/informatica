# Antwoorden L1.3: Wat als een pakketje zoekraakt?

## Ontdekken

Verwacht in ronde 1 (alleen de zender praat): de ontvanger mist bij kaart A strookje 2 en 3 (K _ _ A A L), bij kaart B strookje 1 en 3 (_ A _ K E T) en bij kaart C strookje 3 en 4 (S E _ _ E R). Niemand heeft dan het hele woord. In ronde 2 bedenken leerlingen vaak een van deze terugmeldingen: een letter terug, een lijstje met wat er is, alleen "ontvangen" per nummer. Alles wat de ontvanger terugstuurt gaat ook door het kanaal en kan kwijtraken. Er is geen vast goed antwoord; slide 6 geeft de woorden.

## Opdracht 1

**a.** (T1) Stuk 2.

**b.** (T1) Hij gooit het weg, want het stuknummer laat zien dat hij het al heeft. Hij bevestigt het wel opnieuw.

**c.** (T1) 4 + 2 = **6** stukken.

**d.** (T1) Eerst stuk 1, 2 en 4 (3 bevestigingen), later stuk 2 en 3 (2 bevestigingen): **5**.

**e.** (T1) **1**: de bevestiging van stuk 2.

**f.** (T2) De zender zag alleen dat er geen bevestiging voor stuk 2 kwam. Hij kon niet zien of het stuk of de bevestiging kwijt was, dus hij stuurde het opnieuw.

Veelgemaakte fouten: bij c 5 antwoorden (stuk 2 niet meegeteld omdat het was aangekomen), bij d 3 antwoorden (de latere bevestigingen vergeten) en bij f zeggen dat de zender "dom" is, terwijl hij het niet kan zien.

## Opdracht 2

**a.** (T1) Regel 5 blijft leeg.

| ronde | zender stuurt | worpen | kwijt | ontvanger bevestigt | worpen | kwijt |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | stuk 1, 2, 3, 4, 5 | 3, 1, 6, 5, 2 | stuk 2 en stuk 5 | stuk 1, 3, 4 | 4, 6, 4 | geen |
| 2 | stuk 2, 5 | 5, 1 | stuk 5 | stuk 2 | 6 | geen |
| 3 | stuk 5 | 4 | geen | stuk 5 | 2 | de bevestiging van stuk 5 |
| 4 | stuk 5 | 5 | geen | stuk 5 | 3 | geen |

**b.** (T1) 4 rondes.

**c.** (T1) 5 + 2 + 1 + 1 = **9** stukken.

**d.** (T1) Stuk 5, in ronde 3 en 4. De ontvanger gooit het tweede weg en bevestigt het opnieuw.

Veelgemaakte fouten: de worpen in een andere volgorde gebruiken (de reeks van 15 loopt van links naar rechts, ronde voor ronde); niet zien dat in ronde 3 het stuk wel aankomt maar de bevestiging niet; bij b 3 antwoorden omdat de laatste ronde alleen een dubbel stuk bevat.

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

**d.** (T2) Hij blijft het stuk opnieuw sturen, want hij krijgt nooit een bevestiging.

**e.** (I) Het net loopt vol met dubbele stukken en de zender komt nooit verder.

**f.** (I) De bevestiging zegt wat is aangekomen, het stuknummer laat de ontvanger zien welk stuk het is. Zonder nummers kan hij een dubbel stuk niet van een nieuw onderscheiden en de volgorde niet herstellen.

## Opdracht 5

**a.** (T1) **1**.

**b.** (T1) Bij kans 0 raakt niets kwijt (`random.random() > 0` is vrijwel altijd `True`), dus het stuk komt de eerste keer aan en wordt bevestigd.

**c.** (T1) **6**.

**d.** (T1) Zie a en c. Bij een andere uitkomst: kijk of `random.random() > kans` bij kans 0 altijd waar is.

**e.** (T2) Zet na `pogingen += 1` de regel `print("poging", pogingen)`. Bij `stuur_stuk(0.5)` print de functie `poging 1`, soms `poging 2`, `poging 3` en meer, en geeft dan het aantal terug. De uitvoer verschilt per keer.

**f.** (T2)

```python
def gemiddeld(kans, stukken, herhalingen):
    totaal = 0
    for _ in range(herhalingen):
        totaal += stuur_woord(kans, stukken)
    return totaal / herhalingen
```

**g.** (T2) Ongeveer 10,7; de uitkomsten liggen telkens tussen ongeveer 10,4 en 11,0. Ze verschillen per keer omdat `random` steeds andere getallen geeft; met `random.seed(1)` vooraf zijn ze steeds gelijk.

**h.** (vwo) (T2) Per stuk 1 / (1 − 0,25)² = 1 / 0,5625 = 1,78. Voor zes stukken: 6 / 0,5625 = **10,67**.

**i.** (vwo) (I) Het klopt met g: de simulatie komt uit rond 10,7.

**j.** (vwo) (T2) 1 / 0,25 = 4 per stuk, dus 6 × 4 = **24**. De reden voor het kwadraat: een poging slaagt alleen als het stuk én de bevestiging aankomen, dat is kans 0,75 × 0,75 = 0,5625.

Veelgemaakte fouten: `random.random() < kans` gebruiken (dan wordt de kans op aankomst omgedraaid); de `return` binnen de `while` vergeten; bij h het kwadraat vergeten (6 / 0,75 = 8).

## Opdracht 6

**a.** (T2) Bijvoorbeeld: de zender bevestigt de bevestiging.

**b.** (I) Niets. De afzender van het laatste bericht weet niet of het is aangekomen.

**c.** (I) Nee. Er is altijd een laatste bericht, en dat kan zoekraken. Een extra bevestiging schuift het probleem alleen op. Dit heet het probleem van de twee generaals, en het is bewezen onoplosbaar. Bron: Wikipedia, Two Generals' Problem (https://en.wikipedia.org/wiki/Two_Generals%27_Problem).

Goed is elk antwoord dat zegt dat het laatste bericht nooit zeker is. In de praktijk stuurt de zender daarom gewoon opnieuw tot hij iets hoort, en gooit de ontvanger dubbele stukken weg.

## Exit-ticket

1. (R) Doel 1. De zender wacht een tijd (de time-out) en stuurt het stuk opnieuw. Veelgemaakte antwoorden: "hij stopt" of "hij stuurt het hele woord opnieuw".
2. (T1) Doel 2. 6 + stuk 2 opnieuw + stuk 4 opnieuw = **8**. Hij weet niet dat stuk 4 wel was aangekomen. Veelgemaakte antwoorden: 7 (het stuk bij de verloren bevestiging niet meegeteld) en 6 (alleen de eerste keer).
3. (T2) Doel 3. Bijvoorbeeld videobellen of een online spel: een stukje dat te laat komt, is niets meer waard, dus wachten is erger dan een gat. Veelgemaakte antwoorden: "TCP, want betrouwbaar is altijd beter" of "UDP, want sneller" zonder reden.
4. Open vraag, geen label. Noteer wat leerlingen zeggen en gebruik het aan het begin van L1.4.

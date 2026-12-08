# Antwoorden O1.5: Mentale modellen

## Opdracht 1

Er is meer dan één goed antwoord. Let op drie dingen: staat er een mentaal model (wat de gebruiker denkt, niet wat het apparaat doet), staat er waar het botst met het ontwerpmodel, en verandert de verbetering wat de interface laat zien (niet: een grotere knop of een handleiding).

**a. Prullenbak.** (T1)
- Mentaal model: de prullenbak is een veilige plek; Leegmaken ruimt alleen op wat ik niet meer zie, of: leeg is net als weg uit het zicht, ik kan nog terug.
- Botst: de gebruiker denkt dat het nog terug kan, het ontwerpmodel zegt dat Leegmaken definitief is.
- Verbetering: een melding met het aantal bestanden en de zin "Dit kan niet ongedaan worden gemaakt", en een knop Leegmaken die er anders uitziet dan Terughalen.

**b. Parkeer-app.** (T1)
- Mentaal model: de app merkt dat ik wegrij en stopt vanzelf, of: het vinkje betekent dat het goed is, ik hoef niets meer te doen.
- Botst: de gebruiker denkt dat Start een eenmalige handeling is, het ontwerpmodel zegt dat je blijft betalen tot Stop.
- Verbetering: na Start blijft in beeld "Parkeren loopt, tot nu toe 0,40 euro", met een zichtbare knop Stop. Een groen vinkje dat "klaar" lijkt, vervalt.

**c. Foto weghalen.** (T2)
- Mentaal model: wegvegen verwijdert de foto overal, ook van de server.
- Botst: de foto lijkt weg, maar de kopie op de server blijft staan.
- Verbetering: bij het wegvegen de tekst "Alleen uit dit overzicht; de kopie online blijft staan" en een aparte keuze "Ook online verwijderen".

## Opdracht 2

(I) Eigen voorbeeld. Goede voorbeelden: een tweede druk op een knop die niets extra doet, een symbool dat anders betekent dan gedacht (batterijpercentage, wifi), een knop die "opslaan" lijkt en iets anders doet. Let op: staat er een mentaal model en een ontwerpmodel, en is de verbetering iets op het scherm? "Beter opletten" is geen verbetering.

## Opdracht 3

**a.** (T1) Bijvoorbeeld: een kraan (meer opendraaien, meer water), een gaspedaal (meer intrappen, harder), een volumeknop (hoger, harder), een dimmer (hoger, helderder).

**b.** (I) Omdat de knop eruitziet en voelt als die dingen, en omdat bij die dingen "meer is sneller of sterker" echt klopt. Het model is dus niet gek, maar het hoort bij een ander soort apparaat.

**c.** (I) Bijvoorbeeld: een lampje met "ketel aan" of "ketel uit"; de temperatuur van de kamer en het doel naast de knop; de tekst "de kamer warmt niet sneller op bij een hogere instelling". Goed: iets wat het ontwerpmodel zichtbaar maakt.

## Opdracht 4

Gecontroleerd met `thermostaat.py`.

**a.** (T1)

| instelling | aan-uit-model | kraanmodel |
| --- | --- | --- |
| 20 | 7 | 20 |
| 25 | 7 | 8 |
| 30 | 7 | 7 |

**b.** (I) In het aan-uit-model telt alleen dat de ketel aan is tot de kamer de instelling haalt. De instelling bepaalt hoe warm het uiteindelijk wordt, niet hoe snel het gaat. Daarom is het aantal kwartieren gelijk voor elke instelling (zolang de instelling hoger is dan 19).

**c.** (I) Het aan-uit-model: de lijnen bij 20 en 30 zijn gelijk in de grafiek, en de kolom van het aan-uit-model geeft overal 7. Het kraanmodel geeft verschillende getallen (20, 8, 7) en past dus niet bij de grafiek.

**d.** (T2) Met `/ 5` wordt de rij van het kraanmodel 11, 7, 7. Alle getallen worden kleiner of gelijk: bij instelling 20 gaat het sneller dan met `/ 10` (11 in plaats van 20) en bij 25 ook (7 in plaats van 8); bij 30 verandert er niets omdat de ketel al op volle kracht staat (de 1 is het maximum). Het kraanmodel is dus pas bij de lage instelling echt langzamer. Let op: dit is een aanname over hoe sterk het kraanmodel is; het punt is dat het getal laat zien welk deel van het model iets doet.

## Opdracht 5

**a.** (T1) Eigen antwoord. Veelvoorkomend: "Hoger, dan gaat het sneller" (kraanmodel). Dat is het mentale model dat de klas in de les ook had.

**b.** (I) Bij een gewone aan-uit-thermostaat klopt het niet: de kamer warmt niet sneller op. Bij sommige slimme thermostaten of modulerende ketels kan een hogere instelling wel een hoger vermogen geven. Uitzoeken: de handleiding van de thermostaat lezen, of de temperatuur bij twee instellingen meten en vergelijken. Het punt: het model hoeft niet voor elk apparaat fout te zijn.

## Exit-ticket

1. (R) Doel 1. Het plaatje in je hoofd van hoe iets werkt, waarmee je voorspelt wat het doet. Voorbeeld: de thermostaat als kraan (hoger is sneller). Veelgemaakte foute antwoorden: "een mening" of "een voorbeeld van een product".
2. (T2) Doel 2. Noor denkt dat alleen wie de link van haar krijgt het kan lezen. Het ontwerpmodel: iedereen met de link kan het lezen, ook als iemand de link doorstuurt. Veelgemaakte foute antwoorden: alleen een van de twee noemen, of "Noor doet iets fout".
3. (T2) Doel 3. Een zichtbare tekst of pictogram bij het delen, zoals "iedereen met de link kan dit lezen, ook als de link wordt doorgestuurd", of een slotje dat openstaat. Veelgemaakte foute antwoorden: "een andere kleur" of "een grotere knop"; dat verandert het model niet.

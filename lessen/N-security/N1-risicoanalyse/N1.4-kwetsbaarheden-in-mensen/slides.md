---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "N1.4 Kwetsbare mensen: phishing en andere trucs"
info: Informatica havo/vwo, keuzethema N Security, subdomein N1 Risicoanalyse.
layout: cover
---

# Kwetsbare mensen

Jij trapt er niet in. Geldt dat ook voor honderd mensen?

<!--
Les N1.4. Vorige les: N1.3 (kwetsbare software, hoe een aanvaller binnenkomt). Volgende les: N1.5 (een risicoanalyse maken).
Ik leg klaar: wisbordjes en stiften, werkblad N1.4 (één per leerling), exit-tickets, rekenmachines of telefoons in de zak (alleen de rekenmachine mag, bij opdracht 1 en het exit-ticket).
-->

---
clicks: 1
---

# Een bericht zegt: doe dit nu! Wat eerst?

<Keuze :opties="['Reageren, dan is het snel opgelost', 'Stoppen en niets aanklikken', 'Het doorsturen aan vrienden', 'Het meteen verwijderen']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:03). CONTROLE 1. Ophalen uit F4.1: stop, controleer via een andere weg, meld. Haast is een van de vijf hefbomen.
Iedereen schrijft een letter op. Op mijn teken gaan alle bordjes tegelijk omhoog. Pas daarna klik ik.
Wie A kiest, geeft toe aan de druk (precies wat het bericht wil). Wie C kiest, verspreidt het zonder te controleren. Wie D kiest, stopt wel, maar meldt niet: de volgende ontvanger krijgt hetzelfde bericht.
Overgang: "Jullie weten hoe je dit herkent. Maar wat gebeurt er als een heel bedrijf dit bericht krijgt?" Aansluiting op N1.3: vorige les las een programma zijn invoer als opdracht. Een mens kan dat ook doen: een bericht dat zegt "doe dit nu". Heeft de klas bij N1.3 de vraag over injectie fout beantwoord, dan zeg ik nu in één zin: "injectie is gegevens die als opdracht worden gelezen".
Ophaalvraag uit D1.4, mondeling, na de overgang: "Wat geeft 2 ** 3 in Python?" (acht). Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Die ** komt terug op slide 8.
-->

---
clicks: 1
---

# Honderd mensen krijgen het. Kans dat iemand klikt?

Een misser is een klik of fout. Elke medewerker let 19 van de 20 keer goed op.

<Keuze :opties="['5%', '25%', '50%', 'Meer dan 99%']" :goed="3" />

<!--
ONTDEKKEN (0:03 tot 0:05). Eerst laat ik de klas voorspellen: elke leerling schrijft een letter, de bordjes gaan tegelijk omhoog en ik tel de verdeling op het bord. Pas daarna klik ik.
Een "misser" is hier: iemand klikt. De kans per persoon is 1 op 20 (5%). Bijna iedereen kiest A of B: "elke persoon let goed op, dus het gaat meestal goed".
Goed is D (99,4%). Ik zeg niet waarom. Eerst laat ik het zien (slide 4).
Ik zeg niets over rekenen of formules.
-->

---
clicks: 8
---

# Gaat het deze keer mis, links en rechts?

<Campagne />

<!--
ONTDEKKEN (0:05 tot 0:09). Elke klik is één nieuw nepbericht, naar dezelfde twee bedrijven. Blauwe stippen klikten (kans 5% per persoon, getrokken met een vaste seed, dus altijd hetzelfde).
Voordat ik klik, vraag ik: "Gaat het bericht deze keer mis, links? En rechts?" De klas steekt een duim omhoog of omlaag.
Na klik 8 staat er links 3 van 8 en rechts 8 van 8. Ik vraag: "Wat is het verschil tussen links en rechts?" (aantal mensen). "Welke persoon is hier dom?" Niemand: iedereen klikt maar 1 op 20 keer.
Ik gebruik het woord kans nog niet. Het gaat over wat ze zien: in het grote bedrijf lukt het elke keer.
De klas let op het verschil tussen links en rechts. Na klik 8 verklaart een leerling waarom rechts elke keer misgaat.
-->

---
layout: statement
build: words
---

# Eén <Marker>misser</Marker> is genoeg

<!--
ONTDEKKEN (0:09 tot 0:10). De ontdekking in één zin. De aanvaller heeft maar één klik nodig, de verdediging heeft iedereen nodig, elke keer. Dat is de kern van vandaag.
Een leerling zegt de zin in eigen woorden. Ik vraag: "Waarom is dat oneerlijk, en wat kunnen wij eraan doen?" Ik laat het even open: het antwoord komt op slide 10 en 13.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- De kans voor twintig mensen berekenen
- Per geval soort en oorzaak noemen
- Kiezen welke maatregel past, welke niet

</Stagger>

<!--
DOELEN (0:10 tot 0:11). Deze komen na de ontdekking: de klas heeft het effect gezien voordat het een naam krijgt.
Per doel een werkwoord en hoe je het laat zien: dat zijn de criteria, en ik kom er bij het exit-ticket op terug.
Waarom dit ertoe doet: een risicoanalyse (N1.5) begint bij de vraag hoe groot de kans is. Voor mensen is die kans nooit nul, en hoe groter de groep, hoe groter de kans. Wie dat snapt, bouwt systemen die een fout opvangen in plaats van er niet op te rekenen.
Doel 1 controleer ik op slide 9, doel 2 op slide 12, doel 3 op slide 14 en 15.
-->

---
clicks: 6
---

# Hoe meer mensen, hoe groter de kans op een misser

<KansBalk />

<!--
UITLEG stap 1 (0:11 tot 0:14). Eén nieuw idee: de kans op minstens één misser groeit snel met het aantal mensen. Bij elke klik laat ik de klas eerst voorspellen: "Hoe vol wordt de blauwe balk bij 10 mensen?" Iedereen schrijft een getal op een briefje.
Klik 0 (1 persoon): 5%. Klik 1 (2 mensen): 9,8% (bijna dubbel). Klik 2 (5): 22,6%. Klik 3 (10): 40,1%. Klik 4 (20): 64,2%. Klik 5 (50): 92,3%. Klik 6 (100): 99,4%.
Ik zeg: "De donkere balk is de kans op geen enkele misser. Dat krimpt bij elke persoon erbij met 5%: 95% van 95% van 95% enzovoort. De blauwe balk is wat er overblijft."
Ik vraag: "Waarom is de blauwe balk bij 2 mensen niet precies 10%?" (de kans dat beide klikken telt maar één keer; de som zou te veel zijn).
Kans (hier: 1 op 20) is een getal tussen 0 en 1 of 0% en 100%.
De klas let op hoe snel de blauwe balk groeit. Na klik 6 verklaart een leerling waarom de balk bij 2 mensen niet precies 10% is.
-->

---
clicks: 3
---

# Rekenen: de kans op niemand, dan één minus dat

<div class="vs-ruim"><Voorspel :breed="400" :rijen="[
  { code: '0.95 ** 10', uit: '0.5987', bij: 'geen misser' },
  { code: '1 - 0.95 ** 10', uit: '0.4013', bij: 'minstens één' },
  { code: '1 - 0.95 ** 100', uit: '0.9941', bij: 'minstens één' },
]" /></div>

<style>
.vs-ruim :deep(.vs-rij) { grid-template-columns: var(--vs-breed) 36px 150px 1fr; }
</style>

<div class="les-bijschrift">Afgerond op vier decimalen. 0.95 is de kans dat één persoon niet klikt.</div>

<!--
UITLEG stap 1, de som (0:14 tot 0:16). Eerst laat ik de klas voorspellen: "Wat komt er uit?" Iedereen schrijft het op. Dan klik ik.
De kans dat niemand klikt: 0,95 keer zichzelf, zoveel keer als er mensen zijn (D1.4: machtsverheffen met **).
Rij 1: 0.95 ** 10 = 0,5987. Rij 2: één min dat is 0,4013, dus 40,1%: dezelfde 40% als op de balk. Rij 3: 99,4%.
Waarom "één min": minstens één klikt is het tegenovergestelde van niemand klikt.
Niet in deze les: waarom de kansen mogen worden vermenigvuldigd (onafhankelijk). Dat komt bij vwo (opdracht 4c en 4d).
Verbinding: de balk van slide 7 en deze rijen zijn twee weergaven van dezelfde kans. Ik loop de code regel voor regel na en zeg de waarden hardop: "0.95 tot de macht 10 is 0,5987."
-->

---
clicks: 1
---

# Tien mensen, elk 10% kans. Kans op minstens één misser?

<Keuze :opties="['10%', '35%', '65%', '100%']" :goed="2" />

<!--
CONTROLE 2 (0:16 tot 0:17). Doel 1. De bordjes gaan tegelijk omhoog.
0,9 ** 10 = 0,349 (niemand), dus 1 min 0,349 = 0,651: 65%.
Wie A kiest, denkt dat de kans niet groeit met de groep. Wie B kiest, geeft het antwoord op de omgekeerde vraag (niemand maakt een misser). Wie D kiest, ziet dat het groot is maar rekent niet.
CONTROLE 2b, doel 1, mondeling op het wisbordje: "Elke persoon heeft 5% kans. Is 5% de kans op minstens één misser in een groep van 20? Ja of nee." Goed: nee, 5% geldt voor één persoon. Wie ja zegt, neemt de kans van één persoon voor de kans van de groep: ik wijs de som van slide 8 aan.
Heeft minder dan 80% het goed, dan reken ik de som op het bord uit, rij voor rij, met 0,9 in plaats van 0,95.
-->

---
clicks: 3
---

# Training helpt, maar de kans wordt nooit nul

<div class="vs-ruim"><Voorspel :breed="400" :rijen="[
  { code: '1 - 0.95 ** 100', uit: '99,4%', bij: '1 op 20' },
  { code: '1 - 0.99 ** 100', uit: '63,4%', bij: '1 op 100' },
  { code: '1 - 0.999 ** 100', uit: '9,5%', bij: '1 op 1000' },
]" /></div>

<style>
.vs-ruim :deep(.vs-rij) { grid-template-columns: var(--vs-breed) 36px 150px 1fr; }
</style>

<div class="les-bijschrift">100 mensen. Wat als elke persoon steeds beter oplet?</div>

<!--
UITLEG stap 1, de tegenwerping (0:17 tot 0:19). Eén nieuw idee: je kunt de kans per persoon verlagen, maar niet tot nul.
Eerst laat ik de klas voorspellen: "Als de training 5 keer zo goed werkt (1 op 100), wat wordt de kans bij 100 mensen?" De klas schrijft een gok. Dan klik ik.
Rij 2: 63,4%: nog steeds meer dan de helft. Rij 3 (1 op 1000, onhaalbaar voor de meeste mensen): nog 9,5%, en een aanvaller kan het bericht vaker sturen.
Ik vraag: "Wat maakt de kans per persoon groter?" De klas noemt voorbeelden: haast, vermoeidheid, een onduidelijke regel, een bekend gezicht. "De kans is dus geen eigenschap van de persoon, maar van de situatie."
Ik schrijf de conclusie op het bord: "Bouw het zo dat één misser niet genoeg is." Dat is de rest van de les.
-->

---
clicks: 2
---

# Drie soorten menselijke fouten, drie oorzaken

<Soorten />

<!--
UITLEG stap 2 (0:19 tot 0:22). Eén nieuw idee: niet elke menselijke fout is hetzelfde. Eerst de namen (klik 0 is al zichtbaar), dan een voorbeeld, dan de oorzaak.
Klik 1: eerst vraag ik: "Bedenk zelf een voorbeeld van misleiding, vergissing en omweg." Dan klik ik en vergelijken we met de voorbeelden op de slide. Klik 2: de oorzaak.
Misleiding is F4.1 (de aanvaller zet druk). Vergissing is nieuw: je wilt het goed doen. Omweg is F4.2 (de veilige weg is te lastig).
Ik zeg: "Alle drie zijn menselijk. Geen van de drie is dom."
Niet in deze les: binnenstaanders met kwade bedoelingen en hoe een aanvaller iemand overhaalt.
-->

---
clicks: 1
---

# Sam geeft zijn wachtwoord aan Yara. Welke soort?

Sam wil sneller de kassa openen.

<Keuze :opties="['Omweg', 'Misleiding', 'Vergissing', 'Geen van de drie']" :goed="0" />

<!--
CONTROLE 3 (0:22 tot 0:23). Doel 2. De bordjes gaan tegelijk omhoog.
Goed: A, omweg. Sam weet dat het niet mag en doet het toch, omdat de veilige weg (zelf inloggen) te langzaam is.
Wie B kiest, zoekt een aanvaller: er is niemand die Sam misleidt. Wie C kiest, vindt dat het per ongeluk gebeurde: Sam deed het met opzet, om tijd te winnen.
CONTROLE 3b, doel 2, mondeling op het wisbordje: "Sam deelt zijn wachtwoord met opzet om tijd te winnen. Is dat een vergissing? Ja of nee." Goed: nee, dat is een omweg. Wie ja zegt, noemt elke fout een vergissing: ik vraag "Wilde Sam het goed doen, of wist hij dat het niet mocht?"
Heeft minder dan 80% het goed, dan ga ik terug naar slide 11, klik 2, en lees ik de drie oorzaken hardop voor.
-->

---
clicks: 5
---

# Soort, oorzaak, maatregel: in die volgorde

<Denkstappen geval="Vrijdag, 16:55. Daan mailt de klantenlijst (300 adressen) naar de verkeerde Daan." :stappen="[
  { vraag: 'Wat is geraakt?', antwoord: 'Vertrouwelijkheid: klantgegevens bij de verkeerde persoon.' },
  { vraag: 'Welke soort?', antwoord: 'Vergissing. Niemand misleidde Daan. Hij wilde het goed doen.' },
  { vraag: 'Welke oorzaak?', antwoord: 'Haast op vrijdagmiddag. Het mailprogramma vult het verkeerde adres aan.' },
  { vraag: 'Welke maatregel past?', antwoord: 'Het systeem vangt de fout op: waarschuwing bij een extern adres, mail even vasthouden, tweede paar ogen.' },
  { vraag: 'Welke past niet?', antwoord: 'Alleen vermanen: let beter op. Bij elke mail blijft er kans op een vergissing.' },
]" />

<!--
VOORDOEN, hardop denken (0:23 tot 0:28). Eén klik per denkstap. Eerst laat ik de klas voorspellen bij klik 0: "Welke soort is dit?" Dan laat ik de klas de vraag voor de volgende klik zeggen.
Klik 1: "Eerst de eigenschap. Een klantenlijst bij de verkeerde persoon: vertrouwelijkheid (E2.1)."
Klik 2: "Dan de soort. Is er iemand die Daan misleidde? Nee. Deed hij het met opzet om tijd te winnen? Nee. Dus vergissing."
Klik 3: "Waarom ging het mis? Het is vrijdag 16:55: haast. En het mailprogramma vult een adres aan dat bijna lijkt op het goede. Dat is een oorzaak in het systeem, niet in Daan."
Klik 4: "Welke maatregel past bij een vergissing? Een die de fout opvangt: een waarschuwing bij een extern adres, de mail een paar minuten vasthouden zodat je hem kunt terughalen, of een tweede paar ogen bij bijlagen met klantgegevens. Dat laatste is het vierogenprincipe uit F4.2."
Klik 5: "Wat past niet? Alleen zeggen: let beter op. Terug naar de 100 mensen: ook als Daan één keer op de 1000 mails vergist, blijft er bij genoeg mails een fout. De maatregel moet de fout opvangen, niet verbieden."
Ik zeg erbij: de bakkerij en de namen bestaan niet echt.
-->

---
clicks: 1
---

# De mail gaat naar de verkeerde. Welke maatregel past?

<Keuze :opties="['Een training: let beter op', 'Een streng verbod op mailen', 'Medewerkers bestraffen', 'Een waarschuwing bij een extern adres']" :goed="3" />

<!--
CONTROLE 4 (0:28 tot 0:29). Doel 3. De bordjes gaan tegelijk omhoog.
Goed: D. Het systeem vangt de fout op. Wie A kiest, vertrouwt op opletten: de som van slide 8 en 10 weerlegt dat. Wie B kiest, verbiedt wat nodig is: dan zoeken mensen een omweg. Wie C kiest, zoekt een schuldige: mensen melden dan geen fouten meer (F4.1, schaamte).
Heeft minder dan 80% het goed, dan ga ik terug naar slide 13, klik 5, en laat ik de som van slide 10 erbij zien.
-->

---
clicks: 1
---

# Wachtwoord op een geeltje. Welke maatregel past?

Sam plakt het kassawachtwoord op het scherm, want inloggen kost een minuut.

<Keuze :opties="['Een mail met de regel dat het niet mag', 'Een training: let op', 'Inloggen sneller maken, bijvoorbeeld met een pasje', 'Het geeltje elke avond weghalen']" :goed="2" />

<!--
BEGELEIDE INOEFENING en CONTROLE 5 (0:29 tot 0:33). Werkblad opdracht 2.
Ik doe (1 min): geval 2a van opdracht 2, een telefoontje van "de leverancier" dat vraagt het rekeningnummer te wijzigen. Ik zeg: "Soort: misleiding. Oorzaak: haast en autoriteit. Maatregel: bellen via het nummer uit het contract, en een wijziging van het rekeningnummer pas na akkoord van een tweede persoon."
Wij doen (1 min): geval 2b van opdracht 2 (Sam en het wachtwoord, net bij controle 3 behandeld): de klas zegt soort, oorzaak en maatregel.
Jij doet (2 min, CONTROLE 5): deze slide. Goed: C. De oorzaak is dat de veilige weg te lastig is, dus de maatregel maakt de veilige weg makkelijker.
Wie A of B kiest, vertrouwt op een regel of op opletten. Wie D kiest, ruimt het symptoom op, niet de oorzaak: morgen hangt het er weer.
Ik ga alleen verder als controle 5 goed ging.
-->

---

# Nu jij: werk verder op het werkblad

- Havo: maak 1 en 2c tot en met 2e.
- Vwo: maak 1c, 1d, 3a-3c, 4a, 4b.
- De eerste twee minuten werk je alleen.
- Vast? Lees een hint, vraag je buur.

<div class="les-bijschrift" style="font-size: 24px; color: var(--c-ink)">

Lastig? Begin met 2a. Klaar? Maak 3d en 3e.<br>Thuis havo: 3a en 5. Thuis vwo: 2c-2e, 4c, 4d en 5.

</div>

<Timer :minuten="12" />

<!--
ZELFSTANDIG WERKEN (0:33 tot 0:45). Begin pas als controle 5 goed ging.
Ik zeg de zes punten: wat (de route), hoe (alleen, de eerste twee minuten zonder hulp), hoe lang (de timer), hulp (eerst een hint onder aan het werkblad, dan de buur, dan ik), het werk (ik kijk mee; huiswerk doe je thuis) en klaar (opdracht 3d en 3e).
Wie bij controle 4 of 5 fout had, werkt eerst met mij aan opdracht 2b. Daarna loop ik rond en vraag ik "Wat is je volgende stap?" of "Hoe controleer je dat?".
Opdracht 5 (Python) is huiswerk voor iedereen. Havo: 1 min opstarten, 4 min opdracht 1a en 1b, 2 min opdracht 1c en 1d, 5 min opdracht 2c tot en met 2e. Vwo: 1 min opstarten, 2 min opdracht 1c en 1d, 5 min opdracht 3a tot en met 3c, 4 min opdracht 4a en 4b.
-->

---

# Vul het exit-ticket in

1. Kans dat minstens één van 30 mensen klikt, elk 2%? Je rekenmachine mag.
2. Thuis inloggen lukt niet. Je mailt je werk naar je privéadres, al mag dat niet. Welke soort en maatregel?
3. Waarom helpt "let beter op" niet tegen vergissingen?
4. Wat snap je nog niet helemaal?

<!--
EXIT-TICKET (0:45 tot 0:49). De klas schrijft de antwoorden op een briefje met naam en levert het in bij de deur.
Antwoorden: 1. 1 min 0,98 tot de macht 30 is 45% (doel 1). 2. Omweg (inloggen thuis is te lastig); maatregel: veilig inloggen op afstand makkelijker maken (doel 2 en 3). 3. Elke persoon houdt kans op een fout, en bij veel mensen of veel mails is er altijd minstens één misser; het systeem moet de fout opvangen (doel 3).
Ik sorteer de briefjes na de les op vraag 1 en 3. Bij veel fouten bij vraag 1 begin ik N1.5 met één kansvoorbeeld op het bord.
-->

---
layout: end
---

# Welk risico pakken we eerst aan?

Volgende les: een risicoanalyse maken

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik op N1.5. Deze les ging over één onderdeel van een risico: de kans. In N1.5 komt daar het gevolg bij (de schade, zoals het belang in N1.2), en leer je risico's rangschikken om te kiezen wat je eerst aanpakt.
-->

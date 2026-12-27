# Toetsvragen L: Netwerken

## L1.1-1 (T1, havo en vwo)

Een koffieautomaat en een telefoon praten volgens deze regels: (1) de telefoon stuurt `HOI`, (2) de automaat antwoordt `KIES`, (3) de telefoon stuurt `KOFFIE` en precies één cijfer van 1 tot en met 5. Welke regel wordt in elk gesprek geschonden? Gaat het om het formaat of om de volgorde?

1. telefoon `HOI`, automaat `KIES`, telefoon `KOFFIE 12`
2. telefoon `KOFFIE 3`

### Antwoord

- (1) 1: regel 3, het formaat. Er staan twee cijfers.
- (1) 2: regel 1, de volgorde. De telefoon moet eerst `HOI` sturen.

## L1.1-2 (R, havo en vwo)

Wat is een protocol?

- A. Een programma dat berichten verstuurt.
- B. Een afspraak over het formaat en de volgorde van berichten.
- C. Een apparaat dat netwerken verbindt.

### Antwoord

- (1) B

## L1.1-3 (I, havo en vwo)

Een fabrikant maakt een eigen geheim protocol voor zijn lampen. "Het werkt prima, dus een openbare standaard is niet nodig." Beoordeel dat. Wat merkt iemand die ook lampen van een ander merk heeft?

### Antwoord

- (1) Het werkt alleen zolang alles van deze fabrikant is. Met een openbare standaard werken verschillende merken samen.
- (1) De lampen van het andere merk kennen de afspraken niet, dus ze werken niet samen met deze lampen.

## L1.2-1 (T1, havo en vwo)

Een laptop haalt een pagina op. De route is: laptop, router A, router B, server. Van de laptop naar A is wifi, de rest is kabel. Welke kop is bij elke sprong nieuw? Van welke soort is die bij elk van de drie sprongen?

### Antwoord

- (1) De buitenste kop, van de verbinding.
- (1) Eerst wifi, dan kabel en dan kabel.

## L1.2-2 (R, havo en vwo)

Zet deze protocollen in de volgorde van de lagen, van buiten naar binnen: TCP, HTTP, IP, wifi.

### Antwoord

- (1) Wifi, IP, TCP, HTTP.

## L1.2-3 (T2, havo en vwo)

Een school vervangt alle wifi door kabels. Iemand vraagt: "Moeten de makers van alle websites dan hun site aanpassen?" Leg uit waarom dat niet hoeft.

### Antwoord

- (1) Alleen de buitenste laag, van de verbinding, verandert.
- (1) Elke laag heeft een eigen taak en een eigen kop. IP, TCP en HTTP blijven dus gelijk.

## L1.3-1 (T1, havo en vwo)

Een zender stuurt een bestand in 6 stukken. Hij stuurt steeds één stuk en wacht op de bevestiging. Stuk 3 raakt twee keer kwijt. Stuk 5 komt aan, maar de bevestiging raakt één keer kwijt. Verder gaat alles goed. Hoeveel stukken verstuurt de zender in totaal? Wat doet de ontvanger met het stuk dat dubbel aankomt?

### Antwoord

- (1) 6 + 2 + 1 = 9
- (1) Stuk 5 niet nog een keer bewaren, maar wel opnieuw bevestigen.

## L1.3-2 (T2, havo en vwo)

Kies TCP of UDP, met een reden:

1. een videogesprek met je oma
2. een update van een app downloaden
3. een spel dat 30 keer per seconde de plek van alle spelers stuurt

### Antwoord

- (1) 1: UDP. Een stukje beeld van daarnet heeft later geen zin meer.
- (1) 2: TCP. Elk stuk moet aankomen, en wachten is niet erg.
- (1) 3: UDP. De volgende plek komt er al aan, dus opnieuw sturen is te laat.

## L1.3-3 (I, havo en vwo)

Een zender krijgt geen bevestiging voor stuk 4 en stuurt het opnieuw. Iemand zegt: "Dus stuk 4 is de eerste keer niet aangekomen." Beoordeel dat. Waarom is opnieuw sturen in beide gevallen toch goed?

### Antwoord

- (1) Dat is niet zeker: ook de bevestiging kan kwijt zijn.
- (1) De zender ziet geen verschil. Is het stuk toch dubbel, dan bewaart de ontvanger het maar één keer.

## L1.4-1 (T1, havo en vwo)

Een router heeft een rij met 4 plekken. In elke tik komen eerst de nieuwe pakketjes in de rij. Wat niet past, valt weg. Daarna verstuurt de router er 2. Er komen 3 pakketjes in tik 1 en 5 in tik 2. De rij begint leeg. Geef voor elke tik hoeveel er wegvallen en hoeveel er daarna in de rij staan.

### Antwoord

- (1) Tik 1: 0 vallen weg en 1 blijft in de rij.
- (1) Tik 2: 2 vallen weg en 2 blijven in de rij.

## L1.4-2 (T1, havo en vwo)

Twee afzenders volgen deze regel: past alles, dan stuur je de volgende ronde één pakketje meer. Valt er iets weg, dan stuur je de helft. Deze ronde sturen ze 8 en 4 pakketjes en er valt iets weg. Wat sturen ze de volgende ronde? En de ronde daarna, als dan alles past?

### Antwoord

- (1) 4 en 2.
- (1) 5 en 3.

## L1.4-3 (I, havo en vwo)

Een app merkt dat er pakketjes wegvallen. De maker zegt: "Dan sturen we alles voortaan twee keer, dan komt er altijd wel één aan." Beoordeel dat plan als de rij in de router vol is.

### Antwoord

- (1) Een slecht plan: de rij is al vol, en er komen nu twee keer zoveel pakketjes bij.
- (1) Er vallen er dan nog meer weg, ook van anderen. Minder sturen helpt wel.

## L1.5-1 (T2, vwo)

Een ontvanger plakt elk stuk dat binnenkomt achter het bericht en stuurt een bevestiging. De zender stuurt een stuk opnieuw tot er een bevestiging is. Soms komt `KAAAS` aan in plaats van `KAAS`. Leg uit wat er gebeurt. Wat verander je aan het protocol, en wat doet de ontvanger dan met een dubbel stuk?

### Antwoord

- (1) De bevestiging van een stuk raakt kwijt. De zender stuurt dat stuk opnieuw en de ontvanger plakt het nog een keer vast.
- (1) Geef elk stuk een nummer.
- (1) Een nummer dat er al is, niet bewaren, maar wel bevestigen.

## L1.5-2 (T2, vwo)

Protocol P wacht na elk stuk op een bevestiging. Protocol Q stuurt hoogstens 4 stukken per ronde. Bij een test met 20 stukken over een kanaal zonder verlies is een stuk en de bevestiging samen precies één ronde onderweg. Hoeveel rondes kosten P en Q? Waarom is de test zonder verlies niet genoeg om te kiezen?

### Antwoord

- (1) P: 20 rondes.
- (1) Q: 5 rondes.
- (1) In het echt raken er stukken kwijt. Dan moet je ook meten of alles goed aankomt en hoeveel stukken er extra worden verstuurd.

## L2.1-1 (T1, havo en vwo)

Een camping wil een eigen netwerk voor 100 apparaten. Wat is de grootste n in /n waarbij dat nog past? Hoeveel adressen zijn er dan? Hoeveel adressen heeft een /28?

### Antwoord

- (1) /25, want dat geeft 2 tot de macht 7 = 128 adressen. Een /26 heeft er maar 64.
- (1) 16

## L2.1-2 (T1, havo en vwo)

Een laptop heeft adres 10.2.5.14/24. Gaat een bericht rechtstreeks of via de router?

1. naar 10.2.5.200
2. naar 10.2.6.14

### Antwoord

- (1) 1: rechtstreeks, want de eerste 24 bits (10.2.5) zijn gelijk.
- (1) 2: via de router, want 10.2.6 is een ander netwerk.

## L2.1-3 (T1, havo en vwo)

Een router heeft drie regels: `0.0.0.0/0 → A`, `10.2.0.0/16 → B` en `10.2.6.0/24 → C`. Waar gaan 10.2.6.9, 10.2.7.9 en 192.168.1.1 heen? Geef bij elk een reden.

### Antwoord

- (1) 10.2.6.9 gaat naar C: alle regels passen, en C is de langste.
- (1) 10.2.7.9 gaat naar B: de regel van C past niet.
- (1) 192.168.1.1 gaat naar A: alleen de standaardroute past.

## L2.2-1 (T1, havo en vwo)

Om 9.00 uur vraagt een resolver het adres van een site op. Het antwoord is 192.0.2.5 met een TTL van 1 uur. Om 9.15 uur krijgt de site het nieuwe adres 192.0.2.80. Welk adres geeft de resolver om 9.45 uur? En om 10.30 uur?

### Antwoord

- (1) 9.45 uur: 192.0.2.5, want de resolver onthoudt het antwoord tot 10.00 uur.
- (1) 10.30 uur: 192.0.2.80, want de TTL is voorbij en de resolver vraagt opnieuw.

## L2.2-2 (T1, havo en vwo)

Een resolver weet nog niets en zoekt `bieb.voorbeeld.nl` op. Welke drie servers vraagt hij, in volgorde? Welke geeft het adres?

### Antwoord

- (1) De wortelserver, de topniveau-server van `.nl` en de domeinserver van `voorbeeld.nl`.
- (1) De domeinserver geeft het adres. De andere twee geven een verwijzing.

## L2.2-3 (T2, havo en vwo)

Een webwinkel verhuist zaterdag naar een server met een nieuw adres. De TTL staat op 24 uur. De beheerder wil dat klanten na de verhuizing hoogstens 5 minuten het oude adres krijgen. Wat moet de beheerder doen, en uiterlijk wanneer? Welk nadeel heeft een korte TTL?

### Antwoord

- (1) De TTL op 5 minuten zetten.
- (1) Minstens 24 uur voor de verhuizing, want zo lang mogen resolvers het oude antwoord onthouden.
- (1) Resolvers moeten vaker opnieuw vragen.

## L2.2-4 (I, havo en vwo)

Iemand zegt: "Als de wortelservers een uur uitvallen, werkt meteen geen enkele site meer." Beoordeel dat. Welke sites werken nog, en welke niet?

### Antwoord

- (1) Niet waar: resolvers onthouden adressen en verwijzingen. Zolang de TTL loopt, hebben ze de wortelserver daarvoor niet nodig.
- (1) Het gaat mis bij een naam waarvan de resolver het adres en de verwijzingen niet of niet meer weet.

## L3.1-1 (T1, havo en vwo)

Een vriendengroep deelt muziek. Alle nummers staan op één computer, en iedereen haalt ze daar op. Welke vorm is dit? Wat gebeurt er als die computer uitvalt? Hoe heet zo'n computer in een ontwerp?

### Antwoord

- (1) Client-server. Als de computer uitvalt, kan niemand bij de muziek.
- (1) De zwakke schakel.

## L3.1-2 (T2, havo en vwo)

Vier vrienden willen samen foto's delen, ook als één laptop uitstaat. Ze willen geen server huren. Kies een vorm en maak een plan: wie bewaart wat? Wat gebeurt er als er twee laptops tegelijk uitstaan?

### Antwoord

- (1) Peer-to-peer.
- (1) Elke foto staat op minstens twee laptops.
- (1) Staan er twee laptops uit, dan kun je even niet bij de foto's die alleen op die twee staan. Met drie kopieën wel.

## L3.1-3 (I, havo en vwo)

Iemand zegt: "Mijn foto's staan in de cloud, dus ze staan niet op een computer." Beoordeel dat. Noem een voordeel en een nadeel van de cloud.

### Antwoord

- (1) Niet waar: de foto's staan op servers van een ander, die je huurt.
- (1) Een voordeel, bijvoorbeeld: je hoeft zelf geen servers te kopen.
- (1) Een nadeel, bijvoorbeeld: je bent afhankelijk van de aanbieder.

## L3.2-1 (T1, vwo)

Zeven computers beslissen samen wie een kaartje krijgt. Een besluit telt alleen met een meerderheid van alle zeven. Hoeveel ja's zijn er nodig? Hoeveel computers mogen er uitvallen terwijl de rest nog kan besluiten?

### Antwoord

- (1) 4
- (1) 3

## L3.2-2 (T2, vwo)

Zes computers beslissen samen met een meerderheid van alle zes. Door een storing vallen ze uiteen in twee groepen van drie, die elkaar niet bereiken. Wat kan elke groep nog besluiten? Waarom is dat beter dan een besluit per groep? Hoeveel uitvallers verdraagt een groep van zes, en hoeveel een groep van vijf?

### Antwoord

- (1) Niets: een meerderheid is 4 van 6.
- (1) Anders kunnen de groepen verschillende besluiten nemen, bijvoorbeeld hetzelfde kaartje twee keer verkopen.
- (1) Allebei 2.

## L4.1-1 (T1, havo en vwo)

Welke eigenschap raakt de aanval, en is de aanvaller passief of actief?

1. Een medewerker van een provider kijkt stiekem mee welke sites een klant bezoekt.
2. Iemand stuurt zoveel verzoeken naar de site van een ticketwinkel dat niemand meer kan kopen.

### Antwoord

- (1) 1: geheimhouding (vertrouwelijkheid), passief.
- (1) 2: beschikbaarheid, actief.

## L4.1-2 (I, havo en vwo)

Je krijgt een bericht. Bij Van staat het adres van je school. Er staat: "Log hier opnieuw in." Een klasgenoot zegt: "Het komt van school, dat staat erbij." Beoordeel dat. Hoe controleer je het wel?

### Antwoord

- (1) Het Van bewijst niets: de afzender vult het zelf in.
- (1) Bijvoorbeeld zelf naar de site van school gaan, of school bellen.

## L4.1-3 (T2, havo en vwo)

De site van een concertzaal wordt platgelegd door 20.000 verschillende apparaten. De beheerder blokkeert steeds het adres dat de meeste verzoeken stuurt. Hoe heet deze aanval? Waarom helpt de maatregel weinig? Wat kan er misgaan als de beheerder een heel netwerk blokkeert?

### Antwoord

- (1) Een DDoS-aanval.
- (1) Er zijn duizenden adressen, en elk adres stuurt maar een klein deel.
- (1) Dan blokkeer je ook echte klanten in dat netwerk.

## L4.2-1 (R, havo en vwo)

Noem de drie dingen die het slotje van TLS belooft.

### Antwoord

- (1) Twee goed.
- (1) Alle drie goed: het verkeer is versleuteld, er is onderweg niets veranderd, en de naam van de site klopt.

## L4.2-2 (T1, havo en vwo)

Een firewall kijkt naar de regels van boven naar beneden. De eerste regel die past, beslist.

| regel | van | poort | besluit |
| --- | --- | --- | --- |
| 1 | 10.0.0.8 | 22 | doorlaten |
| 2 | iedereen | 22 | blokkeren |
| 3 | iedereen | 443 | doorlaten |
| 4 | iedereen | alle | blokkeren |

Wat gebeurt er met een pakketje van 10.0.0.9 naar poort 22? En van 10.0.0.9 naar poort 443? Zeg welke regel beslist.

### Antwoord

- (1) Poort 22: geblokkeerd door regel 2.
- (1) Poort 443: doorgelaten door regel 3.

## L4.2-3 (I, havo en vwo)

Een advertentie zegt: "Met onze VPN ben je onzichtbaar op internet." Beoordeel dat. Tegen welke aanval helpt een VPN wel?

### Antwoord

- (1) Niet waar: de aanbieder van de VPN ziet waar je heen gaat, en sites waar je inlogt weten wie je bent.
- (1) Tegen meelezen op bijvoorbeeld de wifi van een café, want het verkeer gaat door een versleutelde tunnel.

## L4.3-1 (T2, havo en vwo)

Een fietsenmaker heeft een kassa en gratis wifi voor klanten, op hetzelfde netwerk. Beschrijf één dreiging: waar zit de aanvaller, wat doet die, en welke eigenschap raakt dat? Geef een maatregel en de grens ervan.

### Antwoord

- (1) Bijvoorbeeld: een klant op de wifi leest mee met de kassa. Dat raakt de geheimhouding.
- (1) Een maatregel die bij de dreiging past, bijvoorbeeld een apart netwerk voor gasten of het verkeer van de kassa versleutelen (TLS).
- (1) Een grens van die maatregel, bijvoorbeeld: dat helpt niet als de kassa zelf besmet is.

## L4.3-2 (R, havo en vwo)

Een dreiging beschrijf je niet als "hackers". Welke drie dingen noem je wel?

### Antwoord

- (1) Twee goed.
- (1) Alle drie goed: de plek van de aanvaller, wat die daar doet, en welke eigenschap dat raakt.

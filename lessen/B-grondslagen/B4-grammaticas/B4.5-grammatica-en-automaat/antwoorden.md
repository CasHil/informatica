# Antwoorden B4.5: Grammatica en automaat vergelijken

Alle afleidingen zijn nagerekend. Elke grammatica is met een programma vergeleken met de bijbehorende automaat of beschrijving, voor alle woorden tot en met lengte 7 (even aantal a's, a+b+, de grammatica van opdracht 2, haakjes en palindromen).

## Opdracht 1

**a.** (T1) ab en aab kun je afleiden; ba en a niet. Elk woord begint met een a (`S → aA`) en bij A moet je kiezen: nog een a, of een b. Pas na een b kan het woord stoppen (`B → ε`), dus a alleen lukt niet. Veelgemaakte fout: a erbij rekenen, omdat A er "al is".

**b.** (T1) Voeg `A → ε` toe. Dan mag het woord ook stoppen na A, en is a een woord. Het woord ba blijft een niet-woord.

**c.** (T1) `S → aT` (dit doe je samen met de docent).

**d.** (T1) `T → aS` en `T → bT`

**e.** (T1) `S → bS`

**f.** (T1) `S → ε`

De hele grammatica:

```text
S → aT
S → bS
S → ε
T → aS
T → bT
```

**g.** (T1) S ⇒ aT ⇒ abT ⇒ abaS ⇒ ababS ⇒ abab. Regels: `S → aT`, `T → bT`, `T → aS`, `S → bS`, `S → ε`. Het woord heeft twee a's: even, en de afleiding eindigt in S, de eindtoestand.

Veelgemaakte fouten: de richting omgedraaid (`T → Sa`), de lus `T → bT` niet als regel herkend, de ε-regel vergeten.

## Opdracht 2

**a.** (T1) Twee toestanden S en T. S is de begintoestand en heeft een lus voor a en een pijl b naar T. T is een eindtoestand (regel `T → ε`) en heeft een lus voor a en b.

**b.** (T1)

| woord | toestanden | geaccepteerd? |
| --- | --- | --- |
| abba | S, S, T, T, T | ja |
| aaa | S, S, S, S | nee |
| b | S, T | ja |
| ab | S, S, T | ja |
| het lege woord | S | nee |

**c.** (T2) Woorden die minstens één b bevatten: eerst nul of meer a's, dan een b, daarna alles.

**d.** (T2) `a*b[ab]*`. Ook goed: `a*b(a|b)*`.

## Opdracht 3

(T2)

| regel | pijl of eindtoestand? | reden |
| --- | --- | --- |
| `A → aB` | ja | een pijl van A naar B met a |
| `A → ε` | ja | A is een eindtoestand |
| `S → aSb` | nee | de nonterminal staat in het midden, er komt nog een b na |
| `A → bA` | ja | een lus op A met b |
| `S → (S)S` | nee | de nonterminal staat in het midden en aan het eind; er komt nog iets na |

Let op wat hier wel en niet uit volgt. "Nee" betekent: deze regel kun je niet rechtstreeks als pijl tekenen. Het betekent niet vanzelf dat er voor de taal geen automaat bestaat; dat volgt voor a<sup>n</sup>b<sup>n</sup> en voor haakjes uit het duivenhokargument van B3.5. Tegenvoorbeeld voor wie het wil weten: `S → aSa` met `S → a` heeft de nonterminal in het midden, maar maakt alleen a, aaa, aaaaa, ...: een oneven aantal a's, en dat kan met twee toestanden.

## Opdracht 4

**a.** (T1) S ⇒ (S)S ⇒ ()S ⇒ ()(S)S ⇒ ()()S ⇒ ()(). Regels: eerst `S → (S)S`, dan `S → ε`, dan `S → (S)S`, `S → ε` en `S → ε`.

**b.** (T1) S ⇒ (S)S ⇒ ((S)S)S ⇒ (()S)S ⇒ (())S ⇒ (()). Er zijn ook andere volgordes; die zijn goed als elke stap één regel op één S toepast.

**c.** (T2) `S → (S)S`: S staat in het midden en erachter. De automaat moet bij elke `(` onthouden dat er een `)` bij hoort, en dat zijn er onbegrensd veel. Evenveel haakjes: elke keer dat je de regel gebruikt, komen er één `(` en één `)` tegelijk bij.

**d.** (I) Voorbeeld van een goed antwoord: stel dat een eindige automaat met k toestanden alle goede haakjeswoorden accepteert. Neem de k + 1 voorvoegsels `(`<sup>0</sup> tot en met `(`<sup>k</sup>: er zijn k toestanden, dus twee ervan, `(`<sup>i</sup> en `(`<sup>j</sup> met i kleiner dan j, eindigen in dezelfde toestand. Plak `)`<sup>i</sup> erachter: `(`<sup>i</sup>`)`<sup>i</sup> klopt, `(`<sup>j</sup>`)`<sup>i</sup> niet. Dezelfde toestand en dezelfde staart geven hetzelfde antwoord: tegenspraak.

## Opdracht 5

| | taal | nodig | reden |
| --- | --- | --- | --- |
| a (T2) | postcode | patroon | vaste vorm van vier cijfers en twee letters; er is een grens aan wat je onthoudt |
| b (T2) | even aantal b's | patroon | twee toestanden volstaan: even en oneven; er is een grens |
| c (I) | haakjes die kloppen | grammatica | hoe diep je zit kan elk getal zijn: onbegrensd, past niet in een eindig aantal toestanden |
| d (I) | evenveel a's als b's | grammatica | je moet onthouden hoeveel a's er waren: onbegrensd (B3.5) |
| e (T2) | tags die netjes sluiten | grammatica | tags kunnen in elkaar zitten, zo diep als je wilt; je moet onthouden welke tag open staat |
| f (T2) | een tijd zoals 9:05 | patroon | vaste vorm: één of twee cijfers, een dubbele punt, twee cijfers: `[0-9][0-9]?:[0-5][0-9]` |
| g (I) | palindromen | grammatica | de eerste helft moet je onthouden om de tweede helft te vergelijken, en die kan elke lengte hebben |

Veelgemaakte fout bij a: "een postcode is lang, dus een grammatica". Lang is niet onbegrensd. Een patroon met een vaste vorm volstaat.

## Opdracht 6

**a.** (I) Eén goede grammatica:

```text
S → aSa
S → bSb
S → a
S → b
S → ε
```

**b.** (I) S ⇒ aSa ⇒ abSba ⇒ abba. De laatste stap is `S → ε`.

**c.** (I) In het midden, tussen twee gelijke letters. Dat is dezelfde vorm als `S → aSb`: nesten. De regels `S → a` en `S → b` zijn voor palindromen met een oneven aantal letters (aba, bab, a), waar één letter in het midden overblijft.

## Exit-ticket

1. (T1) Doel 1. `S → aA`, `A → bA` en `A → ε`. Veelgemaakte fouten: de ε-regel vergeten (A is dan geen eindtoestand), of de richting omgedraaid (`A → Sa`).
2. (I) Doel 2 en 3. Een grammatica. Hoe diep je in haakjes zit, kan elk getal zijn; een eindige automaat heeft een eindig geheugen en kan dat niet onthouden. Een regel zoals `S → (S)S` doet het wel. Goed als de leerling "onbegrensd" of "geen grens" noemt. Veelgemaakte fout: "een automaat is te klein" of "te groot" zonder het begrip "geen grens".
3. Eigen antwoord, geen label.

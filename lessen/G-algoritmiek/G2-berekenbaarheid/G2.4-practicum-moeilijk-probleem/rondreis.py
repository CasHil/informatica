# Practicum G2.4, spoor A: de rondreis (het handelsreizigersprobleem).
# Draai dit bestand en vul daarna de meetkaart op je werkblad in.
import itertools
import random
import time


def maak_steden(n, zaad):
    """Maakt n steden op een rooster van 1 tot 20. Hetzelfde zaad geeft dezelfde steden."""
    kans = random.Random(zaad)
    steden = []
    for i in range(n):
        steden.append([kans.randint(1, 20), kans.randint(1, 20)])
    return steden


def afstand(a, b):
    dx = a[0] - b[0]
    dy = a[1] - b[1]
    return (dx ** 2 + dy ** 2) ** 0.5


def lengte(steden, route):
    totaal = 0
    for i in range(len(route)):
        volgende = route[(i + 1) % len(route)]       # na de laatste stad terug naar de eerste
        totaal = totaal + afstand(steden[route[i]], steden[volgende])
    return totaal


def beste_route(steden):
    """Alle routes proberen. Stad 0 is het begin; de andere steden komen in elke volgorde."""
    andere = list(range(1, len(steden)))
    beste = None
    for volgorde in itertools.permutations(andere):
        route = [0] + list(volgorde)
        if beste is None or lengte(steden, route) < lengte(steden, beste):
            beste = route
    return beste


def gulzige_route(steden):
    """Steeds naar de dichtstbijzijnde stad die je nog niet had."""
    route = [0]
    over = list(range(1, len(steden)))
    while len(over) > 0:
        huidige = route[-1]
        dichtstbij = over[0]
        for stad in over:
            if afstand(steden[huidige], steden[stad]) < afstand(steden[huidige], steden[dichtstbij]):
                dichtstbij = stad
        route.append(dichtstbij)
        over.remove(dichtstbij)
    return route


# Stap 1 en 2: meten. Hoe lang duurt alles proberen?
# Probeer eerst 5 tot en met 9 steden. Pas daarna de 10 aan om er meer te meten.
print("steden  routes   seconden")
for n in range(5, 10):
    steden = maak_steden(n, 1)
    begin = time.perf_counter()
    route = beste_route(steden)
    duur = time.perf_counter() - begin
    aantal = 1
    for k in range(2, n):
        aantal = aantal * k                          # (n - 1) x (n - 2) x ... x 2 x 1 routes
    print(n, "      ", aantal, "    ", round(duur, 3))

# Stap 3: de gulzige regel tegenover de beste route, op drie verschillende kaarten met 9 steden.
print()
for zaad in [2, 6, 7]:
    steden = maak_steden(9, zaad)
    beste = lengte(steden, beste_route(steden))
    gulzig = lengte(steden, gulzige_route(steden))
    print("kaart", zaad, " beste:", round(beste, 1), " gulzig:", round(gulzig, 1))

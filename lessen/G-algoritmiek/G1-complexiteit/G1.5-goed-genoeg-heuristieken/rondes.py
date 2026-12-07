# Het handelsreizigersprobleem met negen steden (G1.5): alles proberen, de gulzige regel en kruisingen weghalen.
# Draai dit bestand en kijk wat er uit komt. Daarna: pas de coordinaten aan en probeer opnieuw.
import itertools

steden = {
    "A": [6, 7], "B": [7, 3], "C": [7, 7], "D": [3, 6], "E": [10, 3],
    "F": [5, 2], "G": [10, 4], "H": [3, 5], "I": [2, 2],
}


def afstand(a, b):
    dx = steden[a][0] - steden[b][0]
    dy = steden[a][1] - steden[b][1]
    return (dx ** 2 + dy ** 2) ** 0.5


def lengte(route):
    totaal = 0
    for i in range(len(route)):
        volgende = route[(i + 1) % len(route)]    # na de laatste stad terug naar de eerste
        totaal = totaal + afstand(route[i], volgende)
    return totaal


def dichtstbij(huidige, bezocht):
    kortste = 1000
    beste = ""
    for stad in steden:
        d = afstand(huidige, stad)
        if not bezocht[stad] and d < kortste:
            kortste = d
            beste = stad
    return beste


def gulzige_route(begin):
    route = [begin]
    bezocht = {}
    for stad in steden:
        bezocht[stad] = False
    bezocht[begin] = True
    huidige = begin
    for stap in range(len(steden) - 1):
        volgende = dichtstbij(huidige, bezocht)
        route.append(volgende)
        bezocht[volgende] = True
        huidige = volgende
    return route


def beste_route():
    """Alle routes proberen. Met negen steden zijn dat 8 x 7 x ... x 1 = 40320 routes
    (elke route komt twee keer voor: heen en terug)."""
    andere = []
    for stad in steden:
        if stad != "A":
            andere.append(stad)
    beste = None
    for volgorde in itertools.permutations(andere):
        route = ["A"] + list(volgorde)
        if beste is None or lengte(route) < lengte(beste):
            beste = route
    return beste


route = gulzige_route("A")
print("gulzig:", "".join(route), round(lengte(route), 1))
beste = beste_route()
print("beste: ", "".join(beste), round(lengte(beste), 1))
print("de gulzige route is", round((lengte(route) - lengte(beste)) / lengte(beste) * 100), "procent langer")

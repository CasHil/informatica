# Handelsreiziger: probeer alle rondreizen en meet hoe lang dat duurt.
import math
import random
import time
from itertools import permutations   # permutations geeft alle volgordes van een rij


def afstand(a, b):
    return math.sqrt((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2)


def lengte(steden, volgorde):
    """Lengte van de rondreis: langs alle steden in deze volgorde en terug naar het begin."""
    totaal = 0
    for i in range(len(volgorde)):
        van = steden[volgorde[i]]
        naar = steden[volgorde[(i + 1) % len(volgorde)]]
        totaal = totaal + afstand(van, naar)
    return totaal


def alles_proberen(steden):
    """Probeer elke volgorde met stad 0 als start. Geeft (kortste lengte, aantal geprobeerd)."""
    kortste = None
    geprobeerd = 0
    for rest in permutations(range(1, len(steden))):
        volgorde = (0,) + rest
        geprobeerd = geprobeerd + 1
        kort = lengte(steden, volgorde)
        if kortste is None or kort < kortste:
            kortste = kort
    return kortste, geprobeerd


random.seed(3)
alle_steden = [(random.randint(0, 100), random.randint(0, 100)) for _ in range(10)]
for n in range(5, 11):                       # n = 11 duurt ongeveer tien seconden, n = 13 al twintig minuten
    begin = time.perf_counter()
    kortste, geprobeerd = alles_proberen(alle_steden[:n])
    seconden = time.perf_counter() - begin
    print(n, geprobeerd, round(kortste, 1), round(seconden, 3))

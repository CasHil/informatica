# Hulpbestand voor les J1.9: lui rekenen en functies die functies maken.


def kwadraat(x):
    return x * x


def groter_dan_50(x):
    return x > 50


def neem(reeks, n):
    # Vraagt n keer om het volgende element en geeft ze in een lijst terug.
    uit = []
    for i in range(n):
        uit.append(next(reeks))
    return uit


def telwerk():
    n = 1
    while True:
        yield n
        n = n + 1


def groter_dan(grens):
    def test(x):
        return x > grens
    return test


def maal(k):
    def vermenigvuldig(x):
        return x * k
    return vermenigvuldig


def deelbaar_door(d):
    def test(x):
        return x % d == 0
    return test


# Probeer maar:
print(neem(filter(groter_dan_50, map(kwadraat, range(1, 1_000_000))), 3))
print(neem(map(maal(3), telwerk()), 4))

UREN = [1, 2, 3, 4, 5, 6, 7, 8]
CIJFERS = [3.5, 4.5, 4.0, 6.0, 6.5, 6.0, 8.0, 8.5]


def fout(a, b):
    totaal = 0
    for i in range(len(UREN)):
        verschil = a * UREN[i] + b - CIJFERS[i]
        totaal = totaal + verschil * verschil
    return totaal


def daal(stap, rondes):
    a = 0
    b = 0
    h = 0.001
    for ronde in range(rondes):
        f = fout(a, b)
        helling_a = (fout(a + h, b) - f) / h
        helling_b = (fout(a, b + h) - f) / h
        a = a - stap * helling_a
        b = b - stap * helling_b
    return a, b


a, b = daal(0.002, 1000)
print(round(a, 3), round(b, 3), round(fout(a, b), 3))

# G1.6, opdracht 4: een voorstel controleren tegenover alles proberen.
import time

getallen = [57, 90, 31, 96, 49, 72, 39, 85, 64, 78, 95, 70]
doel = 267


def controleer(getallen, keuze, doel):
    som = 0
    for i in range(len(getallen)):
        if keuze[i]:
            som = som + getallen[i]
    return som == doel


def alles_proberen(getallen, doel):
    n = len(getallen)
    for nummer in range(2 ** n):          # elk getal is één voorstel
        keuze = []
        for i in range(n):
            keuze.append(nummer // 2 ** i % 2 == 1)
        if controleer(getallen, keuze, doel):
            return keuze
    return None


daan = [False, False, True, False, True, False, True, False, False, True, False, True]
print("Daan:", controleer(getallen, daan, doel))

begin = time.perf_counter()
gevonden = alles_proberen(getallen, doel)
duur = time.perf_counter() - begin
print("Gevonden:", [g for g, k in zip(getallen, gevonden) if k], "in", round(duur, 3), "seconden")

# Nu met meer getallen en een doel dat er niet in zit (dan moet alles geprobeerd worden).
for n in [12, 14, 16, 18]:
    lijst = [3 * i + 40 for i in range(n)]
    begin = time.perf_counter()
    alles_proberen(lijst, 1)              # som 1 kan nooit: alle 2**n voorstellen
    duur = time.perf_counter() - begin
    print(n, "getallen:", 2 ** n, "voorstellen,", round(duur, 3), "seconden")

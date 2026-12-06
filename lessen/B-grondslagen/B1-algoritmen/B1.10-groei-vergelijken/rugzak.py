import time

def tel_combinaties(prijzen, budget):
    """Tel alle combinaties van cadeaus die samen niet meer kosten dan het budget."""
    n = len(prijzen)
    aantal = 0
    for keuze in range(2 ** n):          # elk getal is één combinatie (bits = wel of niet)
        totaal = 0
        for i in range(n):
            if keuze // 2 ** i % 2 == 1:
                totaal = totaal + prijzen[i]
        if totaal <= budget:
            aantal = aantal + 1
    return aantal

for n in range(10, 17):
    prijzen = [5 + (i * 7) % 11 for i in range(n)]
    begin = time.perf_counter()
    gevonden = tel_combinaties(prijzen, 40)
    seconden = time.perf_counter() - begin
    print(n, 2 ** n, gevonden, round(seconden, 3))

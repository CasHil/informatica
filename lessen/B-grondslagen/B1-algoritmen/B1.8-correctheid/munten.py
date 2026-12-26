# Hulpfunctie voor werkblad B1.8, opdracht 5f (vwo).
# gulzig: het algoritme van B1.1 (steeds de grootste munt die past).
# minimaal: het echte kleinste aantal munten (je hoeft niet te snappen hoe dit werkt).

def gulzig(bedrag, munten):
    aantal = 0
    for munt in munten:           # munten van groot naar klein
        while bedrag >= munt:
            bedrag = bedrag - munt
            aantal = aantal + 1
    return aantal


def minimaal(bedrag, munten):
    beste = [0] * (bedrag + 1)
    for b in range(1, bedrag + 1):
        beste[b] = b
        for munt in munten:
            if munt <= b and beste[b - munt] + 1 < beste[b]:
                beste[b] = beste[b - munt] + 1
    return beste[bedrag]


euro = [200, 100, 50, 20, 10, 5, 2, 1]
vreemd = [4, 3, 1]

for bedrag in range(1, 10):
    if gulzig(bedrag, vreemd) != minimaal(bedrag, vreemd):
        print("munten 4, 3, 1: fout bij", bedrag)

fouten = [b for b in range(1, 1001) if gulzig(b, euro) != minimaal(b, euro)]
print("euromunten, fouten tot en met 1000:", fouten)

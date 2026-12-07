# Selection sort en merge sort naast elkaar: tel de vergelijkingen bij steeds twee keer zoveel getallen.
import random


def selection_sort(lijst):
    """Sorteert een kopie en geeft het aantal vergelijkingen terug."""
    lijst = lijst[:]
    vergelijkingen = 0
    for ronde in range(len(lijst) - 1):
        kleinste = ronde
        for i in range(ronde + 1, len(lijst)):
            vergelijkingen = vergelijkingen + 1
            if lijst[i] < lijst[kleinste]:
                kleinste = i
        lijst[ronde], lijst[kleinste] = lijst[kleinste], lijst[ronde]
    return vergelijkingen


def merge_sort(lijst):
    """Geeft (gesorteerde lijst, aantal vergelijkingen) terug."""
    if len(lijst) <= 1:
        return lijst, 0
    midden = len(lijst) // 2
    links, teller_links = merge_sort(lijst[:midden])
    rechts, teller_rechts = merge_sort(lijst[midden:])
    uitkomst = []
    i = 0
    j = 0
    vergelijkingen = teller_links + teller_rechts
    while i < len(links) and j < len(rechts):
        vergelijkingen = vergelijkingen + 1
        if links[i] <= rechts[j]:
            uitkomst.append(links[i])
            i = i + 1
        else:
            uitkomst.append(rechts[j])
            j = j + 1
    uitkomst = uitkomst + links[i:] + rechts[j:]
    return uitkomst, vergelijkingen


random.seed(1)
for n in [250, 500, 1000, 2000, 4000]:
    getallen = random.sample(range(10 * n), n)
    a = selection_sort(getallen)
    gesorteerd, b = merge_sort(getallen)
    print(n, a, b, round(a / b, 1))

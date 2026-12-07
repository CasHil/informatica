# Een mini-motor voor logisch programmeren (les J1.8).
# Feiten zijn lijsten met woorden. Een woord met een hoofdletter is een variabele.

feiten = [
    ["ouder", "sam", "noor"],
    ["ouder", "sam", "yara"],
    ["ouder", "noor", "daan"],
    ["ouder", "noor", "fenna"],
    ["ouder", "yara", "mees"],
    ["vrouw", "noor"],
    ["vrouw", "yara"],
    ["vrouw", "fenna"],
]


def is_variabele(woord):
    return woord[0] == woord[0].upper()


def past(patroon, feit, antwoord):
    # Geeft het (uitgebreide) antwoord terug als het patroon op het feit past, anders None.
    if len(patroon) != len(feit):
        return None
    nieuw = antwoord.copy()
    for i in range(len(patroon)):
        woord = patroon[i]
        if is_variabele(woord) and woord not in nieuw:
            nieuw[woord] = feit[i]
        if is_variabele(woord):
            woord = nieuw[woord]
        if woord != feit[i]:
            return None
    return nieuw


def zoek(doelen, n, antwoord):
    # Los doel n op, en daarna de doelen erna. Alle volledige antwoorden komen in een lijst.
    if n == len(doelen):
        return [antwoord]
    gevonden = []
    for feit in feiten:
        nieuw = past(doelen[n], feit, antwoord)
        if nieuw is not None:
            gevonden = gevonden + zoek(doelen, n + 1, nieuw)
    return gevonden


def vraag(doelen):
    return zoek(doelen, 0, {})


# Probeer maar:
print(vraag([["ouder", "sam", "X"]]))
print(vraag([["ouder", "X", "Y"], ["ouder", "Y", "Z"]]))

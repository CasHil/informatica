leerlingen = [
    {"naam": "Sam", "cijfers": [7.0, 5.0, 6.5]},
    {"naam": "Noor", "cijfers": [4.5, 5.0, 5.5]},
    {"naam": "Daan", "cijfers": [8.5, 9.0, 7.5]},
    {"naam": "Yara", "cijfers": [5.0, 5.5, 6.0]},
]


def gemiddelde(cijfers):
    totaal = 0
    for cijfer in cijfers:
        totaal = totaal + cijfer
    return totaal / len(cijfers)


def is_voldoende(leerling):
    return gemiddelde(leerling["cijfers"]) >= 5.5


def namen_voldoende(leerlingen):
    namen = []
    for leerling in leerlingen:
        if is_voldoende(leerling):
            namen.append(leerling["naam"])
    return namen


def beste(leerlingen):
    beste_leerling = leerlingen[0]
    for leerling in leerlingen:
        if gemiddelde(leerling["cijfers"]) > gemiddelde(beste_leerling["cijfers"]):
            beste_leerling = leerling
    return beste_leerling["naam"]


def rapport(leerlingen):
    for leerling in leerlingen:
        uitslag = "voldoende"
        if not is_voldoende(leerling):
            uitslag = "onvoldoende"
        print(leerling["naam"], round(gemiddelde(leerling["cijfers"]), 1), uitslag)


print(namen_voldoende(leerlingen))
print(beste(leerlingen))
rapport(leerlingen)

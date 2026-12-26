def tel_voldoendes(cijfers):
    aantal = 0
    for cijfer in cijfers:
        if cijfer > 5.5:
            aantal = aantal + 1
        return aantal

def percentage(deel, geheel):
    return deel / geheel * 100

cijfers = [7, 4, 8, 6]
voldoendes = tel_voldoendes(cijfers)
print(voldoendes, "voldoendes")
print(percentage(voldoendes, len(cijfers)), "procent")

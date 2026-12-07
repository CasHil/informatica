# oversteek.py: een voetgangerslicht met een drukknop (knop A), als toestandsdiagram in code.
# Draai dit bestand op de micro:bit of op je computer.
# Het eerste blok (tot de streep) is gegeven: het kiest tussen de echte micro:bit en de nabootsing.
# Op de display staat de letter van het licht: G = autolicht groen, O = oranje, V = voetgangers mogen lopen.

try:
    from microbit import *
except ImportError:
    from sim_microbit import *
    import sim_microbit as sim
    # Een voetganger drukt op de knop na 3, 7, 11 en 15 seconden.
    button_a.script([(3000, 3100), (7000, 7100), (11000, 11100), (15000, 15100)])
    sim.stop_na = 20_000

# ------------------------------------------------------------------------------------

toestand = "groen"
while True:
    if toestand == "groen":
        display.show("G")
        if button_a.was_pressed():
            toestand = "oranje"
    elif toestand == "oranje":
        display.show("O")
        sleep(2000)
        toestand = "oversteken"
    elif toestand == "oversteken":
        display.show("V")
        sleep(5000)
        toestand = "herstel"
    elif toestand == "herstel":
        display.show("G")
        sleep(4000)
        button_a.was_pressed()      # een knop die tijdens het wachten is ingedrukt, tellen we niet mee
        toestand = "groen"
    sleep(20)

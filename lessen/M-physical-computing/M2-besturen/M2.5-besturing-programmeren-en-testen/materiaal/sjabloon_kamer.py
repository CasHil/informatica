# sjabloon_kamer.py: het geraamte van jullie besturing. Zet sim_microbit.py en scenarios.py
# (uit de map van M2.4) in dezelfde map. Vul de ... in en de plekken met TODO.
SCENARIO = 0          # 0: de oefenronde. 2: de storing (de sensor valt uit)
try:
    from microbit import *
except ImportError:
    from sim_microbit import *
    import sim_microbit as sim
    import scenarios
    sim.zet_wereld(scenarios.wereld("kamer", SCENARIO))

# instellingen: vul in met wat jullie in M2.4 vonden
PER_GRAAD = ...       # ijking: sensorwaarde per graad
ONDER = ...           # onder deze temperatuur gaat de verwarming aan
BOVEN = ...           # boven deze temperatuur gaat hij uit
RONDE = ...           # ms tussen twee blikken (uit de som van M2.4, stap 2c)

# de besturing: volg het toestandsdiagram van M2.4
toestand = "uit"
while True:
    graden = pin0.read_analog() / PER_GRAAD
    # TODO: de overgangen van het diagram, met if en elif en de toestand als variabele
    # TODO: de actie van de toestand: pin1.write_digital(...) met 1 of 0
    sleep(RONDE)

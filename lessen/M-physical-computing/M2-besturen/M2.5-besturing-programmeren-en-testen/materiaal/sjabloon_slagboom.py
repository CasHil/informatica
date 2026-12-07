# sjabloon_slagboom.py: het geraamte van jullie besturing. Zet sim_microbit.py en scenarios.py
# (uit de map van M2.4) in dezelfde map. Vul de ... in en de plekken met TODO.
SCENARIO = 0          # 0: de oefenronde, 1: een andere dag, 2: twee auto's vlak na elkaar
try:
    from microbit import *
except ImportError:
    from sim_microbit import *
    import sim_microbit as sim
    import scenarios
    sim.zet_wereld(scenarios.wereld("slagboom", SCENARIO))

# instellingen
RONDE = ...           # ms tussen twee blikken (uit de som van M2.3 en M2.4)

# de besturing: volg het toestandsdiagram van M2.4
toestand = "dicht"
while True:
    auto = pin0.read_digital()
    # TODO: de overgangen van het diagram, met if en elif en de toestand als variabele
    # TODO: de actie van de toestand: pin1.write_digital(...) met 1 of 0
    sleep(RONDE)

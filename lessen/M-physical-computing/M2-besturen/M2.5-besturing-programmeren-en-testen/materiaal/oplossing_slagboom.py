SCENARIO = 0
try:
    from microbit import *
except ImportError:
    from sim_microbit import *
    import sim_microbit as sim
    import scenarios
    sim.zet_wereld(scenarios.wereld("slagboom", SCENARIO))

RONDE = 1000        # ms tussen twee blikken: deadline 3500, de boom opent in 2000

toestand = "dicht"
while True:
    auto = pin0.read_digital()
    if toestand == "dicht" and auto:
        toestand = "open"
    elif toestand == "open" and not auto:
        toestand = "dicht"
    pin1.write_digital(1 if toestand == "open" else 0)
    sleep(RONDE)

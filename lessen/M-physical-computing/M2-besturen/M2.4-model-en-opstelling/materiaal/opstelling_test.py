# opstelling_test.py: probeer de sensor en de actuator van jouw proces uit, zonder besturing.
# Zet sim_microbit.py en scenarios.py in dezelfde map. Verander PROCES en voer uit.
from sim_microbit import *
import sim_microbit as sim
import scenarios

PROCES = "kamer"          # "kamer", "plantenbak" of "slagboom"

if PROCES == "kamer":
    wereld = scenarios.Kamer(18, 10, ruis=4)
    sim.zet_wereld(wereld)
    sim.stop_na = 300_000           # genoeg tijd voor de hele test
    sim.stil = True                 # alleen de regels van dit programma
    print("De verwarming gaat aan op 0 s. De sensor is aangesloten op pin0.")
    print("tijd  thermometer  sensor (drie keer gelezen)")
    pin1.write_digital(1)
    for seconde in range(0, 121, 20):
        lezing = [pin0.read_analog() for _ in range(3)]
        print(f"{seconde:3d} s  {wereld.temperatuur:6.1f} graden  {lezing}")
        sleep(20_000)

elif PROCES == "plantenbak":
    wereld = scenarios.Plantenbak(40, ruis=4)
    sim.zet_wereld(wereld)
    sim.stop_na = 60_000
    sim.stil = True
    print("De pomp gaat aan op 0 s. De sensor is aangesloten op pin0.")
    print("tijd  vochtmeter  sensor (drie keer gelezen)")
    pin1.write_digital(1)
    for seconde in range(0, 13, 2):
        lezing = [pin0.read_analog() for _ in range(3)]
        print(f"{seconde:3d} s  {wereld.vocht:6.1f} procent  {lezing}")
        sleep(2_000)

else:
    wereld = scenarios.Slagboom((4000,))
    sim.zet_wereld(wereld)
    sim.stop_na = 60_000
    sim.stil = True
    print("Het commando 'open' gaat naar pin1 op 1000 ms. Een auto komt aan op 4000 ms.")
    print("tijd  stand van de boom  sensor op pin0")
    for stap in range(0, 11):
        ms = stap * 500
        if ms == 1000:
            pin1.write_digital(1)
        print(f"{ms:5d} ms  {wereld.hoek:5.1f} graden  {pin0.read_digital()}")
        sleep(500)

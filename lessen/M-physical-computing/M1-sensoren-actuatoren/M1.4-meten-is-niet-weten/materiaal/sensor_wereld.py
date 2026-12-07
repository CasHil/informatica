"""Een nagebootste temperatuursensor met ruis, voor les M1.4 (zonder micro:bit).

Hoort bij sim_microbit.py (zet beide bestanden in dezelfde map). De sensor zit op pin0
en geeft een ruwe waarde van 0 tot 1023. Bij deze sensor geldt:

    ruw = 140 + 3,2 keer de temperatuur in graden, plus ruis

Bij 0 graden is de ruwe waarde dus 140, bij 40 graden 268, bij 20 graden 204.
De ruis is willekeurig, maar met een vast zaadje: elke run geeft dezelfde getallen.
"""
import random


class Temperatuursensor:
    def __init__(self, graden=20.0, nul=140.0, helling=3.2, ruis=2.5, zaadje=10):
        self.temperatuur = graden     # de echte temperatuur (de sensor weet dit niet)
        self.nul = nul
        self.helling = helling
        self.ruis = ruis              # standaardafwijking in ruwe eenheden
        self._toeval = random.Random(zaadje)

    def stap(self, ms):
        pass                          # de temperatuur verandert niet

    def analoog(self, pin):
        echt = self.nul + self.helling * self.temperatuur
        return round(echt + self._toeval.gauss(0, self.ruis))

    def digitaal_schrijf(self, pin, waarde):
        pass

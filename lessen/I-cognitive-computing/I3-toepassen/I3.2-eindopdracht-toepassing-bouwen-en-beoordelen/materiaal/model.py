"""Een klein model dat uit voorbeelden leert: één neuron met een gewicht per kenmerk.

Een voorbeeld is een tuple (kenmerken, doel). kenmerken is een lijst getallen (meestal 0 of 1).
doel is 0 of 1. Het model werkt voor elke toepassing: tekeningen, woorden, metingen.
"""
import math
import random


def voorspel(gewichten, bias, kenmerken):
    """Geeft een getal tussen 0 en 1: hoe zeker het model is dat het doel 1 is."""
    som = bias
    for i in range(len(kenmerken)):
        som = som + gewichten[i] * kenmerken[i]
    return 1 / (1 + math.exp(-som))


def train(voorbeelden, rondes=200, leersnelheid=0.1):
    """Leert gewichten en een bias uit de voorbeelden. Geeft (gewichten, bias)."""
    random.seed(1)
    aantal = len(voorbeelden[0][0])
    gewichten = [0.0] * aantal
    bias = 0.0
    rij = list(voorbeelden)
    for _ in range(rondes):
        random.shuffle(rij)
        for kenmerken, doel in rij:
            fout = voorspel(gewichten, bias, kenmerken) - doel
            for i in range(aantal):
                gewichten[i] = gewichten[i] - leersnelheid * fout * kenmerken[i]
            bias = bias - leersnelheid * fout
    return gewichten, bias


def score(gewichten, bias, voorbeelden, drempel=0.5):
    """Geeft (aantal goed, aantal voorbeelden)."""
    goed = 0
    for kenmerken, doel in voorbeelden:
        gok = 1 if voorspel(gewichten, bias, kenmerken) > drempel else 0
        if gok == doel:
            goed = goed + 1
    return goed, len(voorbeelden)


def verwarring(gewichten, bias, voorbeelden, drempel=0.5):
    """Telt per (doel, gok) hoe vaak dat voorkomt."""
    tel = {}
    for kenmerken, doel in voorbeelden:
        gok = 1 if voorspel(gewichten, bias, kenmerken) > drempel else 0
        sleutel = (doel, gok)
        if sleutel not in tel:
            tel[sleutel] = 0
        tel[sleutel] = tel[sleutel] + 1
    return tel

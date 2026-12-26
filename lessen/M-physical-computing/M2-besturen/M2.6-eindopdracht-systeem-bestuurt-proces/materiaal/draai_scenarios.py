"""Draai een besturing op alle drie de scenario's en laat de toets zien.

Gebruik: zet dit bestand in de map met sim_microbit.py, scenarios.py en jouw programma.
Start het en typ de naam van je programma, bijvoorbeeld kamer.py.

Jouw programma moet een regel hebben die begint met `SCENARIO = ` en een getal
(zoals in de sjablonen van M2.5). Dit script maakt tijdelijke kopieën met scenario 0, 1 en 2,
draait ze en laat per scenario de regels van de toets zien. Het schrijft niets in je programma.
"""
import re
import subprocess
import sys
import tempfile
from pathlib import Path

naam = sys.argv[1] if len(sys.argv) == 2 else input("Naam van je programma: ").strip()
bron = Path(__file__).parent / naam
tekst = bron.read_text(encoding="utf-8")
if not re.search(r"^SCENARIO = \d+", tekst, re.M):
    sys.exit("Er staat geen regel 'SCENARIO = 0' in je programma.")

fout_totaal = 0
for scenario in (0, 1, 2):
    kopie = re.sub(r"^SCENARIO = \d+", f"SCENARIO = {scenario}", tekst, flags=re.M)
    with tempfile.TemporaryDirectory() as tijdelijk:
        werk = Path(tijdelijk) / bron.name
        werk.write_text(kopie, encoding="utf-8")
        for naam in ("sim_microbit.py", "scenarios.py"):
            (Path(tijdelijk) / naam).write_text((bron.parent / naam).read_text(encoding="utf-8"), encoding="utf-8")
        uitkomst = subprocess.run([sys.executable, str(werk)], capture_output=True, text=True, cwd=tijdelijk, timeout=120)
    print(f"=== scenario {scenario} ===")
    if uitkomst.returncode != 0:
        print("het programma stopte met een foutmelding:")
        print(uitkomst.stderr.strip().splitlines()[-1] if uitkomst.stderr.strip() else "(geen melding)")
        fout_totaal += 1
        continue
    regels = [r for r in uitkomst.stdout.splitlines() if r.startswith(("goed", "FOUT"))]
    if not regels:
        print("geen toets gevonden: staat de regel met scenarios.wereld(...) in je programma?")
        fout_totaal += 1
    for regel in regels:
        print(regel)
        fout_totaal += regel.startswith("FOUT")
print()
print("Alle eisen goed." if fout_totaal == 0 else f"Niet gehaald: {fout_totaal} eis(en) of scenario's.")

#!/usr/bin/env python3
"""Check every lesson in lessen against the lesson model.

Run from anywhere: python3 scripts/check_lessen.py
Exits 1 and lists every problem. Standard library only, runs in well under a second,
so it can be a step in the single "Checks" CI job.

A lesson is a folder that contains slides.md. For each lesson it checks:
  1. the folder is named <code>-<slug> and holds slides.md, lesplan.md, werkblad.md
     and antwoorden.md;
  2. lesplan.md has the fixed headings from lesmodel.md, in order, and a header table
     with Code, Eindtermen, Niveau, Duur and Gemaakt door;
  3. the lesson code is listed in curriculum.md, and every eindterm named in the
     lesplan header (A1, B1, G2, ...) is in eindtermen.json, which has SLO's own text;
  4. slides.md points at the theme and addon with paths that exist, every slide has
     speaker notes, and a slide that uses <Keuze> sets `clicks:`;
  5. relative Markdown links in the lesson's .md files point at existing files;
  6. verkennen.json (optional; the /vis/ pages of the site) is a list of entries with a
     component that exists, a unique slug, a titel, an intro and opdrachten;
  7. lesplan.md opens with an introduction, and each domain folder has a domein.md with an
     introduction, "Voor je begint" and a text per unit. scripts/intro-basis.json lists the
     ones still to be written: it only gets shorter, and a new lesson never goes on it.
"""

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
LESSEN = ROOT / "lessen"

REQUIRED_FILES = ["slides.md", "lesplan.md", "werkblad.md", "antwoorden.md"]
HEADINGS = [
    "## Leerdoelen",
    "## Lesverloop in één oogopslag",
    "## Voorkennis activeren",
    "## Uitleg in kleine stappen",
    "## Voordoen (hardop denken)",
    "## Begeleide inoefening en controle van begrip",
    "## Zelfstandig werken",
    "## Afsluiting (exit-ticket)",
    "## Differentiatie havo/vwo",
    "## Misconcepties",
    "## Materiaal",
]
HEADER_ROWS = ["Code", "Eindtermen", "Niveau", "Duur", "Gemaakt door"]
CODE_RE = re.compile(r"^([A-Z]{1,2}\d?\.\d+)-[a-z0-9-]+$")
LINK_RE = re.compile(r"(?<!!)\[[^\]]*\]\(([^)\s]+)\)")
EINDTERMEN = json.loads((ROOT / "eindtermen.json").read_text(encoding="utf-8"))["eindtermen"]
EINDTERM_RE = re.compile(r"\b([A-R]\d{1,2})\b")


def header_value(text: str, row: str):
    m = re.search(rf"^\|\s*\*\*{row}\*\*\s*\|(.*)\|\s*$", text, re.M)
    return m.group(1).strip() if m else None


def split_slides(text: str):
    """Split a Slidev file into (frontmatter, body) per slide."""
    lines = text.split("\n")
    slides, i, in_fence = [], 0, False
    front, body = [], []
    # headmatter
    if lines and lines[0].strip() == "---":
        i = 1
        while i < len(lines) and lines[i].strip() != "---":
            front.append(lines[i])
            i += 1
        i += 1
    while i < len(lines):
        line = lines[i]
        if line.lstrip().startswith("```"):
            in_fence = not in_fence
        if not in_fence and line.strip() == "---":
            slides.append(("\n".join(front), "\n".join(body)))
            front, body = [], []
            # optional per-slide frontmatter: key lines up to the next ---
            j = i + 1
            block = []
            while j < len(lines) and lines[j].strip() not in ("---", ""):
                block.append(lines[j])
                j += 1
            if j < len(lines) and lines[j].strip() == "---" and block and all(
                re.match(r"^[\w-]+:|^\s+", b) for b in block
            ):
                front = block
                i = j + 1
                continue
            i += 1
            continue
        body.append(line)
        i += 1
    slides.append(("\n".join(front), "\n".join(body)))
    return slides


OUDE_GROENEN = re.compile(r"#(?:1E3A2B|3F6A4B|B8CFB0)\b", re.I)


def check_lesson(folder: Path, curriculum: str, problems: list):
    rel = folder.relative_to(ROOT).as_posix()

    def bad(msg):
        problems.append(f"{rel}: {msg}")

    m = CODE_RE.match(folder.name)
    if not m:
        bad("map heet niet <code>-<naam>, bijvoorbeeld B1.3-binair-zoeken")
        return
    code = m.group(1)

    for name in REQUIRED_FILES:
        if not (folder / name).is_file():
            bad(f"{name} ontbreekt")
    if not re.search(rf"^\|\s*{re.escape(code)}\s*\|", curriculum, re.M):
        bad(f"lescode {code} staat niet in curriculum.md")

    lesplan = folder / "lesplan.md"
    if lesplan.is_file():
        text = lesplan.read_text(encoding="utf-8")
        pos = -1
        for h in HEADINGS:
            found = re.search(rf"^{re.escape(h)}\s*$", text, re.M)
            if not found:
                bad(f"lesplan.md mist de kop '{h}'")
            elif found.start() < pos:
                bad(f"lesplan.md: kop '{h}' staat niet op de vaste plek")
            else:
                pos = found.start()
        for row in HEADER_ROWS:
            if header_value(text, row) is None:
                bad(f"lesplan.md mist de rij '{row}' in de koptabel")
        if (header_value(text, "Code") or code) != code:
            bad("lesplan.md: de code in de koptabel is anders dan de mapnaam")
        for term in EINDTERM_RE.findall(header_value(text, "Eindtermen") or ""):
            if term not in EINDTERMEN:
                bad(f"lesplan.md noemt eindterm {term}, die staat niet in eindtermen.json")

    slides = folder / "slides.md"
    if slides.is_file():
        text = slides.read_text(encoding="utf-8")
        parts = split_slides(text)
        head = parts[0][0]
        theme = re.search(r"^theme:\s*(\S+)", head, re.M)
        if not theme or not (folder / theme.group(1)).is_dir():
            bad("slides.md: het pad bij 'theme:' bestaat niet")
        addons = re.findall(r"^\s+-\s+(\.\S+)", head, re.M)
        # Slidev resolves a relative addon from the parent of the lesson folder,
        # so it needs one "../" less than the theme path.
        if not addons or not all((folder.parent / a).is_dir() for a in addons):
            bad("slides.md: het pad bij 'addons:' bestaat niet")
        if re.search(r"^transition:", head, re.M):
            bad("slides.md: 'transition:' in de headmatter. Dia's wisselen zonder overgang (Casper vond de swipe afleidend): haal de regel weg")
        for n, (front, body) in enumerate(parts, 1):
            if "<!--" not in body:
                bad(f"slides.md: slide {n} heeft geen sprekersnotities")
            if "<Keuze" in body and not re.search(r"^clicks:\s*\d+", front, re.M):
                bad(f"slides.md: slide {n} gebruikt <Keuze> zonder 'clicks:'")

    check_verkennen(folder, bad)

    for styled in [slides, *folder.glob("components/*.vue")]:
        if styled.is_file() and OUDE_GROENEN.search(styled.read_text(encoding="utf-8")):
            bad(f"{styled.relative_to(folder)}: oud bosgroen ({OUDE_GROENEN.pattern}). Gebruik de themakleuren uit addon/styles/merk.css (var(--c-forest), var(--c-moss), var(--c-sage))")

    for md in folder.glob("*.md"):
        in_fence = False
        for lineno, line in enumerate(md.read_text(encoding="utf-8").splitlines(), 1):
            if line.lstrip().startswith("```"):
                in_fence = not in_fence
            if in_fence:
                continue
            for target in LINK_RE.findall(line):
                if re.match(r"^(https?:|mailto:|#)", target):
                    continue
                if not (md.parent / target.split("#")[0]).exists():
                    bad(f"{md.name}:{lineno}: link naar '{target}' bestaat niet")

    check_intern(folder, bad)
    check_misconcepties(folder, bad)


# Teachers and students see the lesson plan, the worksheet, the visualisation texts and the
# speaker notes (presenter mode), but never the repository. So nothing in them may point at
# files, components, commands or the way the lessons were made (Casper, 13 December 2026).
# Material files that teachers download (bouw.py, kaarten.pdf) are fine; Markdown link targets
# are rewritten by the site and are fine too.
INTERN_RE = re.compile(
    r"\b[\w-]+\.(md|vue|ts|mjs|css)\b|components/|tooling/|scripts/|npm run|\bnpx\b|"
    r"curriculum\.md|\bin het curriculum\b|eigen kennis|zonder de bronnen te openen|"
    r"\bCasper\b|\bClaude\b(?! Shannon)|\bSonnet\b|\bagent(en)?\b|helderheidsronde|didactiekronde|taalronde|"
    r"\b(deck|Slidev|kiek|check_lessen|verkennen\.json|clicks)\b",
    re.I,
)


def check_intern(folder: Path, bad):
    teksten = []
    for name in ("lesplan.md", "werkblad.md", "antwoorden.md"):  # answers are on the site too
        f = folder / name
        if f.is_file():
            in_code = False
            for i, r in enumerate(f.read_text(encoding="utf-8").splitlines(), 1):
                if r.lstrip().startswith("```"):
                    in_code = not in_code
                elif not in_code:  # code blocks are lesson content (file names in examples are fine)
                    teksten.append((name, i, r))
    slides = folder / "slides.md"
    if slides.is_file():
        tekst = slides.read_text(encoding="utf-8")
        for m in re.finditer(r"<!--(.*?)-->", tekst, re.S):
            start = tekst.count("\n", 0, m.start()) + 1
            teksten += [("slides.md (notities)", start + i, r) for i, r in enumerate(m.group(1).splitlines())]
    verk = folder / "verkennen.json"
    if verk.is_file():
        teksten += [("verkennen.json", i, r) for i, r in enumerate(verk.read_text(encoding="utf-8").splitlines(), 1)
                    if not re.match(r'\s*"(component|slug|dia|props|stappen|stappenMax)"', r)]
    # A file name the worksheet itself uses (E1.8: stijl.css in an HTTP example) is lesson content.
    werkblad = (folder / "werkblad.md").read_text(encoding="utf-8") if (folder / "werkblad.md").is_file() else ""
    for name, i, regel in teksten:
        if regel.startswith("| **Gemaakt door**"):
            continue
        zichtbaar = re.sub(r"\]\([^)]*\)", "]", regel)  # link targets
        zichtbaar = re.sub(r"https?://\S+", "", zichtbaar)
        m = next((m for m in INTERN_RE.finditer(zichtbaar) if not (name == "antwoorden.md" and "." in m.group(0) and m.group(0) in werkblad)), None)
        if m:
            bad(f"{name}:{i}: interne verwijzing '{m.group(0)}' (leerling en docent zien de repository niet)")


MISC_KOP = ["Misconceptie", "Herkennen", "Voorkomen", "Herstellen", "Bron"]
GEEN_ONDERZOEK = "Voor deze les is geen onderzoek naar misconcepties gevonden."


def check_misconcepties(folder: Path, bad):
    """Every misconception has a real, linked source (briefs/misconcepties-bronnen.md)."""
    plan = folder / "lesplan.md"
    if not plan.is_file():
        return
    tekst = plan.read_text(encoding="utf-8")
    m = re.search(r"^## Misconcepties\n(.*?)(?=^## |\Z)", tekst, re.S | re.M)
    if not m:
        return
    sectie = m.group(1)
    if "hypothese" in sectie.lower():
        bad("lesplan.md: misconcepties: 'hypothese' is geen bron; zoek een bron of haal de rij weg")
    tabellen, kop = 0, None
    for regel in sectie.splitlines():
        if not regel.startswith("|"):
            kop = None
            continue
        cellen = [c.strip() for c in regel.strip().strip("|").split("|")]
        if kop is None:
            kop = cellen
            if kop and kop[0] == "Misconceptie":
                tabellen += 1
                if kop != MISC_KOP:
                    bad(f"lesplan.md: misconcepties: kolommen moeten {' | '.join(MISC_KOP)} zijn")
            continue
        if kop[0] != "Misconceptie" or set(regel) <= set("|- "):
            continue
        bron = cellen[-1] if cellen else ""
        if not re.search(r"\]\(https?://", bron):
            bad(f"lesplan.md: misconcepties: '{cellen[0][:50]}' heeft geen bron met link")
    if not tabellen and GEEN_ONDERZOEK not in sectie:
        bad("lesplan.md: misconcepties: geen tabel en geen zin dat er geen onderzoek is gevonden")


NIVEAU_RIJ_RE = re.compile(r"^\|\s*(([A-Z]{1,2}\d?)\.\d+)\s*\|.*\|\s*(hv|v)\b[^|]*\|\s*$", re.M)


def check_niveaus(curriculum: str, lessons: list, problems: list):
    """The exam programme has no subdomain for vwo only, so havo needs a lesson in each one."""
    niveau, per_subdomein = {}, {}
    for code, subdomein, n in NIVEAU_RIJ_RE.findall(curriculum):
        niveau[code] = n
        per_subdomein.setdefault(subdomein, set()).add(n)
    for subdomein, niveaus in per_subdomein.items():
        if niveaus == {"v"}:
            problems.append(f"curriculum.md: {subdomein} heeft alleen vwo-lessen. Elk subdomein hoort ook bij het havo-programma "
                            "(https://wetten.overheid.nl/BWBR0022061/2026-10-01#Bijlage1): geef minstens één les niveau hv")
    for folder in lessons:
        code, plan = folder.name.split("-")[0], folder / "lesplan.md"
        if code not in niveau or not plan.is_file():
            continue
        rij = header_value(plan.read_text(encoding="utf-8"), "Niveau") or ""
        if (niveau[code] == "v") != rij.startswith("alleen vwo"):
            problems.append(f"{folder.relative_to(ROOT).as_posix()}: niveau is '{niveau[code]}' in curriculum.md, maar '{rij}' in lesplan.md")


SLUG_RE = re.compile(r"^[a-z0-9]+(-[a-z0-9]+)*$")
VERKENNEN_VELDEN = {"component", "dia", "slug", "titel", "intro", "props", "stappen", "stappenMax",
                    "instellingen", "opdrachten", "kern", "begrippen", "onderschriften"}
# Titles name the topic, nothing more (Casper, 12 December 2026): short, no question, no subtitle.
TITEL_MAX = 40


def check_verkennen(folder: Path, bad):
    path = folder / "verkennen.json"
    if not path.is_file():
        return
    try:
        lijst = json.loads(path.read_text(encoding="utf-8"))
    except json.JSONDecodeError as e:
        bad(f"verkennen.json: geen geldige JSON ({e})")
        return
    if not isinstance(lijst, list):
        bad("verkennen.json: moet een lijst zijn")
        return
    addon = ROOT / "addon" / "components"
    slugs = set()
    for i, v in enumerate(lijst, 1):
        if not isinstance(v, dict):
            bad(f"verkennen.json: item {i} is geen object")
            continue
        for veld in v.keys() - VERKENNEN_VELDEN:
            bad(f"verkennen.json: item {i} heeft een onbekend veld '{veld}'")
        naam = v.get("component", "")
        # A slide may also import a component from elsewhere: import Naam from '../X/components/Naam.vue'.
        dia = folder / "slides.md"
        imp = re.search(r"import\s+" + re.escape(naam) + r"\s+from\s+['\"]([^'\"]+\.vue)['\"]", dia.read_text(encoding="utf-8")) if naam and dia.is_file() else None
        if not ((folder / "components" / f"{naam}.vue").is_file() or (addon / f"{naam}.vue").is_file() or (imp and (folder / imp.group(1)).resolve().is_file())):
            bad(f"verkennen.json: item {i}: component '{naam}' bestaat niet")
        slug = v.get("slug", "")
        if not SLUG_RE.match(slug) or slug in slugs:
            bad(f"verkennen.json: item {i}: slug '{slug}' ontbreekt, is ongeldig of dubbel")
        slugs.add(slug)
        for veld in ("titel", "intro"):
            if not isinstance(v.get(veld), str) or not v[veld].strip():
                bad(f"verkennen.json: item {i} mist '{veld}'")
        titel = v.get("titel") or ""
        if len(titel) > TITEL_MAX or any(t in titel for t in "?:!"):
            bad(f"verkennen.json: item {i}: titel '{titel}' is geen kort onderwerp (hoogstens {TITEL_MAX} tekens, geen ? : !)")
        begrippen = v.get("begrippen", [])
        if not isinstance(begrippen, list) or not all(isinstance(b, dict) and b.keys() == {"term", "uitleg"} and all(isinstance(x, str) and x.strip() for x in b.values()) for b in begrippen):
            bad(f"verkennen.json: item {i}: begrippen moet een lijst van {{term, uitleg}} zijn")
        onder = v.get("onderschriften", [])
        if not isinstance(onder, list) or not all(isinstance(t, str) and t.strip() for t in onder):
            bad(f"verkennen.json: item {i}: onderschriften moet een lijst van teksten zijn")
        opdrachten = v.get("opdrachten")
        if not isinstance(opdrachten, list) or not opdrachten or not all(isinstance(o, dict) and o.get("vraag") for o in opdrachten):
            bad(f"verkennen.json: item {i} mist opdrachten met een 'vraag'")
        for k in v.get("instellingen", {}) or {}:
            if not re.match(r"^[A-Za-z_]\w*$", k):
                bad(f"verkennen.json: item {i}: instelling '{k}' is geen propnaam")


INTRO_WOORDEN = (30, 90)
INTRO_BASIS = ROOT / "scripts" / "intro-basis.json"


def intro_fout(intro: str):
    """What is wrong with an introduction, or None."""
    woorden = len(intro.split())
    laag, hoog = INTRO_WOORDEN
    if not laag <= woorden <= hoog:
        return f"de inleiding heeft {woorden} woorden, dat moeten er {laag} tot {hoog} zijn"
    if re.search(r"^\s*([-*|#]|\d+\.)", intro, re.M):
        return "de inleiding is lopende tekst, zonder lijst, tabel of kop"
    if m := INTERN_RE.search(re.sub(r"\]\([^)]*\)", "]", intro)):
        return f"interne verwijzing '{m.group(0)}' in de inleiding"
    return None


def lesplan_intro(tekst: str) -> str:
    m = re.search(r"\A# [^\n]*\n(.*?)(?=^\||^## )", tekst, re.S | re.M)
    return m.group(1).strip() if m else ""


def domein_fouten(map_: Path) -> list:
    pad = map_ / "domein.md"
    if not pad.is_file():
        return ["domein.md ontbreekt"]
    voor, *delen = re.split(r"^## ", pad.read_text(encoding="utf-8"), flags=re.M)
    koppen = {d.split("\n")[0].strip() for d in delen if d.partition("\n")[2].strip()}
    nodig = {"Voor je begint"} | {u.name.split("-")[0] for u in map_.iterdir() if u.is_dir()}
    fouten = [f"domein.md mist '## {k}' met tekst" for k in sorted(nodig - koppen)]
    fout = intro_fout(re.sub(r"\A# [^\n]*\n", "", voor).strip())
    return fouten + ([f"domein.md: {fout}"] if fout else [])


def check_intros(lessons: list, basis: dict, domeinen: list) -> list:
    """Every lesson and domain has its own introduction, except the ones still on the list."""
    problems, begin = [], {}

    def meld(soort, naam, waar, fouten):
        if naam not in basis[soort]:
            problems.extend(f"{waar}: {f}" for f in fouten)
        elif not fouten:
            problems.append(f"{waar}: heeft een inleiding, haal '{naam}' uit scripts/intro-basis.json")

    for folder in lessons:
        pad = folder / "lesplan.md"
        intro = lesplan_intro(pad.read_text(encoding="utf-8")) if pad.is_file() else ""
        fout = intro_fout(intro)
        meld("lessen", folder.name.split("-")[0], folder.name, [f"lesplan.md: {fout} (tussen de titel en de tabel)"] if fout else [])
        eerste = " ".join(intro.lower().split()[:4])
        if intro and eerste in begin:
            problems.append(f"{folder.name}: de inleiding begint net als die van {begin[eerste]} ('{eerste} …')")
        begin.setdefault(eerste, folder.name)
    for map_ in domeinen:
        meld("domeinen", map_.name, map_.name, domein_fouten(map_))
    bekend = {f.name.split("-")[0] for f in lessons} | {d.name for d in domeinen}
    problems += [f"scripts/intro-basis.json: '{n}' bestaat niet" for n in basis["lessen"] + basis["domeinen"] if n not in bekend]
    return problems


def main():
    curriculum_path = ROOT / "curriculum.md"
    curriculum = curriculum_path.read_text(encoding="utf-8")
    problems = []
    lessons = sorted(p.parent for p in LESSEN.rglob("slides.md") if "node_modules" not in p.parts)
    for folder in lessons:
        check_lesson(folder, curriculum, problems)
    domeinen = sorted(d for d in LESSEN.iterdir() if d.is_dir())
    problems += check_intros(lessons, json.loads(INTRO_BASIS.read_text(encoding="utf-8")), domeinen)
    # Links in the project's own docs.
    for md in [*LESSEN.glob("*/domein.md"), curriculum_path, ROOT / "lesmodel.md", ROOT / "zo-werken-de-lessen.md", ROOT / "README.md"]:
        if not md.is_file():
            continue
        for lineno, line in enumerate(md.read_text(encoding="utf-8").splitlines(), 1):
            for target in LINK_RE.findall(line):
                if re.match(r"^(https?:|mailto:|#)", target):
                    continue
                if not (md.parent / target.split("#")[0]).exists():
                    problems.append(f"{md.name}:{lineno}: link naar '{target}' bestaat niet")
    for styled in sorted((ROOT / "addon").rglob("*")):
        if styled.suffix in {".vue", ".css", ".ts"} and "node_modules" not in styled.parts and OUDE_GROENEN.search(styled.read_text(encoding="utf-8")):
            problems.append(f"addon/{styled.relative_to(ROOT / 'addon')}: oud bosgroen. Gebruik de themakleuren uit addon/styles/merk.css")
    # Words a student meets before the lesson that explains them (ratchet over voorkennis-basis.json).
    sys.path.insert(0, str(Path(__file__).parent))
    import voorkennis
    check_niveaus(curriculum, lessons, problems)
    problems.extend(voorkennis.controleer())
    if problems:
        print(f"{len(problems)} probleem/problemen in {len(lessons)} les(sen):")
        for p in problems:
            print("  " + p)
        return 1
    print(f"ok: {len(lessons)} les(sen) gecontroleerd")
    return 0


if __name__ == "__main__":
    sys.exit(main())

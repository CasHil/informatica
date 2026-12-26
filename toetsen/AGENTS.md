# Test questions

Everything here is public, answers included. Questions for real tests never go in this repository.

## Format

`<letter>.md` holds the questions of one domain, in lesson order:

- `## B1.3-2 (T1, havo en vwo)`: lesson, number, RTTI level, who it is for.
- The question, then `### Antwoord` with one line per scoring step: `- (1) …`. The points of the question are the sum of those steps.
- Multiple choice: `- A. …` for each choice and `- (1) A` as the answer.
- A figure stands on its own line: `![what it shows](figuren/graaf.svg)`. The text has to be enough to answer without seeing it.

`oefentoetsen.json` lists the practice tests: 28 to 32 points, each RTTI level within 8 points of the guideline, every unit covered, no question in two tests for the same level. The site build and `test/toetsen.test.ts` check all of this.

## A good question

- Tests one goal of the lesson plan, at one RTTI level. Split a question that needs two levels, or the distribution is wrong.
- R repeats the lesson. T1 is the practised routine with new numbers. T2 is a new situation. I asks to reason or judge without a routine.
- Uses the fixed terms of the lesson and a context that the lesson doesn't use.
- Stands alone: a table or list of rules that the student needs is in the question itself.
- Says what to write down, so a student who knows it can earn every point.
- T2 and I can expose a misconception from the lesson plan. Name the common mistake in the answer.
- Has three choices when it is multiple choice, each a mistake that students make, about equally long.
- Has an answer that two teachers score the same way. Run the code and recompute every number.

## A good test

- Spreads the points over the units and over RTTI: havo 10, 40, 30, 20 and vwo 10, 20, 40, 30 percent for R, T1, T2, I.
- Has many small questions, because one large question makes the result a matter of luck.
- Takes about 1.5 minutes per point, as in the state exams (81 points in 2 hours).
- Doesn't give the answer to one question in another.

## Sources

- [Cito, Toetsconstructie in 6 stappen](https://cito.nl/media/at2ixaly/toetsconstructie-in-6-stappen_def.pdf) and [Betrouwbaar en eerlijk toetsen](https://cito.nl/media/yaklqwnj/2024-05_betrouwbaar-en-eerlijk-toetsen.pdf): matrix, spread, scoring guide
- [How to write a multiple choice question according to the research](https://metals.hcii.cmu.edu/wp-content/uploads/2019/12/How-to-Write-a-Multiple-Choice-Question-According-to-the-Research.pdf): three choices, equal length
- [RTTI question types and percentages](https://www.fisme.science.uu.nl/woudschotennatuurkunde/verslagen/Vrsl2013/werkgroepen/wg_8/vraagtypes%20RTTI%20en%20percentages.pdf) (Woudschoten 2013): the guideline for the upper years; the share of I is what is left to 100
- [State exam informatica havo 2025, scoring guide](https://www.duo.nl/images/informatica-correctievoorschrift-asdlkjsdlf.pdf): points and time
- [SLO, Toetsing domein B](https://slo.nl/publish/pages/17520/toetsing-domein-b-grondslagen.pdf): example questions for this subject

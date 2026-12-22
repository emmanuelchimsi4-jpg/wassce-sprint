# WASSCE Sprint source
Questions: `bank1.txt` to `bank8.txt`, one per line: topic | question | answer | wrong | wrong | wrong | why. `#subject` starts a subject.
Topics: `outline.txt`. Screens: `app.js`, `style.css`. Past papers: `papers.js`. Calculations: `gens.js` and `app.html`.
Build: make an `out` folder beside these files, copy the font, icons, manifest and sw.js into it, then run `python3 build2.py`. Test: `python3 e2e2.py`.
`build.py` is kept only because `build2.py` reads the subject list from it.

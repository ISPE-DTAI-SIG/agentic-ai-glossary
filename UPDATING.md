# Updating the lexicon

1. Edit the JSON array in lexicon.js. Keep existing IDs stable and give each new entry a unique ID. The order determines the default view.
2. For a new edition, prepend a date and change summary in editions.json.tmpl. Keep previous notes. Edit the .tmpl files for layout or instructions.
3. Run `python3 build.py` with Python 3.9 or newer from the repository root. This regenerates the three HTML pages, cache keys, full Markdown reference, discovery index, skill instructions and ZIP. Commit the generated files with your changes. GitHub Pages can serve them directly.
4. Check search, counts, source links, both downloads and version history before merging. Tag the merged commit with the edition date for reproducibility.

The historical counts for the initial glossary and reviewer sample describe the original process. They do not track the current number of entries.

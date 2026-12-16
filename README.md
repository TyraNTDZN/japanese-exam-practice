# Japanese Exam Practice

Portable source baseline `b68c17a830535b4e8b2ebac54e31766581c81f37471a8106a8690f9a9a4dcef9`. Source hashes recorded in BASELINE.json describe the project before the export-only reader adjustment.

## Run locally

From this folder, run `python3 -m http.server 8000 --bind 127.0.0.1 --directory dist` and visit `http://127.0.0.1:8000`. Use the same browser and address between sessions to resume local progress. Python 3 is required for this command. The app uses plain HTML, CSS and JavaScript with no build step.

## Check and edit

Run `node check-kanji.cjs` from this folder after changing content. See COURSE.md for chapter structure and the verified Genki I kanji scope. The Books view gives page references for your own copy. The original questions, mock and games operate without scanned pages.

## Return changes

Keep BASELINE.json with the project. Give a coding assistant a copy of the extracted folder, describe the requested edits, and ask for a unified patch with relative paths or a replacement ZIP with the baseline identifier. Include verification results. Changes to the portable reader should be reconciled separately when importing a patch into the hosted source. Keep browser progress keys stable.

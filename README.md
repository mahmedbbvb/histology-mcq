# histology-mcq

Revision quiz built from the 46-page "PRACTICAL REVISION" histology deck (Faculty of Medicine).

47 questions, one picture each: the picture is shown, and you pick the correct structure name from four options.

- One question per screen, next / previous, question counter and progress bar.
- Right answer turns green, a wrong pick turns red and the correct answer is shown.
- Progress and answers are saved in localStorage, so a reload or a return to the page brings back the same question and the same colours.
- Mistakes tab: every question answered wrong, with the picture, the chosen name and the right answer, and a link back to it.
- Clear-data button with a confirmation step.
- Arabic interface, English structure names. Phone-first, RTL, no build step.

Static site: `index.html`, `styles.css`, `app.js` and one JPEG per question.

Images are cropped from the source PDF and cleaned of their slide title bars and any label that would give the answer away.

# Students lookup page: how to update the list

The page at `students/index.html` lets a student type their **registered email** and the **last 3 digits of their matric number** to see the details they submitted. The data inside the page is encrypted, so the names are not readable in the page source.

## Steps

1. Export the form responses as CSV (columns: Timestamp, Username (email), FULL NAME (SURNAME FIRST), GENDER, MATRIC NUMBER).
2. Save the file somewhere **outside git** or as `tools/students/<anything>.csv` (that pattern is git-ignored, so it cannot be committed by accident).
3. From the repo root run:

   ```
   node tools/students/build.mjs tools/students/responses.csv
   ```

   It prints how many students it read and stops with an error if an email appears twice.
4. Check the result: open `students/index.html` in a browser and look up one real student.
5. `git pull --ff-only origin main`, then commit **only** `students/index.html` and push.
6. Wait 1-3 minutes, then check https://mbbs-de-details.vercel.app/?x=1

Never commit the CSV. Never paste the list into chat or an issue.

## Files

- `build.mjs`: reads the CSV, encrypts each record, writes `students/index.html` from `template.html`.
- `template.html`: the page design (Xenia black and gold, white background, 3 steps, "Show my details" button).
- `example.csv`: fake sample rows showing the expected columns.

## How the lock works (for engineers)

Record id = SHA-256 of `xenia|id|` + lowercase email. Key = PBKDF2-SHA256 (300000 iterations) of `email|last3(alphanumeric matric)` with a per-record salt, then AES-GCM. Wrong tries slow down after 3. Honest limit: if someone knows a student's email, there are only 1000 possible 3-digit codes, so this is convenience protection, not bank-grade security.

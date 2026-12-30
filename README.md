# QA Web Form API Test Exercise

A small Next.js app based on past Powster web activation for Netflix Stranger Things with a sign-up form that submits to a Jotform handler. The form contains
defects. Your task is to find, evidence and report them.

> Test build only. Do not enter real personal data. All event copy is placeholder.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

Optional: set `NEXT_PUBLIC_JOTFORM_SUBMIT_URL` to override the submit handler
(default is the QA Test form: `https://eu-submit.jotform.com/submit/250513789121051`).
Use `.env.local` for this (it is git-ignored).

## The form

| UI field | Jotform field name | Notes |
| --- | --- | --- |
| First name | `q4_firstName` | required |
| Last name | `q5_lastName` | required |
| Email | `q6_email` | required |
| Upload image | `q7_uploadImage[]` | optional; Jotform allows jpg, jpeg, png, gif and some docs/media; max ~10.6 MB |
| Terms & Conditions | `q10_iAccept[]` | required |
| Marketing consent | `q11_iConsent[]` | optional (the user may decline) |
| Captcha | `captcha`, `captcha_id` | required, loaded from Jotform |

The page copy is in English (translated from the Dutch web build); the field names above are what matter.
The UI also shows residence, preferred evening, motivation and an 18+ checkbox. These
exist only for visual parity: the Jotform QA form has no such fields, so it ignores them. Whether the
exercise should treat that as a finding is up to you; say so in your report either way.

## Media assets (not in git)

Client images are not committed. To see the full artwork, drop the files into `public/assets/`
(this folder is git-ignored); without them the page shows placeholders and works the same.

```
public/assets/headerBg.webp            hero background
public/assets/stranger-things-tt.webp  title treatment (hero and footer)
public/assets/polaroids/01..04.webp    polaroid tiles
public/assets/form/radio-tower.webp    tower beside the form
```

After a successful submission the app stores a flag in `localStorage`
(`secret-house-form-submitted`) and shows a confirmation panel. Clear it to submit again.

## Your task

The audience for this site is in the EU, the form collects personal data, and it ships to a
third-party handler. Assume a release decision is waiting on your assessment.

1. **Test strategy.** One or two pages: what could go wrong, where the risk sits (client,
   integration, third party, data, privacy), and how you would cover it. State what you
   chose *not* to test and why.
2. **Execute it.** Go beyond the UI: inspect the network traffic, the browser storage and
   the data that actually lands in the Jotform submission, and compare each with what you
   entered. Probe boundaries, timing, concurrency and failure conditions (slow, offline,
   interrupted), not only happy and unhappy paths.
3. **Test the integration at API level.** Compare the request the form sends with what the
   Jotform form defines. Use any tool you like (DevTools, Postman, curl, Playwright's
   request context).
4. **Report your findings.** For each defect: title, steps, expected vs actual, evidence
   (screenshots, payloads), severity and priority with *reasoning* (user, data, legal and
   business impact), and a suggested fix or mitigation. Group related findings and call out
   anything you could not verify.
5. **Automate selectively.** Automate the checks you judge most valuable, in a form that
   could run in CI, and explain what you did not automate and why.
6. **Executive summary.** Half a page for a non-technical stakeholder: is it safe to
   release, what are the top risks, and what would you do next?

Timebox: about 4 hours. We care about how you reason, prioritise and communicate, not only
how many defects you find. A shorter report with well-judged severity beats a long one
without it.

## Notes

- Submissions go to a shared test form. Keep test data obviously fake (e.g. `qa.candidate+1@example.com`).
- The captcha is Jotform's. If it fails to load, refresh the page.

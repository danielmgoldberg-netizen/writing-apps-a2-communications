# Communications: Campaign Report Writing Tutor

Practice app for the Communications Advanced 2 exam at Reichman University. Students write a
four-paragraph campaign report (obesity in Israel, client: Ministry of Health) and get feedback
against the exam's 100-point rubric.

- **Practice mode:** hints on each paragraph, language help, citation guide.
- **Exam mode:** source documents and outline only. Feedback after submitting.

## Where things are
| To change | Edit |
|---|---|
| Teachers, task, rubric, sources, connectors | `src/data.js` |
| Grading instructions and scoring | `src/grading.js` |
| Screens | `src/App.jsx` |

Grading uses `writing-app-logger.vercel.app/api/grade`. Each session is logged through `/api/log-a2`
to the **A2 Communications** tab (app name `a2-communications`). No keys are stored here.

`npm install`, then `npm run dev` to run it locally. Set `VITE_NO_LOG=1` to test without writing to the Sheet.

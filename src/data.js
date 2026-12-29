// Everything course-specific lives here: teachers, task, rubric and sources.
// To build a tutor for another exam, this is the main file to change.

export const TEACHERS = ["Yohanna", "Keren", "Glenda", "Paula"];

export const TASK = {
  id: "obesity",
  logTitle: "Obesity campaign",
  topic: "Obesity in Israel",
  client: "The Israeli Ministry of Health",
  brief:
    "You work for an Israeli consulting agency that designs public campaigns. Your client is the Israeli Ministry of Health. " +
    "Help the Ministry plan and launch a campaign that raises awareness and drives action on obesity in Israel.",
  // Opens the original exam documents. The Drive folder must be shared as
  // "Anyone with the link: Viewer", or students will see a sign-in page.
  referenceFiles: {
    label: "Full exam documents",
    url: "https://drive.google.com/drive/folders/1lM13d0H7Rlu8d73bazDhjUfpcFh-KPZ7?usp=sharing"
  }
};

// ── RUBRIC (from the exam paper, 100 points) ────────────────────────────────
// Each element is marked 0 to 5. The app adds up the totals, not the AI.
// full = what earns 5 (for the grader). ask = the question a student sees if they lose points and the AI gave no hint.
export const PARAGRAPHS = [
  {
    key: "p1", num: 1, title: "Introduction", pts: 20,
    elements: [
      { key: "p1_topic", label: "Campaign topic, and why it matters in Israel", short: "campaign topic",
        full: "Names the topic and gives at least one reason why it matters in Israel.",
        ask: "Why is this issue important in Israel right now?" },
      { key: "p1_client", label: "Your client, and why they are suitable to lead it", short: "client",
        full: "Names the Ministry AND gives a real reason why it suits this campaign, such as its role, authority, reach or existing programs. A thin or general reason earns 3.",
        ask: "Why is the Ministry the right organization to lead this campaign?" },
      { key: "p1_goal", label: "A clear campaign goal", short: "campaign goal",
        full: "Raising awareness, changing attitudes or changing behavior is a complete goal and earns 5. One of the three is enough. It does NOT need to be measurable, and never ask for a second kind of change.",
        ask: "What do you want the campaign to change?" },
      { key: "p1_preview", label: "A short preview of the report's structure", short: "report preview",
        full: "Mentions all the main parts: the research, the strategy, and the challenges and next steps. If a part is left out, give 3.",
        ask: "Does your preview mention all the parts of the report?" }
    ]
  },
  {
    key: "p2", num: 2, title: "Research insights", pts: 20,
    elements: [
      { key: "p2_news", label: "Main insights from the news article, and why they are relevant", short: "news article",
        full: "At least one main insight from the news article AND why it is relevant to the campaign.",
        ask: "What does the news article tell you that is useful for your campaign?" },
      { key: "p2_research", label: "Key findings from the research article, and why they matter", short: "research article",
        full: "A correct key finding from the research article AND why it matters. If a key figure is wrong, give at most 3.",
        ask: "What did the researchers find, and why does it matter for your campaign?" },
      { key: "p2_infographic", label: "What the infographic's statistics show", short: "infographic",
        full: "Reports statistics from the infographic and says what they show.",
        ask: "What do the numbers in the infographic show?" },
      { key: "p2_synthesis", label: "What the sources together tell you about the issue, audience or campaign", short: "combined insight",
        full: "A specific conclusion from the sources about the issue, the audience or the direction of the campaign. A general conclusion that would fit any health campaign earns 2.",
        ask: "Who should your campaign speak to, and which facts lead you to that group?" }
    ]
  },
  {
    key: "p3", num: 3, title: "Campaign strategy", pts: 20,
    elements: [
      { key: "p3_audience", label: "A clear target audience (age, location, attitudes, behaviors)", short: "target audience",
        full: "A clear group, with some description such as age, location, attitudes or behaviors.",
        ask: "Who exactly is the campaign for, and what are they like?" },
      { key: "p3_messages", label: "Your main campaign messages", short: "campaign messages",
        full: "At least one clear campaign message.",
        ask: "What is the main thing you want your audience to remember?" },
      { key: "p3_channels", label: "One or two communication channels, and why they suit the audience", short: "channels",
        full: "5 = one or two channels, EACH with a reason that links a specific feature of that channel to the audience or the campaign, such as Instagram Stories used for polls and quizzes about healthy habits. 3 to 4 = the reason is relevant to the audience but general and could fit many channels, such as 'because teenagers are there all day' or 'short videos are good for them' (4 if one of two channels has a specific feature, or if there are two relevant general reasons; otherwise 3). 1 to 2 = channels listed with no real reason, or with one like 'because everybody uses it'. That kind of reason says nothing about THIS audience, so it earns 2 at most, never 3. 0 = no channel. Being short or simple is fine, but a general reason is never 5, and it makes this item 'partly' in a quick check. When the reason is general, say that it is a good start but could fit many channels, never that there is no reason. Do not suggest a feature to the student.",
        ask: "What can this channel do that others can't?" },
      { key: "p3_impact", label: "The expected impact or outcome", short: "expected impact",
        full: "A specific result that people could check later. A vague result, such as people being healthier or happier, earns 2.",
        ask: "What exactly will change, for whom, and by when?" }
    ]
  },
  {
    key: "p4", num: 4, title: "Possible challenges and future directions", pts: 15,
    elements: [
      { key: "p4_challenge", label: "At least one challenge, difficulty or limitation", short: "challenge",
        full: "At least one challenge or limitation, briefly explained. It needs NO citation or statistic.",
        ask: "What could make this campaign difficult?" },
      { key: "p4_solutions", label: "Possible solutions", short: "solutions",
        full: "Solutions that deal with the challenges the student named. If the solution does not answer those challenges, give 2.",
        ask: "How would your solution solve the problems you described?" },
      { key: "p4_next", label: "Next steps to make the campaign go viral", short: "next steps",
        full: "Next steps that explain how the campaign will spread or go viral. Steps that only describe making or uploading material earn 2 or 3.",
        ask: "What will make people share the campaign with others?" }
    ]
  }
];

export const GENERAL = [
  { key: "references", label: "References", max: 5, note: "In-text citations in correct APA format throughout the report" },
  { key: "presentation", label: "Presentation", max: 5, note: "Four block paragraphs" },
  { key: "language", label: "Language", max: 15, note: "Grammar, sentence structure, vocabulary, capitalization, punctuation, and at least one connector per paragraph" }
];

export const CATEGORY = {
  p1: { label: "1. Introduction", max: 20, color: "#1f3fe0" },
  p2: { label: "2. Research insights", max: 20, color: "#d42f1c" },
  p3: { label: "3. Campaign strategy", max: 20, color: "#007a55" },
  p4: { label: "4. Possible challenges and future directions", max: 15, color: "#7526cf" },
  references: { label: "References (APA)", max: 5, color: "#3a3d42" },
  presentation: { label: "Presentation", max: 5, color: "#3a3d42" },
  language: { label: "Language", max: 15, color: "#3a3d42" }
};

// ── SOURCES ─────────────────────────────────────────────────────────────────
// Key points are written in our own words from the exam documents.
export const NEWS = {
  heading: "News article",
  title: "Alarming data: One in five children in Israel suffers from obesity",
  byline: "Dr. Itay Gal, May 15, 2025",
  citation: "(Gal, 2025)", // for the grader only, never shown to students
  citeRule: "One author: use only the last name and the year, like this: (Last name, year). Find both under the title.",
  groups: [
    ["How big is the problem?", [
      "Nearly 60% of adults in Israel are overweight or obese.",
      "One in five children aged 6 to 9 has obesity, and almost a third of teenagers have excess weight.",
      "Without action, adult obesity is expected to reach 31.2% by 2030."
    ]],
    ["What does it cost?", [
      "About 55.1 billion shekels a year, or roughly 2.9% of GDP.",
      "The direct cost to the health system could reach 34 billion shekels by 2030.",
      "Obesity also leads to more diabetes and heart disease."
    ]],
    ["Who is affected most?", [
      "About 40% of the haredi and Arab sectors cannot afford healthy food.",
      "Serious diabetes complications develop mainly in the periphery, where there are too few diabetic foot care centers."
    ]],
    ["What is being done?", [
      "The Health Ministry funds health promotion programs in 78 local and regional authorities, and has set up health units in more than 20 Arab localities.",
      "Overweight and obesity among seventh graders fell only slightly, from 31.3% in 2011 to 30.6% in 2023.",
      "Many programs have no budget, so they are not carried out. Knesset members called for a national plan."
    ]]
  ]
};

export const RESEARCH = {
  heading: "Research article",
  title: "Pediatric overweight and obesity increased in Israel during the COVID-19 period",
  byline: "Rose and colleagues, PLOS ONE, 2023",
  url: "https://doi.org/10.1371/journal.pone.0290961",
  citation: "(Rose et al., 2023)", // for the grader only, never shown to students
  citeRule: "Three or more authors: write the first author's surname, then et al., a comma and the year, all in brackets.",
  groups: [
    ["What did they study?", [
      "The weight of children in Israel at age 7 and at age 14 to 15, from 2017 to 2021.",
      "The data came from all four health funds, so it covers the whole country."
    ]],
    ["What did they find?", [
      "At age 7, obesity rose from 6.8% in 2019 to 7.7% in 2021.",
      "At age 14 to 15, obesity rose from 10.2% in 2017 to 11.8% in 2021.",
      "Teenagers from the poorest areas had a higher rate (13.4%) than teenagers from the wealthiest areas (8.1%) in 2021.",
      "Teenage boys from the poorest areas had the highest rate: 15.9%, compared with 10.7% for girls from the same areas."
    ]],
    ["What does it mean?", [
      "The authors think lifestyle changes during COVID-19 probably caused the increase.",
      "They say prevention at age 14 to 15 should focus especially on boys."
    ]],
    ["What are the limits?", [
      "Fewer children were weighed and measured during COVID-19.",
      "Each year shows a different group of children, so the study does not follow the same children over time."
    ]]
  ]
};

export const INFOGRAPHIC = {
  heading: "Infographic",
  title: "Obesity Trends in Israel: Key Data & Projections",
  points: [
    { n: 1, text: "28% of adults have obesity.", citation: "(World Obesity Federation, 2025)" },
    { n: 2, text: "Men have slightly higher rates. Rates are also higher in low-income and minority communities.", citation: "(Levi et al., 2025)" },
    { n: 2, text: "59 to 60% of adults are overweight or obese. This has been stable since 2021.", citation: "(Levi et al., 2025)" },
    { n: 2, text: "Only 30% of adults meet the WHO exercise guidelines.", citation: "(Levi et al., 2025)" },
    { n: 3, text: "Adult obesity is projected to reach about 31.2% by 2030 if current trends continue.", citation: "(Benson, 2025)" },
    { n: 4, text: "81.9% eat more salt than recommended. Average added sugar is 60 to 71 g a day, well above the guidelines.", citation: "(Shahrabani, 2021)" },
    { n: 5, text: "Obesity among 14 to 15-year-olds rose from 10.2% in 2017 to about 11.8% in 2021.", citation: "(Rose et al., 2023)" }
  ],
  references: [
    "World Obesity Federation. (2025). Country report card: Israel (Global Obesity Observatory). https://data.worldobesity.org/country/israel-101/",
    "Levi, S., Findling, L. E., Endevelt, R., & Aflalo, E. (2025). Reflecting on a decade of action: a review of select indicators for the Israel National Program for Active and Healthy Living–Efsharibari, 2011–2022. Israel Journal of Health Policy Research, 14(1), 60. https://doi.org/10.1186/s13584-025-00722-3",
    "Benson, P. (2025, May 14). One in five Israeli children face obesity as lawmakers sound alarm. Israel.com. https://israel.com/health/one-in-five-israeli-children-face-obesity-as-lawmakers-sound-alarm/",
    "Shahrabani, S. (2021). The impact of Israel's Front-of-Package labeling reform on consumers' behavior and intentions to change dietary habits. Israel Journal of Health Policy Research, 10(1), 44. https://doi.org/10.1186/s13584-021-00482-w",
    "Rose, A., Mor, E. E., Krieger, M., Ben-Yehuda, A., Revel-Vilk, S., Cohen, A. D., Matz, E., Bar-Ratson, E., Bareket, R., Paltiel, O., & Calderon-Margalit, R. (2023). Pediatric overweight and obesity increased in Israel during the COVID-19 period. PLoS ONE, 18(9), e0290961. https://doi.org/10.1371/journal.pone.0290961"
  ]
};

// ── LANGUAGE HELP (practice mode only) ──────────────────────────────────────
export const CONNECTOR_GROUPS = {
  "Addition": ["moreover", "furthermore", "in addition", "additionally", "also", "as well as"],
  "Contrast": ["however", "on the other hand", "in contrast", "whereas", "while", "nevertheless", "although", "despite"],
  "Cause / result": ["therefore", "as a result", "consequently", "thus", "because", "for this reason"],
  "Sequence": ["firstly", "secondly", "next", "then", "finally", "in conclusion", "to sum up"],
  "Example": ["for example", "for instance", "such as", "in particular"]
};
export const ALL_CONNECTORS = Object.values(CONNECTOR_GROUPS).flat();

export const PHRASES = [
  ["Introducing the report", ["This report presents a campaign strategy for…", "The goal of this campaign is to…", "The report first…, then…, and finally…"]],
  ["Using sources", ["According to…, …", "The study found that…", "The infographic shows that…", "Together, these sources suggest that…"]],
  ["Describing the strategy", ["The campaign targets…", "The main message is…", "This channel is suitable because…", "The campaign is expected to…"]],
  ["Challenges and next steps", ["One possible challenge is…", "To deal with this problem, …", "The next step is to…"]]
];

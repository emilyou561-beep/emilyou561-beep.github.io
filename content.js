// Everything a visitor reads lives here. The scene and the pages read it;
// edit this file (and the images in img/) to update the site.

export const site = {
  name: 'Emily Ou',
  caption: 'Data analytics · Machine learning · AI tools',
  place: 'M.S. in Information · University of Michigan',
  email: 'emilyou561@gmail.com',
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/emily-ou-/' },
    { label: 'GitHub', href: 'https://github.com/emilyou561-beep' },
    { label: 'Tableau Public', href: 'https://public.tableau.com/app/profile/emily.ou2684' },
  ],
}

export const projects = [
  {
    id: 'hospital',
    title: 'Hospital spending and 30-day mortality',
    org: 'Health data analysis',
    period: '2026',
    pitch:
      'Does it matter when hospitals spend money? I linked five CMS datasets in MySQL. Higher spending during a stay was associated with lower mortality. After discharge, the pattern reversed. The SHAP plot shows the steepest rise in predicted mortality between $10K and $15K in post-discharge spending.',
    image: 'img/projects/hospital.png',
    alt: 'SHAP values for post-discharge spending rise most sharply between $10,000 and $15,000, then level off.',
    metrics: [
      { value: '3,107', label: 'acute care hospitals in the database' },
      { value: '2,862', label: 'hospitals with complete records for modeling' },
      { value: '0.361', label: 'test R² for XGBoost, vs. 0.358 for linear regression' },
    ],
    stack: ['MySQL', 'Python', 'Regression', 'Random forest', 'XGBoost', 'SHAP'],
    links: [
      { label: 'Study and code', href: 'https://github.com/emilyou561-beep/hospital-spending-mortality-db' },
      { label: 'Regression notebook', href: 'https://github.com/emilyou561-beep/hospital-spending-mortality-db/blob/main/regression/hospital_regression.ipynb' },
    ],
  },
  {
    id: 'michigan',
    title: 'Michigan Dining Sustainability Navigator',
    org: 'Project lead · U-M AI Clinic',
    period: 'Oct 2026 – present',
    pitch:
      'I led a team of four students in building a sourcing assessment for Michigan Dining. We turned vendor feedback and client documents into questions, scores and a PDF action plan. I continued developing the tool independently after our five-week prototype.',
    image: 'img/projects/michigan.jpg',
    alt: 'Michigan Dining’s assessment home page with an example sourcing score and next steps',
    metrics: [
      { value: '8', label: 'areas scored, with coverage and confidence shown on every result' },
      { value: '3', label: 'next steps per result, each linked to an approved source' },
      { value: '1-click', label: 'Google Sheets sync feeding a sanitized supplier catalog' },
    ],
    stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'SQLite', 'Docker', 'Google Sheets'],
    links: [{ label: 'Case study', href: 'https://github.com/emilyou561-beep/michigan-dining-sustainability-showcase' }],
  },
  {
    id: 'indego',
    title: 'Which bike stations will run out today?',
    org: 'Personal project',
    period: '2026',
    pitch:
      "Philadelphia's Indego bike share grew 21.5% in H1 2026. I separated real demand growth from new stations, then built a model that forecasts every morning which of ~320 stations will run out of bikes or e-bikes, and scores itself against what actually happened the next day.",
    image: 'img/projects/indego.jpg',
    alt: 'Backtest chart comparing the forecast model with simple rules',
    metrics: [
      { value: '37%', label: 'of top-25 flagged station-hours actually ran out, vs 13% for the best simple rule' },
      { value: '+37.2%', label: 'e-bike minutes in H1 2026; standard bikes were flat' },
      { value: '4.9M', label: 'trips rebuilt from raw files with DuckDB in GitHub Actions' },
    ],
    stack: ['DuckDB', 'SQL', 'scikit-learn', 'GitHub Actions', 'Tableau'],
    links: [
      { label: 'Forecast repo', href: 'https://github.com/emilyou561-beep/indego-empty-station-forecast' },
      { label: 'Demand analysis', href: 'https://github.com/emilyou561-beep/indego-bike-share-analysis' },
      { label: 'Tableau dashboard', href: 'https://public.tableau.com/app/profile/emily.ou2684/viz/IndegoTablet2_17905244322180/Demandisoutpacingnetworkexpansionledbye-bikes' },
    ],
  },
  {
    id: 'abreadout',
    title: 'abreadout + the Cookie Cats test',
    org: 'Python package',
    period: '2026',
    pitch:
      "The checks I run every time I read an A/B test, in one call: sample ratio mismatch first, then the right test per metric, Holm correction, power, CUPED and bootstrap. On the Cookie Cats data it shows moving the first gate to level 40 cut day-7 retention.",
    image: 'img/projects/abreadout.jpg',
    alt: 'Day-1 and day-7 retention by test group',
    metrics: [
      { value: '90,189', label: 'players in the Cookie Cats test' },
      { value: '−0.82 pts', label: 'day-7 retention at gate 40 (p ≈ 0.002)' },
      { value: '27', label: 'tests checked against SciPy and statsmodels' },
    ],
    stack: ['Python', 'NumPy', 'SciPy', 'pandas', 'pytest'],
    links: [
      { label: 'abreadout', href: 'https://github.com/emilyou561-beep/abreadout' },
      { label: 'Cookie Cats analysis', href: 'https://github.com/emilyou561-beep/cookie-cats-ab-test' },
    ],
  },
  {
    id: 'thesis',
    title: 'Trump-linked firms around U.S. elections',
    org: "Quantitative market research · UChicago",
    period: '2025 – 2026',
    pitch:
      'Do companies with business ties to Trump trade differently when he wins or loses? An event study of linked firms against matched controls over 5, 10 and 20-day windows after the 2020 and 2024 elections.',
    image: 'img/projects/thesis.jpg',
    alt: 'Cumulative abnormal return gap between connected and control firms',
    metrics: [
      { value: '+4.25 pts', label: '10-day abnormal return gap after the 2024 election' },
      { value: 'p = 0.021', label: 'Welch t-test, connected vs. control' },
      { value: '255 days', label: 'pre-event estimation window' },
    ],
    stack: ['R', 'CRSP', 'Compustat', 'Event study'],
    links: [{ label: 'Code', href: 'https://github.com/emilyou561-beep/trump-linked-firms-event-study' }],
  },
  {
    id: 'creator',
    title: 'Creator Match Intelligence',
    org: 'Personal project',
    period: '2026',
    pitch:
      'Give it a campaign brief and it returns up to five creators that fit, with the score broken down so you can see why each is on the list. It shows a shorter list rather than padding it with weak matches.',
    image: 'img/projects/creator.jpg',
    alt: 'Creator shortlist in the Streamlit app',
    metrics: [
      { value: '7', label: 'table SQLite data model' },
      { value: '5', label: 'scoring parts, plus eligibility and risk filters' },
      { value: '16', label: 'tests, incl. SQL vs. pandas ranking parity' },
    ],
    stack: ['Python', 'SQL', 'SQLite', 'Streamlit'],
    links: [{ label: 'Repo', href: 'https://github.com/emilyou561-beep/creator-match-intelligence' }],
  },
  {
    id: 'kitchen',
    title: 'Yoru Kitchen',
    org: 'Side project · for the late-night ramen',
    period: '2026',
    pitch:
      "Tell it what's in your fridge and it shows which of 41 regional Japanese ramen you can make tonight. It checks quantities, not just ingredients, and turns what's missing into a grocery receipt you can edit and print.",
    image: 'img/projects/kitchen.jpg',
    alt: 'Yoru Kitchen home screen with a bowl of shoyu ramen',
    metrics: [
      { value: '41', label: 'regional ramen styles' },
      { value: '2', label: 'routes per bowl: quick, or shop-style from scratch' },
      { value: '0', label: 'servers: it all runs in the browser' },
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Vitest'],
    links: [
      { label: 'Live site', href: 'https://emilyou561-beep.github.io/your-kitchen/' },
      { label: 'Repo', href: 'https://github.com/emilyou561-beep/your-kitchen' },
    ],
  },
]

export const experience = [
  {
    org: 'Wefluens',
    role: 'AI Data Operations Intern',
    place: 'Los Angeles, CA (remote)',
    period: 'May – Aug 2026',
    points: [
      'Standardized 6,000+ creator profiles across six linked tables with SQL and Python, checking platform and public opinion data for errors.',
      'Built a Power BI dashboard with daily updates that saved a team of about 40 people roughly 20 hours of manual checks each week.',
      'Built and deployed an AI tool that turns stakeholder notes into PDF campaign briefs. It filters sensitive information and checks each brief for compliance.',
    ],
  },
  {
    org: 'Woooly.ai',
    role: 'Market Analysis Intern',
    place: 'Los Angeles, CA',
    period: 'Dec 2025 – Feb 2026',
    points: [
      'Designed an A/B test with 14,982 applicants. Starting background checks earlier raised first-batch completion from 26.7% to 42.7%.',
      'Time to completion fell from 10.2 to 7.1 days and cost per completion dropped from $96 to $70.',
      'Analyzed the funnel by channel and recommended moving the survey earlier. Ad conversion rose from 16% to 38%.',
    ],
  },
  {
    org: 'University of Chicago',
    role: 'Quantitative Market Researcher',
    place: 'Chicago, IL',
    period: 'Sep 2025 – Jun 2026',
    points: [
      'Used an event study to compare stock returns for politically connected firms and matched controls after the 2020 and 2024 U.S. elections.',
      'Tested the difference over three time windows. The 10-day gap after the 2024 election was 4.25 percentage points (p = 0.021).',
    ],
  },
  {
    org: 'University of Michigan',
    role: 'Campus roles',
    place: 'Ann Arbor, MI',
    period: '2026 – present',
    points: [
      'Stewardship Data Administrator at Rackham Graduate School, AI Tool Developer and Graduate Student Government staff member.',
    ],
  },
]

export const education = [
  { school: 'University of Michigan School of Information', degree: 'M.S. in Information (Data Analytics) · GPA 4.00/4.00', period: 'Expected May 2028' },
  { school: 'University of Chicago', degree: 'Midway Research Scholarship · Thesis on political connections and stock returns', period: 'Jun 2026' },
  { school: 'University of International Relations', degree: 'B.A. in Politics · GPA 3.69/4.00', period: 'Jun 2025' },
]

export const skills = [
  ['Analytics', 'Python, pandas, SQL, R, statsmodels, regression, A/B testing, power analysis, CUPED'],
  ['Modeling', 'scikit-learn, random forest, XGBoost, SHAP'],
  ['Data tools', 'MySQL, SQLite, Jupyter, Tableau, Power BI, Excel, matplotlib, Streamlit'],
  ['Development', 'Git, GitHub Actions, pytest, REST APIs'],
  ['Measurement', 'KPI design, funnel analysis, data cleaning, validation and automated testing'],
  ['Languages', 'English (fluent), Mandarin (native)'],
]

export const about = {
  hello: "Hi, I’m Emily.",
  body: [
    "I’m Ge (Emily) Ou, an M.S. student in Information at the University of Michigan. I study data analytics in Ann Arbor and expect to graduate in May 2028.",
    "My first big data question came from politics. At UChicago, I studied how stocks moved after elections. These days I’m just as curious about hospital spending and how Michigan Dining chooses suppliers.",
    "I’m from Beijing. Away from my desk, I like playing tennis and cheering for car 63.",
  ],
  facts: [
    ['Favorite sport', 'Tennis'],
    ['Favorite game (for now)', 'Stardew Valley'],
    ['Favorite athlete', 'George Russell'],
    ['Favorite color', 'Black'],
  ],
}

// The six photos clipped to the string lights over the bed, left to right.
export const photos = [
  { id: 'graduation', caption: 'Graduation day, UChicago' },
  { id: 'vegas-gp', caption: 'Las Vegas Grand Prix' },
  { id: 'race-car', caption: 'you got this!!!' },
  { id: 'film', caption: 'Shot on film' },
  { id: 'mirror', caption: 'Emily, take 2' },
  { id: 'portrait', caption: 'what\'re you looking at' },
]

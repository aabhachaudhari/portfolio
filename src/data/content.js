// ─────────────────────────────────────────────────────────────
// All website text lives in this file.
// To update the portfolio, edit the values below — no design
// code needs to change. Every fact here comes from the résumé,
// the MarketAI research paper, or the project repositories.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Aabha Chaudhari',
  location: 'Pune, Maharashtra',
  email: 'aabhachaudhari07@gmail.com',
  github: 'https://github.com/aabhachaudhari',
  linkedin: 'https://www.linkedin.com/in/aabha-chaudhari/',
  resume: './Aabha_Chaudhari_Resume.pdf',
  kicker: 'Computer Science Engineering · PCCOE Pune · Class of 2027',
  headline: ['Aspiring AI engineer building', 'intelligent, explainable systems.'],
  intro:
    'I’m a Computer Science Engineering student who builds with large language models, retrieval and machine learning — from a multimodal chatbot on the Gemini API and a FAISS-based knowledge-base search system to an independent research study on explainable campaign-conversion prediction.',
  interests: ['Artificial Intelligence', 'Agentic AI', 'Machine Learning', 'LLM-powered applications', 'Data Analytics & BI'],
  glance: [
    { k: 'Studying', v: 'B.Tech CSE, PCCOE Pune · 2023–2027' },
    { k: 'Building', v: 'LLM apps, semantic search, ML models, BI dashboards' },
    { k: 'Research', v: 'Independent paper on explainable conversion prediction', href: '#research' },
    { k: 'Open to', v: 'Entry-level roles & internships in AI, ML and BI' },
  ],
}

export const about = {
  paragraphs: [
    'I’m in the final year of a B.Tech in Computer Science and Engineering at Pimpri Chinchwad College of Engineering, Pune, graduating in 2027. My work centres on artificial intelligence — particularly language-model applications, retrieval systems and machine learning that can explain its own predictions.',
    'I learn best by building. My projects range from a chatbot that reasons over text and images with the Google Gemini API, to a knowledge base that ingests PDFs and web pages and answers through semantic search, to Power BI dashboards and classical ML models for prediction and risk classification.',
    'I also enjoy the research side of the work. For MarketAI I wrote an independent, IEEE-format paper: comparing seven classifiers under a leakage-free setup, measuring uncertainty, and using SHAP to explain the results — including where the model should not be trusted.',
    'Outside coursework I have interned in data science, led content for my college’s OWASP student chapter, and keep picking up new tools as the field moves — Agentic AI is where I’m focusing next.',
  ],
  facts: [
    { v: '5', k: 'Technical projects' },
    { v: '1', k: 'Independent research paper' },
    { v: '5', k: 'Certifications' },
    { v: '7.6', k: 'CGPA / 10' },
  ],
}

// ── Projects ─────────────────────────────────────────────────
export const projects = [
  {
    id: 'marketai',
    flagship: true,
    title: 'MarketAI',
    kind: 'Flagship · Machine learning & explainable AI',
    description:
      'A decision-support system that estimates a digital-marketing campaign’s conversion probability before launch, explains each prediction, and lets a marketer compare alternative campaign configurations.',
    problem:
      'Budgets are committed before any response data exists, yet most conversion models depend on clicks and visits that only appear after a campaign runs. MarketAI asks what can honestly be predicted from pre-launch information alone.',
    contribution:
      'Built independently — the full research pipeline (leakage audit, model comparison, evaluation, SHAP) and the working application, plus an IEEE-format research paper.',
    features: [
      'Conversion-likelihood prediction from eight pre-launch features (8,000 campaign records)',
      'Seven classifiers compared — Logistic Regression, Random Forest, XGBoost and others — with bootstrap confidence intervals',
      'SHAP explanations for each prediction, cross-checked with permutation importance',
      'What-if simulator and side-by-side comparison of alternative campaign scenarios',
      'PDF report export of the analysis',
    ],
    metrics: [
      { v: '0.759', k: 'F1 · XGBoost' },
      { v: '0.657', k: 'ROC-AUC' },
      { v: '7', k: 'Models compared' },
    ],
    stack: ['Python', 'scikit-learn', 'XGBoost', 'imbalanced-learn', 'SHAP', 'pandas', 'FastAPI', 'React'],
    repo: 'https://github.com/aabhachaudhari/MarketAI',
    screenshots: [
      { src: './images/marketai-simulator.webp', alt: 'MarketAI campaign simulator: budget slider, original versus updated prediction, and a chart of conversion probability against budget', caption: 'What-if simulator' },
      { src: './images/marketai-compare.webp', alt: 'MarketAI compare campaigns table listing three scenarios with budget, objective, channel and conversion estimate', caption: 'Scenario comparison' },
      { src: './images/marketai-insights.webp', alt: 'MarketAI campaign insights page with a budget split donut chart', caption: 'Campaign insights' },
      { src: './images/marketai-home.webp', alt: 'MarketAI landing page with an Analyse My Campaign button', caption: 'Application home' },
    ],
  },
  {
    id: 'knowledge-base',
    title: 'Dynamic Knowledge Base Chatbot',
    kind: 'Retrieval · Semantic search',
    description:
      'A question-answering system over a knowledge base that keeps growing. It ingests PDFs, text files and web pages, and answers with the best-matching passage, its source and a confidence score.',
    problem:
      'Information spread across documents and web pages is hard to search by keyword, and a static index goes stale as new material arrives.',
    contribution:
      'Designed and built the ingestion, chunking, embedding, vector-search and scheduled-update pipeline, and wrote its evaluation notes.',
    features: [
      'Document ingestion from PDFs, text files and URLs, with page caching and Wikipedia-specific cleaning',
      'Overlapping chunks embedded with all-MiniLM-L6-v2 and searched in a FAISS cosine-similarity index',
      'Answers carry source references and relevance scores',
      'Says “I don’t know (not in my sources)” below a 0.45 similarity threshold instead of guessing',
      'Scheduler rebuilds the index every 24 hours to include new material',
    ],
    note: 'Answered all 16 questions in my own test set, including out-of-scope rejections.',
    stack: ['Python', 'FAISS', 'Sentence Transformers', 'BeautifulSoup', 'pypdf'],
    repo: 'https://github.com/aabhachaudhari/dynamic-rag-chatbot-knowledge-base',
    terminal: {
      file: 'chatbot.py',
      lines: [
        { who: 'you', text: 'What is Docker?' },
        { who: 'bot', text: 'Docker is a set of products that uses OS-level virtualization to deliver software in packages called containers…' },
        { who: 'meta', text: 'source: en.wikipedia.org · confidence 0.78' },
        { who: 'you', text: 'What is the capital of France?' },
        { who: 'bot', text: 'I don’t know (not in my sources).' },
      ],
    },
  },
  {
    id: 'multimodal',
    title: 'Multimodal AI Chatbot',
    kind: 'Generative AI · Text + image',
    description:
      'A conversational assistant on the Google Gemini API that answers questions about both text and uploaded images.',
    problem:
      'Many everyday questions involve a picture as well as words; a text-only chatbot can’t help with them.',
    contribution:
      'Built the chatbot end to end: Gemini integration, image handling and validation, conversation memory and the command-line interface.',
    features: [
      'Image upload with format validation (.jpg, .png, .webp) and image-based question answering',
      'Session-based conversation history for contextual follow-up questions',
      'Commands to analyse an image, clear history or exit',
      'API key kept in environment variables; Gemini calls and image utilities in separate modules',
    ],
    stack: ['Python', 'Google Gemini API', 'Pillow', 'python-dotenv'],
    repo: 'https://github.com/aabhachaudhari/multimodal-chatbot-text-image',
    terminal: {
      file: 'app.py',
      lines: [
        { who: 'you', text: 'hello' },
        { who: 'bot', text: 'Hello! How can I help you today?' },
        { who: 'you', text: '/image photo.jpg  What do you see?' },
        { who: 'meta', text: 'Gemini is looking at your image…' },
        { who: 'you', text: '/clear' },
        { who: 'meta', text: 'Chat history cleared!' },
      ],
    },
  },
  {
    id: 'sneaker',
    title: 'Sneaker Sales Dashboard',
    kind: 'Business Intelligence · Power BI',
    description:
      'An interactive Power BI dashboard for exploring sneaker sales by category, gender, brand, payment mode and product type.',
    problem:
      'Sales data in a flat table makes it hard to see which categories, brands and payment modes drive revenue.',
    contribution:
      'Prepared the data and designed the dashboard layout, visuals, KPI cards and slicers. Built on sample data created for practice.',
    features: [
      'Sales by category and gender — Casual, Streetwear, Limited Edition, Sportswear',
      'Payment-mode breakdown — Wallet, Card, UPI, Cash on Delivery',
      'Brand and product-type slicers that filter every visual',
      'KPI cards for total revenue, quantity sold and top brand',
    ],
    stack: ['Power BI', 'Data cleaning', 'Dashboard design'],
    repo: 'https://github.com/aabhachaudhari/Sneaker_sales_dashboard',
    image: { src: './images/sneaker-dashboard.webp', alt: 'Power BI dashboard titled Sneakers by Sale with a category-by-gender chart, payment mode donut chart, KPI cards and brand slicers', caption: 'Dashboard built on sample data created for practice.' },
  },
  {
    id: 'healthcare',
    title: 'Smart Healthcare Expense & Risk Prediction',
    kind: 'Machine learning · Regression & classification',
    description:
      'Models that predict healthcare expenses and classify risk from patient attributes, with unsupervised analysis to explore the data.',
    problem:
      'Estimating likely medical costs and flagging higher-risk cases helps with planning, but the drivers are spread across many attributes.',
    contribution:
      'Developed the regression and classification models, compared classifiers and ran the clustering and PCA analysis.',
    features: [
      'Expense regression with ElasticNet on 1,338 records',
      'Several classifiers compared for risk classification',
      'K-Means clustering and PCA for exploratory analysis',
    ],
    metrics: [
      { v: '1,338', k: 'Records' },
      { v: '0.5611', k: 'R² · ElasticNet' },
      { v: '89.58%', k: 'Accuracy · Random Forest' },
    ],
    stack: ['Python', 'pandas', 'scikit-learn', 'PCA', 'K-Means'],
  },
]

// ── Research & technical publications (IEEE-format paper) ───
export const research = {
  title: 'MarketAI: An Explainable Machine Learning Framework for Digital Marketing Campaign Conversion Prediction and What-If Analysis',
  status: 'Independent research · IEEE-format paper · sole author · not yet published',
  paper: 'https://github.com/aabhachaudhari/MarketAI/tree/main/research',
  notebook: 'https://github.com/aabhachaudhari/MarketAI/tree/main/notebooks',
  summary:
    'The paper builds a leakage-free framework for predicting campaign conversion from information available before launch. It compares seven classifiers on 8,000 records under a fixed protocol, reports uncertainty and calibration, explains predictions with SHAP, and uses the deployed model for what-if comparison of campaign options — while stating plainly how much, and how little, pre-launch data can predict.',
  contributions: [
    'A pre-launch formulation of conversion prediction, with an explicit leakage audit of every feature',
    'A controlled comparison of seven classifiers with bootstrap intervals, paired tests and a ten-seed robustness check',
    'SHAP explanations computed through the full PCA pipeline and cross-validated with permutation importance',
    'A what-if analysis framework for comparing campaign configurations, with its limits stated',
    'An honest negative result: a transfer test on a second dataset that did not generalise',
  ],
  problem:
    'Marketing budgets are committed before any response data exists, yet most published conversion models rely on clicks, site visits and other engagement signals that only appear after a campaign runs. A model that quietly uses them overstates what can be known at the planning stage — target leakage.',
  question:
    'How much can be predicted about a campaign’s conversion from pre-launch information alone — and can those predictions be explained and used to compare options before money is spent?',
  rqs: [
    { id: 'RQ1', q: 'How well do different classifiers predict conversion from pre-launch features?' },
    { id: 'RQ2', q: 'How can explainable AI show marketers what drives a predicted outcome?' },
    { id: 'RQ3', q: 'How can predictions be used to compare alternative campaign configurations?' },
    { id: 'RQ4', q: 'How far do pre-launch characteristics predict conversion at all?' },
  ],
  pipeline: [
    { n: '8,000 × 20', l: 'Public Kaggle dataset' },
    { n: '8 features', l: 'Leakage audit' },
    { n: '80 / 20', l: 'Stratified split' },
    { n: '790 : 790', l: 'Undersample train only' },
    { n: '13 → 9', l: 'Encode, scale, PCA (92.5%)' },
    { n: '7 models', l: 'Fixed hyperparameters' },
    { n: '1,600', l: 'Untouched test set' },
  ],
  methods: [
    { t: 'Leakage audit', d: 'Every attribute classified by when its value is known. Eight post-launch engagement metrics, the ID and two constant columns removed — leaving age, gender, income, channel, campaign type, ad spend, previous purchases and loyalty points.' },
    { t: 'Imbalance handled honestly', d: 'The data is 87.6% converters. Undersampling was applied to the training split only; the test set keeps the real 7.1 : 1 ratio, and all preprocessing was fitted on training data.' },
    { t: 'Uncertainty, not just point scores', d: '95% bootstrap intervals from 2,000 resamples, paired differences against XGBoost, and a ten-seed robustness check that repeats the full pipeline.' },
    { t: 'Calibration', d: 'Reliability diagrams and Brier scores showed raw probabilities were badly calibrated; a prior-shift correction brought the Brier score from 0.234 to 0.105.' },
    { t: 'Explaining a PCA pipeline', d: 'The classifier works on principal components, so SHAP (permutation explainer) was run on the whole exported pipeline to attribute predictions to the eight original inputs — cross-checked with permutation importance.' },
    { t: 'What-if experiments', d: 'All 20 channel × type combinations, single-factor edits, ad-spend sweeps at three income levels, and population-level counterfactuals over all 1,600 test customers.' },
  ],
  // Table III of the paper (test set, n = 1,600)
  models: [
    { m: 'XGBoost', f1: 0.759, ba: 0.628, auc: 0.657, sel: true },
    { m: 'Random Forest', f1: 0.754, ba: 0.634, auc: 0.671 },
    { m: 'Logistic Regression', f1: 0.744, ba: 0.625, auc: 0.663 },
    { m: 'Gradient Boosting', f1: 0.743, ba: 0.606, auc: 0.646 },
    { m: 'SVM (RBF)', f1: 0.743, ba: 0.62, auc: 0.674 },
    { m: 'KNN', f1: 0.681, ba: 0.564, auc: 0.584 },
    { m: 'Decision Tree', f1: 0.639, ba: 0.556, auc: 0.58 },
    { m: 'Majority rule (baseline)', f1: 0.934, ba: 0.5, auc: 0.5, base: true },
  ],
  modelsNote:
    'The “always predict convert” baseline wins on F1 (0.934) while being no better than chance — which is why balanced accuracy and ROC-AUC were treated as the main measures.',
  // Fig. 4(a): mean |SHAP| and permutation importance (drop in ROC-AUC)
  shap: [
    { f: 'Ad spend', s: 0.072, p: 0.053 },
    { f: 'Campaign type', s: 0.067, p: 0.046 },
    { f: 'Previous purchases', s: 0.063, p: 0.028 },
    { f: 'Loyalty points', s: 0.054, p: 0.017 },
  ],
  shapRest: 'Income, age, channel and gender: mean |SHAP| 0.010–0.023; shuffling age or income did not reduce ROC-AUC.',
  // Table IV: six planned configurations scored by the deployed pipeline
  scenarios: [
    { ch: 'Referral', ty: 'Conversion', sp: '$6,500', p: 0.76 },
    { ch: 'Social Media', ty: 'Conversion', sp: '$7,500', p: 0.754 },
    { ch: 'PPC', ty: 'Awareness', sp: '$2,500', p: 0.507 },
    { ch: 'SEO', ty: 'Awareness', sp: '$4,000', p: 0.485 },
    { ch: 'Email', ty: 'Awareness', sp: '$600', p: 0.369 },
    { ch: 'Email', ty: 'Retention', sp: '$1,200', p: 0.322 },
  ],
  findings: [
    { id: 'RQ1', t: 'No single winner', d: 'XGBoost had the best F1 (0.759, 95% CI 0.739–0.778), but five models — XGBoost, Random Forest, Logistic Regression, Gradient Boosting and SVM — could not be separated statistically, and rankings changed across random seeds. KNN and a single decision tree were consistently worse.' },
    { id: 'RQ2', t: 'Four drivers, agreed by two methods', d: 'SHAP and permutation importance both rank ad spend, campaign type, previous purchases and loyalty points first. Channel and demographics have little effect on the model.' },
    { id: 'RQ3', t: 'Campaign type matters far more than channel', d: 'At the baseline profile, switching away from a Conversion-type campaign lowers the estimate by 0.21–0.23; changing only the channel moves it by at most 0.014. Population-level comparisons are more reliable than single-profile ones, which can respond non-monotonically to budget.' },
    { id: 'RQ4', t: 'Pre-launch signal is real but limited', d: 'Balanced accuracy 0.628 and ROC-AUC 0.657 beat chance. Adding the post-launch metrics (not deployable) lifts ROC-AUC to 0.764 — quantifying how much apparent predictability comes from leaked information.' },
  ],
  limits: [
    'What-if outputs describe how the model responds, not causal effects; measuring real uplift would need experiments.',
    'The dataset is a public benchmark and may not represent real campaign populations.',
    'A transfer test on an OWASP student-chapter events dataset failed: the original model could not score it, and a model trained on its 60 labelled rows did worse than random.',
  ],
}

// ── Skills: from the résumé and the project repositories ─────
export const skills = [
  { group: 'Programming Languages', icon: 'code', items: ['Python', 'SQL'] },
  { group: 'AI & Machine Learning', icon: 'brain', items: ['Regression', 'Classification', 'Clustering', 'Random Forest', 'XGBoost', 'Model evaluation', 'Explainable AI (SHAP)', 'NLP fundamentals'] },
  { group: 'Generative AI & LLMs', icon: 'sparkles', items: ['Large Language Models', 'Google Gemini API', 'Prompt engineering', 'Conversational AI', 'Multimodal AI', 'RAG', 'Text embeddings', 'Semantic search', 'Document chunking'] },
  { group: 'Frameworks & Libraries', icon: 'layers', items: ['scikit-learn', 'XGBoost', 'SHAP', 'pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Sentence Transformers', 'imbalanced-learn', 'FastAPI', 'React'] },
  { group: 'Databases & Vector Search', icon: 'database', items: ['SQL', 'FAISS vector index'] },
  { group: 'Developer Tools', icon: 'wrench', items: ['Git', 'GitHub', 'VS Code', 'Google Colab'] },
  { group: 'Data Analytics & BI', icon: 'chart', items: ['Power BI', 'Exploratory data analysis', 'Data cleaning', 'Data visualisation'] },
  { group: 'Foundational knowledge', icon: 'cloud', items: ['AWS', 'Microsoft Azure', 'Docker', 'Containerization'], muted: true },
]

// ── Experience vs. involvement (kept separate on purpose) ────
export const experience = [
  {
    org: 'Prodigy Infotech',
    role: 'Data Science Intern',
    meta: 'Remote',
    date: 'May 2025 – Jun 2025',
    points: [
      'Completed 3–5 assigned data science tasks involving Python-based data cleaning, preprocessing and exploratory data analysis.',
      'Applied data manipulation techniques and machine learning concepts to practical data science workflows.',
    ],
  },
]

export const involvement = [
  {
    org: 'OWASP Student Chapter, PCCOE',
    role: 'Content Head',
    date: '2024 – 2025',
    text: 'Led technical content creation and supported cybersecurity awareness initiatives within the student community.',
  },
  {
    org: 'Evergreen Mart',
    role: 'Digital Marketing Intern',
    date: '3 months',
    text: 'Supported social media campaigns through content planning and promotional posts, and reviewed engagement metrics to identify content performance trends.',
  },
  {
    org: 'Prayas NGO',
    role: 'Volunteer',
    date: 'Jun 2024 – Jul 2024',
    text: 'Supported community engagement initiatives and social impact activities.',
  },
]

export const education = {
  school: 'Pimpri Chinchwad College of Engineering, Pune',
  degree: 'B.Tech. in Computer Science and Engineering',
  date: '2023 – 2027',
  grade: 'CGPA 7.6 / 10',
}

export const certifications = [
  { name: 'Machine Learning', by: 'NPTEL', year: '2025' },
  { name: 'Power BI', by: 'Infosys Springboard', year: '2025' },
  { name: 'Data Science', by: 'NPTEL', year: '2024' },
  { name: 'Basics of Python', by: 'Coding Ninjas Studio', year: '2024' },
  { name: 'Machine Learning A–Z', by: 'Udemy', year: '43 hours' },
]

export const achievements = [
  { t: 'Independent research paper', d: 'Completed an IEEE-format paper on MarketAI as sole author (not yet published).', href: '#research' },
  { t: 'Content Head, OWASP Student Chapter', d: 'Led technical content for the chapter at PCCOE, 2024–2025.', href: '#involvement' },
]

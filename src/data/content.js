// ─────────────────────────────────────────────────────────────
// All website text lives in this file.
// To update the portfolio, edit the values below — no design
// code needs to change. Every fact here comes from the resume,
// the MarketAI research paper, or the project repositories.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Aabha Chaudhari',
  role: 'AI / ML Engineer — Class of 2027',
  location: 'Pune, Maharashtra',
  email: 'aabhachaudhari07@gmail.com',
  github: 'https://github.com/aabhachaudhari',
  linkedin: 'https://www.linkedin.com/in/aabha-chaudhari/',
  resume: './Aabha_Chaudhari_Resume.pdf',
  headline: [
    'I build LLM applications and machine-learning systems',
    '— and test whether they actually work.',
  ],
  intro:
    'Computer Science Engineering student at Pimpri Chinchwad College of Engineering, Pune, focused on Agentic AI, LLM-powered applications and explainable machine learning. I have built semantic-search pipelines with FAISS, a multimodal chatbot on the Google Gemini API, and an independent research study on predicting marketing-campaign conversion before launch.',
  targets: ['AI Engineering', 'Agentic AI', 'Machine Learning', 'Business Intelligence'],
}

export const about = [
  'I study Computer Science and Engineering at PCCOE, Pune, and graduate in 2027. Most of my work sits where language models, retrieval and classical machine learning meet: getting the right information to a model, and checking whether its output can be trusted.',
  'That second part is what I care about most. In MarketAI, my independent research project, the most useful result was not a model score but an honest account of how much a model can know before a campaign launches, why it predicts what it does, and where its estimates should not be relied on.',
  'I like problems with a real user at the end — a marketer choosing a budget, someone searching a growing set of documents — and I document limitations alongside results.',
]

// ── MarketAI: the centrepiece ────────────────────────────────
export const marketai = {
  title: 'MarketAI',
  subtitle: 'Explainable decision support for digital-marketing campaigns',
  summary:
    'A decision-support system that estimates a campaign’s conversion probability from information available before launch, explains each prediction, and lets a marketer compare alternative campaign configurations before spending the budget. I built the research pipeline and the working application independently.',
  repo: 'https://github.com/aabhachaudhari/MarketAI',
  paper: 'https://github.com/aabhachaudhari/MarketAI/tree/main/research',
  notebook: 'https://github.com/aabhachaudhari/MarketAI/tree/main/notebooks',
  stack: ['Python', 'scikit-learn', 'XGBoost', 'imbalanced-learn', 'SHAP', 'pandas', 'FastAPI', 'React'],
  facts: [
    { k: 'Records', v: '8,000' },
    { k: 'Pre-launch features', v: '8 of 20' },
    { k: 'Classifiers compared', v: '7' },
    { k: 'Held-out test set', v: '1,600' },
  ],
  app: [
    { t: 'Campaign analysis', d: 'Enter a customer profile and a planned campaign — channel, campaign type, budget — and get a conversion estimate.' },
    { t: 'What-if simulator', d: 'Change budget, objective, channel or customer history and see the updated estimate side by side with the original.' },
    { t: 'Explanations & risk check', d: 'See which inputs pushed the prediction up or down, plus a check for configuration risks.' },
    { t: 'Scenario comparison & report', d: 'Compare saved campaign scenarios in one table and export a PDF summary of the analysis.' },
  ],
  screenshots: [
    { src: './images/marketai-simulator.webp', alt: 'MarketAI campaign simulator: budget slider, original versus updated prediction, and a chart of conversion probability against budget', caption: 'Campaign simulator — what-if analysis on budget, objective and channel' },
    { src: './images/marketai-compare.webp', alt: 'MarketAI compare campaigns table listing three scenarios with budget, objective, channel and conversion estimate', caption: 'Scenario comparison and PDF report export' },
    { src: './images/marketai-home.webp', alt: 'MarketAI landing page with an Analyse My Campaign button', caption: 'Application home' },
    { src: './images/marketai-insights.webp', alt: 'MarketAI campaign insights page with a budget split donut chart', caption: 'Campaign insights' },
  ],
}

// ── Research section (from the IEEE-format paper) ────────────
export const research = {
  title: 'MarketAI: An Explainable Machine Learning Framework for Digital Marketing Campaign Conversion Prediction and What-If Analysis',
  status: 'Independent research · IEEE-format paper · sole author · not yet published',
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

// ── Other projects ───────────────────────────────────────────
export const projects = [
  {
    title: 'Dynamic Knowledge Base Chatbot',
    kind: 'Retrieval · Semantic search',
    summary:
      'A retrieval-based question-answering system over a knowledge base that grows over time. It ingests PDFs, text files and web pages, and answers with the best-matching passage, its source and a confidence score.',
    points: [
      'Splits documents into overlapping chunks and embeds them with all-MiniLM-L6-v2 (384-dimensional vectors).',
      'Stores vectors in a FAISS inner-product index for cosine-similarity search; returns the top matches with sources and scores.',
      'Refuses to answer below a 0.45 similarity threshold — “I don’t know (not in my sources)” — instead of guessing.',
      'URL loader caches fetched pages and cleans Wikipedia content; a scheduler rebuilds the index every 24 hours.',
    ],
    metric: 'Answered all 16 questions in my own test set, including out-of-scope rejections',
    stack: ['Python', 'FAISS', 'Sentence Transformers', 'BeautifulSoup', 'pypdf'],
    repo: 'https://github.com/aabhachaudhari/dynamic-rag-chatbot-knowledge-base',
    terminal: [
      { who: 'you', text: 'What is Docker?' },
      { who: 'bot', text: 'Docker is a set of products that uses OS-level virtualization to deliver software in packages called containers…' },
      { who: 'meta', text: 'source: en.wikipedia.org · confidence 0.78' },
      { who: 'you', text: 'What is the capital of France?' },
      { who: 'bot', text: 'I don’t know (not in my sources).' },
    ],
  },
  {
    title: 'Multimodal AI Chatbot',
    kind: 'LLM application · Text + image',
    summary:
      'A command-line conversational assistant built on the Google Gemini API that answers questions about both text and uploaded images.',
    points: [
      'Image upload with format validation (.jpg, .png, .webp) and image-based question answering.',
      'Session-based conversation history for contextual follow-ups, with commands to analyse an image, clear history or exit.',
      'API key handled through environment variables; Gemini calls and image handling separated into utility modules.',
    ],
    stack: ['Python', 'Google Gemini API', 'Pillow', 'python-dotenv'],
    repo: 'https://github.com/aabhachaudhari/multimodal-chatbot-text-image',
    terminal: [
      { who: 'you', text: 'hello' },
      { who: 'bot', text: 'Hello! How can I help you today?' },
      { who: 'you', text: '/image photo.jpg  What do you see?' },
      { who: 'meta', text: 'Gemini is looking at your image…' },
      { who: 'you', text: '/clear' },
      { who: 'meta', text: 'Chat history cleared!' },
    ],
  },
  {
    title: 'Sneaker Sales Dashboard',
    kind: 'Business Intelligence · Power BI',
    summary:
      'An interactive Power BI dashboard for exploring sneaker sales by category, gender, brand, payment mode and product type. Built on sample data created for practice.',
    points: [
      'Sales by category and gender (Casual, Streetwear, Limited Edition, Sportswear) and by payment mode (Wallet, Card, UPI, Cash on Delivery).',
      'Brand and product-type slicers to filter every visual.',
      'KPI cards for total revenue, quantity sold and top brand.',
    ],
    stack: ['Power BI', 'Data cleaning', 'Dashboard design'],
    repo: 'https://github.com/aabhachaudhari/Sneaker_sales_dashboard',
    image: { src: './images/sneaker-dashboard.webp', alt: 'Power BI dashboard titled Sneakers by Sale with a category-by-gender chart, payment mode donut chart, KPI cards and brand slicers' },
  },
  {
    title: 'Smart Healthcare Expense & Risk Prediction',
    kind: 'Machine learning · Regression & classification',
    summary:
      'Healthcare expense prediction and risk classification on 1,338 records, with unsupervised analysis to explore the data.',
    points: [
      'Expense regression with ElasticNet — R² of 0.5611.',
      'Compared several classifiers for risk; Random Forest reached 89.58% accuracy.',
      'K-Means clustering and PCA for exploratory analysis.',
    ],
    stack: ['Python', 'pandas', 'scikit-learn', 'PCA', 'K-Means'],
  },
]

// ── Skills (resume only) ─────────────────────────────────────
export const skills = [
  { group: 'Programming Languages', items: ['Python', 'SQL'] },
  { group: 'AI & Large Language Models', items: ['Generative AI', 'LLMs', 'Prompt Engineering', 'Google Gemini API', 'Conversational AI', 'Multimodal AI', 'NLP fundamentals'] },
  { group: 'Retrieval & Vector Search', items: ['RAG', 'FAISS', 'Sentence Transformers', 'Text embeddings', 'Semantic search', 'Document chunking'] },
  { group: 'Machine Learning', items: ['scikit-learn', 'XGBoost', 'Random Forest', 'Regression', 'Classification', 'Clustering', 'Model evaluation', 'SHAP'] },
  { group: 'Data Analysis & BI', items: ['pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Exploratory data analysis', 'Power BI'] },
  { group: 'Developer Tools', items: ['Git', 'GitHub', 'VS Code', 'Google Colab'] },
  { group: 'Foundational knowledge', items: ['AWS', 'Microsoft Azure', 'Docker', 'Containerization'], muted: true },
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

// ─────────────────────────────────────────────────────────────
// All website text lives in this file.
// Edit the values below to update the site — no design code
// needs to change. Keep it short: every word should earn its place.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Aabha Chaudhari',
  location: 'Pune, India',
  email: 'aabhachaudhari07@gmail.com',
  github: 'https://github.com/aabhachaudhari',
  linkedin: 'https://www.linkedin.com/in/aabha-chaudhari/',
  resume: './Aabha_Chaudhari_Resume.pdf',
  headline: 'Aspiring AI engineer who builds practical, working software.',
  intro:
    'Final-year Computer Science Engineering student at PCCOE, Pune. I build tools that turn data into useful answers, and I’m looking for entry-level roles and internships.',
}

// Short highlights shown beside the name on the home screen
export const highlights = [
  { k: 'Education', v: 'B.Tech CSE, PCCOE Pune', sub: 'Class of 2027' },
  { k: 'Focus', v: 'AI and software development' },
  { k: 'Featured work', v: 'MarketAI and other projects', href: '#projects' },
  { k: 'Open to', v: 'Entry-level roles and internships' },
]

export const about =
  'I’m studying Computer Science and Engineering at Pimpri Chinchwad College of Engineering, Pune, and graduate in 2027. I learn by building — most of what I know comes from projects I started myself. Outside class, I’ve interned in data science and led content for my college’s OWASP student chapter.'

export const education = {
  degree: 'B.Tech, Computer Science and Engineering',
  school: 'Pimpri Chinchwad College of Engineering, Pune',
  years: '2023 – 2027',
  cgpa: '7.6',
}

export const skills = [
  { group: 'Languages', items: ['Python', 'SQL'] },
  { group: 'Machine learning', items: ['scikit-learn', 'XGBoost', 'Random Forest', 'Regression', 'Classification', 'Clustering', 'SHAP'] },
  { group: 'Generative AI', items: ['Google Gemini API', 'Prompt engineering', 'RAG', 'Embeddings', 'FAISS', 'Sentence Transformers'] },
  { group: 'Data & BI', items: ['pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Power BI'] },
  { group: 'Web', items: ['FastAPI', 'React'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'Google Colab'] },
  { group: 'Familiar with', items: ['AWS', 'Microsoft Azure', 'Docker'], muted: true },
]

export const projects = [
  {
    title: 'MarketAI',
    text: 'A web app that predicts how likely a digital marketing campaign is to convert before it launches, and shows what drives each prediction. I built it on my own — comparing seven models and adding a simulator to compare campaign options.',
    tech: ['Python', 'scikit-learn', 'XGBoost', 'SHAP', 'FastAPI', 'React'],
    repo: 'https://github.com/aabhachaudhari/MarketAI',
  },
  {
    title: 'Knowledge Base Chatbot',
    text: 'Answers questions from a growing collection of PDFs, text files and web pages, and cites the source of each answer. It says “I don’t know” when the material doesn’t cover a question, and refreshes itself every 24 hours.',
    tech: ['Python', 'FAISS', 'Sentence Transformers'],
    repo: 'https://github.com/aabhachaudhari/dynamic-rag-chatbot-knowledge-base',
  },
  {
    title: 'Multimodal Chatbot',
    text: 'A command-line assistant that answers questions about both text and images using the Google Gemini API. It remembers the conversation, so follow-up questions work naturally.',
    tech: ['Python', 'Gemini API', 'Pillow'],
    repo: 'https://github.com/aabhachaudhari/multimodal-chatbot-text-image',
  },
  {
    title: 'Healthcare Expense & Disease Prediction',
    text: 'Estimates medical expenses, classifies patient health risk and groups patients into risk segments, using 1,338 patient records. The risk classifier reached 89.58% accuracy.',
    tech: ['Python', 'pandas', 'scikit-learn'],
    repo: 'https://github.com/aabhachaudhari/smart-healthcare-expense-disease-prediction-system_ml',
  },
]

export const experience = [
  {
    role: 'Data Science Intern',
    org: 'Prodigy Infotech',
    meta: 'Remote',
    date: 'May – Jun 2025',
    text: 'Worked on data science tasks in Python — cleaning and preparing datasets, and exploring them to find patterns.',
  },
]

export const involvement = [
  {
    role: 'Content Head',
    org: 'OWASP Student Chapter, PCCOE',
    date: '2024 – 2025',
    text: 'Led the chapter’s technical content and helped run cybersecurity awareness activities.',
  },
  {
    role: 'Digital Marketing Intern',
    org: 'Evergreen Mart',
    date: '3 months · Stipend ₹18,000',
    text: 'Planned social media content and promotional posts, and tracked engagement to see what worked.',
  },
  {
    role: 'Volunteer',
    org: 'Prayas NGO',
    date: 'Jun – Jul 2024',
    text: 'Supported community engagement and social impact activities.',
  },
]

export const certifications = [
  { name: 'Cloud Computing', by: 'NPTEL, IIT Kharagpur', year: '', award: 'NPTEL Elite + Silver Medal' },
  { name: 'Machine Learning', by: 'NPTEL', year: '2025' },
  { name: 'Power BI', by: 'Infosys Springboard', year: '2025' },
  { name: 'Data Science', by: 'NPTEL', year: '2024' },
  { name: 'Basics of Python', by: 'Coding Ninjas Studio', year: '2024' },
  { name: 'Python', by: '', year: '' },
  { name: 'Machine Learning A–Z', by: 'Udemy', year: '' },
]

// Research card — set show to true to display it on the site.
export const research = {
  show: false,
  title: 'Predicting digital marketing campaign conversion',
  text: 'Independent research on predicting whether a campaign will convert before it launches, using machine learning and explaining what drives each prediction.',
  link: 'https://github.com/aabhachaudhari/MarketAI/tree/main/research',
}

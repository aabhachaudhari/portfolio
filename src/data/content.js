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
  headline: 'Aspiring Agentic AI engineer, building with large language models.',
  intro:
    'Final-year Computer Science Engineering student at PCCOE, Pune. I build LLM-powered tools — retrieval chatbots and multimodal assistants — and I’m looking for entry-level roles and internships in Agentic AI.',
}

// Short highlights shown beside the name on the home screen
export const highlights = [
  { k: 'Education', v: 'B.Tech CSE, PCCOE Pune', sub: 'Class of 2027' },
  { k: 'Focus', v: 'Agentic AI and LLM applications' },
  { k: 'Featured work', v: 'MarketAI', href: '#projects' },
  { k: 'Open to', v: 'Agentic AI roles and internships' },
]

export const about =
  'I’m studying Computer Science and Engineering at Pimpri Chinchwad College of Engineering, Pune, and graduate in 2027. My goal is to build AI agents — software that can reason, use tools and complete tasks on its own. I learn by building, and my projects so far cover the groundwork: retrieval, language models and machine learning. Outside class, I’ve interned in data science and led content for my college’s OWASP student chapter.'

export const education = {
  degree: 'B.Tech, Computer Science and Engineering',
  school: 'Pimpri Chinchwad College of Engineering, Pune',
  years: '2023 – 2027',
  cgpa: '7.6',
}

export const skills = [
  { group: 'Languages', items: ['Python', 'SQL'] },
  { group: 'LLMs & Generative AI', items: ['Google Gemini API', 'Prompt engineering', 'Conversational AI', 'Multimodal AI'] },
  { group: 'Retrieval (RAG)', items: ['RAG', 'Embeddings', 'Semantic search', 'Document chunking', 'FAISS', 'Sentence Transformers'] },
  { group: 'Machine learning', items: ['scikit-learn', 'XGBoost', 'SHAP', 'Model evaluation'] },
  { group: 'Python libraries', items: ['pandas', 'NumPy'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'Google Colab'] },
  { group: 'Familiar with', items: ['AWS', 'Microsoft Azure', 'Docker'], muted: true },
]

// Featured projects. status: shown as a small label.
// Only add a repo link when a public repository exists.
export const projects = [
  {
    title: 'FinAssist',
    subtitle: 'Agentic financial intelligence assistant',
    icon: 'wallet',
    status: 'In development',
    text: 'An AI financial assistant being built to understand natural-language questions, analyse transaction data and give personalised spending insights.',
    focus: 'Agentic workflows · Tool calling · Financial analysis',
    tech: ['Python', 'LangGraph', 'Gemini API'],
  },
  {
    title: 'Job Search Assistant',
    subtitle: 'Agentic AI job search workflow',
    icon: 'briefcase',
    status: 'Planned',
    text: 'A planned assistant to find relevant roles, match job descriptions to a candidate’s profile and simplify applications, with human approval at each step.',
    focus: 'Job matching · Résumé analysis · Human‑in‑the‑loop',
    tech: ['Python', 'LangGraph', 'LLMs'],
  },
  {
    title: 'MarketAI',
    subtitle: 'Marketing decision support system',
    icon: 'chart',
    status: 'Completed',
    text: 'An explainable machine learning system that predicts how likely a digital marketing campaign is to convert, with what-if analysis to compare options.',
    focus: 'Predictive modelling · Explainable AI · What-if analysis',
    tech: ['Python', 'XGBoost', 'SHAP'],
    repo: 'https://github.com/aabhachaudhari/MarketAI',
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
  { name: 'Machine Learning', by: 'NPTEL, IIT Madras · Elite', year: '2025' },
  { name: 'Python for Data Science', by: 'NPTEL, IIT Madras · Elite', year: '2025' },
  { name: 'Cloud Computing', by: 'NPTEL, IIT Kharagpur · NPTEL Elite + Silver Medal', year: '2026' },
]

// Research card — set show to true to display it on the site.
export const research = {
  show: false,
  title: 'Predicting digital marketing campaign conversion',
  text: 'Independent research on predicting whether a campaign will convert before it launches, using machine learning and explaining what drives each prediction.',
  link: 'https://github.com/aabhachaudhari/MarketAI/tree/main/research',
}

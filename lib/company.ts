// Kongu A2 Technologies — single source of truth for company content.
// Edit this file to change programmes, internships, workshops, services and contact details.
// RULE: only verified facts here. Fees, durations and partnerships stay "on enquiry" until confirmed.

export const BRAND = {
  name: "Kongu A2 Technologies",
  upper: "KONGU A2 TECHNOLOGIES",
  tagline: "Building the Future with Artificial Intelligence",
  short: "AI · Data · Cloud · Training · Research",
  phone: "+91 95145 24599",
  phoneRaw: "919514524599",
  email: "abhisekmurugesan@gmail.com",
  city: "Coimbatore, Tamil Nadu, India",
  mapQuery: "Coimbatore, Tamil Nadu",
};

export const FEE_NOTE = "Shared on enquiry";

export type Tech = {
  slug: string; name: string; short: string; intro: string;
  applications: string[]; tools: string[]; hue: string;
};

export const technologies: Tech[] = [
  { slug: "artificial-intelligence", name: "Artificial Intelligence", short: "AI", hue: "#386BFF",
    intro: "Systems that perceive, reason and act: search, planning, knowledge and learning combined into products that make decisions.",
    applications: ["Decision support", "Intelligent assistants", "Fraud and anomaly detection", "Process automation"],
    tools: ["Python", "scikit-learn", "PyTorch", "LangChain"] },
  { slug: "machine-learning", name: "Machine Learning", short: "ML", hue: "#00D4FF",
    intro: "Models that learn patterns from data — regression, classification, clustering and ensembles built on real datasets.",
    applications: ["Churn prediction", "Credit risk", "Demand forecasting", "Customer segmentation"],
    tools: ["scikit-learn", "XGBoost", "pandas", "NumPy"] },
  { slug: "deep-learning", name: "Deep Learning", short: "DL", hue: "#8B5CF6",
    intro: "Neural networks for images, text, audio and sequences — from perceptrons to transformers.",
    applications: ["Image recognition", "Speech processing", "Time-series modelling", "Recommendation"],
    tools: ["PyTorch", "TensorFlow", "Keras", "CUDA"] },
  { slug: "generative-ai", name: "Generative AI", short: "GenAI", hue: "#C084FC",
    intro: "Models that create text, images and code, and the engineering needed to use them safely in real products.",
    applications: ["Content generation", "Code assistants", "Document drafting", "Synthetic data"],
    tools: ["OpenAI API", "Gemini", "Hugging Face", "Stable Diffusion"] },
  { slug: "large-language-models", name: "Large Language Models", short: "LLMs", hue: "#60A5FA",
    intro: "How LLMs work, how to prompt, fine-tune and evaluate them, and how to ground them in your own data with RAG.",
    applications: ["Chat with documents (RAG)", "Summarisation", "Classification at scale", "Knowledge assistants"],
    tools: ["Transformers", "LlamaIndex", "Vector databases", "Ollama"] },
  { slug: "agentic-ai", name: "Agentic AI", short: "Agents", hue: "#22D3EE",
    intro: "AI agents that plan, call tools and complete multi-step tasks — with guardrails and human review.",
    applications: ["Workflow automation", "Research assistants", "Customer support agents", "Data agents"],
    tools: ["LangGraph", "CrewAI", "Function calling", "MCP"] },
  { slug: "natural-language-processing", name: "Natural Language Processing", short: "NLP", hue: "#38BDF8",
    intro: "Making machines read and write language: tokenisation, embeddings, sentiment, entities and translation.",
    applications: ["Sentiment analysis", "Spam detection", "Entity extraction", "Search"],
    tools: ["spaCy", "NLTK", "Transformers", "Sentence-Transformers"] },
  { slug: "computer-vision", name: "Computer Vision", short: "CV", hue: "#A78BFA",
    intro: "Teaching machines to see: classification, detection, segmentation and OCR on images and video.",
    applications: ["Quality inspection", "Object detection", "Document OCR", "Medical imaging research"],
    tools: ["OpenCV", "YOLO", "torchvision", "Tesseract"] },
  { slug: "data-science", name: "Data Science & Analytics", short: "DS", hue: "#2DD4BF",
    intro: "From raw data to decisions: cleaning, statistics, visualisation, experimentation and storytelling.",
    applications: ["Business dashboards", "A/B testing", "Sales analytics", "HR analytics"],
    tools: ["pandas", "SQL", "Power BI", "Matplotlib"] },
  { slug: "cloud-computing", name: "Cloud Computing", short: "Cloud", hue: "#7DD3FC",
    intro: "Running data and AI workloads on AWS, Azure and Google Cloud — compute, storage, managed AI and cost control.",
    applications: ["Model hosting", "Data lakes", "Serverless APIs", "Managed AI services"],
    tools: ["AWS", "Microsoft Azure", "Google Cloud", "Terraform"] },
  { slug: "mlops", name: "MLOps & AI Deployment", short: "MLOps", hue: "#818CF8",
    intro: "Taking models to production: packaging, APIs, CI/CD, monitoring and retraining.",
    applications: ["Model APIs", "Batch scoring", "Drift monitoring", "Experiment tracking"],
    tools: ["Docker", "FastAPI", "MLflow", "GitHub Actions"] },
  { slug: "software-engineering", name: "Software Engineering", short: "SWE", hue: "#93C5FD",
    intro: "Clean, tested, version-controlled code and full-stack web applications that ship.",
    applications: ["Web applications", "Internal tools", "APIs", "Dashboards"],
    tools: ["Git & GitHub", "Next.js", "Streamlit", "PostgreSQL"] },
];

export type Program = { name: string; level: "Beginner" | "Intermediate" | "Advanced"; topics: string[] };
export const programTracks: { track: string; blurb: string; programs: Program[] }[] = [
  { track: "AI & Data Science", blurb: "From first Python program to production AI agents.", programs: [
    { name: "Python Programming", level: "Beginner", topics: ["Syntax & data types", "Functions", "Files", "OOP basics"] },
    { name: "Data Analytics", level: "Beginner", topics: ["pandas", "Cleaning", "Visualisation", "SQL"] },
    { name: "Statistics for Data Science", level: "Beginner", topics: ["Descriptive stats", "Probability", "Hypothesis tests", "Regression"] },
    { name: "Machine Learning", level: "Intermediate", topics: ["Regression", "Classification", "Clustering", "Model evaluation"] },
    { name: "Deep Learning", level: "Intermediate", topics: ["Neural networks", "CNNs", "RNNs", "Transfer learning"] },
    { name: "Natural Language Processing", level: "Intermediate", topics: ["Text cleaning", "Embeddings", "Transformers", "Sentiment"] },
    { name: "Computer Vision", level: "Intermediate", topics: ["OpenCV", "CNNs", "Detection", "OCR"] },
    { name: "Generative AI", level: "Advanced", topics: ["Prompt engineering", "LLM APIs", "Image generation", "Safety"] },
    { name: "Large Language Models", level: "Advanced", topics: ["Architecture", "Fine-tuning", "Evaluation", "Local LLMs"] },
    { name: "Retrieval-Augmented Generation", level: "Advanced", topics: ["Chunking", "Vector stores", "Retrieval", "Grounded answers"] },
    { name: "AI Agents", level: "Advanced", topics: ["Tool calling", "Planning", "Multi-agent", "Guardrails"] },
  ]},
  { track: "Cloud & Development", blurb: "Build, ship and run AI applications in the cloud.", programs: [
    { name: "Git and GitHub", level: "Beginner", topics: ["Commits", "Branches", "Pull requests", "Portfolios"] },
    { name: "Streamlit", level: "Beginner", topics: ["Data apps", "Widgets", "Charts", "Deployment"] },
    { name: "FastAPI", level: "Intermediate", topics: ["REST APIs", "Validation", "Model serving", "Auth"] },
    { name: "AWS", level: "Intermediate", topics: ["EC2 & S3", "Lambda", "SageMaker", "Bedrock"] },
    { name: "Microsoft Azure", level: "Intermediate", topics: ["Azure ML", "Azure OpenAI", "Storage", "Functions"] },
    { name: "Google Cloud", level: "Intermediate", topics: ["Vertex AI", "BigQuery", "Cloud Run", "Storage"] },
    { name: "Docker", level: "Intermediate", topics: ["Images", "Containers", "Compose", "Registries"] },
    { name: "Kubernetes", level: "Advanced", topics: ["Pods", "Deployments", "Scaling", "Helm"] },
    { name: "MLOps", level: "Advanced", topics: ["MLflow", "CI/CD", "Monitoring", "Retraining"] },
    { name: "Model Deployment", level: "Advanced", topics: ["APIs", "Batch & real-time", "Serverless", "Edge"] },
  ]},
];

export type Internship = {
  slug: string; title: string; domain: string; description: string;
  skills: string[]; tools: string[]; outcomes: string[]; project: string;
};
const mk = (slug: string, title: string, domain: string, description: string, skills: string[], tools: string[], outcomes: string[], project: string): Internship =>
  ({ slug, title, domain, description, skills, tools, outcomes, project });

export const internships: Internship[] = [
  mk("artificial-intelligence", "Artificial Intelligence Internship", "AI", "Build an end-to-end AI application, from problem framing to a working demo.", ["Python basics", "Logical thinking"], ["Python", "scikit-learn", "LangChain", "Streamlit"], ["Frame a problem as an AI task", "Build and evaluate a model", "Ship a demo app"], "An AI assistant or decision-support tool on a real dataset."),
  mk("machine-learning", "Machine Learning Internship", "ML", "Train, tune and explain classical ML models on real business data.", ["Python", "Basic statistics"], ["pandas", "scikit-learn", "XGBoost", "SHAP"], ["Feature engineering", "Model selection & tuning", "Model cards"], "Churn, credit-risk or demand-forecast model with a written model card."),
  mk("deep-learning", "Deep Learning Internship", "DL", "Design and train neural networks for images, text or sequences.", ["Python", "ML fundamentals"], ["PyTorch", "TensorFlow", "Google Colab GPUs"], ["Build CNN/RNN models", "Transfer learning", "Training diagnostics"], "An image or text classifier trained with transfer learning."),
  mk("data-science", "Data Science Internship", "DS", "Take a raw dataset through cleaning, analysis, modelling and a final report.", ["Python or Excel", "Curiosity"], ["pandas", "Seaborn", "scikit-learn", "Jupyter"], ["EDA and statistics", "Predictive modelling", "Data storytelling"], "A complete analysis notebook and presentation on an industry dataset."),
  mk("data-analytics", "Data Analytics Internship", "Analytics", "Turn data into dashboards and decisions with SQL, Excel and Power BI.", ["Excel basics"], ["SQL", "Power BI", "Excel", "pandas"], ["SQL querying", "DAX & Power Query", "Dashboard design"], "An interactive sales or HR analytics dashboard."),
  mk("generative-ai", "Generative AI Internship", "GenAI", "Build applications powered by LLMs and image models, with prompt engineering and evaluation.", ["Python"], ["OpenAI / Gemini APIs", "Hugging Face", "Streamlit"], ["Prompt engineering", "LLM app design", "Output evaluation"], "A GenAI tool such as a content assistant or document drafter."),
  mk("llm-development", "LLM Development Internship", "LLMs", "Go deep on LLMs: RAG pipelines, fine-tuning and local models.", ["Python", "ML basics"], ["Transformers", "LlamaIndex", "Vector DBs", "Ollama"], ["RAG pipelines", "Fine-tuning basics", "LLM evaluation"], "A chat-with-your-documents (RAG) application."),
  mk("nlp", "NLP Internship", "NLP", "Process and understand text: classification, entities, sentiment and search.", ["Python"], ["spaCy", "NLTK", "Transformers"], ["Text pipelines", "Embeddings", "Transformer models"], "A sentiment, spam or entity-extraction system."),
  mk("computer-vision", "Computer Vision Internship", "CV", "Work with images and video: detection, segmentation and OCR.", ["Python", "ML basics"], ["OpenCV", "YOLO", "PyTorch"], ["Image preprocessing", "Object detection", "Model deployment"], "An object-detection or OCR application."),
  mk("cloud-computing", "Cloud Computing Internship", "Cloud", "Deploy data and AI workloads on AWS, Azure or Google Cloud.", ["Basic Linux", "Networking basics"], ["AWS", "Azure", "GCP", "Docker"], ["Cloud services", "Deployment", "Cost awareness"], "A model or web app deployed on a public cloud."),
  mk("python-development", "Python Development Internship", "Python", "Write clean, tested Python for automation, data and APIs.", ["Programming basics"], ["Python", "pytest", "Git", "FastAPI"], ["Clean code", "Testing", "Version control"], "An automation tool or REST API in Python."),
  mk("full-stack-development", "Full Stack Development Internship", "Full Stack", "Build modern web applications with a frontend, backend and database.", ["HTML/CSS", "JavaScript basics"], ["Next.js", "React", "Supabase / PostgreSQL", "Tailwind"], ["Frontend & backend", "Auth and databases", "Deployment"], "A full-stack web application deployed online."),
  mk("mlops", "MLOps Internship", "MLOps", "Productionise ML: packaging, APIs, CI/CD and monitoring.", ["Python", "ML basics"], ["Docker", "FastAPI", "MLflow", "GitHub Actions"], ["Model serving", "CI/CD", "Monitoring"], "A containerised model API with a CI pipeline."),
  mk("business-intelligence", "Business Intelligence Internship", "BI", "Model business data and build executive dashboards.", ["Excel"], ["Power BI", "SQL", "Excel"], ["Data modelling", "DAX", "Reporting"], "An executive KPI dashboard on a business dataset."),
  mk("software-development", "Software Development Internship", "Software", "Engineer reliable software with good design, testing and teamwork.", ["Any programming language"], ["Git", "Python / JavaScript", "Testing tools"], ["Software design", "Code review", "Team workflow"], "A team-built software project with documentation."),
];

export const internshipModes = ["Online", "Offline", "Hybrid"];
export const internshipDurations = ["2 weeks", "1 month", "2 months", "3 months", "6 months"];
export const internshipTypes = [
  ["Online", "Learn and build remotely with live mentor sessions."],
  ["Offline", "Work alongside mentors in Coimbatore."],
  ["Hybrid", "Mix of on-site and remote sessions."],
  ["Short-term", "Focused 2–4 week programmes."],
  ["Long-term", "2–6 month programmes with larger projects."],
  ["Project-based", "Outcome is a complete, demonstrable project."],
  ["Industry-oriented", "Problems and datasets drawn from real business use."],
];

export const workshopDomains = [
  "Python for Data Science", "Pandas and NumPy", "Machine Learning", "Deep Learning", "Generative AI",
  "LLMs and RAG", "AI Agents", "Cloud Computing", "Power BI", "Data Visualization", "Industry-oriented AI Projects",
];

// Verified engagements only. Add photos under /public/collaborations and list them in `photos`.
export type Engagement = { institution: string; city?: string; title: string; detail: string; highlight?: string; photos?: string[] };
export const engagements: Engagement[] = [
  { institution: "Kongunadu Arts and Science College (KASC)", city: "Coimbatore",
    title: "Hands-on Python Pandas workshop — IT Department",
    detail: "Practical workshop for IT Department students covering pandas data handling, with live demonstrations and hands-on implementation.",
    highlight: "Our CEO's own undergraduate college — returning to train the next batch of students." },
  { institution: "Kongunadu Arts and Science College (KASC)", city: "Coimbatore",
    title: "AI in Mathematics — Department of Mathematics",
    detail: "Session for Mathematics Department students on how linear algebra, calculus, probability and statistics power modern AI and machine learning.",
    highlight: "Delivered by our CEO as chief guest for the department's alumni lecture." },
  { institution: "Nandha College", title: "Technical training programmes", detail: "AI and data training delivered to students." },
  { institution: "Kaleeswari College", title: "Technical training programmes", detail: "AI and data training delivered to students." },
];

export const corporateTopics = [
  "AI adoption strategy", "Generative AI for business", "AI-powered automation", "Data analytics",
  "Machine learning applications", "Cloud infrastructure", "Business intelligence", "LLM integration", "AI workflow development",
];

export const services = [
  ["AI application development", "Custom AI features and products built around your data and workflows."],
  ["Machine learning models", "Prediction, classification and forecasting models with clear evaluation."],
  ["Data analytics consulting", "Questions answered with data: analysis, KPIs and recommendations."],
  ["Dashboard development", "Power BI and web dashboards your team will actually use."],
  ["Generative AI applications", "Content, drafting and assistant tools on modern LLMs."],
  ["Custom LLM solutions", "Model selection, prompting, fine-tuning and evaluation."],
  ["RAG chatbot development", "Assistants that answer from your own documents, with sources."],
  ["AI automation", "Agents and workflows that remove repetitive manual work."],
  ["Cloud deployment", "Containerised, monitored deployments on AWS, Azure or GCP."],
  ["Web application development", "Full-stack applications with authentication and databases."],
  ["Technical consulting", "Architecture reviews and AI roadmaps for your team."],
];

export const projectCategories = [
  "AI", "Machine Learning", "Deep Learning", "NLP", "Computer Vision", "Generative AI", "RAG", "Cloud", "Analytics", "Automation",
];

// Projects demonstrated in our labs (each links to a working lab in this site).
export const projects = [
  { title: "House Price Prediction", category: "Machine Learning", problem: "Estimate property prices from housing features.", stack: ["pandas", "scikit-learn"], overview: "Regression pipeline with feature engineering and error analysis.", application: "Real-estate valuation", href: "/courses/classical-ml/lab-02-housing-price-regression" },
  { title: "Customer Churn Prediction", category: "Machine Learning", problem: "Identify customers likely to leave.", stack: ["scikit-learn", "Model cards"], overview: "Classification model with an accompanying model card.", application: "Telecom & subscription retention", href: "/courses/classical-ml/lab-13-capstone-churn-model-card" },
  { title: "Credit Risk Analysis", category: "Machine Learning", problem: "Score loan applicants fairly.", stack: ["scikit-learn", "Fairness metrics"], overview: "Classifier evaluated for both accuracy and fairness.", application: "Lending & banking", href: "/courses/classical-ml/lab-05-credit-risk-german" },
  { title: "Customer Segmentation", category: "Analytics", problem: "Group customers by behaviour.", stack: ["K-means", "pandas"], overview: "Unsupervised clustering with segment profiling.", application: "Retail marketing", href: "/courses/classical-ml/lab-08-kmeans-mall-segments" },
  { title: "SMS Spam Classification", category: "NLP", problem: "Filter spam messages.", stack: ["Python", "Naive Bayes"], overview: "Naive Bayes classifier implemented from scratch.", application: "Messaging & telecom", href: "/courses/python-data-foundations/lab-06-naive-bayes-sms-spam" },
  { title: "HR Attrition Analysis", category: "Analytics", problem: "Understand why employees leave.", stack: ["pandas", "Visualisation"], overview: "End-to-end analytics capstone with recommendations.", application: "Human resources", href: "/courses/python-data-foundations/lab-12-hr-attrition-capstone" },
  { title: "Sales Analytics Dashboard", category: "Analytics", problem: "Track sales performance in one view.", stack: ["Power BI", "DAX"], overview: "Interactive dashboard with drill-downs and KPIs.", application: "Sales & operations", href: "/labs/power-bi/bi-04" },
  { title: "Chat-with-your-PDFs", category: "RAG", problem: "Answer questions from long documents.", stack: ["LLM", "Embeddings", "Vector search"], overview: "Retrieval-augmented generation app over uploaded PDFs.", application: "Knowledge management", href: "/labs/ai-labs/ai-03" },
];

export const stats: [string, string][] = [
  ["2000+", "Students trained"],
  ["200+", "Corporate employees trained"],
  ["6+ yrs", "Teaching experience"],
  ["15", "Internship domains"],
];

export const team = [
  { name: "Abhisek M", role: "CEO & Lead Trainer", initials: "AM",
    bio: "Data Science trainer and curriculum developer with 6+ years of teaching experience. Has trained 2000+ students and 200+ corporate employees in AI, data science and analytics across college and corporate programmes.",
    creds: ["M.Sc Statistics — PSG College of Arts and Science", "B.Sc Mathematics", "Former Data Scientist / Data Science Trainer, Code Purple Vimix Technologies", "Programmes at Nandha, Kaleeswari and Kongunadu Arts and Science College", "Corporate trainer — data analytics & AI", "Curriculum developer — AI, ML, Power BI and AWS AI Practitioner (AIF-C01)", "Founder, Kongu Brilliance Tuition Centre (since 2021)"] },
  { name: "Aswini R", role: "Founder & Aptitude Trainer", initials: "A",
    bio: "Founder of Kongu A2 Technologies and CEO of Kongu Brilliance Tuition Centre. Leads aptitude and placement training — quantitative aptitude, logical reasoning and verbal ability.",
    creds: ["Founder, Kongu A2 Technologies", "CEO, Kongu Brilliance Tuition Centre", "Aptitude & placement training"] },
];

export const nav: { label: string; href: string; children?: [string, string][] }[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Technologies", href: "/technologies" },
  { label: "Training", href: "/training", children: [["/training", "Courses & Training"], ["/workshops", "Workshops"], ["/corporate-training", "Corporate Training"]] },
  { label: "Academy", href: "/courses", children: [["/courses", "Courses & Labs"], ["/labs", "Lab Tracks"], ["/programmes", "Open Programmes"], ["/playground", "Code Playground"], ["/resources", "Free Resources"], ["/pricing", "Membership Pricing"], ["/verify", "Verify Certificate"], ["/dashboard", "Student Dashboard"]] },
  { label: "Internships", href: "/internships" },
  { label: "Colleges", href: "/collaborations" },
  { label: "Company", href: "/services", children: [["/services", "Services"], ["/projects", "Projects & Research"], ["/team", "Our Team"], ["/contact", "Contact Us"]] },
];

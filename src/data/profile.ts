export interface EducationEntry {
  institution: string;
  degree: string;
  period: string;
}

export interface CertificationEntry {
  title: string;
  issuer: string;
}

export interface ProfileData {
  name: string;
  wordmark: string;
  role: string;
  pitch: string;
  location: string;
  timezone: string;
  availability: string;
  education: EducationEntry[];
  about: string[];
  certifications: CertificationEntry[];
  links: {
    github: string;
    githubHandle: string;
    linkedin: string;
    email: string;
    resumePath: string;
  };
}

export const PROFILE: ProfileData = {
  name: "Chinta Sri Durga Rohit",
  wordmark: "ROHIT CH.",
  role: "AI & ML Systems Engineer",
  pitch:
    "Building grounded RAG agents, multi-source pipelines, and two-stage recommender systems.",
  location: "BENGALURU, INDIA",
  timezone: "IST // UTC+5:30",
  availability: "OPEN FOR AI/ML INTERNSHIPS & ENTRY-LEVEL ROLES",
  education: [
    {
      institution: "Manipal University Jaipur",
      degree: "B.Tech in Computer Science & Engineering",
      period: "2023 – 2027",
    },
    {
      institution: "Sri Chaitanya Techno College",
      degree: "Higher Secondary Education",
      period: "2021 – 2023",
    },
    {
      institution: "Sri Chaitanya Techno School",
      degree: "Class 10th Graduation",
      period: "2021",
    },
  ],
  about: [
    "Computer Science undergraduate at Manipal University Jaipur (B.Tech CSE, 2023–2027) focused on engineering end-to-end Machine Learning systems, multimodal retrieval pipelines, and grounded agentic workflows.",
    "My work spans raw multi-source data ingestion, vector search (FAISS, ChromaDB), deterministic evaluation gates, SQLite/FastAPI orchestration, and containerized deployment—prioritizing measurable reliability over black-box hype.",
    "Actively seeking AI/ML Engineering internships and entry-level full-time roles where I can build production retrieval, ranking, and agentic systems.",
  ],
  certifications: [
    {
      title: "Machine Learning Specialization",
      issuer: "DeepLearning.AI / Stanford Online",
    },
    {
      title: "Agentic Architecture & Implementation",
      issuer: "DeepLearning.AI",
    },
  ],
  links: {
    github: "https://github.com/itsjustRohitch",
    githubHandle: "@itsjustRohitch",
    linkedin: "https://www.linkedin.com/in/rohit-ch-86b8693b0/",
    email: "rohitch.5616@gmail.com",
    resumePath: "/Rohit_Resume.pdf",
  },
};

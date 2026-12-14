export interface SkillGroup {
  label: string;
  items: string[];
}

export interface SkillCategory {
  id: string;
  code: string;
  title: string;
  focus: string;
  items?: string[];
  groups?: SkillGroup[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages",
    code: "01 // PROGRAMMING LANGUAGES",
    title: "Programming Languages",
    focus: "Core systems programming, ML pipelines, and relational data querying.",
    items: ["Python", "C", "SQL (MySQL, SQLite)"],
  },
  {
    id: "ai-ml",
    code: "02 // AI & MACHINE LEARNING",
    title: "AI & Machine Learning",
    focus: "Deep learning, multimodal retrieval, RAG pipelines, and local/API LLMs.",
    items: [
      "PyTorch",
      "TensorFlow",
      "Scikit-Learn",
      "Hugging Face Transformers",
      "PEFT / LoRA",
      "GGUF Quantization",
      "LangChain",
      "LLM APIs & Local Inference (Gemini, Ollama)",
      "RAG & Vector Retrieval",
      "OpenCV",
      "Small Language Models (SLMs)",
    ],
  },
  {
    id: "data-infra",
    code: "03 // DATABASES & INFRASTRUCTURE",
    title: "Databases & Infrastructure",
    focus: "Persistent relational/vector stores and containerized backend serving.",
    groups: [
      {
        label: "Databases & Vector Stores",
        items: ["MySQL", "SQLite", "ChromaDB", "FAISS"],
      },
      {
        label: "Backend & Deployment",
        items: ["FastAPI", "Docker", "Git & GitHub Actions", "Streamlit"],
      },
    ],
  },
];

export interface TopologyNodeSpec {
  id: string;
  label: string;
  code: string;
  category: string;
  stack: string[];
  edgeTag: string;
  position: [number, number, number];
  isLab?: boolean;
  actionLabel: string;
}

export const TOPOLOGY_NODES: TopologyNodeSpec[] = [
  {
    id: "resourcescout",
    label: "ResourceScout",
    code: "SYS // 01",
    category: "4-Stage Self-Correcting Agentic Research Engine",
    stack: ["Python", "Gemini API", "Pydantic", "Streamlit"],
    edgeTag: "Gemini",
    position: [-1.62, 0.96, 0.3],
    actionLabel: "CLICK TO INSPECT CASE STUDY →",
  },
  {
    id: "job-scout",
    label: "Job-Scout",
    code: "SYS // 02",
    category: "Automated Ingestion, Heuristic-LLM Triage & Telegram C2",
    stack: ["FastAPI", "SQLite", "Ollama", "Docker"],
    edgeTag: "SQLite",
    position: [1.62, 0.94, 0.2],
    actionLabel: "CLICK TO INSPECT CASE STUDY →",
  },
  {
    id: "stylist-ai",
    label: "Stylist AI",
    code: "SYS // 03",
    category: "Visual Embedding Retrieval & Outfit Harmonization",
    stack: ["FAISS", "PyTorch", "OpenCV", "FastAPI"],
    edgeTag: "FAISS",
    position: [-1.58, -0.96, 0.25],
    actionLabel: "CLICK TO INSPECT CASE STUDY →",
  },
  {
    id: "steam-recommender",
    label: "Steam Recommender",
    code: "SYS // 04",
    category: "Sparse TF-IDF Retrieval & Bayesian Re-Ranking",
    stack: ["Python", "Scikit-Learn", "SciPy", "Streamlit"],
    edgeTag: "TF-IDF",
    position: [1.62, -0.94, 0.3],
    actionLabel: "CLICK TO INSPECT CASE STUDY →",
  },
  {
    id: "mini-rohit-slm",
    label: "Nano-SLM 135M",
    code: "SYS // 05",
    category: "LoRA SFT SmolLM2-135M · Q4_K_M GGUF · In-Browser WASM",
    stack: ["PyTorch", "PEFT / LoRA", "llama.cpp", "wllama"],
    edgeTag: "GGUF",
    position: [0, 1.56, -0.15],
    actionLabel: "CLICK TO INSPECT CASE STUDY →",
  },
  {
    id: "ainsights",
    label: "AInsights R&D",
    code: "LAB // 01",
    category: "Local-First Multi-Agent Data Analyst (Prototype)",
    stack: ["FastAPI", "ChromaDB", "Ollama", "Pandas"],
    edgeTag: "FastAPI",
    position: [0, -1.62, -0.2],
    isLab: true,
    actionLabel: "CLICK TO JUMP TO R&D ARCHIVE ↓",
  },
];

import { PROFILE } from "@/data/profile";

export type KnowledgeEntity =
  | "resourcescout"
  | "job-scout"
  | "stylist-ai"
  | "steam-recommender"
  | "ainsights"
  | "cifake"
  | "profile"
  | "general";

export type KnowledgeAspect =
  | "overview"
  | "architecture"
  | "decisions"
  | "limitations"
  | "stack"
  | "general";

export interface KnowledgeChunk {
  id: string;
  entity: KnowledgeEntity;
  aspect: KnowledgeAspect;
  title: string;
  tags: string[];
  keywords: string;
  answer: string;
}

export interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

export interface RetrievalResult {
  reply: string;
  matchedChunks: { id: string; entity: KnowledgeEntity; score: number }[];
  activeEntity: KnowledgeEntity | null;
  topScore: number;
  refused: boolean;
}

const STOP_WORDS = new Set([
  "a", "an", "the", "is", "are", "was", "were", "be", "been", "being",
  "have", "has", "had", "do", "does", "did", "will", "would", "could",
  "should", "can", "may", "might", "must", "shall", "to", "of", "in",
  "for", "on", "with", "at", "by", "from", "as", "into", "through",
  "about", "between", "after", "before", "above", "below", "up", "down",
  "out", "off", "over", "under", "again", "then", "once", "here", "there",
  "when", "where", "how", "all", "any", "both", "each", "more", "most",
  "other", "some", "such", "no", "nor", "not", "only", "own", "same",
  "so", "than", "too", "very", "just", "and", "but", "if", "or",
  "because", "until", "while", "what", "which", "who", "whom", "this",
  "that", "these", "those", "am", "i", "me", "my", "you", "your", "he",
  "his", "him", "she", "her", "it", "its", "we", "our", "they", "their",
  "tell", "explain", "describe", "give", "show", "write", "make", "please",
  "hey", "hi", "hello", "rohit", "rohits", "mini", "portfolio", "really",
  "know", "want", "like", "does", "work", "used", "using", "built", "way",
  "rather", "also", "without", "across", "every", "never", "within", "based",
]);

/**
 * Lightweight deterministic suffix stemmer for IR normalization.
 */
export function stemToken(word: string): string {
  const w = word.toLowerCase();
  if (w.length < 4) return w;
  if (w.endsWith("ations") && w.length > 7) return w.slice(0, -6) + "ate";
  if (w.endsWith("ation") && w.length > 6) return w.slice(0, -5) + "ate";
  if (w.endsWith("ies") && w.length > 4) return w.slice(0, -3) + "y";
  if (w.endsWith("ing") && w.length > 5) return w.slice(0, -3);
  if (w.endsWith("ed") && w.length > 4) return w.slice(0, -2);
  if (w.endsWith("es") && w.length > 4 && !w.endsWith("ses")) return w.slice(0, -2);
  if (w.endsWith("s") && w.length > 3 && !w.endsWith("ss") && !w.endsWith("us")) {
    return w.slice(0, -1);
  }
  return w;
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (Math.abs(a.length - b.length) > 2) return 3;
  const dp: number[] = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const temp = dp[j];
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + cost);
      prev = temp;
    }
  }
  return dp[b.length];
}

// ============================================================================
// 28 GRANULAR VERIFIED KNOWLEDGE CHUNKS
// ============================================================================

export const KNOWLEDGE_CHUNKS: KnowledgeChunk[] = [
  // ---------- PROFILE & GENERAL CHUNKS ----------
  {
    id: "about-identity",
    entity: "profile",
    aspect: "overview",
    title: "About & Identity",
    tags: ["about", "identity", "bengaluru", "engineer"],
    keywords:
      "chinta sri durga rohit ai ml systems engineer bengaluru bangalore india background bio summary focus rag agentic retrieval ranking",
    answer:
      "I'm Chinta Sri Durga Rohit, an AI & ML Systems Engineer based in Bengaluru, India. I focus on building end-to-end Machine Learning systems, grounded RAG agents, multi-source ingestion pipelines, and two-stage recommender systems—prioritizing measurable reliability and deterministic guardrails over black-box hype.",
  },
  {
    id: "education-certifications",
    entity: "profile",
    aspect: "general",
    title: "Education & Certifications",
    tags: ["education", "certifications", "college", "degree"],
    keywords:
      "education manipal university jaipur btech computer science engineering 2023 2027 sri chaitanya techno college higher secondary 2021 2023 sri chaitanya techno school class 10th 2021 certifications machine learning specialization deeplearning.ai stanford online agentic architecture implementation",
    answer:
      "I'm pursuing a B.Tech in Computer Science & Engineering at Manipal University Jaipur (2023–2027), following Higher Secondary Education at Sri Chaitanya Techno College (2021–2023) and Class 10th Graduation at Sri Chaitanya Techno School (2021). I also hold certifications in the Machine Learning Specialization (DeepLearning.AI / Stanford Online) and Agentic Architecture & Implementation (DeepLearning.AI).",
  },
  {
    id: "career-availability",
    entity: "profile",
    aspect: "general",
    title: "Career Availability & Roles",
    tags: ["career", "internship", "roles", "hiring", "availability"],
    keywords:
      "career availability open to hiring internship internships entry-level full-time role roles opportunity opportunities job looking seeking ai ml engineer",
    answer: `I'm actively open to AI/ML Engineering internships and entry-level full-time roles where I can build production retrieval, ranking, and agentic systems. Feel free to reach out directly at ${PROFILE.links.email} or connect via LinkedIn (${PROFILE.links.linkedin}).`,
  },
  {
    id: "skills-overview",
    entity: "profile",
    aspect: "stack",
    title: "Technical Arsenal & Skills",
    tags: ["skills", "stack", "database", "infrastructure", "languages"],
    keywords:
      "technical arsenal skills stack programming languages python c sql mysql sqlite ai machine learning pytorch tensorflow scikit-learn hugging face transformers langchain llm apis local inference gemini ollama rag vector retrieval opencv small language models slms database databases vector stores chromadb faiss backend deployment fastapi docker git github actions streamlit",
    answer:
      "My verified Technical Arsenal spans: (1) Programming Languages: Python, C, SQL (MySQL, SQLite); (2) AI & Machine Learning: PyTorch, TensorFlow, Scikit-Learn, Hugging Face Transformers, LangChain, LLM APIs & Local Inference (Gemini, Ollama), RAG & Vector Retrieval, OpenCV, and Small Language Models (SLMs); (3) Databases & Vector Stores: MySQL, SQLite, ChromaDB, FAISS; and (4) Backend & Deployment: FastAPI, Docker, Git & GitHub Actions, and Streamlit.",
  },
  {
    id: "contact-links",
    entity: "profile",
    aspect: "general",
    title: "Contact & Links",
    tags: ["contact", "email", "github", "linkedin", "resume"],
    keywords:
      "contact email gmail github linkedin resume pdf reach out connect profile handle itsjustrohitch rohitch.5616@gmail.com",
    answer: `You can reach me at ${PROFILE.links.email}, browse my repositories on GitHub (${PROFILE.links.github}), connect on LinkedIn (${PROFILE.links.linkedin}), or request my latest Resume PDF using the Resume button on this page.`,
  },
  {
    id: "all-projects-summary",
    entity: "general",
    aspect: "overview",
    title: "All Featured Systems & Lab Summary",
    tags: ["projects", "flagship", "summary", "overview"],
    keywords:
      "projects flagship systems built summary overview portfolio all systems resourcescout job-scout stylist ai steam recommender ainsights cifake",
    answer:
      "My 4 Flagship Systems are: (1) ResourceScout — 4-stage self-correcting agentic research engine with a deterministic URL Grounding Gate; (2) Job-Scout Engine — 6-source job aggregator with a 70-point regex filter, SQLite deduplication, local Ollama gemma3:4b, and Telegram C2; (3) Stylist AI — FashionCLIP + exact FAISS IndexFlatIP + mathematical outfit harmonizer; and (4) Steam Game Recommendation Engine — 40k sparse TF-IDF + Bayesian smoothing + novelty slider. My Engineering Lab also features AInsights (R&D prototype) and the CIFAKE Synthetic Image Detector.",
  },

  // ---------- SYS // 01: RESOURCESCOUT (5 SUB-CHUNKS) ----------
  {
    id: "resourcescout-overview",
    entity: "resourcescout",
    aspect: "overview",
    title: "ResourceScout — Overview",
    tags: ["resourcescout", "overview", "agentic", "rag"],
    keywords:
      "resourcescout sys 01 overview 4-stage self-correcting agentic research engine study kit pdf pptx txt md png jpeg course material roadmap live demo streamlit",
    answer:
      "ResourceScout (SYS // 01) is my 4-stage self-correcting agentic research engine. It turns a learning topic or uploaded course material (PDF, PPTX, TXT, MD, PNG, JPEG) into a structured study kit by routing queries, scouting multiple educational sources in parallel, validating every URL deterministically, and assembling an ordered roadmap. Live demo: https://resourcescout-afq7rkq6bfubbwevrp2yzz.streamlit.app/",
  },
  {
    id: "resourcescout-architecture",
    entity: "resourcescout",
    aspect: "architecture",
    title: "ResourceScout — Architecture",
    tags: ["resourcescout", "architecture", "grounding", "url", "pipeline"],
    keywords:
      "resourcescout architecture pipeline flow stage core/files.py pymupdf python-pptx gemini-2.5-flash pydantic scoutplan scoutcritique resourcedossier parallel scouts youtube transcripts github rest api duckduckgo ddgs hacker news wikipedia trafilatura open library _enforce_url_grounding_gate url grounding gate fake hallucinated links citations",
    answer:
      "ResourceScout runs a 4-stage architecture: (1) Ingest & Route (`core/files.py` + `gemini-2.5-flash` Pydantic `ScoutPlan` classifies intent and builds channel queries); (2) Parallel Scouts across YouTube transcripts, GitHub REST API, DuckDuckGo/HN/Wikipedia verified via `trafilatura`, and Open Library; (3) Critic Retry (`ScoutCritique` triggers at most one bounded Pass 2 rescout for weak channels); and (4) URL Grounding Gate (`_enforce_url_grounding_gate()` strips any URL not verbatim present in the live scout bundle so fake/hallucinated links never reach the UI).",
  },
  {
    id: "resourcescout-decisions",
    entity: "resourcescout",
    aspect: "decisions",
    title: "ResourceScout — Design Decisions",
    tags: ["resourcescout", "decisions", "design", "rationale"],
    keywords:
      "resourcescout decisions why choice design rationale pydantic response_schema enums deterministic url grounding gate hallucinated links tradeoff",
    answer:
      "Two key design decisions in ResourceScout: (1) Pydantic-enforced `response_schema` enums instead of brittle free-form text parsing, guaranteeing typed outputs across all 4 stages; and (2) a deterministic `_enforce_url_grounding_gate()` that filters generated links against raw scout URLs—eliminating hallucinated citations at the deliberate trade-off of occasionally dropping valid uncaptured URLs.",
  },
  {
    id: "resourcescout-limitations",
    entity: "resourcescout",
    aspect: "limitations",
    title: "ResourceScout — Known Limitations",
    tags: ["resourcescout", "limitations", "tradeoffs", "weakness"],
    keywords:
      "resourcescout limitations weakness flaw drawback tradeoff caveat unofficial endpoints duckduckgo youtube transcripts in-process dictionary cache scanned pdf no ocr truncates 18k 8k",
    answer:
      "ResourceScout's known limitations: it relies on unofficial/free endpoints (DuckDuckGo, YouTube transcripts) and an in-process dictionary cache rather than a distributed database; it also rejects scanned image-only PDFs (no OCR) and truncates very large documents (18k chars for translation, 8k chars for synthesis).",
  },
  {
    id: "resourcescout-stack",
    entity: "resourcescout",
    aspect: "stack",
    title: "ResourceScout — Tech Stack",
    tags: ["resourcescout", "stack", "tech"],
    keywords:
      "resourcescout stack tech tools libraries python gemini api gemini-2.5-flash pydantic streamlit trafilatura httpx pymupdf python-pptx",
    answer:
      "ResourceScout's verified stack: Python, Google Gemini API (`gemini-2.5-flash`), Pydantic (`response_schema`), Streamlit, `trafilatura`, `httpx`, PyMuPDF, and `python-pptx`. Repo: https://github.com/itsjustRohitch/ResourceScout",
  },

  // ---------- SYS // 02: JOB-SCOUT ENGINE (5 SUB-CHUNKS) ----------
  {
    id: "job-scout-overview",
    entity: "job-scout",
    aspect: "overview",
    title: "Job-Scout Engine — Overview",
    tags: ["job-scout", "overview", "pipeline"],
    keywords:
      "job-scout jobscout sys 02 overview autonomous multi-source job pipeline discovery deduplication triage early-career software ai postings telegram fastapi",
    answer:
      "Job-Scout Engine (SYS // 02) is an autonomous multi-source job pipeline that automates discovery, deduplication, local AI-assisted evaluation, and triage of early-career software and AI roles across 6 heterogeneous sources, paired with a FastAPI dashboard and Telegram inline control plane.",
  },
  {
    id: "job-scout-architecture",
    entity: "job-scout",
    aspect: "architecture",
    title: "Job-Scout Engine — Architecture",
    tags: ["job-scout", "architecture", "pipeline", "filter"],
    keywords:
      "job-scout architecture pipeline flow 6 sources remoteok hacker news we work remotely rss remotive jobicy linkedin guest sqlite jobs.db primary-key deduplication evaluate.py 70-point 70-pt regex pre-filter ollama gemma3:4b fit dossier fastapi dashboard telegram inline control",
    answer:
      "Job-Scout's pipeline flows through 4 stages: (1) 6-Source Ingestion from RemoteOK, Hacker News, We Work Remotely RSS, Remotive, Jobicy, and LinkedIn guest endpoints into Pydantic models; (2) SQLite Deduplication in `jobs.db` via primary-key constraints; (3) a deterministic 70-point regex pre-filter in `evaluate.py` weighting roles/skills before LLM inference; and (4) local Ollama (`gemma3:4b`) fit dossiers dispatched to the FastAPI dashboard and Telegram bot with inline state updates.",
  },
  {
    id: "job-scout-decisions",
    entity: "job-scout",
    aspect: "decisions",
    title: "Job-Scout Engine — Design Decisions",
    tags: ["job-scout", "decisions", "design", "rationale"],
    keywords:
      "job-scout decisions why choice design rationale deterministic 70-point 70-pt regex pre-filter local llm gemma3:4b compute shared sqlite volume jobs.db docker containers",
    answer:
      "Key engineering decisions in Job-Scout: (1) running a deterministic 70-point regex pre-filter before invoking local Ollama (`gemma3:4b`), which makes initial triage transparent and saves local compute on irrelevant postings; and (2) sharing a single SQLite volume (`jobs.db`) across the FastAPI and Telegram containers to avoid unnecessary database server overhead.",
  },
  {
    id: "job-scout-limitations",
    entity: "job-scout",
    aspect: "limitations",
    title: "Job-Scout Engine — Known Limitations",
    tags: ["job-scout", "limitations", "tradeoffs", "weakness"],
    keywords:
      "job-scout limitations weakness flaw drawback tradeoff caveat unauthenticated third-party guest endpoints linkedin html markup changes rule-based regex semantic embeddings single-host single-user localhost ollama",
    answer:
      "Job-Scout's known limitations: it relies on unauthenticated third-party/guest endpoints (such as LinkedIn guest HTML) that can break if upstream markup changes; initial regex scoring is rule-based rather than semantic embeddings; and the single-host SQLite + `localhost` Ollama architecture is designed for single-user deployment.",
  },
  {
    id: "job-scout-stack",
    entity: "job-scout",
    aspect: "stack",
    title: "Job-Scout Engine — Tech Stack",
    tags: ["job-scout", "stack", "tech"],
    keywords:
      "job-scout stack tech tools libraries python fastapi sqlite ollama gemma3:4b pydantic telegram bot api docker compose",
    answer:
      "Job-Scout's verified stack: Python, FastAPI, SQLite (`jobs.db`), Ollama (`gemma3:4b`), Pydantic, Telegram Bot API, and Docker. Repo: https://github.com/itsjustRohitch/Job-Scout",
  },

  // ---------- SYS // 03: STYLIST AI (5 SUB-CHUNKS) ----------
  {
    id: "stylist-ai-overview",
    entity: "stylist-ai",
    aspect: "overview",
    title: "Stylist AI — Overview",
    tags: ["stylist-ai", "overview", "fashion", "recommender"],
    keywords:
      "stylist ai fashion recommender sys 03 overview multimodal outfit recommendation engine upload garment image topwear bottomwear footwear accessories gender-filtered",
    answer:
      "Stylist AI (SYS // 03) is my multimodal fashion outfit recommendation engine. Users upload a garment image, and the system isolates the garment, retrieves complementary topwear, bottomwear, footwear, and accessories via vector search, and harmonizes them into complete, gender-filtered outfits.",
  },
  {
    id: "stylist-ai-architecture",
    entity: "stylist-ai",
    aspect: "architecture",
    title: "Stylist AI — Architecture & Ranking",
    tags: ["stylist-ai", "architecture", "faiss", "ranking", "harmonizer"],
    keywords:
      "stylist ai architecture pipeline flow cropper_service.py opencv hsv skin masking contour isolation patrickjohncyh/fashion-clip fashionclip 512-d l2-normalized vector faiss indexflatip category retrieval gender slot anchoring ranking_service.py harmonizer 35% visual 30% color 20% pattern 15% formality deterministic template stylist",
    answer:
      "Stylist AI runs a 4-stage pipeline: (1) Garment Crop (`cropper_service.py` applies OpenCV HSV skin masking and contour isolation); (2) FashionCLIP Embedding (`patrickjohncyh/fashion-clip` produces 512-d L2-normalized vectors); (3) FAISS Retrieval (category-specific `IndexFlatIP` search with gender filtering and anchor-slot locking); and (4) Mathematical Harmonizer (`ranking_service.py` scores outfits using 35% visual similarity + 30% complementary color + 20% pattern contrast + 15% formality, explained by a deterministic template stylist).",
  },
  {
    id: "stylist-ai-decisions",
    entity: "stylist-ai",
    aspect: "decisions",
    title: "Stylist AI — Design Decisions",
    tags: ["stylist-ai", "decisions", "design", "rationale"],
    keywords:
      "stylist ai decisions why choice design rationale exact faiss indexflatip normalized inner product approximate indexes deterministic template stylist external llm latency api keys",
    answer:
      "Key engineering decisions in Stylist AI: (1) using exact `FAISS IndexFlatIP` normalized inner-product search instead of approximate indexes to guarantee exact nearest-neighbor recall on the curated catalog without quantization complexity; and (2) using deterministic template stylist rationales instead of external LLM calls to eliminate API keys and inference latency.",
  },
  {
    id: "stylist-ai-limitations",
    entity: "stylist-ai",
    aspect: "limitations",
    title: "Stylist AI — Known Limitations",
    tags: ["stylist-ai", "limitations", "tradeoffs", "weakness"],
    keywords:
      "stylist ai limitations weakness flaw drawback tradeoff caveat offline-indexed local catalog subset 120 items per category no live ingestion heuristic hsv skin-mask cropping fixed color rules skin tones backgrounds",
    answer:
      "Stylist AI's known limitations: it operates on an offline-indexed local catalog subset (sampled up to 120 items per category) without a live ingestion pipeline, and its heuristic HSV skin-mask cropping and fixed color rules can vary across diverse skin tones and complex backgrounds.",
  },
  {
    id: "stylist-ai-stack",
    entity: "stylist-ai",
    aspect: "stack",
    title: "Stylist AI — Tech Stack",
    tags: ["stylist-ai", "stack", "tech"],
    keywords:
      "stylist ai stack tech tools libraries fastapi pytorch hugging face transformers fashionclip faiss opencv next.js docker",
    answer:
      "Stylist AI's verified stack: FastAPI, PyTorch, Hugging Face Transformers (`patrickjohncyh/fashion-clip`), FAISS (`IndexFlatIP`), OpenCV, Next.js, and Docker. Repo: https://github.com/itsjustRohitch/Fashion-Recommender-System",
  },

  // ---------- SYS // 04: STEAM GAME RECOMMENDATION ENGINE (5 SUB-CHUNKS) ----------
  {
    id: "steam-recommender-overview",
    entity: "steam-recommender",
    aspect: "overview",
    title: "Steam Game Recommendation Engine — Overview",
    tags: ["steam-recommender", "overview", "recommender", "games"],
    keywords:
      "steam game recommendation engine recommender sys 04 overview content-based sparse retrieval bayesian credibility re-ranking discover games novelty slider",
    answer:
      "The Steam Game Recommendation Engine (SYS // 04) helps players discover Steam games matching their selected titles by combining high-dimensional sparse TF-IDF content similarity, Bayesian review smoothing, and an interactive popularity/novelty re-ranking slider.",
  },
  {
    id: "steam-recommender-architecture",
    entity: "steam-recommender",
    aspect: "architecture",
    title: "Steam Game Recommendation Engine — Architecture",
    tags: ["steam-recommender", "architecture", "tfidf", "bayesian"],
    keywords:
      "steam recommender architecture pipeline flow preprocess.py content soup deduplicates 3x tags 2x genres 40,000-feature 40k bi-gram l2-normalized scipy sparse tf-idf tfidf src/recommender.py cosine similarity (positive + 25) / (total + 30) beta laplace smoothing novelty slider shared-tag explainable cards json export precision@k recall@k",
    answer:
      "The Steam Recommender runs 4 stages: (1) Content Soup (`preprocess.py` deduplicates the catalog and weights tags 3x and genres 2x); (2) Sparse TF-IDF (a 40,000-feature bi-gram L2-normalized SciPy sparse matrix); (3) Bayesian Re-Ranking (`src/recommender.py` combines multi-seed cosine similarity with `(positive + 25) / (total + 30)` Beta/Laplace review smoothing and a tunable novelty slider); and (4) Explainable UI with shared-tag cards, JSON export, and offline Precision@K / Recall@K evaluators.",
  },
  {
    id: "steam-recommender-decisions",
    entity: "steam-recommender",
    aspect: "decisions",
    title: "Steam Game Recommendation Engine — Design Decisions",
    tags: ["steam-recommender", "decisions", "design", "rationale"],
    keywords:
      "steam recommender decisions why choice design rationale weighted metadata tf-idf 3x tags 2x genres cold-start collaborative filtering interpretable tag-overlap beta laplace smoothing novelty penalty hidden gems",
    answer:
      "Key engineering decisions in the Steam Recommender: (1) choosing weighted metadata TF-IDF (3x tags, 2x genres) over cold-start collaborative filtering so recommendations work immediately with interpretable tag-overlap explanations; and (2) pairing Beta/Laplace review smoothing with a tunable novelty penalty slider to surface hidden gems without drifting into low-volume noise.",
  },
  {
    id: "steam-recommender-limitations",
    entity: "steam-recommender",
    aspect: "limitations",
    title: "Steam Game Recommendation Engine — Known Limitations",
    tags: ["steam-recommender", "limitations", "tradeoffs", "weakness"],
    keywords:
      "steam recommender limitations weakness flaw drawback tradeoff caveat content-only preprocessed playtime interactions not wired live scoring rebuilds tf-idf matrix memory startup no persistent vector service",
    answer:
      "The Steam Recommender's known limitations: live Streamlit inference is currently content-only (preprocessed playtime interactions are not yet wired into live scoring), and it rebuilds the TF-IDF matrix in memory on startup without a persistent vector service.",
  },
  {
    id: "steam-recommender-stack",
    entity: "steam-recommender",
    aspect: "stack",
    title: "Steam Game Recommendation Engine — Tech Stack",
    tags: ["steam-recommender", "stack", "tech"],
    keywords:
      "steam recommender stack tech tools libraries python scikit-learn pandas numpy scipy sparse streamlit parquet",
    answer:
      "The Steam Recommender's verified stack: Python, Scikit-Learn (`TfidfVectorizer`), Pandas, NumPy, SciPy (sparse matrices), and Streamlit. Repo: https://github.com/itsjustRohitch/Steam-Game-Recommender-Engine-Project",
  },

  // ---------- ENGINEERING LAB & LEARNING ARCHIVE (2 CHUNKS) ----------
  {
    id: "ainsights-rnd-lessons",
    entity: "ainsights",
    aspect: "general",
    title: "AInsights (SanitizeGraph-AI) — R&D Prototype & Lessons",
    tags: ["ainsights", "lab", "lessons", "sandbox", "limitations"],
    keywords:
      "ainsights sanitizegraph-ai lab 01 r&d prototype learning curve local-first multi-agent data analyst fastapi streamlit ollama qwen2.5-coder:7b chromadb pandas docker sandbox clean(df) 60s timeout dual collections lessons learned guardrails column drops <70% row retention deterministic fallback 5,000-row cap single-tenant json job store duckdb postgres multi-user scale failed mistake",
    answer:
      "AInsights (SanitizeGraph-AI) was an R&D prototype (FastAPI, Streamlit, Ollama `qwen2.5-coder:7b`, dual ChromaDB collections, Pandas, Docker) executing LLM-generated `clean(df)` code inside a 60s restricted sandbox. It served as a major learning curve: I built strict validation guardrails rejecting column drops or <70% row retention with deterministic fallback, and learned firsthand why local row-level vector indexing (5,000-row cap) and single-tenant JSON job stores require dedicated analytical databases like DuckDB or Postgres for multi-user scale.",
  },
  {
    id: "cifake-cv",
    entity: "cifake",
    aspect: "general",
    title: "CIFAKE Synthetic Image Detector — Experimental CV",
    tags: ["cifake", "lab", "cv", "dft", "cnn"],
    keywords:
      "cifake synthetic image detector lab 02 experimental cv computer vision notebook binary classifier real ai-generated images spatial pixel features discrete fourier transform dft frequency spectra custom cnn python tensorflow pytorch opencv",
    answer:
      "In the CIFAKE Synthetic Image Detector (LAB // 02), I built an experimental CV notebook that classifies real vs. AI-generated images on CIFAKE by combining spatial pixel features with Discrete Fourier Transform (DFT) frequency spectra inside a custom CNN (Python, TensorFlow / PyTorch, OpenCV / DFT).",
  },
];

// ============================================================================
// SYNONYMS, ENTITY DETECTION & GUARDRAILS
// ============================================================================

const SYNONYM_MAP: Record<string, string[]> = {
  // Databases & infra
  db: ["database", "sqlite", "mysql", "faiss", "chromadb", "skills"],
  database: ["database", "sqlite", "mysql", "faiss", "chromadb", "skills"],
  sql: ["database", "sql", "sqlite", "mysql", "skills"],
  sqlite: ["database", "sqlite", "job-scout"],
  mysql: ["database", "mysql", "skills"],
  chroma: ["database", "chromadb", "ainsights", "skills"],
  chromadb: ["database", "chromadb", "ainsights", "skills"],
  vector: ["database", "faiss", "chromadb", "rag", "skills"],

  // Career & hiring
  hire: ["career", "internship", "entry-level", "availability"],
  hiring: ["career", "internship", "entry-level", "availability"],
  intern: ["career", "internship", "availability"],
  internship: ["career", "internship", "entry-level", "availability"],
  role: ["career", "internship", "entry-level", "availability"],
  opportunity: ["career", "internship", "entry-level", "availability"],
  available: ["career", "availability", "internship"],
  availability: ["career", "availability", "internship"],
  looking: ["career", "availability", "internship"],
  open: ["career", "availability", "internship"],
  career: ["career", "availability", "internship", "entry-level"],

  // Limitations & tradeoffs
  weakness: ["limitation", "drawback", "tradeoff"],
  flaw: ["limitation", "drawback", "tradeoff"],
  drawback: ["limitation", "tradeoff"],
  tradeoff: ["limitation", "decision", "drawback"],
  "trade-off": ["limitation", "decision", "drawback"],
  limitation: ["limitation", "drawback", "tradeoff"],
  limit: ["limitation", "drawback"],
  caveat: ["limitation", "drawback"],
  downside: ["limitation", "drawback"],
  con: ["limitation", "drawback"],

  // Design decisions
  why: ["decision", "rationale", "design"],
  choice: ["decision", "rationale", "design"],
  design: ["decision", "architecture", "rationale"],
  decision: ["decision", "rationale", "design"],
  rationale: ["decision", "design"],
  reason: ["decision", "rationale"],

  // Architecture & stack
  architecture: ["architecture", "pipeline", "stage"],
  pipeline: ["architecture", "stage"],
  flow: ["architecture", "pipeline"],
  stack: ["stack", "tech", "skills"],
  tech: ["stack", "skills"],
  tool: ["stack", "skills"],
  framework: ["stack", "skills"],
  language: ["stack", "skills", "python"],

  // Project-specific aliases
  url: ["resourcescout", "grounding", "gate", "architecture"],
  fake: ["resourcescout", "grounding", "gate", "hallucinated"],
  hallucinate: ["resourcescout", "grounding", "gate"],
  hallucinated: ["resourcescout", "grounding", "gate"],
  hallucination: ["resourcescout", "grounding", "gate"],
  ground: ["resourcescout", "grounding", "gate"],
  grounding: ["resourcescout", "gate", "architecture"],
  citation: ["resourcescout", "grounding", "gate"],
  critic: ["resourcescout", "scoutcritique", "architecture"],
  pdf: ["resourcescout", "pymupdf"],
  pptx: ["resourcescout", "pymupdf"],

  "70-pt": ["job-scout", "70-point", "evaluate.py", "filter", "architecture"],
  "70-point": ["job-scout", "70-pt", "evaluate.py", "filter", "architecture"],
  filter: ["job-scout", "70-point", "evaluate.py", "regex"],
  telegram: ["job-scout", "bot", "architecture"],
  gemma: ["job-scout", "ollama", "gemma3:4b"],
  jobscout: ["job-scout"],

  stylist: ["stylist", "fashionclip", "faiss", "harmonizer"],
  fashion: ["stylist", "fashionclip", "faiss", "outfit"],
  outfit: ["stylist", "harmonizer", "ranking_service.py", "architecture"],
  garment: ["stylist", "opencv", "cropper_service.py"],
  clip: ["stylist", "fashionclip", "faiss"],
  harmonizer: ["stylist", "ranking_service.py", "architecture"],
  rank: ["stylist", "harmonizer", "steam", "bayesian"],

  steam: ["steam", "recommender", "tfidf", "bayesian", "novelty"],
  game: ["steam", "recommender", "tfidf", "bayesian"],
  tfidf: ["steam", "sparse", "recommender"],
  "tf-idf": ["steam", "sparse", "recommender"],
  bayesian: ["steam", "laplace", "novelty"],
  novelty: ["steam", "slider", "bayesian"],

  ainsight: ["ainsights", "sanitizegraph-ai", "sandbox", "lessons"],
  ainsights: ["ainsights", "sanitizegraph-ai", "sandbox", "lessons"],
  sanitizegraph: ["ainsights", "sandbox", "lessons"],
  sandbox: ["ainsights", "clean(df)", "lessons"],
  lesson: ["ainsights", "lessons", "curve"],
  learn: ["ainsights", "lessons", "curve"],
  fail: ["ainsights", "lessons", "curve"],
  duckdb: ["ainsights", "lessons", "scale"],

  cifake: ["cifake", "dft", "fourier", "cnn"],
  dft: ["cifake", "fourier", "cnn"],
  fourier: ["cifake", "dft", "cnn"],
  synthetic: ["cifake", "dft", "cnn"],
  deepfake: ["cifake", "dft", "cnn"],

  college: ["education", "manipal", "chaitanya"],
  university: ["education", "manipal"],
  degree: ["education", "manipal", "btech"],
  school: ["education", "chaitanya"],
  certification: ["education", "certifications", "deeplearning.ai"],
  certified: ["education", "certifications", "deeplearning.ai"],
  bengaluru: ["about", "bengaluru"],
  bangalore: ["about", "bengaluru"],
  location: ["about", "bengaluru"],
  email: ["contact", "email", "github", "linkedin"],
  github: ["contact", "github", "email"],
  linkedin: ["contact", "linkedin", "email"],
  resume: ["contact", "resume", "email"],
};

const ENTITY_PATTERNS: { entity: KnowledgeEntity; pattern: RegExp }[] = [
  { entity: "resourcescout", pattern: /\b(resource\s*scout|resourcescout|scoutplan|grounding\s*gate)\b/i },
  { entity: "job-scout", pattern: /\b(job[\s-]*scout|jobscout|70[\s-]*(pt|point)|telegram\s*(bot|c2))\b/i },
  { entity: "stylist-ai", pattern: /\b(stylist[\s-]*ai|stylist|fashion\s*recommender|fashionclip)\b/i },
  { entity: "steam-recommender", pattern: /\b(steam|steam\s*game|steam\s*recommender)\b/i },
  { entity: "ainsights", pattern: /\b(ainsights?|sanitizegraph)\b/i },
  { entity: "cifake", pattern: /\b(cifake|synthetic\s*image|frequency[\s-]*domain)\b/i },
];

const ASPECT_PATTERNS: { aspect: KnowledgeAspect; pattern: RegExp }[] = [
  { aspect: "limitations", pattern: /\b(limitation|limtation|weakness|flaw|drawback|trade[\s-]*off|caveat|downside|cons?\b)/i },
  { aspect: "decisions", pattern: /\b(decision|why\s+did|rationale|choice|design\s+it|instead\s+of)\b/i },
  { aspect: "stack", pattern: /\b(stack|tech|technolog|tool|librar|framework|language|built\s+with)\b/i },
  { aspect: "architecture", pattern: /\b(architecture|archtecture|pipeline|flow|stage|how\s+does|rank|filter|stop\s+fake)\b/i },
];

const UNVERIFIED_METRIC_PATTERN =
  /\b(daily active|monthly active|dau|mau|active users|user count|how many (users|people|customers|downloads|stars|visitors|clients)|revenue|profit|traffic|uptime|cgpa|gpa|marks|salary|phone number|age)\b/i;

const UNLISTED_TECH_TERMS: { label: string; pattern: RegExp }[] = [
  { label: "fine-tuning / LoRA", pattern: /\b(fine[\s-]*tun(e|ing)|lora|qlora|peft)\b/i },
  { label: "RLHF / DPO", pattern: /\b(rlhf|dpo|reinforcement learning from human)\b/i },
  { label: "Kubernetes", pattern: /\b(kubernetes|k8s|helm)\b/i },
  { label: "AWS / cloud infrastructure", pattern: /\b(aws|amazon web services|sagemaker|ec2|lambda)\b/i },
  { label: "GCP / Azure", pattern: /\b(gcp|google cloud platform|azure|vertex\s*ai)\b/i },
  { label: "Terraform", pattern: /\b(terraform|pulumi|ansible)\b/i },
  { label: "Kafka / Spark / Airflow", pattern: /\b(kafka|spark|airflow|dbt|snowflake)\b/i },
  { label: "Rust / Go / C++", pattern: /\b(rust|golang|c\+\+|cpp|graphql)\b/i },
  { label: "vLLM / Triton", pattern: /\b(vllm|triton|tensorrt)\b/i },
  { label: "MLflow / W&B", pattern: /\b(mlflow|wandb|weights\s*&\s*biases)\b/i },
  { label: "Pinecone / Weaviate / Milvus / Qdrant", pattern: /\b(pinecone|weaviate|milvus|qdrant)\b/i },
  { label: "Redis / MongoDB", pattern: /\b(redis|mongodb|cassandra)\b/i },
];

// ============================================================================
// BM25 INDEX & FUZZY VOCABULARY PRECOMPUTATION
// ============================================================================

function rawTokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\-_.+]/g, " ")
    .split(/\s+/)
    .map((t) => t.replace(/^[._+-]+|[._+-]+$/g, ""))
    .filter((t) => t.length > 1 && !STOP_WORDS.has(t));
}

interface IndexedDoc {
  chunk: KnowledgeChunk;
  tf: Map<string, number>;
  length: number;
}

const BM25_K1 = 1.5;
const BM25_B = 0.75;
const MIN_CONFIDENCE_SCORE = 2.2;

const INDEXED_DOCS: IndexedDoc[] = KNOWLEDGE_CHUNKS.map((chunk) => {
  const docText = `${chunk.title} ${chunk.title} ${chunk.tags.join(" ")} ${chunk.tags.join(" ")} ${chunk.keywords} ${chunk.answer}`;
  const tokens = rawTokenize(docText).map(stemToken);
  const tf = new Map<string, number>();
  for (const t of tokens) {
    tf.set(t, (tf.get(t) ?? 0) + 1);
  }
  return { chunk, tf, length: tokens.length };
});

const AVG_DOC_LENGTH =
  INDEXED_DOCS.reduce((sum, d) => sum + d.length, 0) / INDEXED_DOCS.length;

const DOC_FREQ = new Map<string, number>();
for (const doc of INDEXED_DOCS) {
  for (const term of doc.tf.keys()) {
    DOC_FREQ.set(term, (DOC_FREQ.get(term) ?? 0) + 1);
  }
}

// Build canonical fuzzy vocabulary from all stemmed index terms + synonym keys
const VOCABULARY: string[] = Array.from(
  new Set([
    ...Array.from(DOC_FREQ.keys()),
    ...Object.keys(SYNONYM_MAP).map(stemToken),
  ])
).filter((w) => w.length >= 4);

function resolveFuzzyToken(stemmed: string): string {
  if (DOC_FREQ.has(stemmed) || SYNONYM_MAP[stemmed]) return stemmed;
  if (stemmed.length < 5) return stemmed;

  const maxDist = stemmed.length >= 6 ? 2 : 1;
  let bestMatch = stemmed;
  let bestDist = maxDist + 1;

  for (const candidate of VOCABULARY) {
    if (Math.abs(candidate.length - stemmed.length) > maxDist) continue;
    // Require matching first character to prevent false fuzzy matches on off-topic words
    if (candidate[0] !== stemmed[0]) continue;
    const dist = levenshtein(stemmed, candidate);
    if (dist < bestDist) {
      bestDist = dist;
      bestMatch = candidate;
      if (dist === 1) break;
    }
  }

  return bestMatch;
}

function expandQueryTokens(
  rawQuery: string
): { token: string; weight: number }[] {
  const rawTokens = rawTokenize(rawQuery);
  const weighted = new Map<string, number>();

  for (const raw of rawTokens) {
    const stemmed = stemToken(raw);
    const resolved = resolveFuzzyToken(stemmed);
    weighted.set(resolved, Math.max(weighted.get(resolved) ?? 0, 1.0));

    // Check synonyms on both raw, stemmed, and fuzzy-resolved forms
    const synList =
      SYNONYM_MAP[raw] ?? SYNONYM_MAP[stemmed] ?? SYNONYM_MAP[resolved];
    if (synList) {
      for (const syn of synList) {
        const synStem = stemToken(syn);
        weighted.set(synStem, Math.max(weighted.get(synStem) ?? 0, 0.55));
      }
    }
  }

  return Array.from(weighted.entries()).map(([token, weight]) => ({
    token,
    weight,
  }));
}

function computeIdf(term: string): number {
  const df = DOC_FREQ.get(term) ?? 0;
  const N = INDEXED_DOCS.length;
  return Math.log(1 + (N - df + 0.5) / (df + 0.5));
}

function scoreBM25(
  queryTerms: { token: string; weight: number }[],
  doc: IndexedDoc
): number {
  let score = 0;
  for (const { token, weight } of queryTerms) {
    const freq = doc.tf.get(token) ?? 0;
    if (freq === 0) continue;
    const idf = computeIdf(token);
    const denom =
      freq + BM25_K1 * (1 - BM25_B + (BM25_B * doc.length) / AVG_DOC_LENGTH);
    score += weight * idf * ((freq * (BM25_K1 + 1)) / denom);
  }
  return score;
}

function detectEntities(text: string): KnowledgeEntity[] {
  const found: KnowledgeEntity[] = [];
  for (const { entity, pattern } of ENTITY_PATTERNS) {
    if (pattern.test(text) && !found.includes(entity)) {
      found.push(entity);
    }
  }
  return found;
}

function detectAspect(text: string): KnowledgeAspect | null {
  for (const { aspect, pattern } of ASPECT_PATTERNS) {
    if (pattern.test(text)) return aspect;
  }
  return null;
}

function detectEntityFromHistory(history?: ChatTurn[]): KnowledgeEntity | null {
  if (!history || history.length === 0) return null;
  for (let i = history.length - 1; i >= 0; i--) {
    const entities = detectEntities(history[i].content);
    if (entities.length > 0) return entities[0];
  }
  return null;
}

// ============================================================================
// MAIN GROUNDED RETRIEVAL ENTRYPOINT
// ============================================================================

export function retrieveGroundedResponse(
  rawMessage: string,
  history?: ChatTurn[]
): RetrievalResult {
  const trimmed = rawMessage.trim();

  // 1. Strict guardrail for undocumented metrics / unverified numbers / CGPA
  if (UNVERIFIED_METRIC_PATTERN.test(trimmed)) {
    return {
      reply:
        "I don't document user counts, traffic figures, CGPA, or unverified metrics in my portfolio data. Ask me about my code-verified architecture, retrieval pipelines, design trade-offs, or tech stack instead.",
      matchedChunks: [],
      activeEntity: null,
      topScore: 0,
      refused: true,
    };
  }

  // 2. Detect explicit entities & aspect in current message
  const explicitEntities = detectEntities(trimmed);
  const requestedAspect = detectAspect(trimmed);

  // 3. Honest unlisted-tech guardrail (when user asks about unlisted ML/cloud tech without naming a documented project)
  if (explicitEntities.length === 0) {
    for (const { label, pattern } of UNLISTED_TECH_TERMS) {
      if (pattern.test(trimmed)) {
        return {
          reply: `I haven't documented hands-on work with ${label} in my verified portfolio repositories yet. My documented systems focus on grounded RAG & agentic pipelines (Gemini API, LangChain, Pydantic), local LLM inference (Ollama), dense/sparse retrieval (FAISS, ChromaDB, TF-IDF, FashionCLIP), custom CNNs/DFT, and FastAPI/SQLite/Docker backends. Feel free to email me at ${PROFILE.links.email} if you'd like to discuss how my background maps to your stack.`,
          matchedChunks: [],
          activeEntity: null,
          topScore: 0,
          refused: false,
        };
      }
    }
  }

  // 4. Multi-turn follow-up resolution (e.g., "what are its limitations?", "what stack does it use?")
  const looksLikeFollowUp =
    explicitEntities.length === 0 &&
    (/\b(it|its|that|this|them|those|they|same)\b/i.test(trimmed) ||
      requestedAspect !== null);

  const historyEntity = looksLikeFollowUp
    ? detectEntityFromHistory(history)
    : null;
  const activeEntity: KnowledgeEntity | null =
    explicitEntities[0] ?? historyEntity ?? null;

  // 5. Expand & score all 28 granular chunks with BM25 + fuzzy matching
  const queryTerms = expandQueryTokens(trimmed);
  if (queryTerms.length === 0 && !historyEntity) {
    return {
      reply:
        "I'm Mini Rohit, running locally on a grounded BM25 engine over my verified portfolio. Ask me about ResourceScout, Job-Scout Engine, Stylist AI, Steam Recommender, AInsights R&D, my tech stack, or role availability.",
      matchedChunks: [],
      activeEntity: null,
      topScore: 0,
      refused: true,
    };
  }

  const scored = INDEXED_DOCS.map((doc) => {
    let score = scoreBM25(queryTerms, doc);

    // Boost explicit or follow-up active entity
    if (explicitEntities.includes(doc.chunk.entity)) {
      score += 3.0;
    } else if (historyEntity && doc.chunk.entity === historyEntity) {
      score += 3.2;
    }

    // Boost matching aspect (e.g., limitations, stack, decisions, architecture)
    if (requestedAspect && doc.chunk.aspect === requestedAspect) {
      score += 2.2;
    }

    return { chunk: doc.chunk, score };
  }).sort((a, b) => b.score - a.score);

  // 6. Multi-project comparison handling (2+ named projects in one query)
  if (explicitEntities.length >= 2) {
    const picked = explicitEntities.slice(0, 2).map((ent) => {
      const entityDocs = scored.filter((s) => s.chunk.entity === ent);
      // Prefer requested aspect if asked, else overview/architecture
      if (requestedAspect) {
        const exact = entityDocs.find(
          (s) => s.chunk.aspect === requestedAspect
        );
        if (exact) return exact;
      }
      const archOrOverview = entityDocs.find(
        (s) => s.chunk.aspect === "architecture" || s.chunk.aspect === "overview"
      );
      return archOrOverview ?? entityDocs[0];
    });

    const valid = picked.filter(Boolean);
    if (valid.length >= 2) {
      return {
        reply: valid.map((v) => v.chunk.answer).join("\n\n"),
        matchedChunks: valid.map((v) => ({
          id: v.chunk.id,
          entity: v.chunk.entity,
          score: Number(v.score.toFixed(2)),
        })),
        activeEntity: valid[0].chunk.entity,
        topScore: Number(valid[0].score.toFixed(2)),
        refused: false,
      };
    }
  }

  const top = scored[0];

  // 7. Confidence threshold check — refuse off-topic queries cleanly
  if (!top || top.score < MIN_CONFIDENCE_SCORE) {
    return {
      reply:
        "I'm Mini Rohit, strictly grounded in my verified portfolio data, so I can't help with off-topic requests. Try asking about ResourceScout's URL Grounding Gate, Job-Scout's 70-point filter, Stylist AI's harmonizer, Steam Recommender's TF-IDF + Bayesian ranking, or what I learned from AInsights.",
      matchedChunks: [],
      activeEntity: null,
      topScore: Number((top?.score ?? 0).toFixed(2)),
      refused: true,
    };
  }

  return {
    reply: top.chunk.answer,
    matchedChunks: [
      {
        id: top.chunk.id,
        entity: top.chunk.entity,
        score: Number(top.score.toFixed(2)),
      },
    ],
    activeEntity:
      top.chunk.entity !== "profile" && top.chunk.entity !== "general"
        ? top.chunk.entity
        : activeEntity,
    topScore: Number(top.score.toFixed(2)),
    refused: false,
  };
}

export interface ArchitectureNode {
  stage: string;
  label: string;
  detail: string;
}

export interface EngineeringDecision {
  title: string;
  rationale: string;
}

export interface ProjectCaseStudy {
  id: string;
  code: string;
  shortName: string;
  name: string;
  subtitle: string;
  status: string;
  category: string;
  isFlagship?: boolean;
  summary: string;
  problem: string;
  whatWasBuilt: string;
  flowBadges: string[];
  verifiedHighlights: string[];
  stack: string[];
  architecture: ArchitectureNode[];
  decisions: EngineeringDecision[];
  limitations: string[];
  githubUrl: string;
  liveDemoUrl?: string;
}

export interface LabArchiveProject {
  id: string;
  code: string;
  name: string;
  status: string;
  category: string;
  githubUrl: string;
  whatWasBuilt: string;
  lessonsLearned?: {
    title: string;
    detail: string;
  }[];
  stack: string[];
}

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: "resourcescout",
    code: "SYS // 01",
    shortName: "ResourceScout",
    name: "ResourceScout",
    subtitle: "4-Stage Self-Correcting Agentic Research Engine",
    status: "PRODUCTION-READY SYSTEM",
    category: "AGENTIC AI & GROUNDED RETRIEVAL",
    isFlagship: true,
    summary:
      "Turns a learning topic or uploaded course material (PDF, PPTX, TXT, MD, PNG, JPEG) into a structured study kit by routing queries, collecting educational resources across multiple sources, validating links, and assembling an ordered roadmap.",
    problem:
      "Turns a learning topic or uploaded course material (PDF, PPTX, TXT, MD, PNG, JPEG) into a structured study kit by routing queries, collecting educational resources across multiple sources, validating links, and assembling an ordered roadmap.",
    whatWasBuilt:
      "A 4-stage self-correcting pipeline (core/files.py → core/llm.py & schemas.py → core/scouts.py → ScoutCritique → service.py) using Gemini 2.5 Flash with Pydantic ScoutPlan schemas, parallel multi-source scouts, a bounded Pass 2 critic retry, and a deterministic URL Grounding Gate.",
    flowBadges: [
      "01 INGEST & ROUTE",
      "02 PARALLEL SCOUTS",
      "03 CRITIC RETRY",
      "04 URL GROUNDING GATE",
    ],
    verifiedHighlights: [
      "Pydantic-enforced response_schema enums (ScoutPlan, ScoutCritique, ResourceDossier)",
      "Parallel scouting across YouTube transcripts, GitHub REST API, DuckDuckGo/HN/Wikipedia (trafilatura), and Open Library",
      "Deterministic _enforce_url_grounding_gate() strips any URL not verbatim present in the live scout bundle",
    ],
    stack: ["Python", "Gemini API", "Pydantic", "Streamlit", "trafilatura", "httpx"],
    architecture: [
      {
        stage: "01",
        label: "01 INGEST & ROUTE",
        detail:
          "core/files.py parses PDFs (PyMuPDF), PPTX slides/notes (python-pptx), text/Markdown, and images; gemini-2.5-flash with Pydantic ScoutPlan classifies intent and generates channel queries.",
      },
      {
        stage: "02",
        label: "02 PARALLEL SCOUTS",
        detail:
          "Concurrently fetches YouTube transcripts, GitHub REST API repositories, DuckDuckGo/Hacker News/Wikipedia articles verified via trafilatura, and Open Library books.",
      },
      {
        stage: "03",
        label: "03 CRITIC RETRY",
        detail:
          "ScoutCritique inspects Pass 1 coverage and triggers at most one bounded Pass 2 targeted rescout for weak or sparse channels.",
      },
      {
        stage: "04",
        label: "04 URL GROUNDING GATE",
        detail:
          "_enforce_url_grounding_gate() strips any synthesized URL not verbatim present in the live scout bundle before rendering the ordered study roadmap.",
      },
    ],
    decisions: [
      {
        title: "Pydantic-Enforced response_schema Enums",
        rationale:
          "Uses strict response_schema enums instead of brittle free-form text parsing, guaranteeing typed pipeline outputs.",
      },
      {
        title: "Deterministic URL Grounding Gate",
        rationale:
          "Eliminates hallucinated links by verifying every generated URL against live scout payloads, at the trade-off of occasionally dropping uncaptured valid URLs.",
      },
    ],
    limitations: [
      "Relies on unofficial/free endpoints (DuckDuckGo, YouTube transcripts) and an in-process dictionary cache.",
      "Rejects scanned PDFs (no OCR) and truncates large documents (18k chars translation / 8k chars synthesis).",
    ],
    githubUrl: "https://github.com/itsjustRohitch/ResourceScout",
    liveDemoUrl: "https://resourcescout-afq7rkq6bfubbwevrp2yzz.streamlit.app/",
  },
  {
    id: "job-scout",
    code: "SYS // 02",
    shortName: "Job-Scout",
    name: "Job-Scout Engine",
    subtitle: "Automated Ingestion, Heuristic-LLM Triage & Telegram Control Plane",
    status: "PRODUCTION-READY SYSTEM",
    category: "AUTONOMOUS MULTI-SOURCE PIPELINE",
    summary:
      "Automates discovery, deduplication, local AI-assisted evaluation, and triage of early-career software/AI job postings across six heterogeneous sources with a FastAPI dashboard and Telegram inline control interface.",
    problem:
      "Automates discovery, deduplication, local AI-assisted evaluation, and triage of early-career software/AI job postings across six heterogeneous sources with a FastAPI dashboard and Telegram inline control interface.",
    whatWasBuilt:
      "A 6-source ingestion pipeline (RemoteOK, Hacker News, We Work Remotely RSS, Remotive, Jobicy, LinkedIn guest endpoints) with SQLite jobs.db primary-key deduplication, a deterministic 70-point regex pre-filter, local Ollama gemma3:4b fit dossiers, a FastAPI dashboard, and Telegram inline state updates.",
    flowBadges: [
      "01 6-SOURCE INGEST",
      "02 SQLITE DEDUP",
      "03 70-PT FILTER",
      "04 OLLAMA & TELEGRAM C2",
    ],
    verifiedHighlights: [
      "Collects from 6 heterogeneous sources: RemoteOK, Hacker News, We Work Remotely RSS, Remotive, Jobicy, and LinkedIn guest endpoints",
      "Deterministic 70-point regex role/skill filter runs before local Ollama gemma3:4b inference",
      "Single shared SQLite volume (jobs.db) across FastAPI dashboard and Telegram inline C2 containers",
    ],
    stack: [
      "Python",
      "FastAPI",
      "SQLite",
      "Ollama",
      "Pydantic",
      "Telegram Bot API",
      "Docker",
    ],
    architecture: [
      {
        stage: "01",
        label: "01 6-SOURCE INGEST",
        detail:
          "Collects postings from RemoteOK, Hacker News, We Work Remotely RSS, Remotive, Jobicy, and LinkedIn guest endpoints into typed Pydantic models.",
      },
      {
        stage: "02",
        label: "02 SQLITE DEDUP",
        detail:
          "Persists normalized records into jobs.db using SQLite primary-key constraints to silently drop exact duplicates.",
      },
      {
        stage: "03",
        label: "03 70-PT FILTER",
        detail:
          "evaluate.py applies deterministic regex role/skill weights before LLM inference so low-signal roles are filtered transparently.",
      },
      {
        stage: "04",
        label: "04 OLLAMA & TELEGRAM C2",
        detail:
          "Local gemma3:4b generates fit dossiers dispatched to the FastAPI dashboard and Telegram bot with inline state updates.",
      },
    ],
    decisions: [
      {
        title: "Deterministic 70-Point Regex Pre-Filter Before Local LLM",
        rationale:
          "Runs fast regex scoring before invoking local gemma3:4b inference, making initial triage transparent and saving local compute.",
      },
      {
        title: "Single Shared SQLite Volume (jobs.db)",
        rationale:
          "Shares job records and triage states across FastAPI and Telegram containers without heavy database server overhead.",
      },
    ],
    limitations: [
      "Relies on unauthenticated third-party/guest endpoints (such as LinkedIn guest HTML) that can break on markup changes.",
      "Regex scoring is rule-based rather than semantic embeddings, and single-host SQLite + localhost Ollama targets single-user deployment.",
    ],
    githubUrl: "https://github.com/itsjustRohitch/Job-Scout",
  },
  {
    id: "stylist-ai",
    code: "SYS // 03",
    shortName: "Stylist AI",
    name: "Stylist AI",
    subtitle: "Visual Embedding Retrieval & Multi-Factor Outfit Harmonization",
    status: "PRODUCTION-READY SYSTEM",
    category: "MULTIMODAL FASHION RECOMMENDER",
    summary:
      "Lets users upload a garment image and identifies, ranks, and combines it with complementary topwear, bottomwear, footwear, and accessory items from a catalog into complete, gender-filtered outfits.",
    problem:
      "Lets users upload a garment image and identifies, ranks, and combines it with complementary topwear, bottomwear, footwear, and accessory items from a catalog into complete, gender-filtered outfits.",
    whatWasBuilt:
      "A decoupled multimodal pipeline: OpenCV HSV skin masking & contour isolation → FashionCLIP 512-d L2-normalized embeddings → category-specific FAISS IndexFlatIP retrieval with gender/slot anchoring → multi-factor mathematical harmonizer (35% visual, 30% color, 20% pattern, 15% formality) + deterministic stylist rationales.",
    flowBadges: [
      "01 GARMENT CROP",
      "02 FASHIONCLIP EMBED",
      "03 FAISS RETRIEVAL",
      "04 HARMONIZER",
    ],
    verifiedHighlights: [
      "patrickjohncyh/fashion-clip 512-d L2-normalized vectors over OpenCV HSV-cropped garment fabric",
      "Exact category-specific FAISS IndexFlatIP inner-product search with gender & anchor-slot filtering",
      "35% visual + 30% color + 20% pattern + 15% formality harmonizer with zero-API deterministic stylist rationales",
    ],
    stack: [
      "FastAPI",
      "PyTorch",
      "Hugging Face Transformers",
      "FAISS",
      "OpenCV",
      "Next.js",
      "Docker",
    ],
    architecture: [
      {
        stage: "01",
        label: "01 GARMENT CROP",
        detail:
          "cropper_service.py isolates garment fabric using OpenCV HSV skin masking and contour detection.",
      },
      {
        stage: "02",
        label: "02 FASHIONCLIP EMBED",
        detail:
          "Encodes the cropped garment into a 512-d L2-normalized vector using patrickjohncyh/fashion-clip.",
      },
      {
        stage: "03",
        label: "03 FAISS RETRIEVAL",
        detail:
          "Runs category-specific FAISS IndexFlatIP search with gender filtering and uploaded garment slot anchoring.",
      },
      {
        stage: "04",
        label: "04 HARMONIZER",
        detail:
          "ranking_service.py scores outfits via 35% visual + 30% color + 20% pattern + 15% formality weights paired with deterministic stylist rationales.",
      },
    ],
    decisions: [
      {
        title: "Exact FAISS IndexFlatIP Over Approximate Indexes",
        rationale:
          "Uses normalized inner-product search for exact nearest-neighbor retrieval on the curated catalog without approximation complexity.",
      },
      {
        title: "Deterministic Template Stylist Rationales",
        rationale:
          "Replaces external LLM calls with attribute-grounded template rationales, eliminating API keys and inference latency.",
      },
    ],
    limitations: [
      "Operates on an offline-indexed local catalog subset (sampled up to 120 items per category) without live ingestion.",
      "Heuristic HSV skin-mask cropping and fixed color rules can vary across skin tones and backgrounds.",
    ],
    githubUrl: "https://github.com/itsjustRohitch/Fashion-Recommender-System",
  },
  {
    id: "steam-recommender",
    code: "SYS // 04",
    shortName: "Steam Recommender",
    name: "Steam Game Recommendation Engine",
    subtitle: "Content-Based Sparse Retrieval & Bayesian Credibility Re-Ranking",
    status: "PRODUCTION-READY SYSTEM",
    category: "SPARSE RETRIEVAL & RE-RANKING",
    summary:
      "Helps users discover Steam games matching their selected titles by combining high-dimensional TF-IDF content similarity, Bayesian review smoothing, and an interactive popularity/novelty re-ranking slider.",
    problem:
      "Helps users discover Steam games matching their selected titles by combining high-dimensional TF-IDF content similarity, Bayesian review smoothing, and an interactive popularity/novelty re-ranking slider.",
    whatWasBuilt:
      "A content-based discovery engine weighting Steam tags (3x) and genres (2x) into a 40,000-feature bi-gram L2-normalized SciPy TF-IDF matrix, re-ranked via cosine similarity + (positive + 25) / (total + 30) Bayesian smoothing + novelty slider, with shared-tag cards, JSON export, and offline Precision@K / Recall@K evaluation.",
    flowBadges: [
      "01 CONTENT SOUP",
      "02 SPARSE TF-IDF",
      "03 BAYESIAN RE-RANK",
      "04 EXPLAINABLE UI",
    ],
    verifiedHighlights: [
      "40,000-feature bi-gram L2-normalized SciPy TF-IDF matrix with 3x tag and 2x genre weighting",
      "Beta/Laplace review smoothing (positive + 25) / (total + 30) paired with a tunable novelty penalty slider",
      "Shared-tag explainability cards, JSON session export, and offline Precision@K / Recall@K evaluation",
    ],
    stack: ["Python", "Scikit-Learn", "Pandas", "NumPy", "SciPy", "Streamlit"],
    architecture: [
      {
        stage: "01",
        label: "01 CONTENT SOUP",
        detail:
          "preprocess.py deduplicates the Steam catalog and weights tags 3x and genres 2x into a structured text representation.",
      },
      {
        stage: "02",
        label: "02 SPARSE TF-IDF",
        detail:
          "Builds a 40,000-feature bi-gram L2-normalized SciPy sparse TF-IDF matrix for fast dot-product similarity.",
      },
      {
        stage: "03",
        label: "03 BAYESIAN RE-RANK",
        detail:
          "src/recommender.py combines multi-seed cosine similarity with (positive + 25) / (total + 30) review smoothing and a tunable novelty slider.",
      },
      {
        stage: "04",
        label: "04 EXPLAINABLE UI",
        detail:
          "Renders shared-tag rationale cards, JSON session export, and offline Precision@K and Recall@K evaluation utilities.",
      },
    ],
    decisions: [
      {
        title: "Weighted Metadata TF-IDF (3x Tags, 2x Genres)",
        rationale:
          "Chosen over cold-start collaborative filtering to deliver instant, interpretable tag-overlap explanations without dense user histories.",
      },
      {
        title: "Beta/Laplace Smoothing + Novelty Penalty Slider",
        rationale:
          "Balances community consensus against long-tail discovery so users can surface hidden gems without falling into low-volume noise.",
      },
    ],
    limitations: [
      "Live Streamlit inference is currently content-only (preprocessed playtime interactions are not yet wired into live scoring).",
      "Rebuilds the TF-IDF matrix in memory on startup without a persistent vector service.",
    ],
    githubUrl:
      "https://github.com/itsjustRohitch/Steam-Game-Recommender-Engine-Project",
  },
  {
    id: "mini-rohit-slm",
    code: "SYS // 05",
    shortName: "Mini Rohit Nano-SLM",
    name: "Mini Rohit Nano-SLM (SmolLM2-135M Fine-Tune)",
    subtitle: "LoRA SFT 135M Small Language Model · Q4_K_M GGUF · In-Browser WASM",
    status: "PRODUCTION-READY SYSTEM",
    category: "FINE-TUNED SLM & EDGE INFERENCE",
    summary:
      "Fine-tuned HuggingFaceTB/SmolLM2-135M-Instruct via LoRA SFT (r=16, alpha=32, assistant_only_loss=True) on a leak-free Unified-[CONTEXT] ChatML dataset, quantized to 98.87 MiB Q4_K_M GGUF, and served live in-browser via @wllama/wllama.",
    problem:
      "Hosting a dedicated LLM backend for a portfolio assistant incurs recurring API costs and latency, while vanilla ultra-small 135M models hallucinate facts or fail refusal guardrails on unseen questions.",
    whatWasBuilt:
      "A domain-grounded 135M Small Language Model trained with LoRA SFT on a leak-free Unified-[CONTEXT] ChatML dataset, merged and quantized via llama.cpp from 256.63 MiB FP16 to 98.87 MiB Q4_K_M GGUF (Apache 2.0), hosted on Hugging Face, and wired directly into this portfolio's Mini Rohit drawer via WebAssembly (@wllama/wllama).",
    flowBadges: [
      "01 UNIFIED-[CONTEXT] SFT",
      "02 LORA r=16 / a=32",
      "03 Q4_K_M 98.87 MiB",
      "04 IN-BROWSER WLLAMA",
    ],
    verifiedHighlights: [
      "Beats base SmolLM2-135M 5/6 (83.3%) vs. 1/6 (16.7%) on unseen generalization benchmarks",
      "Quantized via llama.cpp from 256.63 MiB FP16 down to 98.87 MiB (Q4_K_M GGUF, Apache 2.0)",
      "Enforces strict NONE_FOUND refusal guardrails with zero CGPA or unverified metric hallucinations",
    ],
    stack: [
      "Python",
      "PyTorch",
      "Hugging Face Transformers",
      "PEFT / LoRA",
      "llama.cpp",
      "GGUF Quantization",
      "wllama (WASM)",
    ],
    architecture: [
      {
        stage: "01",
        label: "01 UNIFIED-[CONTEXT] DATASET",
        detail:
          "Constructed a leak-free Unified-[CONTEXT] ChatML dataset pairing grounded BM25 context snippets with concise factual answers and explicit NONE_FOUND refusal training examples.",
      },
      {
        stage: "02",
        label: "02 LORA SFT FINE-TUNING",
        detail:
          "Fine-tuned HuggingFaceTB/SmolLM2-135M-Instruct with PEFT LoRA (r=16, alpha=32, assistant_only_loss=True) so gradients optimize strictly on assistant responses.",
      },
      {
        stage: "03",
        label: "03 GGUF QUANTIZATION",
        detail:
          "Merged LoRA adapters and quantized via llama.cpp from 256.63 MiB FP16 down to a 98.87 MiB Q4_K_M GGUF artifact hosted on Hugging Face (Apache 2.0).",
      },
      {
        stage: "04",
        label: "04 IN-BROWSER WASM INFERENCE",
        detail:
          "Loads on demand into browser IndexedDB via @wllama/wllama, receives top BM25 [CONTEXT] (or NONE_FOUND), and runs deterministic ChatML generation (temp=0.1) client-side with zero server GPU cost.",
      },
    ],
    decisions: [
      {
        title: "Unified-[CONTEXT] Grounding + assistant_only_loss=True",
        rationale:
          "Separating retrieved context from parametric memory lets a 135M model generalize to unseen phrasing (5/6 vs. 1/6 base) and cleanly refuse when [CONTEXT] is NONE_FOUND.",
      },
      {
        title: "Q4_K_M GGUF (98.87 MiB) for Client-Side WASM",
        rationale:
          "Compressing 256.63 MiB FP16 to 98.87 MiB Q4_K_M makes browser IndexedDB caching practical while keeping zero-cost serverless deployment on Vercel.",
      },
    ],
    limitations: [
      "First-time activation downloads ~99 MiB over the network into browser IndexedDB (mitigated by keeping instant <5ms BM25 active by default).",
      "135M parameter capacity is intentionally scoped to concise grounded Q&A over retrieved [CONTEXT] rather than open-ended multi-step reasoning.",
    ],
    githubUrl: "https://github.com/itsjustRohitch/mini-rohit-slm",
    liveDemoUrl:
      "https://huggingface.co/itsjustrohitch/mini-rohit-smollm2-135m-gguf",
  },
];

export const LAB_ARCHIVE_PROJECTS: LabArchiveProject[] = [
  {
    id: "ainsights",
    code: "LAB // 01",
    name: "AInsights (SanitizeGraph-AI)",
    status: "R&D PROTOTYPE // LEARNING CURVE",
    category: "Local-First Multi-Agent Data Analyst",
    githubUrl: "https://github.com/itsjustRohitch/AInsights",
    whatWasBuilt:
      "Local-first multi-agent data analyst featuring sandboxed clean(df) execution (60s timeout) and dual ChromaDB collections.",
    lessonsLearned: [
      {
        title: "Validation Guardrails Against LLM Data Loss",
        detail:
          "Built strict validation guardrails rejecting column drops or <70% row retention with deterministic fallback.",
      },
      {
        title: "Analytical Storage & Scale Limits",
        detail:
          "Discovered local vector indexing (5,000-row cap) and single-tenant JSON job stores require dedicated analytical databases (e.g., DuckDB/Postgres) for multi-user scale.",
      },
    ],
    stack: [
      "FastAPI",
      "Streamlit",
      "Ollama qwen2.5-coder:7b",
      "ChromaDB",
      "Pandas",
      "Docker",
    ],
  },
  {
    id: "cifake-detector",
    code: "LAB // 02",
    name: "CIFAKE Synthetic Image Detector",
    status: "EXPERIMENTAL CV NOTEBOOK",
    category: "Spatial + Frequency-Domain Classifier",
    githubUrl:
      "https://github.com/itsjustRohitch/Frequency-Domain-AI-Image-Detector",
    whatWasBuilt:
      "Binary classifier distinguishing real vs. AI-generated images on CIFAKE by combining spatial pixel features with Discrete Fourier Transform (DFT) frequency spectra in a custom CNN.",
    stack: ["Python", "TensorFlow / PyTorch", "OpenCV / DFT"],
  },
];

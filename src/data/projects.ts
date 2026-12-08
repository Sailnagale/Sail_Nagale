export type FinRAGReviewer = {
  name: string;
  focus: string;
  accent: "cyan" | "purple" | "emerald" | "amber" | "rose";
  badge: string;
};

export type FinRAGUserStep = {
  step: string;
  title: string;
  description: string;
};

export type FinRAGLayer = {
  id: string;
  title: string;
  files: string;
  summary: string;
  highlights: { label: string; detail: string }[];
};

export type Project = {
  id: string;
  category: string;
  title: string;
  team?: string;
  image: string;
  logo?: string;
  description: string;
  techStack?: string[];
  gitHubLink?: string;
  liveLink?: string;
  features?: string[];
  finragDetails?: {
    nonTechnical: {
      intro: string;
      problemTitle: string;
      problemDescription: string;
      userSteps: FinRAGUserStep[];
      reviewers: FinRAGReviewer[];
      preloadedReports: string[];
      chartViews: string[];
    };
    technical: {
      intro: string;
      asciiDiagram: string;
      layers: FinRAGLayer[];
    };
  };
};

export const projects: Project[] = [
  {
    id: "finrag-intelligence",
    category: "AI & Full-Stack Systems",
    title: "FinRAG — Financial Report Intelligence",
    image: "/images/finrag.jpg",
    description:
      "FinRAG is a full-stack React 19 + FastAPI Retrieval-Augmented Generation (RAG) web application that reads long, complex company financial reports (Annual Reports, 10-K, or 10-Q PDFs) and turns them into clear, source-grounded insights, health scores, interactive charts, and Q&A within seconds.",
    techStack: [
      "React 19",
      "FastAPI",
      "Python 3.12",
      "Vite",
      "Recharts",
      "Gemini / Groq",
      "PyMuPDF",
      "BM25 + Cosine RAG",
      "pdfjs-dist",
      "IndexedDB",
      "Pydantic",
      "Vercel",
    ],
    gitHubLink: "https://github.com/Sailnagale/Multi-agent-RAG-Pipeline",
    liveLink: "https://finrag-intelligence.vercel.app",
    features: [
      "BYOK privacy-first Gemini & Groq API key handling",
      "5 concurrent specialized AI financial reviewers via SSE",
      "Browser-side pdfjs-dist extraction bypassing 4.5 MB cap",
      "Cosine similarity + pure-Python BM25 lexical reranking",
      "Health score (/100), Recharts views & source-grounded Q&A",
      "JSON report export/re-upload & IndexedDB chunk resilience",
    ],
    finragDetails: {
      nonTechnical: {
        intro:
          "FinRAG is a web application that reads long, complex company financial reports (like Annual Reports, 10-K, or 10-Q PDFs) and turns them into clear, easy-to-understand insights within seconds.",
        problemTitle: "What problem does it solve?",
        problemDescription:
          "Company annual reports are often 50 to 300+ pages of dense tables and legal text. Reading them manually to decide if a company is healthy, growing, or risky takes hours. FinRAG automates that review while keeping every finding tied back to the original document.",
        preloadedReports: [
          "Apple Inc. Q1 FY2026",
          "Reliance Industries FY 2025-26",
        ],
        chartViews: ["Bar", "Line", "Area", "Pie"],
        reviewers: [
          {
            name: "Growth & Strengths",
            focus: "Revenue drivers, new products, and business momentum.",
            accent: "emerald",
            badge: "Agent 01",
          },
          {
            name: "Risks & Challenges",
            focus: "Cost pressures, weak segments, and warning signs.",
            accent: "amber",
            badge: "Agent 02",
          },
          {
            name: "Objective Summary",
            focus: "A balanced, neutral view of overall performance.",
            accent: "cyan",
            badge: "Agent 03",
          },
          {
            name: "Financial Metrics",
            focus:
              "Key figures such as sales, profit margins, cash flow, and debt.",
            accent: "purple",
            badge: "Agent 04",
          },
          {
            name: "Risk Assessment",
            focus: "Financial, operational, market, and regulatory risks.",
            accent: "rose",
            badge: "Agent 05",
          },
        ],
        userSteps: [
          {
            step: "01",
            title: "Enter Your Own API Key (BYOK)",
            description:
              "Right on the website, you paste your own Google Gemini or Groq API key. Your key stays in your browser and is used only for your requests.",
          },
          {
            step: "02",
            title: "Upload or Open a Report",
            description:
              "Upload a PDF, HTML file, or previously saved JSON report—or open one of the pre-loaded reports (such as Apple Inc. Q1 FY2026 or Reliance Industries FY 2025-26).",
          },
          {
            step: "03",
            title: "5-Angle AI Review",
            description:
              "Five specialized AI reviewers examine the report at the same time across Growth & Strengths, Risks & Challenges, Objective Summary, Financial Metrics, and Risk Assessment.",
          },
          {
            step: "04",
            title: "Clear Score, Charts & Q&A",
            description:
              "You receive an overall health score (out of 100), an investment summary, interactive charts (bar, line, area, and pie views), and a chat box to ask follow-up questions about the report. You can also export any completed report as JSON and re-upload it later.",
          },
        ],
      },
      technical: {
        intro:
          "FinRAG is built as a full-stack React + FastAPI Retrieval-Augmented Generation (RAG) platform deployed on Vercel.",
        asciiDiagram: `+-------------------------------------------------------------------+
|                   Frontend (React 19 + Vite)                      |
|  - Light/Dark UI, Recharts Visualizations, BYOK Key Storage       |
|  - Browser PDF Parser (pdfjs-dist) for files > 3.5 MB             |
|  - IndexedDB + localStorage cache for reports & document chunks   |
+---------------------------------+---------------------------------+
                                  | HTTPS + X-Gemini-Api-Key /
                                  | X-Groq-Api-Key + SSE Stream
                                  v
+-------------------------------------------------------------------+
|                Backend API (FastAPI - server.py)                  |
|  - Request-scoped API key ContextVars + ThreadPoolExecutor        |
|  - /api/upload, /api/ingest-pages, /api/analyze/stream, /api/chat |
+----------------+---------------------------------+----------------+
                 |                                 |
                 v                                 v
+---------------------------------+ +-------------------------------+
| Ingestion & Retrieval Engine    | | Multi-Agent Orchestrator      |
| - PyMuPDF / Selectolax parsing  | | - 5 parallel agents (agents.py)|
| - 500-word overlapping chunks   | | - Pydantic schema validation  |
| - vector_store.py (/tmp +       | | - Overall synthesis &         |
|   bundled seed_data/*.json.gz)  | |   deterministic chart builder |
| - Cosine similarity + BM25      | | - Gemini / Groq / local Ollama|
+---------------------------------+ +-------------------------------+`,
        layers: [
          {
            id: "frontend",
            title: "Frontend",
            files: "frontend/",
            summary:
              "Built with React 19, Vite, Recharts, and Lucide React for responsive interactive dashboards and streaming telemetry.",
            highlights: [
              {
                label: "Client-Side PDF Extraction (pdfClientParser.js)",
                detail:
                  "PDFs under 3.5 MB upload directly to /api/upload, while larger PDFs are parsed page-by-page in the browser using pdfjs-dist and sent as extracted text to /api/ingest-pages, bypassing Vercel's 4.5 MB function payload cap.",
              },
              {
                label: "Client Resilience (apiConfig.js)",
                detail:
                  "Stores user API keys in localStorage and caches document chunks in IndexedDB (fallback_chunks) so analysis and chat continue working seamlessly across stateless serverless cold starts.",
              },
            ],
          },
          {
            id: "backend",
            title: "Backend API",
            files: "server.py, llm_model.py",
            summary:
              "FastAPI serves both the /api/* endpoints and the compiled frontend/dist static bundle (promoted to Vercel's CDN at build time).",
            highlights: [
              {
                label: "BYOK Isolation",
                detail:
                  "Middleware and SSE generators read X-Gemini-Api-Key and X-Groq-Api-Key headers into Python contextvars (request_gemini_key, request_groq_key) and copy context across worker threads.",
              },
              {
                label: "Endpoints",
                detail:
                  "Exposes /api/upload, /api/ingest-pages, /api/analyze/stream, and /api/chat backed by ThreadPoolExecutor concurrency.",
              },
            ],
          },
          {
            id: "rag",
            title: "RAG Pipeline",
            files: "ingestpdf.py, vector_store.py, ragretrieve.py",
            summary:
              "Lightweight hybrid vector + lexical retrieval designed for fast serverless cold starts with local ChromaDB support.",
            highlights: [
              {
                label: "Overlapping Chunking & Embeddings",
                detail:
                  "Documents are split into 500-word chunks with 50-word overlap (CHUNK_SIZE=500, CHUNK_OVERLAP=50) and indexed with Gemini embeddings (or deterministic hash-vectors when only a Groq key is supplied).",
              },
              {
                label: "Hybrid Retrieval & BM25 Reranking",
                detail:
                  "Retrieval performs cosine vector similarity followed by a pure-Python BM25 lexical reranker (_bm25_lexical_rerank), keeping the Vercel deployment lightweight with fast cold starts, while optionally supporting local ChromaDB (chroma_migration.py) and Ollama during local development.",
              },
            ],
          },
          {
            id: "agents",
            title: "Multi-Agent Execution",
            files: "agents.py, schemas/",
            summary:
              "Concurrent multi-angle financial analysis with strict schema validation and live SSE event streaming.",
            highlights: [
              {
                label: "Parallel Agent Swarm & SSE",
                detail:
                  "Five specialized agents run concurrently via ThreadPoolExecutor and stream live progress to the browser over Server-Sent Events (/api/analyze/stream).",
              },
              {
                label: "Synthesis & Deterministic Charts",
                detail:
                  "Followed by executive synthesis (run_overall_synthesis) and structured chart extraction (extract_financial_visualizations) validated by Pydantic schemas.",
              },
            ],
          },
          {
            id: "deployment",
            title: "Deployment",
            files: "vercel.json, pyproject.toml",
            summary:
              "Automated full-stack build and serverless deployment with bundled pre-seeded financial reports.",
            highlights: [
              {
                label: "Vercel Python 3.12 Runtime",
                detail:
                  "Configured for Vercel's Python 3.12 FastAPI runtime (maxDuration: 300) with automated frontend Vite builds.",
              },
              {
                label: "Pre-Seeded Intelligence",
                detail:
                  "Ships pre-seeded reports in seed_data/*.json.gz alongside /tmp runtime persistence in vector_store.py.",
              },
            ],
          },
        ],
      },
    },
  },
  {
    id: "live-quant-trading",
    category: "Internship (Herb Magic)",
    title: "Live Quant Trading Platform",
    image: "/images/quant2.png", 
    logo: "/images/herbmagic.png",
    description: "A comprehensive real-time quantitative trading platform featuring live market data visualization, an interactive trading dashboard, and strategy backtesting. It incorporates AI/ML-based trading strategies for optimized performance analytics and includes modern charting capabilities for statistical analysis.",
    techStack: ["React", "Python", "WebSockets", "Pandas", "Scikit-learn", "TradingView"],
    gitHubLink: "https://github.com/Sailnagale",
    liveLink: "",
    features: [
      "Real-time market data visualization",
      "Live trading dashboard with modern charts",
      "AI/ML strategy backtesting",
      "Performance analytics and statistics"
    ]
  },
  {
    id: "multi-agent-stock-analysis",
    category: "Internship (Herb Magic)",
    title: "Multi Agent Pipeline for Stock Market Analysis",
    image: "/images/quant.png",
    logo: "/images/herbmagic.png",
    description:
      "Engineered an autonomous multi-agent pipeline at Herb Magic for comprehensive financial equity research and stock market forecasting. The system coordinates specialized collaborating AI agents (Technical Analyst, Fundamental Evaluator, News Sentiment Agent, and Risk Officer) to perform real-time data ingestion, cross-validate market signals, and deliver institutional-grade algorithmic trading reports.",
    techStack: ["Python", "LangChain", "CrewAI", "FastAPI", "WebSockets", "Pandas", "yfinance"],
    gitHubLink: "https://github.com/Sailnagale",
    liveLink: "",
    features: [
      "Collaborative multi-agent reasoning architecture",
      "Real-time news sentiment & macro catalyst tracking",
      "Automated technical indicator & momentum scoring",
      "Risk-adjusted trade thesis and portfolio recommendation generation",
    ],
  },
  {
    id: "soyabean-seed-damage-detection",
    category: "Internship (Agharkar Research Institute)",
    title: "Soyabean Seed Damage Detection",
    image: "/images/soyabean.jpg",
    logo: "/images/ARI.png",
    description:
      "During my internship at Agharkar Research Institute, I engineered an advanced computer vision solution to automatically identify and quantify damage in soybean seeds. Leveraging deep learning (YOLOv8) and PyTorch, this system significantly improves efficiency and accuracy in agricultural quality control processes. It detects microscopic defects like purple blotch and mechanical cracks with high precision.",
    techStack: ["Python", "YOLOv8", "PyTorch", "OpenCV", "Flask"],
    gitHubLink: "https://github.com/Sailnagale/Agharkar-Projects.git",
    liveLink: "https://agharkar-projects.vercel.app/",
    features: [
      "Automated counting of defective seeds",
      "Classification of 3 different damage types",
      "97% Accuracy on test dataset",
      "Real-time processing via Webcam feed",
    ],
  },
  {
    id: "leaf-miner-damage-detection",
    category: "Internship (Agharkar Research Institute)",
    title: "Leaf Miner Damage Detection",
    image: "/images/leaf.png",
    logo: "/images/agharkar-logo.png",
    description:
      "Developed a diagnostic tool for early detection of leaf miner infestation at Agharkar Research Institute. The model analyzes leaf images to spot patterns of damage, calculating the total percentage of affected area to grade severity. This facilitates timely intervention and targeted crop protection strategies.",
    techStack: ["Python", "OpenCV", "Scikit-image", "Pandas"],
    gitHubLink: "https://github.com/yourusername/leaf-miner",
    liveLink: "https://agharkar-projects.vercel.app/",
    features: [
      "Percentage damage calculation",
      "Severity grading (Low, Medium, High)",
      "Batch processing of leaf images",
      "Report generation in CSV format",
    ],
  },
  {
    id: "legume-root-nodule-analysis",
    category: "Internship (Agharkar Research Institute)",
    title: "Automated Legume Root Nodule Analysis",
    image: "/images/node.jpg",
    logo: "/images/agharkar-logo.png",
    description:
      "Designed and implemented an automated image processing pipeline at Agharkar Research Institute to analyze excavated legume root systems. Utilizing reference-object calibration, it converts pixel data into real-world metrics. The system employs global thresholding and edge filtering to isolate nodules, automatically generating statistical reports and reducing manual data collection time.",
    techStack: ["Python", "OpenCV", "Pandas", "NumPy", "Imutils"],
    gitHubLink: "https://github.com/yourusername/nodule-counter",
    liveLink: "https://agharkar-projects.vercel.app/",
    features: [
      "Reference object calibration for scale",
      "Auto-count and Area measurement",
      "Noise reduction algorithms",
      "Automated Excel Report Export",
    ],
  },
 
  {
    id: "agriai-hackathon-web",
    category: "Hackathon",
    title: "AgriAI Hackathon Portal",
    image: "/images/web.png",
    description:
      "Engineered a full-stack platform to manage participant logistics for an AI agricultural hackathon. It handles registration, team formation logic, and secure project submissions with a clean, responsive UI and a scalable backend database.",
    techStack: ["React", "Node.js", "Express", "MongoDB"],
    gitHubLink: "https://github.com/Sailnagale/agriai-hackathon-website-2.git",
    liveLink: "https://agriai-hackathon-website-2-wub2.vercel.app/",
    features: [
      "Team formation logic",
      "File upload for project submissions",
      "Dynamic leaderboard",
      "Authentication with JWT",
    ],
  },
  
];

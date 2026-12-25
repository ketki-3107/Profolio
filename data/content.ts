import type { SkillIconName } from "@/lib/skillIcons";

/**
 * Single source of truth for all site content.
 * Everything below is PLACEHOLDER text: edit this file only.
 */

export type DoodleName =
  "moon" | "star" | "laptop" | "coffee" | "rocket" | "book" | "code" | "trophy" | "pen";

export interface Profile {
  name: string;
  role: string;
  location: string;
  bio: string;
  longBio: string;
  quote: string;
  tagline: string;
  links: { github: string; linkedin: string; x: string; email: string };
  resumeUrl: string;
  portraitSketch: string;
  /** Handwritten caption date under the sketch, e.g. "1st Jan, 2026". */
  portraitDate: string;
  /** About section on the home page, one entry per paragraph. */
  aboutParagraphs: string[];
  portraitPhoto: string;
}

export interface ExperienceProject {
  name: string;
  tech: string[];
  details: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  start: string;
  end: string; // "Present" for current roles
  location: string;
  /** One line used in the Journey and on cards. */
  summary: string;
  /** Bullets for a role without separate projects. */
  details: string[];
  /** Tech line for a role without separate projects. */
  tech: string[];
  /** Used instead of details/tech when one role covers several projects. */
  projects?: ExperienceProject[];
  /** Optional handwritten quote under the entry on the Journey page. */
  diaryNote?: string;
  doodle: DoodleName;
}

/** Skills page: one panel per group, in the order shown in the diary. */
export interface SkillItem {
  name: string;
  icon: SkillIconName;
}
export interface SkillGroup {
  title: string;
  items: SkillItem[];
}
export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    items: [
      { name: "Python", icon: "code" },
      { name: "SQL", icon: "cylinder" },
    ],
  },
  {
    title: "GenAI & Agentic Systems",
    items: [
      { name: "LangChain", icon: "link" },
      { name: "LangGraph", icon: "graph" },
      { name: "DeepAgents", icon: "orbit" },
      { name: "Multi-Agent Orchestration", icon: "users" },
      { name: "Agent Harness Engineering", icon: "gear" },
      { name: "Agent-to-Agent (A2A)", icon: "arrows" },
      { name: "Model Context Protocol (MCP)", icon: "wrench" },
      { name: "RAG (Naive, Hybrid, Agentic, Graph)", icon: "layers" },
      { name: "Agentic Memory", icon: "leaf" },
      { name: "Prompt & Context Engineering", icon: "pen" },
      { name: "Spec-Driven Development", icon: "clipboard" },
      { name: "Human-in-the-Loop Approval", icon: "target" },
    ],
  },
  {
    title: "LLMs, Evaluation & LLMOps",
    items: [
      { name: "Azure OpenAI", icon: "triangle" },
      { name: "Claude", icon: "cloud" },
      { name: "LLM Providers", icon: "orbit" },
      { name: "Inference Engines (vLLM, Ollama)", icon: "bolt" },
      { name: "Fine-tuning (LoRA, QLoRA, PEFT)", icon: "bars" },
      { name: "Agentic Evaluation", icon: "clipboard" },
      { name: "AI Guardrails", icon: "shield" },
      { name: "AI Security", icon: "lock" },
      { name: "Pydantic", icon: "cube" },
      { name: "Langfuse (Observability)", icon: "magnifier" },
      { name: "LLMOps CI/CD", icon: "infinity" },
    ],
  },
  {
    title: "ML & NLP",
    items: [
      { name: "Machine Learning", icon: "trend" },
      { name: "Deep Learning", icon: "dots" },
      { name: "Transformers (BERT)", icon: "graph" },
      { name: "NER", icon: "doc" },
      { name: "OCR", icon: "frame" },
      { name: "Feature Engineering", icon: "grid" },
      { name: "Predictive Modeling", icon: "trend" },
      { name: "Anomaly Detection", icon: "triangle" },
    ],
  },
  {
    title: "Backend & APIs",
    items: [
      { name: "FastAPI", icon: "bolt" },
      { name: "Flask", icon: "drop" },
      { name: "REST APIs", icon: "arrows" },
      { name: "Authorization (RBAC)", icon: "lock" },
    ],
  },
  {
    title: "Databases & Vector Stores",
    items: [
      { name: "MongoDB (Atlas Vector Search)", icon: "leaf" },
      { name: "Redis", icon: "layers" },
      { name: "Pinecone", icon: "dots" },
      { name: "LanceDB", icon: "cube" },
      { name: "Graph DB (Neo4j)", icon: "graph" },
    ],
  },
  {
    title: "Cloud & DevOps",
    items: [
      { name: "AWS", icon: "cloud" },
      { name: "Docker", icon: "cube" },
      { name: "Git", icon: "arrows" },
      { name: "GitLab CI/CD", icon: "infinity" },
      { name: "On-Prem / Air-gapped Deployment", icon: "laptop" },
    ],
  },
  {
    title: "Core Competencies",
    items: [
      { name: "Data Structures & Algorithms", icon: "grid" },
      { name: "AI System Design", icon: "gear" },
    ],
  },
];

export type MemoryType = "polaroid" | "ticket" | "note";

export interface Achievement {
  title: string;
  date: string;
  description: string;
  memoryNote: string;
  memoryImage: string;
  memoryType: MemoryType;
}

export interface Project {
  slug: string;
  title: string;
  /** Short line shown on the card. */
  summary: string;
  year: number;
  /** Category shown in the meta line, e.g. "engineering" or "research". */
  type: string;
  /** Cover image for the card and the top of the detail page. */
  cover: string;
  /** Detail page sections, each shown under its own label. */
  overview: string;
  problem: string;
  built: string;
  /** Optional results section. One line per paragraph. */
  impact?: string;
  /** Show the video in the cover slot at the top of the detail page, in place of the banner. */
  heroVideo?: boolean;
  /**
   * Video is shared on request: visitors fill a form, the owner approves by email,
   * and only then is the video shown. Needs the access env vars (see lib/access.ts).
   */
  gated?: boolean;
  tech: string[];
  liveUrl?: string;
  repoUrl?: string;
  /** Optional demo video: a YouTube link, or a file path such as /videos/demo.mp4. */
  video?: string;
}

export interface GalleryItem {
  src: string;
  caption: string;
  date: string;
  /** Optional link: the item opens this file or page when clicked. */
  href?: string;
}

export interface AudioTrack {
  src: string;
  title: string;
  artist: string;
}

export interface AudioConfig {
  /**
   * Songs played in order, looping back to the first. To add your own:
   * drop the .mp3 into /public/audio and add an entry here.
   * Only use music you have the rights to.
   */
  playlist: AudioTrack[];
  /** Optional lock "click" sample. Leave undefined to use a synthesised click. */
  clickSrc?: string;
}

export interface DiaryNotes {
  /** Back page sign-off. */
  thanks: string;
}


export const profile: Profile = {
  name: "Ketki Shinde",
  role: "AI/ML Engineer",
  location: "Pune, Maharashtra",
  bio: "I started with a love for robots and never stopped asking how machines learn. Now I build AI with a human heart.",
  quote:
    "I started with a love for robots and never stopped asking how machines learn. Now I build AI with a human heart.",
  longBio: "Helping people build something meaningful.",
  tagline: "Built in the quiet hours.",
  links: {
    github: "https://github.com/ketki-3107",
    linkedin: "https://www.linkedin.com/in/ketki-shinde-186118287/",
    x: "https://x.com/your-handle",
    email: "mailto:shindeketki3107@gmail.com",
  },
  resumeUrl: "/resume.pdf",
  portraitSketch: "/images/about/desk-sketch.png",
  portraitDate: "1st Jan, 2026",
  aboutParagraphs: [
    "I'm an AI/ML Developer who builds AI systems to make people's lives easier.",
    "Over the past 3+ years, I've taken production AI and LLM systems from first proof of concept to real-world use: multi-agent orchestration, RAG pipelines, and models reaching up to 90% accuracy across healthcare, industrial automation, and document intelligence. I work with Azure OpenAI, Claude, and industry-grade AI architectures, and I like owning a system end to end.",
    "It all started with a love for robots. Today the goal is the same, just bigger: build AI that genuinely helps people.",
    "Away from the screen, you'll find me dancing (I'm a trained Bharatnatyam dancer), riding horses, reading, or out on a trail. I love talking about politics and psychology, and I love quietly observing people and understanding what drives them.",
  ],
  portraitPhoto: "/images/about/portfolioimage.png",
};

export const experience: ExperienceItem[] = [
  {
    company: "Siemens (Business Partner via Intelizign Lifecycle Services Pvt. Ltd.)",
    role: "AI/ML Engineer",
    start: "Jan 2025",
    end: "Present",
    location: "Pune",
    summary:
      "I work in the Innovation & Research team at Siemens (through Intelizign), where I pick up whatever new AI technology is arriving in the market and test whether it solves a real business problem. In 2 years, I've built 10+ proofs of concept, taken 5+ to working MVPs, and helped 3 reach production. I also teach teams about agentic AI.",
    details: [],
    tech: [],
    projects: [
      {
        name: "VeriDoc – AI Document Compliance Platform",
        tech: [
          "Python",
          "FastAPI",
          "LangChain",
          "DeepAgents",
          "AWS",
          "Bedrock",
          "vLLM/Ollama",
          "Langfuse",
          "Pydantic",
          "React",
          "Docker",
          "CI/CD",
        ],
        details: [
          "Designed and shipped a production multi-agent LLM pipeline (rulebook refinement, applicability, multi-page context, verification) that checks engineering PDFs and DOCX files against rulebooks with ~90–95% accuracy. Extended it to multimodal drawing validation, turning a POC into an MVP by converting ISO requirements into structured DeepAgents skills.",
          "Cut processing time on open-source models (previously >1,000 s for a 10-page document) with per-page rule filtering, chunked parallel validation, 3 LLM calls merged into 1 (67% fewer calls), JSON-only structured outputs and async job processing.",
          "Built the agent harness and quality layer: sandboxed skills and tools, Pydantic-enforced outputs, self-consistency guardrails, confidence scoring, and a human-in-the-loop feedback loop with missed-rule memory that improves accuracy over time.",
          "Made the platform enterprise-ready: 5 interchangeable LLM providers (cloud and air-gapped), Langfuse tracing with per-page token and cost tracking, JWT/RBAC/SSO with tenant isolation, and Docker, Windows and air-gapped deployment.",
        ],
      },
      {
        name: "AI Test Automation Platform (Opcenter Test Tool)",
        tech: [
          "LangGraph",
          "GraphRAG",
          "LanceDB",
          "Flask",
          "FastAPI",
          "Azure OpenAI",
          "Langfuse",
          "C#/.NET Interop",
          "JSON-RPC 2.0",
        ],
        details: [
          "Built a production test-automation system for Siemens Opcenter Execution Foundation that uses LLMs to generate parameterized test suites from natural-language instructions, cutting manual test-authoring effort by 60–70%.",
          "Resolved 6 critical LLM semantic failures (entity filtering, false pattern matches, validation-rule misreads) with skill-based prompt engineering, multi-layer validation and corpus-driven agent initialization, improving accuracy from 82% to 98%+.",
          "Architected a decoupled Python/C# agent lifecycle over Windows Named Pipes and JSON-RPC 2.0 for independent deployment, designed to scale to 500 concurrent agents. A 5-phase prompt optimization cut token usage by 12–18% per call, with zero regressions across 500+ test scenarios.",
        ],
      },
    ],
    doodle: "rocket",
  },
  {
    company: "Paramount Health Services & Insurance TPA Pvt. Ltd.",
    role: "Executive Machine Learning Engineer",
    start: "Apr 2024",
    end: "Dec 2024",
    location: "Thane",
    summary:
      "Applied NLP and LLMs to healthcare documents at a health insurance TPA. I contributed to the hospital tariff digitization pipeline, fine-tuned a model for a medical chatbot, and built a pipeline that automatically sorts incoming medical documents, whether scanned, handwritten or digital, before they are processed.",
    details: [
      "Applied transformer-based NER (BERT) to custom healthcare datasets, achieving 96% accuracy while reducing project costs.",
      "Built a tariff digitalisation pipeline using GPT-3.5/4.0-mini and Pinecone (85% text-extraction accuracy), plus OCR and clustering-based column capture that improved data-extraction efficiency by 88%.",
    ],
    tech: ["Python", "BERT", "GPT-3.5/4.0", "Pinecone", "OCR", "Camelot", "PDFPlumber", "Regex"],
    doodle: "book",
  },
  {
    company: "Piezo AI",
    role: "Freelance ML Engineer",
    start: "Jul 2023",
    end: "Apr 2024",
    location: "Indiana (Remote)",
    summary:
      "Worked as a freelance ML engineer for business clients, turning raw data into insight. I analyzed datasets, built Tableau dashboards for decision-makers, and developed machine learning models on top of that data, including a brain injury detection model.",
    details: [
      "Formulated a brain injury detection model attaining 80%+ accuracy on 1,000+ samples using RFE across multiple ML algorithms.",
      "Developed predictive models for salary and forest-cover reaching 90%+ accuracy, synthesizing SQL features that improved model performance 3x.",
      "Fine-tuned production GPT models and applied DBSCAN and hierarchical clustering to FIFA-20 data, achieving a 61%+ silhouette score.",
    ],
    tech: [],
    doodle: "pen",
  },
];

export const achievements: Achievement[] = [
  {
    title: "CORTEX: The Engineering Brain",
    date: "2024",
    description:
      'Built CORTEX, an AI-powered engineering decision intelligence platform, at the Siemens Buildathon. Made the Top 20 of a company-wide innovation competition and was applauded as the "Most Innovative & Productive Idea".',
    memoryNote:
      "PLACEHOLDER (draft, edit in your words): A whole company in one room, and an idea that made it into the Top 20. When the judges called CORTEX the most innovative and productive idea, the room applauded.",
    memoryImage: "/images/memories/buildathon.svg",
    memoryType: "polaroid",
  },
  {
    title: "AI Week",
    date: "2024",
    description:
      "Conducted a hands-on Generative AI workshop for 300+ people, covering LLMs and building with them end to end. Received a felicitation letter from Zvi Feuer, SVP & GM Digital Manufacturing, Siemens.",
    memoryNote:
      "PLACEHOLDER (draft, edit in your words): 300+ people in one room, all wanting to get their hands on Gen AI. Then a letter of felicitation from Siemens leadership for the workshop.",
    memoryImage: "/images/memories/ai-week-letter.png",
    memoryType: "polaroid",
  },
  {
    title: "Dify Workshop",
    date: "2024",
    description:
      "Conducted a hands-on workshop for 100+ participants on Dify, a low-code platform for building AI agents and AI systems. Attendees built their own agents and workflows during the session.",
    memoryNote:
      "PLACEHOLDER (draft, edit in your words): A hundred-plus people, most of them new to building agents, each building their own AI workflow with me in the room.",
    memoryImage: "/images/memories/dify-workshop.svg",
    memoryType: "polaroid",
  },
  {
    title: "DM Expo",
    date: "2024",
    description:
      "Presented VeriDoc, our AI document compliance platform, at the Siemens DM Expo to industry leaders. Collaborated with them to bring VeriDoc to their clients and customers, and after the expo 2–3 customers approved it.",
    memoryNote:
      "PLACEHOLDER (draft, edit in your words): Industry leaders stopping at the screen to ask how VeriDoc checks a document. Afterwards, 2–3 customers approved VeriDoc.",
    memoryImage: "/images/memories/dm-expo-1.webp",
    memoryType: "polaroid",
  },
];

export const projects: Project[] = [
  {
    slug: "cognidoc",
    gated: true,
    title: "CogniDoc – AI Document Compliance Platform",
    summary:
      "Multi-agent LLM platform that checks engineering PDFs and DOCX files against rulebooks.",
    year: 2025,
    type: "engineering",
    cover: "/images/projects/cognidoc-banner.png",
    video: "https://drive.google.com/file/d/1NfRU_7TPg-fnZRrhQIyK0CohNylxekaO/view?usp=sharing",
    overview: `CogniDoc is an AI-assisted compliance platform for engineering documents. A user selects a rulebook, uploads a PDF or DOCX, and receives a report that shows which requirements passed, which were violated, the supporting evidence for each finding, and highlights on the PDF.
I built the core AI pipeline and the platform around it: rulebook refinement, document extraction, applicability and verification agents, multi-page reasoning, the reviewer feedback loop, token and cost tracking, role-based access with quotas, and the deployment path. The deployment path covers a Docker Compose stack for cloud hosting and a Windows installer with an offline bundle for on-premises customers. I also worked as a forward-deployed engineer, introducing CogniDoc to internal teams.`,
    problem: `Checking engineering documents against a rulebook is slow, manual, and inconsistent. Reviewers take a long time, often disagree on the same page, and miss rules that span several pages. Each finding also needs auditable evidence, and some customers cannot send documents to a public cloud service. A general-purpose chatbot cannot meet these needs, because it gives answers without verifiable evidence and cannot run inside a customer's network.`,
    built: `The pipeline
1. Rulebook refinement. An agent turns PDF/DOCX rulebooks into structured, validated rules.
2. Document ingestion. ODL extraction produces page-by-page Markdown with bounding boxes.
3. Access and quotas. Role, company, and quota checks run before each async job.
4. Scope routing. Document-wide, every-page, and page-specific rules are routed separately.
5. Applicability. An agent selects which rules apply to each page, in groups of 20.
6. Verification. An agent returns PASS, VIOLATION, or NOT_APPLICABLE, with cited evidence.
7. Evidence and output. Evidence maps to PDF coordinates, with highlighted PDF and Word/HTML reports.
8. Learning loop. Reviewer feedback and missed-rule reports become per-rule guidance.
9. Observability. Langfuse traces, plus per-stage token and cost tracking.
10. Deployment. Docker Compose for cloud, and a Windows installer for on-premises.
Engineering details
Roles and access. User, admin, and superadmin roles, with company-scoped data.
Base LLM abstraction. Any model connects through one interface, so switching providers is a config change.
Agent framework. Agents load their behaviour from reviewable SKILL.md files.
Concurrency. Bounded worker pools, with at most 5 verification jobs per worker.
Storage. Local-file or S3, chosen by configuration.
Authentication. JWT with role-based guards.`,
    impact: `Speed and model flexibility
Faster verification. Improving the rules-extraction capability reduced the time for a 10-page document with 10 rules from about 1,000 seconds to about 800 seconds.
Any model can be connected. Because of the base LLM abstraction, the same pipeline runs on Bedrock, vLLM, Ollama, LM Studio, OpenAI, and other OpenAI-compatible endpoints. Open-source models such as GPT-OSS can be tested on the same documents.
Delivery and CI/CD
What an installer is. The installer is the Windows setup program that packages CogniDoc's backend, frontend, and extraction service, so a customer can install it on their own machine.
Before. Building the installer took 2 to 3 hours and needed a dedicated person to run each build by hand.
After. I created a GitLab CI/CD pipeline that builds the installer automatically. A build now takes about 30 minutes and no longer needs a dedicated person.
Adoption and forward-deployed work
I worked as a forward-deployed engineer. I introduced CogniDoc to internal teams, sold them on it, and supported their onboarding.
About three teams in the company now use CogniDoc. They use it for CAD diagram checks and for compliance checks in their internal workflows.
Usage (approximate)
About 50 to 100 active users per day, with about one verification each.
Typical documents of 40 to 50 pages, with rulebooks of 30 to 40 rules.
Roughly 2,000 to 5,000 pages processed per day.`,
    tech: [
      "Python",
      "FastAPI",
      "LangChain",
      "DeepAgents",
      "AWS",
      "Bedrock",
      "Inference Engine (vLLM, Ollama)",
      "Context Engineering",
      "Langfuse (Observability)",
      "Pydantic",
      "React",
      "Docker",
      "CI/CD",
    ],
  },
  {
    slug: "suitesmith-ai",
    title: "SuiteSmith AI – AI-Powered Functional Testing for MES",
    summary:
      "AI assistant that turns plain-English test requests into validated test suites for Siemens Opcenter, with human approval before anything runs.",
    year: 2025,
    type: "engineering",
    cover: "/images/projects/suitesmith-banner.png",
    overview: `SuiteSmith AI is an AI assistant for functional testing of Siemens Opcenter Execution Foundation, a manufacturing execution system (MES). A test engineer describes a test in plain English, such as "create a failure and verify it". The assistant finds similar existing tests, builds the test steps, checks them against the live MES, and runs them only after a person approves.
It is a Windows desktop tool with a C# host and a Python AI layer.`,
    problem: `Test suites were written by hand in JSON. Each step needed exact command names, parameters, and readback filters, so authoring was slow and error-prone. The knowledge needed to write tests lived in people's heads and in hundreds of existing suites. Debugging failed runs meant reading raw logs.`,
    built: `An AI agent built with LangGraph and deepagents. It turns a request into a test, uses 28 tools, and asks the user to confirm at checkpoints.
A retrieval layer that searches the 612-suite test corpus by keyword and command coverage, so the agent can reuse proven tests.
A GraphRAG-based Solution Design Copilot that answers MES design questions from documentation and command knowledge, combined with live MES metadata lookups.
A deterministic safety layer in C#. It corrects step order, readback pairing, and filter keys, and validates every step against the live server before a test is created.
A two-process bridge between C# and Python, using Windows named pipes with JSON-RPC 2.0. The Python side restarts automatically if it crashes.`,
    impact: `Covers 74 functional test areas across the existing corpus.
Reuse-first design: the agent starts from proven tests rather than generating payloads from scratch.
Human approval before any execution, with at most 3 automatic retry rounds on a live system.
Prompt rules cut by 67% (from 72 to 24), with guards kept.`,
    tech: [
      "C#",
      ".NET Framework 4.7.2",
      "WinForms",
      "Python 3.11+",
      "LangGraph",
      "deepagents",
      "LangChain",
      "Microsoft GraphRAG",
      "LanceDB (full-text search)",
      "Flask",
      "FastAPI",
      "OpenSearch",
      "Azure OpenAI",
      "Anthropic",
      "Langfuse (Observability)",
      "Named Pipes",
      "JSON-RPC 2.0",
      "OAuth",
      "OData",
      "openpyxl",
      "ExcelDataReader",
    ],
  },
  {
    slug: "cortex",
    title: "CORTEX: Institutional Memory for Engineering Teams",
    summary:
      "Institutional memory that runs inside GitLab: it records why technical decisions were made and answers questions about them.",
    year: 2024,
    type: "engineering",
    cover: "/images/projects/cortex-banner.png",
    video: "/videos/cortex-buildathon.mp4",
    heroVideo: true,
    overview: `CORTEX is an institutional memory system that runs inside GitLab. It watches issues, merge requests and merges, records the reasoning behind technical decisions, and stores them in the project wiki.
Engineers can then ask CORTEX Ask, a chat-style agent triggered by @mention, what the team decided, why, and what it affects. A triage router sends each event to one of eight specialist agents.`,
    problem: `Decisions disappear after merge. The reasoning lives in MR threads and people's heads, so the "why" is lost within months.
Teams re-debate settled choices and repeat past mistakes, because nothing shows what was already tried and rejected.
Onboarding is slow. New engineers learn the code quickly but take much longer to learn why it is shaped the way it is.
Changes quietly reverse earlier decisions. Nothing flags a merge request that undoes a trade-off the team accepted on purpose.`,
    built: `Triage router and eight specialist agents: SPECFORGE (pre-mortem and spec on issues), GUARDKEEPER (5-layer review of open MRs), REPLY_HANDLER (handles cortex: commands such as "cortex: intentional"), CORTEXKEEPER (extracts decisions on merge), CORTEXCAST (health audits and a decision knowledge graph), ONBOARDING (new-member briefings), COMMITKEEPER (commit ledger) and ORGKEEPER (promotes decisions to an org-wide memory bank).
Structured decision memory: each memory records the decision, rejected alternatives, trade-offs, confidence, owners, governed files, and links to the memories it depends on or supersedes. Seven Decision Intelligence fields were added: alternatives considered, trade-offs, category, review date, scope, supersedes, and confidence reason.
CORTEX Ask: a @mention agent that answers questions from the wiki and cites memory IDs, for example "What decisions govern auth retries?"
Decision replay and expertise map: CORTEXCAST shows how a decision evolved through its superseded chain, and who documented decisions in each category.
cortex-cli: commands to sync, validate, report on, and render a dashboard of the memory bank, including carbon estimates and dependency chains.
Tests: 72 test functions across the agents, the org-memory promotion flow, onboarding rendering, and replay.`,
    impact: `CORTEX is a working system with tested features. It has not yet been measured in production, so these points describe what it does, not what it has saved.
8 specialist agents behind one triage router.
7 Decision Intelligence fields recorded per memory, including trade-offs and review dates.
Decision dependency chains are computed from linked memories, so a change to one decision shows what else it affects.
Org-wide memory: decisions can be promoted from one project into a shared memory bank.`,
    tech: [
      "GitLab (issues, merge requests, project wiki as memory store, CI/CD)",
      "GitLab Duo flow YAML (agent definitions)",
      "Anthropic Claude (semantic reasoning in each agent's prompt)",
      "Python (cortex-cli)",
      "python-gitlab",
      "pytest",
      "HTML/CSS (generated dashboard)",
      "Mermaid (architecture diagrams)",
    ],
  },
];

export const gallery: GalleryItem[] = [
  {
    src: "/images/memories/ai-week-letter.png",
    caption: "AI Week: felicitation letter from Siemens",
    date: "2025",
    href: "/documents/ai-week-letter.pdf",
  },
  {
    src: "/images/memories/dm-expo-1.webp",
    caption: "DM Expo: presenting VeriDoc to industry leaders",
    date: "2024",
  },
  {
    src: "/images/memories/dm-expo-2.webp",
    caption: "DM Expo: the Siemens Digital Manufacturing Expo",
    date: "2024",
  },
  {
    src: "/images/memories/dm-expo-3.webp",
    caption: "DM Expo: VeriDoc on show",
    date: "2024",
  },
  {
    src: "/images/memories/buildathon.svg",
    caption: "CORTEX: applauded as the most innovative and productive idea at the Siemens Buildathon",
    date: "2024",
  },
  {
    src: "/images/memories/dify-workshop.svg",
    caption: "Dify workshop: a hands-on session for 100+ participants building AI agents and AI systems",
    date: "2024",
  },
];

export const notes: DiaryNotes = {
  thanks:
    "If you made it this far, you've read more of me than most people have. Say hello sometime.",
};

export const audio: AudioConfig = {
  playlist: [
    { src: "/audio/theme.mp3", title: "Experience", artist: "Ludovico Einaudi" },
    { src: "/audio/old-town-road.mp3", title: "Old Town Road", artist: "Lil Nas X" },
    // { src: "/audio/second-song.mp3", title: "Song title", artist: "Artist" },
  ],
  // clickSrc: "/audio/click.mp3", // uncomment once the file exists
};

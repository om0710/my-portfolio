export interface Project {
  title: string;
  description: string;
  tech: string[];
  github: string;
  demo?: string;
  image?: string;
  imageAlt?: string;
  imageSize?: [width: number, height: number];
  flagship?: boolean;
  /** Pipeline drawn under the project: each inner list runs side by side */
  flow?: { steps: string[][]; note?: string };
}

export interface EducationItem {
  institution: string;
  degree: string;
  duration: string;
  grade?: string;
  description?: string;
}

export interface LeadershipItem {
  role: string;
  organization: string;
  description: string;
}

export interface SkillGroup {
  category: string;
  skills: { name: string; hasIcon?: boolean }[];
}

export const personalInfo = {
  name: "Om Bansal",
  titleRoles: ["AI Engineer", "Machine Learning Engineer", "Generative AI Developer", "Software Engineer"],
  tagline: "AI/ML undergraduate building LLM-powered agents, RAG pipelines, and production-grade Generative AI applications.",
  bio: "AI/ML undergraduate specializing in Generative AI engineering — building LLM-powered agents, RAG pipelines, and multi-agent workflows with LangChain, LangGraph, and LangSmith. Experienced integrating LLM APIs (Groq, Google Gemini), designing tool-calling agents, and shipping deployed Python applications end-to-end. Seeking an AI/ML or Software Engineering internship to build production-grade, intelligent systems.",
  stats: [
    { label: "AI projects", value: "7" },
    { label: "B.Tech Year", value: "3rd Year" },
    { label: "Specialization", value: "LangChain & LangGraph" }
  ],
  socials: {
    github: "https://github.com/om0710",
    linkedin: "https://www.linkedin.com/in/om-bansal-78420430a/",
    email: "mailto:ombansal221@gmail.com",
    phone: "tel:7828129015",
    phoneRaw: "7828129015",
    emailRaw: "ombansal221@gmail.com",
    location: "India"
  },
  resume: "/Om_Bansal_Resume.pdf"
};

export const skillGroups: SkillGroup[] = [
  {
    category: "GenAI",
    skills: ["LangChain", "LangGraph", "Hybrid RAG", "AI Agents", "Tool Calling", "Prompt Engineering", "Embeddings", "LangSmith"].map((name) => ({ name })),
  },
  {
    category: "Models & data",
    skills: ["Groq", "Mistral AI", "Gemini", "Hugging Face", "Sentence Transformers", "ChromaDB", "PostgreSQL", "SQLite"].map((name) => ({ name })),
  },
  {
    category: "Engineering",
    skills: ["Python", "SQL", "C++", "JavaScript", "FastAPI", "REST APIs", "Server-Sent Events", "React", "Streamlit", "Git", "Docker"].map((name) => ({ name })),
  },
];

export const projects: Project[] = [
  {
    title: "AuditMind AI",
    flagship: true,
    tech: ["LangGraph", "FastAPI", "PostgreSQL", "pgvector", "Neo4j", "Next.js"],
    description:
      "Multi-agent audit investigation platform for manufacturing procurement. 13 rules flag suspicious bills and payments, specialist agents collect proof, code works out the money and a person decides. Demo runs on made-up data with the language model switched off.",
    github: "https://github.com/om0710/auditmind-ai",
    demo: "https://auditmind-demo.vercel.app",
    image: "/projects/auditmind-workflow.png",
    imageAlt: "AuditMind AI workflow, from documents and rules through agents to a human decision",
    imageSize: [1600, 900],
  },
  {
    title: "BU Prepz",
    tech: ["FastAPI", "LangGraph", "ChromaDB", "BM25", "Groq", "SQLite"],
    description:
      "AI study platform used by 50+ Bennett University students to search course notes, PDFs and past papers. Hybrid retrieval over a FastAPI backend with 60+ routes, Google sign-in, JWT auth and rate limiting.",
    github: "https://github.com/om0710/prepz-workspace-",
    demo: "https://om123bansal-prepz-app.hf.space/",
    image: "/projects/bu-prepz-login.jpg",
    imageAlt: "BU Prepz sign-in screen",
    flow: {
      steps: [["Question"], ["ChromaDB search", "BM25 search"], ["De-duplicate"], ["Groq LLM"]],
    },
  },
  {
    title: "TravelPilot AI",
    tech: ["LangGraph", "FastAPI", "PostgreSQL", "React", "TypeScript"],
    description:
      "Multi-agent travel planner. Flight and hotel agents run in parallel and feed an itinerary agent, progress streams to the browser over SSE, and threads persist with a PostgreSQL checkpointer.",
    github: "https://github.com/om0710/travelpilot-ai-multi-agent",
    demo: "https://travelpilot-ai-multi-agent.vercel.app",
    flow: {
      steps: [["Extractor"], ["Flight agent", "Hotel agent"], ["Itinerary agent"], ["Live stream"]],
    },
  },
  {
    title: "Self-correcting RAG agent",
    tech: ["LangGraph", "ChromaDB", "BM25", "Groq", "Streamlit"],
    description:
      "Rewrites the query, grades retrieved documents and checks that the answer is grounded before returning it. Has calculator, Wikipedia, stock price and time tools, with chat history in SQLite.",
    github: "https://github.com/om0710/langgraph---chatbot-",
    demo: "https://om123bansal-docpilot.static.hf.space/index.html",
    flow: {
      steps: [["Rewrite query"], ["Retrieve"], ["Grade documents"], ["Generate"], ["Grounded?"]],
      note: "Unsupported answer? It is regenerated.",
    },
  },
  {
    title: "AI hiring workflow",
    tech: ["LangGraph", "Groq", "Streamlit"],
    description:
      "Conditional routing that screens a resume, then schedules an interview, escalates to a recruiter or rejects.",
    github: "https://github.com/om0710/recrutiment-workflow-",
    flow: { steps: [["Resume"], ["Screen"], ["Interview", "Escalate", "Reject"]] },
  },
  {
    title: "Hospital voice agent",
    tech: ["Vapi AI", "FastAPI", "SQLAlchemy", "SQLite", "Streamlit"],
    description:
      "APIs that let a voice assistant book, cancel and list hospital appointments from natural conversation.",
    github: "https://github.com/om0710/AI-Voice-Agent",
  },
  {
    title: "RAG chatbot for PDF Q&A",
    tech: ["LangChain", "Gemini API", "ChromaDB", "Streamlit"],
    description:
      "Chunks and embeds PDFs into ChromaDB, then answers questions grounded in the retrieved passages.",
    github: "https://github.com/om0710/AI---RAG-CHATBOT",
  },
];

export const stats = [
  { value: 50, suffix: "+", label: "students using BU Prepz" },
  { value: 60, suffix: "+", label: "API routes in its backend" },
  { value: 7, suffix: "", label: "AI projects on GitHub" },
  { value: 4, suffix: "", label: "apps you can try live" },
];

/** How an agent gets built, in order. */
export const processSteps = [
  {
    title: "Frame the task",
    text: "Decide what the agent has to answer or do, what it may touch, and what a good result looks like before writing a prompt.",
  },
  {
    title: "Ground it",
    text: "Chunk, embed and index the source material so answers come from retrieved passages, not from the model's memory.",
  },
  {
    title: "Orchestrate",
    text: "Lay the flow out as a LangGraph state machine: routing, tool calls, parallel agents and memory, each as an explicit step.",
  },
  {
    title: "Ship and trace",
    text: "Put it behind a real interface, deploy it, and follow runs in LangSmith to find where it goes wrong.",
  },
];

export const education: EducationItem[] = [
  {
    institution: "Bennett University",
    degree: "Bachelor of Technology (B.Tech), Computer Science Engineering — AI & Machine Learning",
    duration: "3rd Year"
  },
  {
    institution: "Neiil World School",
    degree: "Class XII & Class X Board Exams",
    duration: "Completed",
    description: "Class XII: 80% | Class X: 90.6%"
  }
];

export const leadership: LeadershipItem[] = [
  {
    role: "Head of Design",
    organization: "BC3 Club, Bennett University",
    description: "Led visual design and creative direction for club initiatives."
  },
  {
    role: "Head of Design",
    organization: "IBF Club, Bennett University",
    description: "Directed design output for events and communications."
  },
  {
    role: "Multimedia Team Member",
    organization: "Mobilon Club, Bennett University",
    description: "Contributed to multimedia content production."
  }
];

export interface Project {
  title: string;
  description: string;
  tech: string[];
  github: string;
  demo?: string;
  image?: string;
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
    { label: "AI projects", value: "6" },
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
    category: "Languages",
    skills: [
      { name: "Python" },
      { name: "C++" },
      { name: "SQL" }
    ]
  },
  {
    category: "Generative AI / LLMs",
    skills: [
      { name: "LangChain" },
      { name: "LangGraph" },
      { name: "RAG" },
      { name: "Prompt Engineering" },
      { name: "AI Agents" },
      { name: "Tool Calling" },
      { name: "Vector Databases" },
      { name: "ChromaDB" },
      { name: "Hugging Face" },
      { name: "Sentence Transformers" }
    ]
  },
  {
    category: "APIs",
    skills: [
      { name: "Groq API" },
      { name: "Google Gemini API" }
    ]
  },
  {
    category: "Frameworks & Libraries",
    skills: [
      { name: "LangChain" },
      { name: "LangGraph" },
      { name: "LangSmith" },
      { name: "ChromaDB" }
    ]
  },
  {
    category: "Developer Tools",
    skills: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "VS Code" }
    ]
  }
];

export const projects: Project[] = [
  {
    title: "LangGraph RAG Chatbot",
    tech: ["LangGraph", "LangChain", "ChromaDB", "Groq", "SQLite", "Streamlit"],
    description:
      "An agent that answers from your uploaded PDFs and calls tools mid-conversation (calculator, Wikipedia, stocks), with persistent SQLite memory and streaming replies.",
    github: "https://github.com/om0710/langgraph---chatbot-",
    demo: "https://om123bansal-docpilot.static.hf.space/index.html",
  },
  {
    title: "BU Prepz",
    tech: ["FastAPI", "LangGraph", "ChromaDB", "Groq"],
    description:
      "A study workspace for engineering students: hybrid vector and BM25 search over PDF and Word notes, private and shared libraries, and practice papers generated from past exam questions.",
    github: "https://github.com/om0710/prepz-workspace-",
    demo: "https://om123bansal-prepz-app.hf.space/",
    image: "/projects/bu-prepz-login.jpg",
  },
  {
    title: "TravelPilot AI",
    tech: ["LangGraph", "FastAPI", "React", "PostgreSQL", "Groq"],
    description:
      "A multi-agent travel planner. Flight and hotel agents run in parallel, an itinerary agent combines them, and progress streams to the browser as it happens.",
    github: "https://github.com/om0710/travelpilot-ai-multi-agent",
    demo: "https://travelpilot-ai-multi-agent.vercel.app",
  },
  {
    title: "AI Voice Agent",
    tech: ["LangGraph", "Groq", "Vapi AI", "FastAPI", "Streamlit", "SQLite"],
    description:
      "A real-time voice agent that uses LangGraph state machines to keep track of a conversation across turns, with low-latency inference on Groq.",
    github: "https://github.com/om0710/AI-Voice-Agent",
  },
  {
    title: "Recruitment AI Workflow",
    tech: ["LangGraph", "LangChain", "Groq", "Streamlit"],
    description:
      "Specialised agents that parse and evaluate candidate information, taking the repetitive part out of screening.",
    github: "https://github.com/om0710/recrutiment-workflow-",
  },
  {
    title: "RAG Chatbot for PDF Q&A",
    tech: ["LangChain", "Gemini API", "ChromaDB", "Streamlit"],
    description:
      "Chunks and embeds PDFs into ChromaDB, then answers questions grounded in the retrieved passages.",
    github: "https://github.com/om0710/AI---RAG-CHATBOT",
  },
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

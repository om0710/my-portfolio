/** A tiny BM25 search over facts about Om. It runs entirely in the browser. */
export interface Chunk {
  source: string;
  text: string;
  /** Extra words a visitor might use for the same thing */
  keywords: string;
  /** Where a visitor can go next after this answer */
  action?: { label: string; href: string };
}

export const chunks: Chunk[] = [
  {
    source: "profile.md",
    action: { label: "Download resume", href: "/Om_Bansal_Resume.pdf" },
    text: "Om Bansal is a third-year Computer Science (AI & ML) student at Bennett University who builds and ships LLM applications end to end.",
    keywords: "who about introduce introduction yourself background summary student college university degree education study",
  },
  {
    source: "hiring.md",
    action: { label: "Email Om", href: "mailto:ombansal221@gmail.com" },
    text: "Yes. Om is looking for a remote Generative AI internship. He is based in Delhi, India.",
    keywords: "hire hiring available availability internship intern job open role opportunity remote location where based join",
  },
  {
    source: "bu-prepz.md",
    action: { label: "Try BU Prepz", href: "https://om123bansal-prepz-app.hf.space/" },
    text: "BU Prepz is Om's AI study platform, used by 50+ Bennett University students. It combines ChromaDB and BM25 retrieval, runs on a FastAPI backend with 60+ routes, and has Google sign-in, JWT auth and rate limiting.",
    keywords: "best biggest main project users real world production impact backend api scale security authentication prepz",
  },
  {
    source: "rag.md",
    action: { label: "Try the RAG agent", href: "https://om123bansal-docpilot.static.hf.space/index.html" },
    text: "Om builds RAG with hybrid retrieval (ChromaDB vectors plus BM25). His self-correcting agent rewrites queries, grades documents and regenerates answers that are not grounded.",
    keywords: "rag retrieval augmented generation hallucination hallucinations vector database embeddings search accuracy grounding self correcting",
  },
  {
    source: "agents.md",
    action: { label: "Try TravelPilot", href: "https://travelpilot-ai-multi-agent.vercel.app" },
    text: "Om builds agents as LangGraph state machines. In TravelPilot, flight and hotel agents run in parallel and feed an itinerary agent; his hiring workflow routes each resume conditionally.",
    keywords: "agent agents multi agentic langgraph orchestration workflow tool tools calling travelpilot travel",
  },
  {
    source: "skills.md",
    action: { label: "See the full stack", href: "#stack" },
    text: "Stack: Python, SQL, C++, JavaScript, LangChain, LangGraph, FastAPI, React, Docker, ChromaDB, PostgreSQL, with Groq, Gemini, Mistral and Hugging Face models.",
    keywords: "skill skills stack technology technologies tech tools languages language framework frameworks know python llm model models",
  },
  {
    source: "voice.md",
    action: { label: "See the code", href: "https://github.com/om0710/AI-Voice-Agent" },
    text: "Om built a voice agent for hospital appointments with Vapi AI and FastAPI: it books, cancels and lists appointments from natural conversation.",
    keywords: "voice speech call phone hospital appointment vapi",
  },
  {
    source: "leadership.md",
    text: "Om has been Head of Design at the BC3 and IBF clubs and part of the Mobilon multimedia team at Bennett University.",
    keywords: "leadership lead team club clubs design designer extracurricular soft skills",
  },
  {
    source: "contact.md",
    action: { label: "Send an email", href: "mailto:ombansal221@gmail.com" },
    text: "Email ombansal221@gmail.com or call +91 7828129015. Code is at github.com/om0710.",
    keywords: "contact reach email mail phone number github talk connect touch",
  },
];

const STOP = new Set(
  "a an and are as at be can did do does for from has have he her him his how i in is it me of on or om s she tell that the their them they this to was what when which with you your".split(" ")
);

export function tokenize(text: string): string[] {
  return (text.toLowerCase().match(/[a-z0-9+]+/g) ?? [])
    .filter((w) => !STOP.has(w))
    .map((w) => (w.length > 3 && w.endsWith("s") ? w.slice(0, -1) : w));
}

const docs = chunks.map((c) => tokenize(`${c.text} ${c.keywords} ${c.keywords}`));
const avgLength = docs.reduce((n, d) => n + d.length, 0) / docs.length;

export function search(query: string, top = 3) {
  const terms = [...new Set(tokenize(query))];
  return docs
    .map((doc, i) => {
      let score = 0;
      for (const term of terms) {
        const tf = doc.filter((w) => w === term).length;
        if (!tf) continue;
        const df = docs.filter((d) => d.includes(term)).length;
        const idf = Math.log(1 + (docs.length - df + 0.5) / (df + 0.5));
        score += (idf * tf * 2.2) / (tf + 1.2 * (0.25 + (0.75 * doc.length) / avgLength));
      }
      return { chunk: chunks[i], score };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, top);
}

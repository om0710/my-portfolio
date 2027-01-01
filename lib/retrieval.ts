/** BM25 search over Om's CV, cut into small facts. It runs entirely in the browser. */
export interface Chunk {
  source: string;
  /** Lets a follow-up like "tell me more about it" stay on the same subject */
  topic: string;
  text: string;
  /** Extra words a visitor might use for the same thing */
  keywords: string;
  /** Where a visitor can go next after this answer */
  action?: { label: string; href: string };
}

const email = { label: "Email Om", href: "mailto:ombansal221@gmail.com" };
const resume = { label: "Download resume", href: "/Om_Bansal_Resume.pdf" };
const prepz = { label: "Try BU Prepz", href: "https://om123bansal-prepz-app.hf.space/" };
const travel = { label: "Try TravelPilot", href: "https://travelpilot-ai-multi-agent.vercel.app" };
const ragDemo = { label: "Try the RAG agent", href: "https://om123bansal-docpilot.static.hf.space/index.html" };
const code = (repo: string) => ({ label: "See the code", href: `https://github.com/om0710/${repo}` });
const stack = { label: "See the full stack", href: "#stack" };
const work = { label: "See all projects", href: "#work" };

const fact = (source: string, topic: string, text: string, keywords: string, action?: Chunk["action"]): Chunk => ({
  source,
  topic,
  text,
  keywords,
  action,
});

export const chunks: Chunk[] = [
  fact("profile.md", "profile", "Om Bansal is a Generative AI engineer and third-year CSE (AI & ML) student at Bennett University who builds and ships LLM applications end to end: LangGraph agents, hybrid-retrieval RAG and FastAPI backends.", "who introduce introduction yourself background summary profile overview name", resume),
  fact("hello.md", "profile", "Hello! Ask me about Om's projects, skills, education, or whether he is available.", "hi hello hey namaste greeting"),
  fact("availability.md", "hiring", "Yes. Om is looking for a remote Generative AI internship.", "hire hiring available availability internship intern job open role opportunity looking join remote work", email),
  fact("location.md", "hiring", "Om is based in Delhi, India, and is open to remote work.", "where location based city country live living relocate remote timezone delhi india", email),
  fact("why-hire.md", "hiring", "Om ships real products: BU Prepz is used by 50+ students, TravelPilot runs a multi-agent LangGraph workflow, and he handles retrieval, backend and deployment himself.", "why should strength strengths stand different unique value choose good capable", email),
  fact("experience.md", "hiring", "His resume lists no company internship or job yet. His experience is hands-on: seven AI projects, including AuditMind AI and BU Prepz used by 50+ students.", "experience experienced worked company previous employment years fresher internships done", work),
  fact("education.md", "education", "Om is studying B.Tech in Computer Science Engineering (AI & ML) at Bennett University, currently in the 3rd year.", "education where study studying college university degree course branch year semester btech graduate graduation"),
  fact("school.md", "education", "He studied at Neiil World School, scoring 80% in Class XII and 90.6% in Class X.", "school marks percentage score board class 10th 12th result academic academics grade"),
  fact("projects.md", "projects", "Om's projects: AuditMind AI (flagship), BU Prepz, TravelPilot, a self-correcting RAG agent, a hospital-appointment voice agent and an AI hiring workflow.", "project projects built made portfolio list work apps application applications all", work),
  fact("auditmind.md", "auditmind", "AuditMind AI is Om's flagship project: a multi-agent LangGraph platform where rules flag suspicious procurement records, agents collect proof and a person decides.", "best biggest main flagship auditmind audit fraud procurement invoice multi agent agents langgraph supervisor", code("auditmind-ai")),
  fact("bu-prepz.md", "prepz", "BU Prepz is Om's AI study platform, used by 50+ Bennett University students to search course notes, PDFs and past papers.", "prepz study student users real world production impact exam notes", prepz),
  fact("bu-prepz-retrieval.md", "prepz", "BU Prepz uses hybrid retrieval: dense ChromaDB search plus BM25 keyword search, with de-duplication of the retrieved chunks.", "prepz hybrid retrieval search chunk chunks duplicate deduplication how works architecture", prepz),
  fact("bu-prepz-backend.md", "prepz", "BU Prepz runs on a FastAPI backend with 60+ routes, Google sign-in, JWT authentication and per-IP rate limiting.", "prepz backend api routes security secure authentication auth login jwt google rate limit scale server", prepz),
  fact("travelpilot.md", "travel", "TravelPilot is a multi-agent travel planner: a LangGraph workflow runs flight and hotel agents in parallel and feeds an itinerary agent.", "travelpilot travel trip planner multi agent parallel orchestration itinerary flight hotel", travel),
  fact("travelpilot-tech.md", "travel", "TravelPilot streams agent progress to a React and TypeScript UI over Server-Sent Events, persists threads with a PostgreSQL checkpointer, and uses Aviationstack for flights and Tavily Search for hotels.", "travelpilot streaming stream sse events memory checkpoint persistence frontend realtime tavily aviationstack typescript postgres", travel),
  fact("rag-agent.md", "rag", "His self-correcting RAG agent rewrites the query, grades document relevance and checks groundedness, regenerating answers that are not supported.", "rag self correcting hallucination hallucinations accuracy grounded grounding grading rewrite reliable wrong answers evaluation", ragDemo),
  fact("rag-tools.md", "rag", "The RAG agent also has calculator, Wikipedia, stock price and time tools, with chat history saved in SQLite.", "tool tools calling calculator wikipedia stock time memory history chat chatbot sqlite", ragDemo),
  fact("rag-basics.md", "rag", "Om builds RAG with LangChain and LangGraph: documents are chunked and embedded into ChromaDB, searched with vectors plus BM25, and the LLM answers from the retrieved passages.", "rag retrieval augmented generation vector database embedding embeddings semantic pdf document chunking context", ragDemo),
  fact("voice.md", "voice", "Om built a hospital voice agent with Vapi AI, FastAPI, SQLAlchemy, SQLite and Streamlit that books, cancels and lists appointments from natural conversation.", "voice speech call phone hospital appointment booking vapi sqlalchemy", code("AI-Voice-Agent")),
  fact("hiring-workflow.md", "workflow", "His AI hiring workflow (LangGraph, Groq, Streamlit) screens a resume, then schedules an interview, escalates to a recruiter or rejects.", "recruitment recruiter resume screening screen workflow conditional routing interview candidate", code("recrutiment-workflow-")),
  fact("agents.md", "agents", "Om builds agents as LangGraph state machines, with tool calling, conditional routing, parallel nodes and persisted memory.", "agent agents agentic langgraph state graph machine orchestration workflow design", work),
  fact("skills.md", "skills", "His stack: Python, SQL, C++, JavaScript, LangChain, LangGraph, FastAPI, React, Streamlit, Git and Docker.", "skill skills stack technology technologies tech tools know knows expertise proficient", stack),
  fact("genai-skills.md", "skills", "GenAI skills: LangChain, LangGraph, hybrid RAG (BM25 + vector), agents, tool calling, prompt engineering and embeddings.", "genai generative ai llm prompt engineering langchain specialization specialisation skills", stack),
  fact("models-data.md", "skills", "Models and data: Groq, Mistral AI, Gemini, Hugging Face, Sentence Transformers, ChromaDB, PostgreSQL and SQLite.", "model models llm llms groq mistral gemini hugging face transformer database databases sql data chromadb", stack),
  fact("languages.md", "skills", "Programming languages: Python, SQL, C++ and JavaScript.", "programming language languages coding code python java javascript cpp", stack),
  fact("engineering.md", "skills", "Engineering: FastAPI, REST APIs, Server-Sent Events, React, Streamlit, Git and Docker.", "backend frontend web development api rest fastapi react docker git deploy deployment devops fullstack full stack framework frameworks", stack),
  fact("leadership.md", "leadership", "Om has been Head of Design at the BC3 and IBF clubs and part of the Mobilon multimedia team at Bennett University.", "leadership lead team club clubs design designer extracurricular soft skills communication hobby activities", undefined),
  fact("contact.md", "contact", "Email ombansal221@gmail.com or call +91 7828129015.", "contact reach email mail phone number mobile talk connect touch", email),
  fact("links.md", "contact", "Code: github.com/om0710. LinkedIn: linkedin.com/in/ombansal0170.", "github linkedin link links profile social repository repo", { label: "Open GitHub", href: "https://github.com/om0710" }),
  fact("not-listed.md", "unknown", "His resume doesn't list CGPA, salary expectations or a start date. Please ask Om directly.", "cgpa gpa salary stipend ctc pay expected expectation notice joining date start age certification certifications", email),
];

const STOP = new Set(
  "a about tell an and are as at be been being by can could did do does for from had has have he her him his how i if in is it its me my of on or om bansal s she so tell that the their them then there these they this those to us was we were what when which whom will with would you your please also any some ka ki ke ko hai hain kya kaun kab wala mein se ne tha thi raha".split(" ")
);

/** Hinglish words mapped to the English ones the facts use */
const HINGLISH: Record<string, string> = {
  padhai: "education", padhta: "study", kaam: "work project", kahan: "where", rehta: "based live", naam: "name", kyu: "why", kyun: "why",
  banaya: "built project", anubhav: "experience", naukri: "job", sampark: "contact", bhasha: "language", kitne: "marks", kaise: "how",
};

const stem = (w: string) => (w.length > 3 && w.endsWith("s") && !w.endsWith("ss") ? w.slice(0, -1) : w);

export function tokenize(text: string): string[] {
  return (text.toLowerCase().replace(/c\+\+/g, "cpp").match(/[a-z0-9]+/g) ?? [])
    .flatMap((w) => (HINGLISH[w] ?? w).split(" "))
    .filter((w) => !STOP.has(w))
    .map(stem);
}

const docs = chunks.map((c) => tokenize(`${c.text} ${c.keywords} ${c.keywords}`));
const avgLength = docs.reduce((n, d) => n + d.length, 0) / docs.length;
const vocabulary = [...new Set(docs.flat())];

/** True when two words differ by a single typo: one letter changed, added, dropped or swapped. */
function oneTypo(a: string, b: string) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  const rest = (x: number, y: number) => a.slice(x) === b.slice(y);
  return (
    rest(i + 1, i + 1) ||
    rest(i, i + 1) ||
    rest(i + 1, i) ||
    (a[i] === b[i + 1] && a[i + 1] === b[i] && rest(i + 2, i + 2))
  );
}

const correct = (term: string) =>
  term.length < 5 || vocabulary.includes(term) ? term : (vocabulary.find((w) => oneTypo(term, w)) ?? term);

const FOLLOW_UP = /\b(it|its|that|this|more|detail|details|aur|uska|iska|usme|isme)\b/i;

export function search(query: string, previousTopic?: string, top = 3) {
  const terms = [...new Set(tokenize(query).map(correct))];
  const followUp = previousTopic && FOLLOW_UP.test(query) ? previousTopic : undefined;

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
      // "tell me more about it" leans on what was just discussed
      if (chunks[i].topic === followUp) score += 8;
      return { chunk: chunks[i], score };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, top);
}

export const FALLBACK =
  "That isn't in Om's resume. Try asking about his projects, skills, education or availability, or email ombansal221@gmail.com.";

/** The best fact, plus the runner-up when it is nearly as relevant and on the same subject. */
export function compose(results: ReturnType<typeof search>) {
  const [first, second] = results;
  if (!first) return FALLBACK;
  const related = second && second.chunk.topic === first.chunk.topic && second.score > first.score * 0.75;
  return related ? `${first.chunk.text} ${second.chunk.text}` : first.chunk.text;
}

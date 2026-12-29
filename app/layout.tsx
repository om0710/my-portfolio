import type { Metadata } from "next";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  axes: ["wdth", "opsz"],
});

const title = "Om Bansal — AI/ML & Generative AI Engineer";
const description =
  "AI/ML undergraduate building LLM-powered agents, multi-agent workflows and RAG pipelines with LangChain and LangGraph.";

export const metadata: Metadata = {
  metadataBase: new URL("https://ombansal.vercel.app"),
  title,
  description,
  authors: [{ name: "Om Bansal" }],
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "Om Bansal",
    locale: "en_US",
    type: "website",
  },
  twitter: { card: "summary", title, description },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${bricolage.variable}`}>
      <body className="antialiased">
        {children}
        <Toaster position="bottom-right" richColors />
      </body>
    </html>
  );
}

import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Playground } from "@/components/Playground";
import { Stats } from "@/components/Stats";
import { Process } from "@/components/Process";
import { Stack } from "@/components/Stack";
import { Work } from "@/components/Work";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Playground />
        <About />
        <Work />
        <Process />
        <Stack />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

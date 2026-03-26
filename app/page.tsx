import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <footer className="py-6 text-center text-sm text-slate-400 dark:text-slate-600 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
        © {new Date().getFullYear()} Sanjoyo Santoso. All rights reserved.
      </footer>
    </>
  );
}

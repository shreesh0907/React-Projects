import { useState } from "react";
import Avatar from "./components/Avatar";
import Bio from "./components/Bio";
import WelcomeMessage from "./components/Header";
import PersonalInfo from "./components/PersonalInfo";
import Skills from "./components/Skills";

function App() {
  const frontendSkills = [
    "HTML + CSS",
    "JavaScript",
    "React",
    "Netlify / Vercel",
  ];
  const backendSkills = [
    "Node.js",
    "Express",
    "MongoDB",
    "Render",
  ];

  const [darkMode, setDarkMode] = useState(false);
  const [likes, setLikes] = useState(0);

  return (
    <main
      className={`min-h-screen flex justify-center items-start px-4 py-8 ${
        darkMode ? "bg-gray-900 text-white" : "bg-white text-black"
      }`}
    >
      <article
        className={`w-full max-w-2xl overflow-hidden rounded-lg border-2 border-gray-300 shadow-lg ${
          darkMode ? "bg-gray-800 text-white" : "bg-blue-100 text-black"
        }`}
      >
        <header className="min-h-24 bg-linear-to-r from-indigo-500 to-purple-400 p-4">
          <WelcomeMessage
            toggleTheme={() => setDarkMode((current) => !current)}
            darkMode={darkMode}
          />
        </header>

        <div className="space-y-6 p-4 sm:p-8">
          <Avatar />
          <PersonalInfo darkMode={darkMode} />
          <Bio darkMode={darkMode} />

          <section aria-labelledby="skills-heading">
            <h2 id="skills-heading" className="mb-3 text-center text-2xl font-bold">
              Skills
            </h2>
            <hr className="mx-4 border-blue-800" />
            <Skills darkMode={darkMode} title="Frontend Skills" skills={frontendSkills} />
            <Skills darkMode={darkMode} title="Backend Skills" skills={backendSkills} />
          </section>

          <div className="text-center">
            <button
              type="button"
              onClick={() => setLikes((current) => current + 1)}
              className="rounded-lg px-4 py-2 text-2xl font-bold focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              ❤️ Like
            </button>
            <p className="font-bold" aria-live="polite">{likes} Likes</p>
          </div>
        </div>
      </article>
    </main>
  );
}

export default App;

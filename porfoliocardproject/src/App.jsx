import { useState } from "react"
import Avatar from "./components/Avatar"
import Bio from "./components/Bio"
import WelcomeMessage from "./components/Header"
import PersonalInfo from "./components/PersonalInfo"
import Skills from "./components/Skills"

function App() {
  const frontendskills = [
    "HTML+CSS",
    "JavaScript",
    "ReactJS",
    "Netlify/Vercel for Deployment"
  ];
  const backendskills = [
    "NodeJS",
    "ExpressJS",
    "MongoDB",
    "Render for Deployment"
  ];

  const [darkMode, setDarkMode] = useState(false);
  function toggleTheme(){
    setDarkMode(prev => !prev);
  }

  const [likes, setLikes] = useState(0);
  function handleLike(){
    setLikes(prev => prev+1)
  }

  const showAlert = () => {
      alert("Got your Message! Thank you for visiting my Portfolio!!");
    }

  return (
    <> 
    <div className={`min-h-screen flex justify-center items-center ${darkMode ? "bg-gray-900 text-white" : "bg-white text-black"}`}>
    <div className={`mx-150 my-20 rounded-lg border-2 border-gray-300 w-160 min-h-215 box-border 
      ${darkMode ? "bg-gray-800 text-white" : "bg-blue-100 text-black"}`}>
    <div className="bg-linear-to-r from-indigo-500 to-purple-400 h-20">
    <WelcomeMessage toggleTheme={toggleTheme} darkMode={darkMode}/>
    </div>
    <div className="body">
      <Avatar/>
      <PersonalInfo darkMode={darkMode}/>
      <Bio darkMode={darkMode}/> 
      <h2 className='text-2xl mx-65 m-3'><b>Skills</b></h2>
      <hr className='text-blue-800 mx-4'></hr>
      <Skills darkMode={darkMode} title="Frontend Skills" skills = {frontendskills} />
      <Skills darkMode={darkMode} title="Backend Skills" skills = {backendskills} />
      <button onClick={handleLike} className="font-bold text-2xl"> ❤️ Like </button>
        <p className="font-bold ">{likes} Likes</p>

    </div>
    </div>
    </div>

    </>
  )
}

export default App

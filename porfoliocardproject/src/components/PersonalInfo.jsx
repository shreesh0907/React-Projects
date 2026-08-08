import React from 'react'

function PersonalInfo({darkMode}) {
    const name = "Shreesh Pandey"
    const profession = "Professional Web Developer"
    
    const showAlert = () => {
      alert("Got your Message! Thank you for visiting my Portfolio!!");
    }

  return (
    <div>
        <h2 className={`text-3xl mx-45 m-2 ${darkMode ? "text-amber-700" : "text-black"}`}><b>{name} </b></h2>
        <p className='mx-35 text-2xl'><b>{profession} </b></p>
        <p className={`mx-65 ${darkMode ? "text-blue-300" : "text-black"}`}> Delhi, India </p>
        <p className={`mx-55 ${darkMode ? "text-blue-300" : "text-black"}`}> shreeshpd07@gmail.com </p>
        <button onClick={showAlert}  className="absolute m-5  bg-blue-500 text-white px-3 py-1 rounded-full cursor-pointer">
          Contact Me!
        </button>
    </div>
  )
}

export default PersonalInfo
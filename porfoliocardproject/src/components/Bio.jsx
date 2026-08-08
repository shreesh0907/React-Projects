import React from 'react'

function Bio({darkMode}) {
  return (
    <div>
        <h2 className='text-2xl mx-60 m-4'><b>About Me</b></h2>
        <hr className='text-blue-800 mx-4'></hr>
        <p className={`mx-4 ${darkMode ? "text-blue-200" : "text-black"}`}>
            I am an aspiring software developer passionate about web development 
              and building innovative applications. I enjoy learning new technologies, 
              solving problems, and continuously improving my skills in software development.
        </p>
    </div>
  )
}

export default Bio
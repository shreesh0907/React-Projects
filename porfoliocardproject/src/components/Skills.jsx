import React from 'react'

function Skills({title, skills, darkMode}) {
  return (
    <>
        <h2 className={`m-3 text-2xl ${darkMode ? "text-amber-600" : "text-amber-950"}`}><b>{title}</b></h2>
        <div className='flex justify-between flex-wrap'>
          {
            skills.map((skill) => (
            <span className="bg-blue-400 text-white px-3 py-1 m-1 rounded-full hover:bg-blue-600 cursor-pointer">{skill}</span>
            ))
          }      
        </div>
    </>
  )
}

export default Skills
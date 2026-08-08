import React from 'react'

function Header({toggleTheme, darkMode}) {
    return(
        <div className='text-center relative'>
        <div>
        <button onClick={toggleTheme} className= "absolute top-2 right-2 bg-gray-700 text-white px-3 flex py-1 rounded-full cursor-pointer">Toggle Theme </button>  
        <img src= {darkMode ? "/images/darkmode.png" : "/images/lightmode.png"} 
        className='w-12 h-12 absolute top-2 '/>
        </div>
        <div>
        <h2 className='text-3xl'> <b>My Developer Portfolio </b> </h2>
        <h2 className='text-2xl p-2'> ASPIRING PROFESSIONAL AI DEVELOPER</h2>
        </div>
        </div>
    )
}

export default Header;
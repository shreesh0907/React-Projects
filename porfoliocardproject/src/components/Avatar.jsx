import React, { useState } from 'react'

function Avatar() {
  const images = [
  "/images/profile.jpg",
  "/images/profile2.jpg",
  "/images/profile3.jpg",
  "/images/profile4.jpg"
  ];
  const [currentImage, setCurrentImage] = useState(0);

  const nextCycleImage = () => {
    setCurrentImage((prev) => (prev + 1) % images.length);
  }

  const previousCycleImage = () => {
    setCurrentImage((prev) => (prev - 1 + images.length) % images.length);
  }
  
  return (
    <div>
        <img src= {images[currentImage]} width={200} alt = "Profile Picture" className='mx-50 m-3 border-4 border-blue-600 rounded-full object-cover'/>
        <div className='flex'>
        <button onClick={previousCycleImage} className='mx-38 text-2xl border-2 border-black px-2 cursor-pointer'> Previous  </button>
        <button onClick={nextCycleImage} className='text-2xl border-2 border-black px-2 cursor-pointer'> Next  </button>
        </div>
        
    </div>
  )
}

export default Avatar
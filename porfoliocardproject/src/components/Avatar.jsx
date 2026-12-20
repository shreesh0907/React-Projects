import { useState } from "react";

function Avatar() {
  const images = [
    "/images/profile.jpg",
    "/images/profile2.jpg",
    "/images/profile3.jpg",
    "/images/profile4.jpg",
  ];
  const [currentImage, setCurrentImage] = useState(0);

  const nextImage = () => {
    setCurrentImage((current) => (current + 1) % images.length);
  };

  const previousImage = () => {
    setCurrentImage((current) => (current - 1 + images.length) % images.length);
  };

  return (
    <section className="flex flex-col items-center gap-3" aria-label="Profile photos">
      <img
        src={images[currentImage]}
        width={200}
        height={200}
        alt={`Profile photo ${currentImage + 1} of ${images.length}`}
        className="h-48 w-48 rounded-full border-4 border-blue-600 object-cover"
      />
      <div className="flex justify-center gap-4">
        <button
          type="button"
          onClick={previousImage}
          className="rounded border-2 border-current px-3 py-2 text-sm sm:text-base"
        >
          Previous
        </button>
        <button
          type="button"
          onClick={nextImage}
          className="rounded border-2 border-current px-3 py-2 text-sm sm:text-base"
        >
          Next
        </button>
      </div>
    </section>
  );
}

export default Avatar;

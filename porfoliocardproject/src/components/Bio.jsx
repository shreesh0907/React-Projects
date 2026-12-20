function Bio({ darkMode }) {
  return (
    <section aria-labelledby="about-heading">
      <h2 id="about-heading" className="mb-3 text-center text-2xl font-bold">
        About Me
      </h2>
      <hr className="mx-4 border-blue-800" />
      <p className={`mt-4 leading-relaxed ${darkMode ? "text-blue-200" : "text-black"}`}>
        I am an aspiring software developer passionate about web development
        and building innovative applications. I enjoy learning new technologies,
        solving problems, and continuously improving my skills in software development.
      </p>
    </section>
  );
}

export default Bio;

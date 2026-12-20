function PersonalInfo({ darkMode }) {
  const name = "Shreesh Pandey";
  const profession = "Professional Web Developer";
  const email = "shreeshpd07@gmail.com";

  return (
    <section className="space-y-2 text-center" aria-label="Personal information">
      <h2 className={`text-3xl font-bold ${darkMode ? "text-amber-400" : "text-black"}`}>
        {name}
      </h2>
      <p className="text-xl font-semibold">{profession}</p>
      <p className={darkMode ? "text-blue-300" : "text-black"}>Delhi, India</p>
      <a
        href={`mailto:${email}`}
        className={`break-all underline underline-offset-2 hover:no-underline ${
          darkMode ? "text-blue-300" : "text-blue-800"
        }`}
      >
        {email}
      </a>
      <div>
        <a
          href={`mailto:${email}`}
          className="inline-block rounded-full bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          Contact Me
        </a>
      </div>
    </section>
  );
}

export default PersonalInfo;

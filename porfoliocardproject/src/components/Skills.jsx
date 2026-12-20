function Skills({ title, skills, darkMode }) {
  return (
    <section className="mt-4" aria-label={title}>
      <h3 className={`mb-2 text-xl font-bold ${darkMode ? "text-amber-400" : "text-amber-950"}`}>
        {title}
      </h3>
      <ul className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <li
            key={skill}
            className="rounded-full bg-blue-600 px-3 py-1 text-white"
          >
            {skill}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Skills;

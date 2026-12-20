function Header({ toggleTheme, darkMode }) {
  return (
    <div className="relative text-center">
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={`Switch to ${darkMode ? "light" : "dark"} theme`}
        className="absolute right-0 top-0 rounded-full bg-gray-700 px-3 py-2 text-sm text-white hover:bg-gray-600"
      >
        {darkMode ? "Light mode" : "Dark mode"}
      </button>
      <img
        src={darkMode ? "/images/darkmode.png" : "/images/lightmode.png"}
        alt=""
        aria-hidden="true"
        className="mx-auto mb-2 h-10 w-10"
      />
      <h1 className="text-2xl font-bold sm:text-3xl">My Developer Portfolio</h1>
      <p className="pt-2 text-base font-semibold sm:text-xl">
        ASPIRING PROFESSIONAL AI DEVELOPER
      </p>
    </div>
  );
}

export default Header;

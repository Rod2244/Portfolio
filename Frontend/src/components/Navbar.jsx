import useTheme from "../hooks/useTheme";

export default function Navbar() {
  const { theme, setTheme } = useTheme();

  return (
    <nav className="fixed top-0 w-full z-50 bg-black/50 backdrop-blur-md border-b border-neon">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-3">
        <h1 className="text-neon text-xl">BlazingPhoenix</h1>
        <div className="flex gap-4 items-center">
          <a href="#projects" className="hover:text-neon">Projects</a>
          <a href="#about" className="hover:text-neon">About</a>
          <button
            onClick={() => setTheme(theme === "dark" ? "neon" : "dark")}
            className="border border-neon px-3 py-1 rounded text-neon hover:bg-neon hover:text-black transition"
          >
            {theme === "dark" ? "NEON" : "DARK"}
          </button>
        </div>
      </div>
    </nav>
  );
}

import { Moon, Sun } from "lucide-react";
import { useTheme } from "../../contexts/ThemeContext";
import "./Navbar.css";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="navbar">
      <h1 className="logo">BuildRight</h1>
      <nav>
        <a href="#problem">Problem</a>
        <a href="#features">Features</a>
        <a href="#cta">Get Access</a>
        <button onClick={toggleTheme} className="theme-toggle">
          {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
        </button>
      </nav>
    </header>
  );
}

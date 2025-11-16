import { useEffect, useState } from "react";
import avatar from "../assets/images.png";
function Header() {
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  );

  useEffect(() => {
    document.body.className = darkMode ? "dark" : "";
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  return (
    <header className="header">
      <h1>Mini Dashboard</h1>

      <div className="header-right">
        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>

        <img src={avatar} alt="avatar" className="avatar" />
      </div>
    </header>
  );
}

export default Header;
         
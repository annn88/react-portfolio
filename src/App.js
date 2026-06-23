import "./App.css";

function App() {
  return (
    <div className="App">

      {/* HERO SECTION */}
      <header className="hero">
        <h1>Hi 👋 I'm Ann Mariya Biju</h1>
        <h3>3rd Year CSE Student 💻</h3>
        <p>Frontend Developer | React Enthusiast | Learner</p>

        <div className="links">
          <a
            href="https://www.linkedin.com/in/ann-mariya-biju-52843a316"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>

          <a
            href="https://github.com/annn88"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </div>
      </header>

      {/* ABOUT */}
      <section className="card about">
        <h2>About Me</h2>
        <p>
          I am a Computer Science student passionate about building modern,
          responsive, and interactive web applications using React.js.
        </p>
      </section>

      {/* SKILLS */}
      <section className="card skills">
        <h2>Skills</h2>
        <ul>
          <li>HTML5</li>
          <li>CSS3</li>
          <li>JavaScript</li>
          <li>React.js</li>
          <li>Git & GitHub</li>
        </ul>
      </section>

      {/* PROJECTS */}
      <section className="card projects">
        <h2>Projects</h2>

        <div className="project-box">
          <h3>🌐 Portfolio Website</h3>
          <p>Personal responsive portfolio built using React.</p>
        </div>

        <div className="project-box">
          <h3>📝 To-Do App</h3>
          <p>Task manager app using React hooks.</p>
        </div>

        <div className="project-box">
          <h3>🎯 Mini Web Projects</h3>
          <p>Small UI components and practice projects.</p>
        </div>
      </section>

      {/* CONTACT */}
      <section className="card contact">
        <h2>Contact</h2>
        <p>Email: jeannemariya88@gmail.com</p>
        <p>Location: Kerala, India 🇮🇳</p>
      </section>

      <footer className="footer">
        <p>© 2026 Ann Mariya Biju | Built with React ❤️</p>
      </footer>

    </div>
  );
}

export default App;
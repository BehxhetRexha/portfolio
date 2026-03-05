import "./About.css";
import profileImage from "../../assets/Me.jpeg";

function About() {
  return (
    <section className="about">
      <div className="container">
        <div className="about-content">
          <div className="about-text">
            <h2>About Me</h2>
            <div className="image-container">
              <img src={profileImage} alt="Behxhet Rexha" />
            </div>
            <p>
              Hi, I'm <span className="highlight">Behxhet Rexha</span>, a web
              developer skilled in React.js, JavaScript, HTML, CSS, and
              WordPress. I specialize in building modern, responsive, and
              user-friendly websites that bring ideas to life. Passionate about
              clean code, performance, and great UX, I enjoy turning complex
              problems into elegant digital solutions. Always eager to learn and
              innovate, I strive to create web experiences that are both
              functional and visually engaging. Let's build something amazing
              together.
            </p>
            <a
              href={`${import.meta.env.BASE_URL}Behxhet%20Rexha%20CV.pdf`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
            >
              View CV
            </a>
          </div>

          <div className="about-skills">
            <h3>My Skills</h3>
            <div className="skill">
              <span>React.js</span>
              <div className="progress">
                <div className="progress-bar" style={{ width: "85%" }}></div>
              </div>
            </div>
            <div className="skill">
              <span>JavaScript</span>
              <div className="progress">
                <div className="progress-bar" style={{ width: "90%" }}></div>
              </div>
            </div>
            <div className="skill">
              <span>HTML & CSS</span>
              <div className="progress">
                <div className="progress-bar" style={{ width: "95%" }}></div>
              </div>
            </div>
            <div className="skill">
              <span>WordPress</span>
              <div className="progress">
                <div className="progress-bar" style={{ width: "80%" }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;

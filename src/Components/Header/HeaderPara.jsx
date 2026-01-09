import "./header.css";
import profileImage from "../../assets/Me.jpeg";
import { FaInstagram, FaLinkedin, FaFilePdf } from "react-icons/fa";

function HeaderPara() {
  return (
    <div className="hp">
      <div className="text-content">
        <h1 className="greeting">Hi, I&apos;m Behxhet Rexha</h1>
        <p className="description">
          A highly driven web developer with expertise in modern technologies
          and development tools. Passionate about crafting innovative digital
          solutions, I aim to contribute my skills to a forward-thinking company
          while continuously enhancing my own expertise.
        </p>
        <div className="social-links">
          <a
            href="https://www.instagram.com/behxhetrexha/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaInstagram className="social-icon instagram" />
          </a>
          <a
            href="https://www.linkedin.com/in/behxhet-rexha-746416293/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedin className="social-icon linkedin" />
          </a>
          <a
            href={`${import.meta.env.BASE_URL}Behxhet%20Rexha%20CV.pdf`}
            target="_blank"
            rel="noopener noreferrer"
            className="resume-link"
          >
            View Resume
            <FaFilePdf className="social-icon" />
          </a>
        </div>
      </div>
      <div className="image-container">
        <img src={profileImage} alt="Behxhet Rexha" />
      </div>
    </div>
  );
}

export default HeaderPara;

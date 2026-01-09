import { useState, useEffect } from "react";
import "./ProjectCard.css";
import { FaGithub, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import PropTypes from "prop-types";

const ProjectCard = ({
  title,
  description,
  image,
  images,
  github,
  technologies,
}) => {
  // Support both single image and images array
  const imageArray =
    images && images.length > 0 ? images : image ? [image] : [];
  const [currentIndex, setCurrentIndex] = useState(0);
  const hasMultipleImages = imageArray.length > 1;

  // Auto-play slideshow (optional - can be disabled)
  useEffect(() => {
    if (!hasMultipleImages) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % imageArray.length);
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(interval);
  }, [hasMultipleImages, imageArray.length]);

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? imageArray.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === imageArray.length - 1 ? 0 : prevIndex + 1
    );
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  return (
    <div className="project-card">
      <div className="project-image-container">
        <img
          src={imageArray[currentIndex]}
          alt={`${title} - Image ${currentIndex + 1}`}
          className="project-image"
        />
        {hasMultipleImages && (
          <>
            <button
              className="slideshow-btn slideshow-btn-prev"
              onClick={goToPrevious}
              aria-label="Previous image"
            >
              <FaChevronLeft />
            </button>
            <button
              className="slideshow-btn slideshow-btn-next"
              onClick={goToNext}
              aria-label="Next image"
            >
              <FaChevronRight />
            </button>
            <div className="slideshow-dots">
              {imageArray.map((_, index) => (
                <button
                  key={index}
                  className={`slideshow-dot ${
                    index === currentIndex ? "active" : ""
                  }`}
                  onClick={() => goToSlide(index)}
                  aria-label={`Go to image ${index + 1}`}
                />
              ))}
            </div>
            <div className="slideshow-counter">
              {currentIndex + 1} / {imageArray.length}
            </div>
          </>
        )}
      </div>
      <div className="project-content">
        <h3 className="project-title">{title}</h3>
        <p className="project-description">{description}</p>
        {technologies && technologies.length > 0 && (
          <div className="project-technologies">
            {technologies.map((tech, index) => (
              <span key={index} className="tech-tag">
                {tech}
              </span>
            ))}
          </div>
        )}
        {github && (
          <div className="project-links">
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="github-link"
            >
              <FaGithub className="icon" /> View Code
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

ProjectCard.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  image: PropTypes.string, // Optional if images array is provided
  images: PropTypes.arrayOf(PropTypes.string), // Array of image paths
  github: PropTypes.string,
  technologies: PropTypes.arrayOf(PropTypes.string),
};

export default ProjectCard;
